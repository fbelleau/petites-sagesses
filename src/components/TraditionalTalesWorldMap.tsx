import { useCallback, useMemo, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  useAdvancedMarkerRef,
  useMap,
} from '@vis.gl/react-google-maps';
import { ArrowRight, Globe2, MapPin } from 'lucide-react';
import {
  TRADITIONAL_TALE_ORIGINS,
  TraditionalTaleOrigin,
  WORLD_MAP_UI,
} from '../data/taleOriginsMap';
import { Language, TALES, Tale } from '../data/tales';
import { SafeImage } from './SafeImage';
import { TaleCoverArtwork } from './TaleCoverArtwork';

interface TraditionalTalesWorldMapProps {
  lang: Language;
  onSelectTale: (tale: Tale) => void;
}

interface MappedTaleItem {
  tale: Tale;
  origin: TraditionalTaleOrigin;
  baseZIndex: number;
}

type RegionPresetKey = 'world' | 'americas' | 'europe' | 'africaAsia';

const REGION_PRESETS: Record<
  RegionPresetKey,
  { center: { lat: number; lng: number }; zoom: number }
> = {
  world: { center: { lat: 24, lng: -6 }, zoom: 2 },
  americas: { center: { lat: 28, lng: -72 }, zoom: 3 },
  europe: { center: { lat: 51, lng: 14 }, zoom: 4 },
  africaAsia: { center: { lat: 21, lng: 42 }, zoom: 3 },
};

const Z_INDEX_HOVER = 900;
const Z_INDEX_SELECTED = 1000;

type AdvancedMarkerInstance = NonNullable<
  ReturnType<typeof useAdvancedMarkerRef>[1]
>;

interface TaleOriginMarkerProps {
  item: MappedTaleItem;
  lang: Language;
  isSelected: boolean;
  isHovered: boolean;
  onHoverChange: (taleId: string | null) => void;
  onMarkerClick: (
    item: MappedTaleItem,
    marker: AdvancedMarkerInstance,
  ) => void;
}

function TaleOriginMarker({
  item,
  lang,
  isSelected,
  isHovered,
  onHoverChange,
  onMarkerClick,
}: TaleOriginMarkerProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  let zIndex = item.baseZIndex;
  if (isHovered) zIndex = Z_INDEX_HOVER;
  if (isSelected) zIndex = Z_INDEX_SELECTED;

  return (
    <AdvancedMarker
      ref={markerRef}
      position={item.origin.position}
      title={`${item.tale.title[lang]} — ${item.origin.region[lang]}`}
      zIndex={zIndex}
      onMouseEnter={() => onHoverChange(item.tale.id)}
      onMouseLeave={() => onHoverChange(null)}
      onClick={() => {
        if (marker) {
          onMarkerClick(item, marker);
        }
      }}
    >
      <div
        className={`relative flex items-center justify-center rounded-full border-2 shadow-md transition-transform duration-150 cursor-pointer ${
          isSelected
            ? 'w-7 h-7 bg-[#B45309] border-[#F9F7F2] scale-125 ring-4 ring-[#B45309]/25'
            : isHovered
              ? 'w-6 h-6 bg-[#152A47] border-[#F9F7F2] scale-115'
              : 'w-5 h-5 bg-[#1E3A5F] border-[#F9F7F2]'
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#F9F7F2]" />
      </div>
    </AdvancedMarker>
  );
}

interface RegionControlsProps {
  lang: Language;
  activePreset: RegionPresetKey;
  onPresetApplied: (preset: RegionPresetKey) => void;
}

function RegionControls({ lang, activePreset, onPresetApplied }: RegionControlsProps) {
  const map = useMap();

  const handleSelectRegion = (preset: RegionPresetKey) => {
    onPresetApplied(preset);
    if (!map) return;
    const target = REGION_PRESETS[preset];
    map.panTo(target.center);
    map.setZoom(target.zoom);
  };

  const presetKeys: RegionPresetKey[] = ['world', 'americas', 'europe', 'africaAsia'];

  return (
    <div
      role="group"
      aria-label={WORLD_MAP_UI.kicker[lang]}
      className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE4] border border-stone-200/90 rounded-lg"
    >
      {presetKeys.map((key) => (
        <button
          key={key}
          type="button"
          onClick={() => handleSelectRegion(key)}
          aria-pressed={activePreset === key}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
            activePreset === key
              ? 'bg-white text-[#1C1917] shadow-xs'
              : 'text-stone-600 hover:text-[#1C1917]'
          }`}
        >
          {WORLD_MAP_UI.regions[key][lang]}
        </button>
      ))}
    </div>
  );
}

