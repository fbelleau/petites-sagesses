import { ExternalLink } from 'lucide-react';
import { Language, UI_COPY } from '../data/tales';
import { LanguageDropdown } from './LanguageDropdown';

interface FooterProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onGoHome: (sectionId?: string) => void;
}

export function Footer({ lang, onLanguageChange, onGoHome }: FooterProps) {
  return (
    <footer className="border-t border-stone-200/90 bg-[#F9F7F2]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="max-w-md">
            <button
              type="button"
              onClick={() => onGoHome()}
              className="font-serif text-xl font-medium text-[#1C1917] hover:text-[#1E3A5F] transition-colors cursor-pointer"
            >
              {UI_COPY.siteTitle[lang]}
            </button>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              {UI_COPY.footer.tagline[lang]}
            </p>
            <p className="mt-2 text-xs text-stone-500">
              {UI_COPY.footer.prototypeNote[lang]}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10 text-sm">
            <div className="flex flex-col gap-2.5">
              <a
                href="https://berceursdutemps.ca/petites-sagesses/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-stone-700 hover:text-[#1E3A5F] hover:underline underline-offset-4 transition-colors"
              >
                <span>{UI_COPY.footer.officialPage[lang]}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>
              <a
                href="https://linktr.ee/petites.sagesses"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-stone-700 hover:text-[#1E3A5F] hover:underline underline-offset-4 transition-colors"
              >
                <span>{UI_COPY.footer.allPlatforms[lang]}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>
            </div>

            <LanguageDropdown
              lang={lang}
              onLanguageChange={onLanguageChange}
              direction="up"
              align="right"
              variant="footer"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
