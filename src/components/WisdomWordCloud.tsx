import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import {
  TALE_KEYWORDS,
  WORD_CLOUD_UI,
  normalizeSearchText,
} from '../data/taleKeywords';
import type { Language } from '../data/tales';

interface WisdomWordCloudProps {
  lang: Language;
  selectedKeyword: string | null;
  onSelectKeyword: (keyword: string | null) => void;
}

interface CloudWord {
  label: string;
  normalized: string;
  count: number;
  toneClass: string;
  sizeClass: string;
  serif: boolean;
  italic: boolean;
  offsetClass: string;
}

/** Deterministic PRNG seeded fresh on every page open */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Curated archival ink tones — all WCAG AA (>= 4.5:1) on warm linen surface */
const ARCHIVAL_TONES = [
  'text-[#1E3A5F]', // Deep lapis
  'text-[#1C1917]', // Antique charcoal
  'text-[#78350F]', // Warm bronze
  'text-[#14532D]', // Forest ink
  'text-[#9A3412]', // Muted terracotta
  'text-[#44403C]', // Warm stone ink
] as const;

const OFFSET_CLASSES = [
  'translate-y-0',
  '-translate-y-0.5',
  'translate-y-0.5',
  '-translate-y-1',
  'translate-y-1',
] as const;

export function WisdomWordCloud({
  lang,
  selectedKeyword,
  onSelectKeyword,
}: WisdomWordCloudProps) {
  // Fresh random seed every time the page/component opens so the cloud layout differs on every visit
  const [layoutSeed] = useState<number>(() =>
    Math.floor(Math.random() * 0xffffffff),
  );

  const cloudWords = useMemo<CloudWord[]>(() => {
    const counts = new Map<string, { label: string; count: number }>();

    Object.values(TALE_KEYWORDS).forEach((entry) => {
      const pair = entry[lang];
      if (!pair) return;
      pair.forEach((word) => {
        const cleaned = word.trim();
        if (!cleaned) return;
        const norm = normalizeSearchText(cleaned);
        const existing = counts.get(norm);
        if (existing) {
          existing.count += 1;
        } else {
          counts.set(norm, { label: cleaned, count: 1 });
        }
      });
    });

    const entries = Array.from(counts.entries()).map(([normalized, data]) => ({
      normalized,
      label: data.label,
      count: data.count,
    }));

    const rand = mulberry32(layoutSeed);

    // Fisher-Yates shuffle with the per-load seed
    for (let i = entries.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1));
      [entries[i], entries[j]] = [entries[j], entries[i]];
    }

    const maxCount = Math.max(1, ...entries.map((e) => e.count));

    return entries.map((entry) => {
      const weightRatio = entry.count / maxCount;
      const jitter = rand();

      let sizeClass: string;
      if (entry.count >= 4 || weightRatio >= 0.85) {
        sizeClass = 'text-2xl sm:text-[2rem] leading-tight font-semibold';
      } else if (entry.count === 3 || weightRatio >= 0.6) {
        sizeClass = 'text-xl sm:text-[1.6rem] leading-tight font-medium';
      } else if (entry.count === 2) {
        sizeClass =
          jitter > 0.45
            ? 'text-lg sm:text-2xl leading-snug font-medium'
            : 'text-base sm:text-xl leading-snug font-medium';
      } else {
        sizeClass =
          jitter > 0.65
            ? 'text-base sm:text-lg leading-snug font-normal'
            : 'text-sm sm:text-base leading-snug font-normal';
      }

      const toneClass = ARCHIVAL_TONES[Math.floor(rand() * ARCHIVAL_TONES.length)];
      const serif = entry.count >= 2 ? rand() > 0.25 : rand() > 0.5;
      const italic = serif && lang !== 'ar' && lang !== 'iu' && lang !== 'ko' && rand() > 0.68;
      const offsetClass = OFFSET_CLASSES[Math.floor(rand() * OFFSET_CLASSES.length)];

      return {
        label: entry.label,
        normalized: entry.normalized,
        count: entry.count,
        toneClass,
        sizeClass,
        serif,
        italic,
        offsetClass,
      };
    });
  }, [lang, layoutSeed]);

  const selectedNorm = selectedKeyword ? normalizeSearchText(selectedKeyword) : null;

  return (
    <section
      id="themes"
      aria-labelledby="word-cloud-heading"
      className="border-t border-stone-200/80 bg-[#EFECE4]/45 py-12 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-stone-200/80">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-medium text-stone-500 tracking-wide mb-2">
              {WORD_CLOUD_UI.kicker[lang]}
            </p>
            <h2
              id="word-cloud-heading"
              className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#1C1917] text-balance"
            >
              {WORD_CLOUD_UI.heading[lang]}
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-stone-600">
              {WORD_CLOUD_UI.intro[lang]}
            </p>
          </div>

          {selectedKeyword && (
            <button
              type="button"
              onClick={() => onSelectKeyword(null)}
              className="inline-flex items-center gap-2 self-start md:self-end px-3.5 py-2 text-xs font-medium text-[#1E3A5F] bg-[#F9F7F2] hover:bg-white border border-stone-300/90 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
            >
              <span>
                {WORD_CLOUD_UI.clearFilterBtn[lang]} ({selectedKeyword})
              </span>
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Typographic Interactive Word Cloud */}
        <div
          role="group"
          aria-label={WORD_CLOUD_UI.heading[lang]}
          className="mt-8 sm:mt-10 px-2 sm:px-6 py-4 flex flex-wrap items-baseline justify-center gap-x-5 gap-y-2.5 sm:gap-x-7 sm:gap-y-3.5"
        >
          {cloudWords.map((word) => {
            const isSelected = selectedNorm === word.normalized;
            return (
              <button
                key={word.normalized}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  onSelectKeyword(isSelected ? null : word.label)
                }
                className={`inline-flex items-baseline gap-1 min-h-[40px] px-2.5 py-1 rounded-lg transition-[transform,opacity,background-color,color] duration-150 ease-out cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                  word.serif ? 'font-serif' : 'font-sans'
                } ${word.italic ? 'italic' : ''} ${word.sizeClass} ${
                  isSelected
                    ? 'bg-[#1E3A5F] text-white shadow-xs scale-[1.04]'
                    : `${word.toneClass} ${word.offsetClass} hover:scale-[1.07] hover:text-[#1E3A5F] hover:underline underline-offset-4 decoration-[#1E3A5F]/40 ${
                        selectedNorm ? 'opacity-55 hover:opacity-100' : 'opacity-95 hover:opacity-100'
                      }`
                }`}
              >
                <span>{word.label}</span>
                {word.count > 1 && (
                  <sup
                    className={`text-[10px] sm:text-[11px] font-sans not-italic font-medium tabular-nums ${
                      isSelected ? 'text-white/80' : 'text-stone-400'
                    }`}
                  >
                    {word.count}
                  </sup>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
