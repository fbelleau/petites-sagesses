import { WORLD_MAP_UI } from '../data/taleOriginsMap';
import { Language, UI_COPY } from '../data/tales';
import { LanguageDropdown } from './LanguageDropdown';

interface HeaderProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  activeView: 'home' | 'detail';
  onGoHome: (sectionId?: string) => void;
}

export function Header({ lang, onLanguageChange, activeView, onGoHome }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#F9F7F2]/95 backdrop-blur-sm border-b border-stone-200/80">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onGoHome()}
          className="font-serif text-xl sm:text-[1.35rem] font-medium tracking-tight text-[#1C1917] hover:text-[#1E3A5F] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F] rounded-sm"
        >
          {UI_COPY.siteTitle[lang]}
        </button>

        {/* Zone 2: Concise single-line text navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          <button
            type="button"
            onClick={() => onGoHome('mission')}
            className="hover:text-[#1C1917] hover:underline underline-offset-4 decoration-stone-400 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F] rounded-sm"
          >
            {UI_COPY.nav.mission[lang]}
          </button>
          <button
            type="button"
            onClick={() => onGoHome('carte')}
            className="hover:text-[#1C1917] hover:underline underline-offset-4 decoration-stone-400 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F] rounded-sm"
          >
            {WORLD_MAP_UI.navLabel[lang]}
          </button>
          <button
            type="button"
            onClick={() => onGoHome('contes')}
            className={`hover:text-[#1C1917] hover:underline underline-offset-4 decoration-stone-400 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F] rounded-sm ${
              activeView === 'detail' ? 'text-[#1E3A5F]' : ''
            }`}
          >
            {UI_COPY.nav.tales[lang]}
          </button>
          <button
            type="button"
            onClick={() => onGoHome('equipe')}
            className="hover:text-[#1C1917] hover:underline underline-offset-4 decoration-stone-400 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F] rounded-sm"
          >
            {UI_COPY.nav.team[lang]}
          </button>
          <a
            href="https://berceursdutemps.ca/petites-sagesses/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1C1917] hover:underline underline-offset-4 decoration-stone-400 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F] rounded-sm"
          >
            {UI_COPY.nav.officialSite[lang]}
          </a>
        </nav>

        {/* Zone 3: Single primary control — language dropdown */}
        <LanguageDropdown
          lang={lang}
          onLanguageChange={onLanguageChange}
          direction="down"
          align="right"
          variant="header"
        />
      </div>
    </header>
  );
}