export function TraditionalTalesWorldMap({
  lang,
  onSelectTale,
}: TraditionalTalesWorldMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const [selectedItem, setSelectedItem] = useState<MappedTaleItem | null>(null);
  const [selectedMarker, setSelectedMarker] =
    useState<AdvancedMarkerInstance | null>(null);
  const [hoveredTaleId, setHoveredTaleId] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<RegionPresetKey>('world');

  // Build lookup dictionary without shadowing JS global Map
  const mappedTales = useMemo<MappedTaleItem[]>(() => {
    const taleById: Record<string, Tale> = {};
    for (const tale of TALES) {
      if (tale.category === 'traditional') {
        taleById[tale.id] = tale;
      }
    }

    const items: Omit<MappedTaleItem, 'baseZIndex'>[] = [];
    for (const origin of TRADITIONAL_TALE_ORIGINS) {
      const tale = taleById[origin.taleId];
      if (tale) {
        items.push({ tale, origin });
      }
    }

    // Sort northernmost first so southern pins naturally stack in front
    return items
      .sort((a, b) => b.origin.position.lat - a.origin.position.lat)
      .map((item, idx) => ({
        ...item,
        baseZIndex: idx + 1,
      }));
  }, []);

  const handleMarkerClick = useCallback(
    (
      item: MappedTaleItem,
      marker: AdvancedMarkerInstance,
    ) => {
      setSelectedItem(item);
      setSelectedMarker(marker);
    },
    [],
  );

  const handleCloseInfoWindow = useCallback(() => {
    setSelectedItem(null);
    setSelectedMarker(null);
  }, []);

  return (
    <section
      id="carte"
      aria-labelledby="world-map-heading"
      className="border-t border-stone-200/80 bg-[#EFECE4]/45 py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {apiKey ? (
          <APIProvider apiKey={apiKey} libraries={['marker']} language={lang}>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-stone-500 tracking-wide mb-2.5">
                  <Globe2 className="w-4 h-4 text-[#1E3A5F]" aria-hidden="true" />
                  <span>
                    {WORLD_MAP_UI.kicker[lang]} · {mappedTales.length}{' '}
                    {WORLD_MAP_UI.talesCountLabel[lang]}
                  </span>
                </div>
                <h2
                  id="world-map-heading"
                  className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1917]"
                >
                  {WORLD_MAP_UI.heading[lang]}
                </h2>
                <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-stone-600">
                  {WORLD_MAP_UI.intro[lang]}
                </p>
              </div>

              <RegionControls
                lang={lang}
                activePreset={activePreset}
                onPresetApplied={setActivePreset}
              />
            </div>

            {/* Framed Interactive World Map */}
            <div className="bg-[#F9F7F2] border border-stone-200/90 rounded-2xl p-2.5 sm:p-3.5 shadow-xs">
              <div className="w-full h-[460px] sm:h-[540px] rounded-xl overflow-hidden bg-[#E6E0D3]">
                <GoogleMap
                  mapId="DEMO_MAP_ID"
                  defaultCenter={REGION_PRESETS.world.center}
                  defaultZoom={REGION_PRESETS.world.zoom}
                  minZoom={2}
                  maxZoom={11}
                  gestureHandling="cooperative"
                  streetViewControl={false}
                  mapTypeControl={false}
                  fullscreenControl={true}
                  internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                  onClick={handleCloseInfoWindow}
                  style={{ width: '100%', height: '100%' }}
                >
                  {mappedTales.map((item) => (
                    <TaleOriginMarker
                      key={item.tale.id}
                      item={item}
                      lang={lang}
                      isSelected={selectedItem?.tale.id === item.tale.id}
                      isHovered={hoveredTaleId === item.tale.id}
                      onHoverChange={setHoveredTaleId}
                      onMarkerClick={handleMarkerClick}
                    />
                  ))}

                  {selectedItem && selectedMarker && (
                    <InfoWindow
                      anchor={selectedMarker}
                      pixelOffset={[0, -6]}
                      maxWidth={270}
                      onCloseClick={handleCloseInfoWindow}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectTale(selectedItem.tale)}
                        dir={lang === 'ar' ? 'rtl' : 'ltr'}
                        className="group block w-[236px] text-start p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] rounded-lg"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#E6E0D3] border border-stone-200/80">
                          {selectedItem.tale.artworkPlate ? (
                            <TaleCoverArtwork
                              plateId={selectedItem.tale.artworkPlate}
                              alt={selectedItem.tale.imageAlt[lang]}
                              className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                            />
                          ) : (
                            <SafeImage
                              src={selectedItem.tale.image}
                              alt={selectedItem.tale.imageAlt[lang]}
                              fallbackTitle={selectedItem.tale.title[lang]}
                              className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                            />
                          )}
                        </div>

                        <div className="mt-2.5 flex items-center gap-1 text-[11px] font-medium text-stone-500">
                          <MapPin
                            className="w-3 h-3 text-[#B45309] shrink-0"
                            aria-hidden="true"
                          />
                          <span className="truncate">
                            {selectedItem.origin.region[lang]}
                          </span>
                        </div>

                        <h3 className="mt-1 font-serif text-lg font-medium leading-snug text-[#1C1917] group-hover:text-[#1E3A5F] transition-colors">
                          {selectedItem.tale.title[lang]}
                        </h3>

                        <div className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#1E3A5F] group-hover:underline underline-offset-2">
                          <span>{WORLD_MAP_UI.openTaleHint[lang]}</span>
                          <ArrowRight
                            className="w-3.5 h-3.5 rtl:rotate-180"
                            aria-hidden="true"
                          />
                        </div>
                      </button>
                    </InfoWindow>
                  )}
                </GoogleMap>
              </div>
            </div>
          </APIProvider>
        ) : (
          <div className="bg-[#F9F7F2] border border-stone-200/90 rounded-2xl p-8 text-center">
            <h2
              id="world-map-heading"
              className="font-serif text-2xl font-medium text-[#1C1917]"
            >
              {WORLD_MAP_UI.heading[lang]}
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              {WORLD_MAP_UI.missingKeyNotice[lang]}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
