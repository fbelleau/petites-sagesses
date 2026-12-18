import { useCallback, useEffect, useRef, useState } from 'react';
import type { Language } from '../data/tales';

const LANG_LOCALES: Record<Language, string[]> = {
  fr: ['fr-CA', 'fr-FR', 'fr'],
  en: ['en-CA', 'en-US', 'en-GB', 'en'],
  es: ['es-ES', 'es-MX', 'es-419', 'es'],
  de: ['de-DE', 'de-AT', 'de-CH', 'de'],
  pt: ['pt-BR', 'pt-PT', 'pt'],
  ar: ['ar-SA', 'ar-EG', 'ar'],
  iu: ['iu-Cans-CA', 'iu-CA', 'iu'],
  ko: ['ko-KR', 'ko'],
  uk: ['uk-UA', 'uk'],
};

function pickVoice(voices: SpeechSynthesisVoice[], lang: Language): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const preferred = LANG_LOCALES[lang];
  for (const tag of preferred) {
    const normalized = tag.toLowerCase();
    const exact = voices.find((v) => v.lang.toLowerCase() === normalized);
    if (exact) return exact;
    const prefix = voices.find((v) => v.lang.toLowerCase().startsWith(`${normalized}-`));
    if (prefix) return prefix;
  }
  const base = lang.toLowerCase();
  return voices.find((v) => v.lang.toLowerCase().startsWith(base)) ?? null;
}

/**
 * Splits story paragraphs into natural sentence-sized chunks so Chromium browsers
 * never truncate long utterances mid-paragraph and pauses sound natural.
 */
function splitIntoChunks(parts: string[]): string[] {
  const chunks: string[] = [];
  for (const raw of parts) {
    const cleaned = raw.replace(/\s+/g, ' ').trim();
    if (!cleaned) continue;
    if (cleaned.length <= 220) {
      chunks.push(cleaned);
      continue;
    }
    const sentences = cleaned.match(/[^.!?؟…]+[.!?؟…]*/g);
    if (!sentences) {
      chunks.push(cleaned);
      continue;
    }
    let buffer = '';
    for (const sentence of sentences) {
      const trimmed = sentence.trim();
      if (!trimmed) continue;
      if (buffer && buffer.length + 1 + trimmed.length > 220) {
        chunks.push(buffer);
        buffer = trimmed;
      } else {
        buffer = buffer ? `${buffer} ${trimmed}` : trimmed;
      }
    }
    if (buffer) chunks.push(buffer);
  }
  return chunks;
}

export function useSpeechReader(lang: Language, resetKey: string | number) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSupported] = useState(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window,
  );
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const sessionIdRef = useRef(0);

  useEffect(() => {
    if (!isSupported) return;
    const synth = window.speechSynthesis;
    const loadVoices = () => {
      voicesRef.current = synth.getVoices();
    };
    loadVoices();
    synth.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      synth.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, [isSupported]);

  const stop = useCallback(() => {
    sessionIdRef.current += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  // Automatically stop speech whenever page, tale, or language changes, or on unmount
  useEffect(() => {
    stop();
    return () => {
      stop();
    };
  }, [lang, resetKey, stop]);

  const speak = useCallback(
    (textParts: string[], onComplete?: () => void) => {
      if (!isSupported) return;
      const synth = window.speechSynthesis;
      const chunks = splitIntoChunks(textParts);
      if (!chunks.length) {
        onComplete?.();
        return;
      }

      sessionIdRef.current += 1;
      const currentSession = sessionIdRef.current;

      synth.cancel();
      const voices = voicesRef.current.length ? voicesRef.current : synth.getVoices();
      const voice = pickVoice(voices, lang);
      const fallbackLang = LANG_LOCALES[lang][0];

      setIsSpeaking(true);

      const speakNext = (index: number) => {
        if (sessionIdRef.current !== currentSession) return;
        if (index >= chunks.length) {
          setIsSpeaking(false);
          onComplete?.();
          return;
        }

        const utterance = new SpeechSynthesisUtterance(chunks[index]);
        utterance.lang = voice?.lang || fallbackLang;
        if (voice) utterance.voice = voice;
        utterance.rate = 0.94;
        utterance.pitch = 1;

        utterance.onend = () => {
          if (sessionIdRef.current !== currentSession) return;
          speakNext(index + 1);
        };
        utterance.onerror = () => {
          if (sessionIdRef.current !== currentSession) return;
          setIsSpeaking(false);
        };

        synth.speak(utterance);
      };

      speakNext(0);
    },
    [isSupported, lang],
  );

  return {
    isSupported,
    isSpeaking,
    speak,
    stop,
  };
}
