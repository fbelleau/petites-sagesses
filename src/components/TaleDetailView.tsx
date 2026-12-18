import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, Headphones } from 'lucide-react';
import { STORYBOOK_UI, hasIllustratedStory } from '../data/illustratedStories';
import { Language, TALES, Tale, UI_COPY } from '../data/tales';
import { OwlEmblem } from './OwlEmblem';
import { SafeImage } from './SafeImage';
import { TaleCoverArtwork } from './TaleCoverArtwork';

interface TaleDetailViewProps {
  tale: Tale;
  lang: Language;
  onBack: () => void;
  onSelectTale: (tale: Tale) => void;
  onOpenIllustrated: (tale: Tale) => void;
}

export function TaleDetailView({
  tale,
  lang,
  onBack,
  onSelectTale,
  onOpenIllustrated,
}: TaleDetailViewProps) {
  const currentIndex = TALES.findIndex((item) => item.id === tale.id);
  const prevTale = TALES[(currentIndex - 1 + TALES.length) % TALES.length];
  const nextTale = TALES[(currentIndex + 1) % TALES.length];
  const illustratedAvailable = hasIllustratedStory(tale.id);

  const localizedHost =
    lang === 'en'
      ? 'Sylvi Belleau (Sylvette the Owl)'
      : lang === 'es'
        ? 'Sylvi Belleau (Sylvette la lechuza)'
        : lang === 'de'
          ? 'Sylvi Belleau (Sylvette die Eule)'
          : lang === 'pt'
            ? 'Sylvi Belleau (Sylvette a coruja)'
            : lang === 'ar'
              ? 'سيلفي بيلو (سيلفيت البومة)'
              : tale.authors.host;

  const localizedChildGuest =
    tale.authors.childGuest === 'Enfant invité·e de la série Festilou'
      ? lang === 'en'
        ? 'Guest child (Festilou series)'
        : lang === 'es'
          ? 'Niño/a invitado/a (serie Festilou)'
          : lang === 'de'
            ? 'Gastkind (Festilou-Reihe)'
            : lang === 'pt'
              ? 'Criança convidada (série Festilou)'
              : lang === 'ar'
                ? 'طفل ضيف (سلسلة فيستيلو)'
                : tale.authors.childGuest
      : tale.authors.childGuest;

  return (
    <article className="editorial-fade max-w-6xl mx-auto px-5 sm:px-8 pt-8 pb-20 sm:pt-12 sm:pb-28">
      {/* Top Return, Illustrated Reader CTA & Index Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stone-200/80">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-700 hover:text-[#1E3A5F] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F] rounded-sm"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          <span>{UI_COPY.detail.backToList[lang]}</span>
        </button>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <span className="text-xs font-medium text-stone-500 tabular-nums whitespace-nowrap shrink-0">
            {UI_COPY.detail.taleCounter[lang]} {tale.number} {UI_COPY.detail.ofLabel[lang]}{' '}
            {String(TALES.length).padStart(2, '0')}
          </span>

          {illustratedAvailable && (
            <button
              type="button"
              onClick={() => onOpenIllustrated(tale)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1E3A5F] hover:bg-[#152A47] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>{STORYBOOK_UI.readIllustratedBtn[lang]}</span>
            </button>
          )}
        </div>
      </div>

      {/* Editorial Tale Header: Metadata, Title, Origin & Storyteller above the Illustration */}
      <header className="mt-8 sm:mt-10 max-w-4xl">
        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
          <span className="font-medium text-[#1E3A5F]">
            {UI_COPY.categories[tale.category][lang]}
          </span>
          <span aria-hidden="true">·</span>
          <span>{UI_COPY.detail.agesLabel[lang]}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {tale.durationMinutes} {UI_COPY.collection.minutesUnit[lang]}
          </span>
        </div>

        <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] font-medium tracking-tight text-[#1C1917]">
          {tale.title[lang]}
        </h1>

        <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm sm:text-[15px]">
          <p className="font-medium text-[#1C1917]">
            {UI_COPY.collection.byPrefix[lang]} {tale.authors.storyteller}
          </p>
          <span className="text-stone-400" aria-hidden="true">
            ·
          </span>
          <p className="text-stone-600 leading-relaxed">{tale.origin[lang]}</p>
        </div>
      </header>

      {/* Main Spread: Illustration Plate + Summary on Left, Listening & Credits on Right */}
      <div className="mt-7 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Primary Column: Framed Illustration Plate followed directly by Summary & Wisdom */}
        <div className="lg:col-span-7">
          <figure>
            <div className="bg-[#EFECE4] border border-stone-200/90 rounded-xl p-3 sm:p-5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#E6E0D3]">
                {tale.artworkPlate ? (
                  <TaleCoverArtwork
                    plateId={tale.artworkPlate}
                    alt={tale.imageAlt[lang]}
                  />
                ) : (
                  <SafeImage
                    src={tale.image}
                    alt={tale.imageAlt[lang]}
                    fallbackTitle={tale.title[lang]}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </div>
            <figcaption className="mt-3 text-xs font-serif italic text-stone-500">
              {tale.plateCaption[lang]}
            </figcaption>
          </figure>

          {/* Literary Summary directly below the Illustration */}
          <section aria-labelledby="summary-heading" className="mt-8 sm:mt-10 max-w-prose">
            <h2
              id="summary-heading"
              className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917]"
            >
              {UI_COPY.detail.summaryHeading[lang]}
            </h2>

            <div className="mt-5 space-y-5 text-base leading-[1.8] text-[#292524]">
              {tale.summaryParagraphs[lang].map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0 && lang !== 'ar'
                      ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:text-[#1E3A5F] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Sylvette's Small Wisdom Reflection */}
            <aside className="mt-10 py-7 border-y border-stone-300/80">
              <div className="flex items-start gap-4">
                <OwlEmblem className="w-12 h-12 text-[#1E3A5F] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-stone-500">
                    {UI_COPY.detail.wisdomHeading[lang]} · {tale.wisdomTheme[lang]}
                  </p>
                  <p className="mt-2 font-serif italic text-xl leading-relaxed text-[#1C1917]">
                    {lang === 'de'
                      ? `„${tale.wisdomQuestion[lang]}“`
                      : lang === 'en' || lang === 'pt'
                        ? `“${tale.wisdomQuestion[lang]}”`
                        : lang === 'ar'
                          ? `«${tale.wisdomQuestion[lang]}»`
                          : `« ${tale.wisdomQuestion[lang]} »`}
                  </p>
                </div>
              </div>
            </aside>
          </section>
        </div>

        {/* Complementary Sidebar: Listening Platforms & Structured Authors / Credits */}
        <div className="lg:col-span-5 space-y-8">
          <section
            aria-labelledby="listen-heading"
            className="bg-[#F9F7F2] border border-stone-200/90 rounded-xl p-6 sm:p-7"
          >
            <div className="flex items-center gap-2 text-[#1C1917]">
              <Headphones className="w-4 h-4 text-[#1E3A5F]" aria-hidden="true" />
              <h2 id="listen-heading" className="font-serif text-xl font-medium">
                {UI_COPY.detail.listenHeading[lang]}
              </h2>
            </div>
            <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-stone-600">
              {UI_COPY.detail.listenSubtext[lang]}
            </p>

            <ul className="mt-4 space-y-2">
              {tale.listenLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center justify-between gap-4 px-4 py-3 rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                      link.primary
                        ? 'bg-[#1E3A5F] text-white hover:bg-[#152A47]'
                        : 'bg-[#EFECE4]/70 hover:bg-[#EFECE4] border border-stone-200/90 text-[#1C1917]'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block text-sm font-medium truncate">
                        {link.platform}
                      </span>
                      <span
                        className={`block text-xs truncate ${
                          link.primary ? 'text-stone-200' : 'text-stone-500'
                        }`}
                      >
                        {link.note[lang]}
                      </span>
                    </div>
                    <ExternalLink
                      className={`w-4 h-4 shrink-0 transition-transform duration-150 ltr:group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 ${
                        link.primary ? 'text-white/90' : 'text-stone-500 group-hover:text-[#1E3A5F]'
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <aside className="bg-[#EFECE4]/60 border border-stone-200/90 rounded-xl p-6 sm:p-7">
            <h2 className="font-serif text-2xl font-medium text-[#1C1917]">
              {UI_COPY.detail.authorsHeading[lang]}
            </h2>

            <dl className="mt-6 divide-y divide-stone-300/60">
              <div className="py-3.5 first:pt-0">
                <dt className="text-xs font-medium text-stone-500">
                  {UI_COPY.detail.creditLabels.storyteller[lang]}
                </dt>
                <dd className="mt-1 text-sm sm:text-[15px] font-medium text-[#1C1917]">
                  {tale.authors.storyteller}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs font-medium text-stone-500">
                  {UI_COPY.detail.creditLabels.source[lang]}
                </dt>
                <dd className="mt-1 text-sm text-[#292524]">
                  {tale.authors.sourceOrAdaptation[lang]}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs font-medium text-stone-500">
                  {UI_COPY.detail.creditLabels.host[lang]}
                </dt>
                <dd className="mt-1 text-sm text-[#292524]">{localizedHost}</dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs font-medium text-stone-500">
                  {UI_COPY.detail.creditLabels.childGuest[lang]}
                </dt>
                <dd className="mt-1 text-sm text-[#292524]">{localizedChildGuest}</dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs font-medium text-stone-500">
                  {UI_COPY.detail.creditLabels.direction[lang]}
                </dt>
                <dd className="mt-1 text-sm text-[#292524]">
                  {tale.authors.conceptAndDirection}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs font-medium text-stone-500">
                  {UI_COPY.detail.creditLabels.sound[lang]}
                </dt>
                <dd className="mt-1 text-sm text-[#292524]">{tale.authors.soundDesign}</dd>
              </div>
              <div className="py-3.5 last:pb-0">
                <dt className="text-xs font-medium text-stone-500">
                  {UI_COPY.detail.creditLabels.production[lang]}
                </dt>
                <dd className="mt-1 text-sm text-[#292524]">{tale.authors.production}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>

      {/* Fluid Previous / Next Tale Navigation */}
      <nav
        aria-label="Tales pagination"
        className="mt-16 pt-8 border-t border-stone-200/80 grid grid-cols-1 sm:grid-cols-2 gap-6"
      >
        <button
          type="button"
          onClick={() => onSelectTale(prevTale)}
          className="group flex flex-col items-start p-5 rounded-xl border border-stone-200/90 hover:border-stone-300 bg-[#F9F7F2] hover:bg-[#EFECE4]/50 transition-colors duration-150 text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500">
            <ArrowLeft
              className="w-3.5 h-3.5 rtl:rotate-180 transition-transform duration-150 ltr:group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5"
              aria-hidden="true"
            />
            {UI_COPY.detail.previousTale[lang]} · {prevTale.number}
          </span>
          <span className="mt-1.5 font-serif text-xl font-medium text-[#1C1917] group-hover:text-[#1E3A5F] transition-colors duration-150">
            {prevTale.title[lang]}
          </span>
          <span className="mt-0.5 text-xs text-stone-600">
            {prevTale.authors.storyteller}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTale(nextTale)}
          className="group flex flex-col items-end p-5 rounded-xl border border-stone-200/90 hover:border-stone-300 bg-[#F9F7F2] hover:bg-[#EFECE4]/50 transition-colors duration-150 text-end cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500">
            {UI_COPY.detail.nextTale[lang]} · {nextTale.number}
            <ArrowRight
              className="w-3.5 h-3.5 rtl:rotate-180 transition-transform duration-150 ltr:group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
          </span>
          <span className="mt-1.5 font-serif text-xl font-medium text-[#1C1917] group-hover:text-[#1E3A5F] transition-colors duration-150">
            {nextTale.title[lang]}
          </span>
          <span className="mt-0.5 text-xs text-stone-600">
            {nextTale.authors.storyteller}
          </span>
        </button>
      </nav>
    </article>
  );
}
