import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { LANGUAGE_LABELS, Language, UI_COPY } from '../data/tales';

const LANGUAGES: Language[] = ['fr', 'en', 'es', 'de', 'pt', 'ar', 'iu', 'ko', 'uk'];

interface LanguageDropdownProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  direction?: 'down' | 'up';
  align?: 'right' | 'left';
  variant?: 'header' | 'footer';
}

export function LanguageDropdown({
  lang,
  onLanguageChange,
  direction = 'down',
  align = 'right',
  variant = 'header',
}: LanguageDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelect = (code: Language) => {
    onLanguageChange(code);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const activeLanguage = LANGUAGE_LABELS[lang];

  return (
    <div ref={containerRef} className="relative inline-block shrink-0">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={UI_COPY.nav.languageAriaLabel[lang]}
        className={`inline-flex items-center gap-2 rounded-lg border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
          variant === 'header'
            ? 'px-3 py-1.5 bg-[#EFECE4] hover:bg-[#E7E2D6] border-stone-200/90 text-xs sm:text-[13px] font-medium text-[#1C1917]'
            : 'px-3 py-1.5 bg-[#EFECE4]/70 hover:bg-[#EFECE4] border-stone-200/90 text-xs font-medium text-stone-700 hover:text-[#1C1917]'
        }`}
      >
        <Globe className="w-3.5 h-3.5 text-[#1E3A5F] shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{activeLanguage.name}</span>
        <span className="sm:hidden font-semibold tracking-wide">
          {activeLanguage.code}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-stone-500 transition-transform duration-150 shrink-0 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={UI_COPY.nav.languageAriaLabel[lang]}
          className={`absolute z-40 min-w-[10.5rem] rounded-xl border border-stone-200/95 bg-[#F9F7F2] p-1.5 shadow-lg shadow-stone-900/10 ${
            direction === 'up' ? 'bottom-full mb-2' : 'top-full mt-2'
          } ${align === 'left' ? 'start-0' : 'end-0'}`}
        >
          {LANGUAGES.map((code) => {
            const item = LANGUAGE_LABELS[code];
            const isSelected = lang === code;

            return (
              <li key={code} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => handleSelect(code)}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-start text-xs sm:text-[13px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1E3A5F] ${
                    isSelected
                      ? 'bg-[#1E3A5F] text-white font-medium'
                      : 'text-[#1C1917] hover:bg-[#EFECE4]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`text-[11px] font-semibold tracking-wider uppercase w-5 ${
                        isSelected ? 'text-stone-200' : 'text-stone-500'
                      }`}
                    >
                      {item.code}
                    </span>
                    <span>{item.name}</span>
                  </span>
                  {isSelected && (
                    <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
