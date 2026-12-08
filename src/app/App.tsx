import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PersistentAudioPlayer } from '@/components/PersistentAudioPlayer';
import i18n from '@/locales/i18n';
import { AtlasLayout } from '@/layouts/AtlasLayout';
import { useAtlasStore } from '@/stores/useAtlasStore';

const MapBookReader = lazy(() =>
  import('@/features/map-book/MapBookReader').then((m) => ({ default: m.MapBookReader })),
);

const DigitalMuseumPage = lazy(() =>
  import('@/features/museum/DigitalMuseumPage').then((m) => ({ default: m.DigitalMuseumPage })),
);

const GlossaryPage = lazy(() =>
  import('@/features/glossary/GlossaryPage').then((m) => ({ default: m.GlossaryPage })),
);

const AudioEncyclopediaPage = lazy(() =>
  import('@/features/audio/AudioEncyclopediaPage').then((m) => ({
    default: m.AudioEncyclopediaPage,
  })),
);

const DigitalLibraryPage = lazy(() =>
  import('@/features/library/DigitalLibraryPage').then((m) => ({
    default: m.DigitalLibraryPage,
  })),
);

const DigitalBookReaderPage = lazy(() =>
  import('@/features/library/DigitalBookReaderPage').then((m) => ({
    default: m.DigitalBookReaderPage,
  })),
);

function ThemeAndLocaleSync() {
  const language = useAtlasStore((s) => s.language);
  const theme = useAtlasStore((s) => s.theme);
  const setResolvedTheme = useAtlasStore((s) => s.setResolvedTheme);

  // Sync i18next and document <html lang>
  useEffect(() => {
    void i18n.changeLanguage(language);
    document.documentElement.lang = language;
  }, [language]);

  // Sync light / dark / system theme class on <html>
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const resolved = theme === 'system' ? (mq.matches ? 'dark' : 'light') : theme;
      document.documentElement.classList.toggle('dark', resolved === 'dark');
      setResolvedTheme(resolved);
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [theme, setResolvedTheme]);

  return null;
}

const PageLoader = ({ label }: { label: string }) => (
  <div className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] text-sm text-[var(--text-muted)]">
    {label}
  </div>
);

export function App() {
  return (
    <BrowserRouter>
      <ThemeAndLocaleSync />
      <Routes>
        <Route path="/" element={<AtlasLayout />} />
        <Route path="/geography" element={<AtlasLayout />} />
        <Route path="/history" element={<AtlasLayout />} />
        <Route path="/province/:id" element={<AtlasLayout />} />
        <Route path="/landmark/:id" element={<AtlasLayout />} />
        <Route path="/stories" element={<AtlasLayout />} />
        <Route path="/stories/:id" element={<AtlasLayout />} />
        <Route path="/journeys" element={<AtlasLayout />} />
        <Route path="/tours" element={<AtlasLayout />} />
        <Route path="/discover" element={<AtlasLayout />} />
        <Route path="/learn" element={<AtlasLayout />} />
        <Route path="/quiz" element={<AtlasLayout />} />
        <Route path="/compare" element={<AtlasLayout />} />
        <Route path="/timeline" element={<AtlasLayout />} />
        <Route path="/layers" element={<AtlasLayout />} />
        <Route path="/tools" element={<AtlasLayout />} />
        <Route path="/collections" element={<AtlasLayout />} />
        <Route
          path="/museum"
          element={
            <Suspense fallback={<PageLoader label="Opening Digital Heritage Museum…" />}>
              <DigitalMuseumPage />
            </Suspense>
          }
        />
        <Route
          path="/museum/:id"
          element={
            <Suspense fallback={<PageLoader label="Opening Digital Heritage Museum…" />}>
              <DigitalMuseumPage />
            </Suspense>
          }
        />
        <Route
          path="/glossary"
          element={
            <Suspense fallback={<PageLoader label="Opening Cultural & Geographic Glossary…" />}>
              <GlossaryPage />
            </Suspense>
          }
        />
        <Route
          path="/listen"
          element={
            <Suspense fallback={<PageLoader label="Opening Cambodia Audiobook Library…" />}>
              <AudioEncyclopediaPage />
            </Suspense>
          }
        />
        <Route
          path="/library"
          element={
            <Suspense fallback={<PageLoader label="Opening Khmer Digital Library…" />}>
              <DigitalLibraryPage />
            </Suspense>
          }
        />
        <Route
          path="/library/:bookId"
          element={
            <Suspense fallback={<PageLoader label="Opening Digital Book…" />}>
              <DigitalBookReaderPage />
            </Suspense>
          }
        />
        <Route
          path="/library/:bookId/:chapterId"
          element={
            <Suspense fallback={<PageLoader label="Opening Digital Book Chapter…" />}>
              <DigitalBookReaderPage />
            </Suspense>
          }
        />
        <Route
          path="/book/province/:id"
          element={
            <Suspense fallback={<PageLoader label="Opening Khmer Map Book…" />}>
              <MapBookReader mode="province" />
            </Suspense>
          }
        />
        <Route
          path="/book/landmark/:id"
          element={
            <Suspense fallback={<PageLoader label="Opening Khmer Map Book…" />}>
              <MapBookReader mode="landmark" />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <PersistentAudioPlayer />
    </BrowserRouter>
  );
}
export default App;
