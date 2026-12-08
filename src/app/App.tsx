import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import i18n from '@/locales/i18n';
import { AtlasLayout } from '@/layouts/AtlasLayout';
import { useAtlasStore } from '@/stores/useAtlasStore';

const MapBookReader = lazy(() =>
  import('@/features/map-book/MapBookReader').then((m) => ({ default: m.MapBookReader })),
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

export function App() {
  return (
    <BrowserRouter>
      <ThemeAndLocaleSync />
      <Routes>
        <Route path="/" element={<AtlasLayout />} />
        <Route path="/province/:id" element={<AtlasLayout />} />
        <Route path="/landmark/:id" element={<AtlasLayout />} />
        <Route path="/compare" element={<AtlasLayout />} />
        <Route path="/timeline" element={<AtlasLayout />} />
        <Route path="/layers" element={<AtlasLayout />} />
        <Route path="/tools" element={<AtlasLayout />} />
        <Route path="/collections" element={<AtlasLayout />} />
        <Route
          path="/book/province/:id"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] text-sm text-[var(--text-muted)]">
                  Opening Khmer Map Book…
                </div>
              }
            >
              <MapBookReader mode="province" />
            </Suspense>
          }
        />
        <Route
          path="/book/landmark/:id"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] text-sm text-[var(--text-muted)]">
                  Opening Khmer Map Book…
                </div>
              }
            >
              <MapBookReader mode="landmark" />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
