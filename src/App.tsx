import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { IllustratedStoryView } from './components/IllustratedStoryView';
import { TaleDetailView } from './components/TaleDetailView';
import { getIllustratedStory, STORYBOOK_UI } from './data/illustratedStories';
import { Language, TALES, Tale, UI_COPY } from './data/tales';

interface RouteState {
  tale: Tale | null;
  illustrated: boolean;
}

function getRouteFromHash(): RouteState {
  if (typeof window === 'undefined') {
    return { tale: null, illustrated: false };
  }
  const illustratedMatch = window.location.hash.match(/^#\/conte\/([a-z0-9-]+)\/illustre$/);
  if (illustratedMatch) {
    const tale = TALES.find((t) => t.slug === illustratedMatch[1]) ?? null;
    if (tale && getIllustratedStory(tale.id)) {
      return { tale, illustrated: true };
    }
    return { tale, illustrated: false };
  }

  const taleMatch = window.location.hash.match(/^#\/conte\/([a-z0-9-]+)$/);
  if (taleMatch) {
    const tale = TALES.find((t) => t.slug === taleMatch[1]) ?? null;
    return { tale, illustrated: false };
  }

  return { tale: null, illustrated: false };
}

export default function App() {
  const [lang, setLang] = useState<Language>('fr');
  const [route, setRoute] = useState<RouteState>(() => getRouteFromHash());
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const { tale: selectedTale, illustrated: isIllustratedOpen } = route;
  const activeIllustratedStory =
    selectedTale && isIllustratedOpen ? getIllustratedStory(selectedTale.id) : null;

  // Keep <html lang>, <html dir>, and document title synchronized
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (selectedTale && activeIllustratedStory) {
      document.title = `${selectedTale.title[lang]} — ${STORYBOOK_UI.readIllustratedBtn[lang]}`;
    } else if (selectedTale) {
      document.title = `${selectedTale.title[lang]} — ${UI_COPY.siteTitle[lang]}`;
    } else {
      document.title = `${UI_COPY.siteTitle[lang]} — Berceurs du temps`;
    }
  }, [lang, selectedTale, activeIllustratedStory]);

  // Listen to browser Back/Forward navigation
  useEffect(() => {
    const syncFromUrl = () => {
      const next = getRouteFromHash();
      setRoute(next);
      if (next.tale) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  const handleSelectTale = useCallback((tale: Tale) => {
    setRoute({ tale, illustrated: false });
    const nextHash = `#/conte/${tale.slug}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenIllustrated = useCallback((tale: Tale) => {
    if (!getIllustratedStory(tale.id)) return;
    setRoute({ tale, illustrated: true });
    const nextHash = `#/conte/${tale.slug}/illustre`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoHome = useCallback((sectionId?: string) => {
    setRoute({ tale: null, illustrated: false });
    if (window.location.hash.startsWith('#/conte/')) {
      window.history.pushState(null, '', window.location.pathname);
    }
    if (sectionId) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const isReadingIllustrated = Boolean(selectedTale && activeIllustratedStory);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F7F2] text-[#1C1917]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {!isReadingIllustrated && (
        <Header
          lang={lang}
          onLanguageChange={setLang}
          activeView={selectedTale ? 'detail' : 'home'}
          onGoHome={handleGoHome}
        />
      )}

      <main className="flex-1 flex flex-col">
        {selectedTale && activeIllustratedStory ? (
          <IllustratedStoryView
            key={`illustrated-${selectedTale.id}`}
            tale={selectedTale}
            story={activeIllustratedStory}
            lang={lang}
            onReturnToTale={() => handleSelectTale(selectedTale)}
          />
        ) : selectedTale ? (
          <TaleDetailView
            key={selectedTale.id}
            tale={selectedTale}
            lang={lang}
            onBack={() => handleGoHome('contes')}
            onSelectTale={handleSelectTale}
            onOpenIllustrated={handleOpenIllustrated}
          />
        ) : (
          <HomeView lang={lang} onSelectTale={handleSelectTale} />
        )}
      </main>

      {!isReadingIllustrated && (
        <Footer
          lang={lang}
          onLanguageChange={setLang}
          onGoHome={handleGoHome}
        />
      )}
    </div>
  );
}
