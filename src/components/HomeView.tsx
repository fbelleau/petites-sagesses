import { useState } from 'react';
import { ArrowRight, ExternalLink, Headphones } from 'lucide-react';
import { Language, TALES, Tale, TaleCategory, UI_COPY } from '../data/tales';
import { OwlEmblem, PETITES_SAGESSES_LOGO_URL } from './OwlEmblem';
import { SafeImage } from './SafeImage';
import { TaleCoverArtwork } from './TaleCoverArtwork';

interface HomeViewProps {
  lang: Language;
  onSelectTale: (tale: Tale) => void;
}

type FilterValue = 'all' | TaleCategory;

export function HomeView({ lang, onSelectTale }: HomeViewProps) {
  const [filter, setFilter] = useState<FilterValue>('all');

  const filteredTales =
    filter === 'all' ? TALES : TALES.filter((tale) => tale.category === filter);

  const traditionalCount = TALES.filter((t) => t.category === 'traditional').length;
  const creationCount = TALES.filter((t) => t.category === 'creation').length;

  return (
    <div className="editorial-fade">
      {/* Editorial Hero & Mission Spread */}
      <section
        id="mission"
        className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-[13px] font-medium text-stone-500 tracking-wide mb-4">
              {UI_COPY.hero.kicker[lang]}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] font-medium tracking-tight text-[#1C1917] max-w-2xl">
              {UI_COPY.hero.headline[lang]}
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#292524] max-w-prose">
              {UI_COPY.hero.missionLead[lang]}
            </p>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-stone-600 max-w-prose">
              {UI_COPY.hero.missionBody[lang]}
            </p>

            <div className="mt-8 pt-6 border-t border-stone-200/80 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="https://linktr.ee/petites.sagesses"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#1E3A5F] hover:text-[#152A47] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F] rounded-sm"
              >
                <Headphones className="w-4 h-4" aria-hidden="true" />
                <span>{UI_COPY.hero.secondaryCta[lang]}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <img
              src={PETITES_SAGESSES_LOGO_URL}
              alt="Petites sagesses — Logo © Sylvain Rivard"
              referrerPolicy="no-referrer"
              loading="eager"
              className="w-full max-w-[20rem] sm:max-w-[23rem] lg:max-w-full aspect-square object-contain rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Curated Collection of the First 6 Tales */}
      <section
        id="contes"
        className="border-t border-stone-200/80 bg-[#F9F7F2] py-16 sm:py-24"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-stone-200/80">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-[13px] font-medium text-stone-500 tracking-wide mb-2.5">
                {UI_COPY.collection.kicker[lang]}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1917]">
                {UI_COPY.collection.heading[lang]}
              </h2>
              <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-stone-600">
                {UI_COPY.collection.intro[lang]}
              </p>
            </div>

            {/* Interactive category filter controls */}
            <div
              role="group"
              aria-label={UI_COPY.collection.heading[lang]}
              className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE4] border border-stone-200/90 rounded-lg self-start lg:self-end"
            >
              <button
                type="button"
                onClick={() => setFilter('all')}
                aria-pressed={filter === 'all'}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                  filter === 'all'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-stone-600 hover:text-[#1C1917]'
                }`}
              >
                {UI_COPY.collection.filters.all[lang]} ({TALES.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter('traditional')}
                aria-pressed={filter === 'traditional'}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                  filter === 'traditional'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-stone-600 hover:text-[#1C1917]'
                }`}
              >
                {UI_COPY.collection.filters.traditional[lang]} ({traditionalCount})
              </button>
              <button
                type="button"
                onClick={() => setFilter('creation')}
                aria-pressed={filter === 'creation'}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                  filter === 'creation'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-stone-600 hover:text-[#1C1917]'
                }`}
              >
                {UI_COPY.collection.filters.creation[lang]} ({creationCount})
              </button>
            </div>
          </div>

          {/* 6-Tale Gallery Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredTales.map((tale) => (
              <article key={tale.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectTale(tale)}
                  className="flex flex-col flex-1 text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F] rounded-xl"
                >
                  {/* Illustration Plate */}
                  <div className="w-full p-2.5 bg-[#EFECE4] border border-stone-200/80 rounded-xl transition-colors duration-200 group-hover:border-stone-300">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#E6E0D3]">
                      {tale.artworkPlate ? (
                        <TaleCoverArtwork
                          plateId={tale.artworkPlate}
                          alt={tale.imageAlt[lang]}
                          className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <SafeImage
                          src={tale.image}
                          alt={tale.imageAlt[lang]}
                          fallbackTitle={tale.title[lang]}
                          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                      )}
                    </div>
                  </div>

                  {/* Clean Unboxed Metadata */}
                  <div className="mt-4 flex items-center gap-2 text-xs text-stone-500">
                    <span className="font-medium tabular-nums text-[#1E3A5F]">
                      {tale.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{UI_COPY.categories[tale.category][lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {tale.durationMinutes} {UI_COPY.collection.minutesUnit[lang]}
                    </span>
                  </div>

                  {/* Title & Storyteller */}
                  <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-[#1C1917] group-hover:text-[#1E3A5F] transition-colors duration-150">
                    {tale.title[lang]}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-stone-600">
                    {UI_COPY.collection.byPrefix[lang]} {tale.authors.storyteller}
                  </p>

                  {/* Concise Teaser */}
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600 line-clamp-3">
                    {tale.teaser[lang]}
                  </p>

                  {/* Affordance */}
                  <div className="mt-auto pt-4 flex items-center gap-1.5 text-sm font-medium text-[#1E3A5F]">
                    <span>{UI_COPY.collection.readMore[lang]}</span>
                    <ArrowRight
                      className="w-4 h-4 rtl:rotate-180 transition-transform duration-200 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Mission & Creative Team Section */}
      <section
        id="equipe"
        className="border-t border-stone-200/80 bg-[#EFECE4]/55 py-16 sm:py-24"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Sylvette emblem, pull quote & pillars */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-6">
                <OwlEmblem className="w-16 h-16 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-stone-500 tracking-wide">
                    {UI_COPY.missionSection.kicker[lang]}
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917] mt-1">
                    {UI_COPY.missionSection.heading[lang]}
                  </h2>
                </div>
              </div>

              {/* Editorial Pull Quote (top & bottom hairline dividers, no left accent border) */}
              <blockquote className="my-8 py-7 border-y border-stone-300/80">
                <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#1C1917]">
                  {UI_COPY.missionSection.quote[lang]}
                </p>
                <footer className="mt-3 text-xs text-stone-600">
                  {UI_COPY.missionSection.quoteAttribution[lang]}
                </footer>
              </blockquote>

              {/* Editorial numbered pillars */}
              <div className="mt-8 space-y-6">
                {UI_COPY.missionSection.pillars.map((pillar) => (
                  <div key={pillar.index} className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                    <span className="sm:col-span-1 text-xs font-semibold tabular-nums text-[#1E3A5F] pt-1">
                      {pillar.index}.
                    </span>
                    <div className="sm:col-span-11">
                      <h3 className="font-serif text-lg font-medium text-[#1C1917]">
                        {pillar.title[lang]}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-stone-600">
                        {pillar.text[lang]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Institutional Credits Definition List */}
            <div className="lg:col-span-5 bg-[#F9F7F2] border border-stone-200/90 rounded-xl p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                {UI_COPY.missionSection.teamTitle[lang]}
              </h3>
              <dl className="mt-6 divide-y divide-stone-200/80">
                {UI_COPY.missionSection.teamRows.map((row) => (
                  <div key={row.role.fr} className="py-4 first:pt-0 last:pb-0">
                    <dt className="text-xs font-medium text-stone-500">
                      {row.role[lang]}
                    </dt>
                    <dd className="mt-1 text-sm sm:text-[15px] font-medium text-[#1C1917]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
