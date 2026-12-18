import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CornerUpLeft, Square, Volume2 } from 'lucide-react';
import { IllustratedStory, STORYBOOK_UI } from '../data/illustratedStories';
import { Language, Tale } from '../data/tales';
import { useSpeechReader } from '../hooks/useSpeechReader';
import { SafeImage } from './SafeImage';
import { StoryPlateIllustration } from './StoryPlateIllustration';
import { TaleCoverArtwork } from './TaleCoverArtwork';

interface IllustratedStoryViewProps {
  tale: Tale;
  story: IllustratedStory;
  lang: Language;
  onReturnToTale: () => void;
}

export function IllustratedStoryView({
  tale,
  story,
  lang,
  onReturnToTale,
}: IllustratedStoryViewProps) {
  const [pageIndex, setPageIndex] = useState(0);
  const [isAutoAdvancing, setIsAutoAdvancing] = useState(false);
  const pendingAutoReadRef = useRef(false);
  const advanceTimerRef = useRef<number | null>(null);

  const totalPages = story.pages.length;
  const currentPage = story.pages[pageIndex] ?? story.pages[0];

  const isFirstPage = pageIndex === 0;
  const isLastPage = pageIndex === totalPages - 1;
  const { isSupported, isSpeaking, speak, stop } = useSpeechReader(
    lang,
    `${tale.id}-${pageIndex}`,
  );

  const isReadingActive = isSpeaking || isAutoAdvancing;

  const clearAutoAdvance = useCallback(() => {
    pendingAutoReadRef.current = false;
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    setIsAutoAdvancing(false);
  }, []);

  const readCurrentPage = useCallback(() => {
    const page = story.pages[pageIndex] ?? story.pages[0];
    speak(page.paragraphs[lang], () => {
      if (pageIndex < totalPages - 1) {
        setIsAutoAdvancing(true);
        advanceTimerRef.current = window.setTimeout(() => {
          advanceTimerRef.current = null;
          pendingAutoReadRef.current = true;
          setPageIndex((prev) => Math.min(totalPages - 1, prev + 1));
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 450);
      } else {
        setIsAutoAdvancing(true);
        advanceTimerRef.current = window.setTimeout(() => {
          advanceTimerRef.current = null;
          setIsAutoAdvancing(false);
          onReturnToTale();
        }, 600);
      }
    });
  }, [lang, onReturnToTale, pageIndex, speak, story.pages, totalPages]);

  // Cancel any pending auto-advance when language or tale changes, or on unmount
  useEffect(() => {
    clearAutoAdvance();
    return () => {
      clearAutoAdvance();
    };
  }, [lang, tale.id, clearAutoAdvance]);

  // Automatically start reading the newly turned page when advancing via auto-read
  useEffect(() => {
    if (!pendingAutoReadRef.current) return;
    pendingAutoReadRef.current = false;
    setIsAutoAdvancing(false);
    readCurrentPage();
  }, [pageIndex, readCurrentPage]);

  const handleToggleSpeech = () => {
    if (isReadingActive) {
      clearAutoAdvance();
      stop();
    } else {
      readCurrentPage();
    }
  };

  const goPrevious = () => {
    clearAutoAdvance();
    setPageIndex((prev) => Math.max(0, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goNext = () => {
    clearAutoAdvance();
    setPageIndex((prev) => Math.min(totalPages - 1, prev + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReturn = () => {
    clearAutoAdvance();
    stop();
    onReturnToTale();
  };

  useEffect(() => {
    const isRtl = lang === 'ar';
    const prevKey = isRtl ? 'ArrowRight' : 'ArrowLeft';
    const nextKey = isRtl ? 'ArrowLeft' : 'ArrowRight';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === prevKey && pageIndex > 0) {
        event.preventDefault();
        clearAutoAdvance();
        setPageIndex((prev) => Math.max(0, prev - 1));
      } else if (event.key === nextKey && pageIndex < totalPages - 1) {
        event.preventDefault();
        clearAutoAdvance();
        setPageIndex((prev) => Math.min(totalPages - 1, prev + 1));
      } else if (event.key === 'Escape') {
        event.preventDefault();
        clearAutoAdvance();
        stop();
        onReturnToTale();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lang, pageIndex, totalPages, onReturnToTale, clearAutoAdvance, stop]);

  return (
    <section
      aria-label={tale.title[lang]}
      className="editorial-fade flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8 py-6 sm:py-10 flex flex-col gap-8 sm:gap-10"
    >
      {/* Top 3 Buttons Only: Précédent, Retour, Suivant */}
      <nav
        aria-label="Storybook navigation"
        className="pb-6 border-b border-stone-200/90 flex flex-wrap items-center justify-between gap-4"
      >
        <button
          type="button"
          onClick={goPrevious}
          disabled={isFirstPage}
          className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
            isFirstPage
              ? 'border-stone-200 bg-stone-100/60 text-stone-400 cursor-not-allowed'
              : 'border-stone-300 bg-[#F9F7F2] text-[#1C1917] hover:bg-[#EFECE4] cursor-pointer'
          }`}
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          <span>{STORYBOOK_UI.previousBtn[lang]}</span>
        </button>

        <button
          type="button"
          onClick={handleReturn}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-lg border border-stone-300 bg-[#EFECE4]/70 hover:bg-[#EFECE4] text-[#1C1917] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
        >
          <CornerUpLeft className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
          <span>{STORYBOOK_UI.returnBtn[lang]}</span>
        </button>

        <button
          type="button"
          onClick={goNext}
          disabled={isLastPage}
          className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
            isLastPage
              ? 'border border-stone-200 bg-stone-100/60 text-stone-400 cursor-not-allowed'
              : 'bg-[#1E3A5F] hover:bg-[#152A47] text-white cursor-pointer'
          }`}
        >
          <span>{STORYBOOK_UI.nextBtn[lang]}</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
        </button>
      </nav>

      {/* Pure Storybook Spread: Illustration + Section Title + Narrative Text */}
      <div
        key={currentPage.pageNumber}
        className="editorial-fade flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
      >
        <div className="lg:col-span-7">
          <div className="bg-[#EFECE4] border border-stone-200/90 rounded-xl p-3 sm:p-5">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#E6E0D3]">
              {currentPage.image ? (
                <SafeImage
                  src={currentPage.image}
                  alt={currentPage.imageAlt[lang]}
                  fallbackTitle={currentPage.chapterTitle[lang]}
                  className="w-full h-full object-cover"
                />
              ) : currentPage.coverPlate ? (
                <TaleCoverArtwork
                  plateId={currentPage.coverPlate}
                  alt={currentPage.imageAlt[lang]}
                  className="w-full h-full object-cover"
                />
              ) : currentPage.customPlate ? (
                <StoryPlateIllustration
                  plateId={currentPage.customPlate}
                  alt={currentPage.imageAlt[lang]}
                  className="w-full h-full object-cover"
                />
              ) : null}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <h1 className="font-serif text-3xl sm:text-4xl leading-snug font-medium text-[#1C1917]">
            {currentPage.chapterTitle[lang]}
          </h1>

          {isSupported && (
            <div className="mt-4">
              <button
                type="button"
                onClick={handleToggleSpeech}
                aria-pressed={isReadingActive}
                className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                  isReadingActive
                    ? 'border-[#1E3A5F] bg-[#1E3A5F] text-white hover:bg-[#152A47]'
                    : 'border-stone-300 bg-[#EFECE4]/80 text-[#1C1917] hover:bg-[#EFECE4] hover:border-[#1E3A5F]/40'
                }`}
              >
                {isReadingActive ? (
                  <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-4 h-4 text-[#1E3A5F]" aria-hidden="true" />
                )}
                <span>
                  {isReadingActive
                    ? STORYBOOK_UI.stopReadingBtn[lang]
                    : STORYBOOK_UI.listenPageBtn[lang]}
                </span>
              </button>
            </div>
          )}

          <div className="mt-6 space-y-5 text-base sm:text-[17px] leading-[1.8] text-[#292524]">
            {currentPage.paragraphs[lang].map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0 && lang !== 'ar' && lang !== 'iu' && lang !== 'ko'
                    ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:text-[#1E3A5F] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85]'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
