import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ExternalLink,
  Headphones,
  MessageCircle,
  Square,
  Volume2,
} from 'lucide-react';
import { DISCUSSION_UI, getTaleDiscussionQuestions } from '../data/discussionQuestions';
import { STORYBOOK_UI, hasIllustratedStory } from '../data/illustratedStories';
import {
  PARTICIPANTS_UI,
  getTaleChildGuest,
  getTaleParticipants,
} from '../data/taleParticipants';
import { Language, TALES, Tale, UI_COPY } from '../data/tales';
import { useSpeechReader } from '../hooks/useSpeechReader';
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
  const discussionQuestions = getTaleDiscussionQuestions(tale.id, lang);
  const participants = getTaleParticipants(tale.id);
  const exactChildGuest = getTaleChildGuest(tale.id);
  const { isSupported, isSpeaking, speak, stop } = useSpeechReader(lang, tale.id);

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stop();
    } else {
      speak([tale.title[lang], ...tale.summaryParagraphs[lang]]);
    }
  };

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
              : lang === 'iu'
                ? 'ᓯᐅᕕ ᐱᓗ (ᓯᐅᕙᑦ ᐅᒃᐱᒃ)'
                : lang === 'ko'
                  ? '실비 벨로 (부엉이 실베트)'
                  : lang === 'uk'
                    ? 'Сільві Белло (Сова Сільветта)'
                    : tale.authors.host;

  const localizedChildGuest =
    exactChildGuest ??
    (tale.authors.childGuest === 'Enfant invité·e de la série Festilou'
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
                : lang === 'iu'
                  ? 'ᓄᑕᕋᖅ ᖃᐃᖁᔭᐅᔪᖅ (Festilou)'
                  : lang === 'ko'
                    ? '초대 어린이 (Festilou 시리즈)'
                    : lang === 'uk'
                      ? 'Запрошена дитина (серія Festilou)'
                      : tale.authors.childGuest
      : tale.authors.childGuest);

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

      {/* Editorial Tale Header: Metadata, Title, Storyteller & Small Wisdom above the Illustration */}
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

        {/* Sylvette's Small Wisdom Reflection directly beneath the title */}
        <aside className="mt-6 py-5 border-y border-stone-300/80">
          <div className="flex items-start gap-4">
            <OwlEmblem className="w-14 h-14 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-stone-500">
                {UI_COPY.detail.wisdomHeading[lang]} · {tale.wisdomTheme[lang]}
              </p>
              <p className="mt-1.5 font-serif italic text-lg sm:text-xl leading-relaxed text-[#1C1917]">
                {lang === 'de'
                  ? `„${tale.wisdomQuestion[lang]}“`
                  : lang === 'en' || lang === 'pt' || lang === 'iu' || lang === 'ko'
                    ? `“${tale.wisdomQuestion[lang]}”`
                    : lang === 'ar' || lang === 'uk'
                      ? `«${tale.wisdomQuestion[lang]}»`
                      : `« ${tale.wisdomQuestion[lang]} »`}
              </p>
            </div>
          </div>
        </aside>
      </header>

      {/* Main Spread: Illustration Plate + Summary on Left, Listening & Credits on Right */}
      <div className="mt-7 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Primary Column: Framed Illustration Plate followed directly by Summary */}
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
          <section
            aria-label={UI_COPY.detail.summaryHeading[lang]}
            className="mt-6 sm:mt-8 max-w-prose"
          >
            {isSupported && (
              <div className="mb-5">
                <button
                  type="button"
                  onClick={handleToggleSpeech}
                  aria-pressed={isSpeaking}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                    isSpeaking
                      ? 'border-[#1E3A5F] bg-[#1E3A5F] text-white hover:bg-[#152A47]'
                      : 'border-stone-300 bg-[#EFECE4]/80 text-[#1C1917] hover:bg-[#EFECE4] hover:border-[#1E3A5F]/40'
                  }`}
                >
                  {isSpeaking ? (
                    <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-[#1E3A5F]" aria-hidden="true" />
                  )}
                  <span>
                    {isSpeaking
                      ? STORYBOOK_UI.stopReadingBtn[lang]
                      : STORYBOOK_UI.listenPageBtn[lang]}
                  </span>
                </button>
              </div>
            )}

            <div className="space-y-5 text-base leading-[1.8] text-[#292524]">
              {tale.summaryParagraphs[lang].map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0 && lang !== 'ar' && lang !== 'iu' && lang !== 'ko'
                      ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:text-[#1E3A5F] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          {/* Group Discussion Questions for Children Aged 4–8 */}
          {discussionQuestions && (
            <section
              aria-labelledby="discussion-heading"
              className="mt-10 pt-8 border-t border-stone-200/90 max-w-prose"
            >
              <div className="flex items-center gap-2 text-[#1C1917]">
                <MessageCircle className="w-4 h-4 text-[#1E3A5F] shrink-0" aria-hidden="true" />
                <h2 id="discussion-heading" className="font-serif text-xl sm:text-2xl font-medium">
                  {DISCUSSION_UI.heading[lang]}
                </h2>
              </div>
              <p className="mt-1 text-xs sm:text-[13px] text-stone-500">
                {DISCUSSION_UI.subtitle[lang]}
              </p>

              <ol className="mt-5 space-y-4">
                {discussionQuestions.map((question, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 bg-[#EFECE4]/65 border border-stone-200/80 rounded-xl px-4 py-3.5"
                  >
                    <span className="font-serif text-base font-semibold tabular-nums text-[#1E3A5F] shrink-0 pt-0.5">
                      {idx + 1}.
                    </span>
                    <p className="text-[15px] sm:text-base leading-relaxed text-[#292524]">
                      {question}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          )}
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

      {/* Participating Artists Studio Portraits */}
      {participants.length > 0 && (
        <section
          aria-labelledby="participants-heading"
          className="mt-14 pt-10 border-t border-stone-200/80"
        >
          <div className="max-w-2xl">
            <h2
              id="participants-heading"
              className="font-serif text-2xl sm:text-[1.75rem] font-medium tracking-tight text-[#1C1917]"
            >
              {PARTICIPANTS_UI.heading[lang]}
            </h2>
            <p className="mt-1.5 text-xs sm:text-[13px] text-stone-500">
              {PARTICIPANTS_UI.subtitle[lang]}
            </p>
          </div>

          <div
            className={`mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 ${
              participants.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2 max-w-3xl'
            }`}
          >
            {participants.map((participant) => (
              <figure
                key={`${tale.id}-${participant.name}`}
                tabIndex={0}
                title={`${participant.name} — ${participant.copyright}`}
                className="group relative bg-[#EFECE4] border border-stone-200/90 rounded-xl p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg bg-[#E6E0D3]">
                  <SafeImage
                    src={participant.photoUrl}
                    alt={`${participant.name} (${PARTICIPANTS_UI.roles[participant.role][lang]}) — ${participant.copyright}`}
                    fallbackTitle={participant.name}
                    className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03] group-focus-within:scale-[1.03]"
                  />

                  {/* Hover & Focus Overlay with Participant Name and Photo Copyright */}
                  <figcaption className="pointer-events-none absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-[#1C1917]/90 via-[#1C1917]/45 to-transparent opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 group-focus:opacity-100 transition-opacity duration-200">
                    <span className="text-[11px] font-medium text-stone-300">
                      {PARTICIPANTS_UI.roles[participant.role][lang]}
                    </span>
                    <span className="mt-0.5 font-serif text-lg font-medium leading-snug text-white">
                      {participant.name}
                    </span>
                    <span className="mt-1 text-xs text-stone-200/95">
                      {participant.location} · {participant.copyright}
                    </span>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Fluid Previous / Next Tale Navigation */}
      <nav
        aria-label="Tales pagination"
        className="mt-14 pt-8 border-t border-stone-200/80 grid grid-cols-1 sm:grid-cols-2 gap-6"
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
