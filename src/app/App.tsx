import { lazy, Suspense, useEffect, type ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { PersistentAudioPlayer } from '@/components/PersistentAudioPlayer';
import i18n from '@/locales/i18n';
import { useAtlasStore } from '@/stores/useAtlasStore';

const AtlasLayout = lazy(() =>
  import('@/layouts/AtlasLayout').then((m) => ({ default: m.AtlasLayout })),
);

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
  <div
    role="status"
    aria-live="polite"
    className="flex min-h-dvh items-center justify-center bg-[var(--bg-canvas)] text-sm text-[var(--text-muted)]"
  >
    {label}
  </div>
);

function LazyRoute({ label, children }: { label: string; children: ReactNode }) {
  return (
    <ErrorBoundary>
      <Suspense fallback={<PageLoader label={label} />}>{children}</Suspense>
    </ErrorBoundary>
  );
}

const atlasElement = (
  <LazyRoute label="Opening Khmer Map Book Atlas…">
    <AtlasLayout />
  </LazyRoute>
);

export function App() {
  return (
    <BrowserRouter>
      <ThemeAndLocaleSync />
      <Routes>
        <Route path="/" element={atlasElement} />
        <Route path="/geography" element={atlasElement} />
        <Route path="/history" element={atlasElement} />
        <Route path="/province/:id" element={atlasElement} />
        <Route path="/landmark/:id" element={atlasElement} />
        <Route path="/stories" element={atlasElement} />
        <Route path="/stories/:id" element={atlasElement} />
        <Route path="/journeys" element={atlasElement} />
        <Route path="/tours" element={atlasElement} />
        <Route path="/discover" element={atlasElement} />
        <Route path="/learn" element={atlasElement} />
        <Route path="/quiz" element={atlasElement} />
        <Route path="/compare" element={atlasElement} />
        <Route path="/timeline" element={atlasElement} />
        <Route path="/layers" element={atlasElement} />
        <Route path="/tools" element={atlasElement} />
        <Route path="/collections" element={atlasElement} />
        <Route
          path="/museum"
          element={
            <LazyRoute label="Opening Digital Heritage Museum…">
              <DigitalMuseumPage />
            </LazyRoute>
          }
        />
        <Route
          path="/museum/:id"
          element={
            <LazyRoute label="Opening Digital Heritage Museum…">
              <DigitalMuseumPage />
            </LazyRoute>
          }
        />
        <Route
          path="/glossary"
          element={
            <LazyRoute label="Opening Cultural & Geographic Glossary…">
              <GlossaryPage />
            </LazyRoute>
          }
        />
        <Route
          path="/listen"
          element={
            <LazyRoute label="Opening Cambodia Audiobook Library…">
              <AudioEncyclopediaPage />
            </LazyRoute>
          }
        />
        <Route
          path="/library"
          element={
            <LazyRoute label="Opening Khmer Digital Library…">
              <DigitalLibraryPage />
            </LazyRoute>
          }
        />
        <Route
          path="/library/:bookId"
          element={
            <LazyRoute label="Opening Digital Book…">
              <DigitalBookReaderPage />
            </LazyRoute>
          }
        />
        <Route
          path="/library/:bookId/:chapterId"
          element={
            <LazyRoute label="Opening Digital Book Chapter…">
              <DigitalBookReaderPage />
            </LazyRoute>
          }
        />
        <Route
          path="/book/province/:id"
          element={
            <LazyRoute label="Opening Khmer Map Book…">
              <MapBookReader mode="province" />
            </LazyRoute>
          }
        />
        <Route
          path="/book/landmark/:id"
          element={
            <LazyRoute label="Opening Khmer Map Book…">
              <MapBookReader mode="landmark" />
            </LazyRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <PersistentAudioPlayer />
    </BrowserRouter>
  );
}
export default App;
