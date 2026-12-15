import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  BookMarked,
  ChevronLeft,
  ChevronRight,
  Compass,
  GitCompareArrows,
  GraduationCap,
  Headphones,
  History,
  Layers,
  Map as MapIcon,
  Monitor,
  Moon,
  Mountain,
  Navigation,
  PlayCircle,
  Ruler,
  ScrollText,
  Sparkles,
  Sun,
} from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { getLandmarkById } from '@/data/landmarks';
import { STORY_MAPS } from '@/data/stories';
import { getProvinceById } from '@/data/provinces';
import { CambodiaMap } from '@/features/map/CambodiaMap';
import { NationalOverviewPanel } from '@/features/provinces/NationalOverviewPanel';
import { GlobalSearch } from '@/features/search/GlobalSearch';
import { useAtlasStore, type SidebarTabId } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';

const CollectionsPanel = lazy(() =>
  import('@/features/collections/CollectionsPanel').then((m) => ({
    default: m.CollectionsPanel,
  })),
);
const HistoricalTimelinePanel = lazy(() =>
  import('@/features/history/HistoricalTimelinePanel').then((m) => ({
    default: m.HistoricalTimelinePanel,
  })),
);
const LandmarkDetailPanel = lazy(() =>
  import('@/features/landmarks/LandmarkDetailPanel').then((m) => ({
    default: m.LandmarkDetailPanel,
  })),
);
const LayersPanel = lazy(() =>
  import('@/features/map/LayersPanel').then((m) => ({
    default: m.LayersPanel,
  })),
);
const ProvinceDetailPanel = lazy(() =>
  import('@/features/provinces/ProvinceDetailPanel').then((m) => ({
    default: m.ProvinceDetailPanel,
  })),
);
const GeographicToolsPanel = lazy(() =>
  import('@/features/tools/GeographicToolsPanel').then((m) => ({
    default: m.GeographicToolsPanel,
  })),
);

const ProvinceComparisonPanel = lazy(() =>
  import('@/features/comparison/ProvinceComparisonPanel').then((m) => ({
    default: m.ProvinceComparisonPanel,
  })),
);
const StoryMapsPanel = lazy(() =>
  import('@/features/stories/StoryMapsPanel').then((m) => ({
    default: m.StoryMapsPanel,
  })),
);
const GuidedToursPanel = lazy(() =>
  import('@/features/tours/GuidedToursPanel').then((m) => ({
    default: m.GuidedToursPanel,
  })),
);
const DiscoverPanel = lazy(() =>
  import('@/features/discover/DiscoverPanel').then((m) => ({
    default: m.DiscoverPanel,
  })),
);
const LearnHubPanel = lazy(() =>
  import('@/features/learn/LearnHubPanel').then((m) => ({
    default: m.LearnHubPanel,
  })),
);
const VirtualJourneyPanel = lazy(() =>
  import('@/features/journeys/VirtualJourneyPanel').then((m) => ({
    default: m.VirtualJourneyPanel,
  })),
);
const PhysicalGeographyPanel = lazy(() =>
  import('@/features/geography/PhysicalGeographyPanel').then((m) => ({
    default: m.PhysicalGeographyPanel,
  })),
);
const HistoryHeritagePanel = lazy(() =>
  import('@/features/history/HistoryHeritagePanel').then((m) => ({
    default: m.HistoryHeritagePanel,
  })),
);

type SheetSnap = 'peek' | 'half' | 'full';

export function AtlasLayout() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();

  const language = useAtlasStore((s) => s.language);
  const theme = useAtlasStore((s) => s.theme);
  const activeSidebarTab = useAtlasStore((s) => s.activeSidebarTab);
  const sidebarOpen = useAtlasStore((s) => s.sidebarOpen);
  const setLanguage = useAtlasStore((s) => s.setLanguage);
  const setTheme = useAtlasStore((s) => s.setTheme);
  const setSidebarTab = useAtlasStore((s) => s.setSidebarTab);
  const setSidebarOpen = useAtlasStore((s) => s.setSidebarOpen);
  const selectProvince = useAtlasStore((s) => s.selectProvince);
  const selectDistrict = useAtlasStore((s) => s.selectDistrict);
  const selectLandmark = useAtlasStore((s) => s.selectLandmark);
  const selectNational = useAtlasStore((s) => s.selectNational);
  const requestCamera = useAtlasStore((s) => s.requestCamera);

  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const [mobileSnap, setMobileSnap] = useState<SheetSnap>('peek');
  const dragStartY = useRef<number | null>(null);
  const desktopScrollRef = useRef<HTMLDivElement | null>(null);
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);

  const isProvinceRoute = location.pathname.startsWith('/province/');
  const isLandmarkRoute = location.pathname.startsWith('/landmark/');
  const isStoriesRoute = location.pathname === '/stories' || location.pathname.startsWith('/stories/');
  const isGeographyRoute = location.pathname === '/geography';
  const isHistoryRoute = location.pathname === '/history';
  const activeProvince = isProvinceRoute && id ? getProvinceById(id) : undefined;
  const activeLandmark = isLandmarkRoute && id ? getLandmarkById(id) : undefined;

  const activeStory = isStoriesRoute && id ? STORY_MAPS.find((story) => story.id === id) : undefined;
  useDocumentMeta(activeProvince
    ? { title: activeProvince.name, description: activeProvince.overview, type: 'Place' }
    : activeLandmark
      ? { title: activeLandmark.name, description: activeLandmark.summary, type: 'Place' }
      : activeStory && { title: activeStory.title, description: activeStory.summary, type: 'Article' });

  useEffect(() => {
    if (window.location.pathname === '/' && window.matchMedia('(768px <= width < 1024px)').matches) {
      setSidebarOpen(false);
    }
  }, [setSidebarOpen]);

  // Reset sidebar scroll position cleanly on route / tab changes
  useEffect(() => {
    desktopScrollRef.current?.scrollTo({ top: 0, behavior: 'instant' });
    mobileScrollRef.current?.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname, id, activeSidebarTab]);

  // Synchronize URL routes & deep links with Zustand selection
  useEffect(() => {
    if (isLandmarkRoute && activeLandmark) {
      selectLandmark(activeLandmark.id, activeLandmark.provinceId);
      setSidebarTab('explore');
      setMobileSnap('half');
      requestCamera({ center: activeLandmark.coordinates, zoom: 12.2 });
    } else if (isProvinceRoute && activeProvince) {
      const distParam = searchParams.get('district');
      if (distParam) {
        selectDistrict(distParam, activeProvince.id);
      } else {
        selectProvince(activeProvince.id);
      }
      setSidebarTab('explore');
      setMobileSnap('half');
    } else if (isGeographyRoute) {
      setSidebarTab('geography');
      setMobileSnap('half');
    } else if (isHistoryRoute) {
      setSidebarTab('history');
      setMobileSnap('half');
    } else if (isStoriesRoute) {
      setSidebarTab('stories');
      setMobileSnap('half');
    } else if (location.pathname === '/journeys') {
      setSidebarTab('journeys');
      setMobileSnap('half');
    } else if (location.pathname === '/tours') {
      setSidebarTab('tours');
      setMobileSnap('half');
    } else if (location.pathname === '/discover') {
      setSidebarTab('discover');
      setMobileSnap('half');
    } else if (location.pathname === '/quiz' || location.pathname === '/learn') {
      setSidebarTab('quiz');
      setMobileSnap('half');
    } else if (location.pathname === '/compare') {
      setSidebarTab('compare');
      setMobileSnap('half');
    } else if (location.pathname === '/timeline') {
      setSidebarTab('timeline');
      setMobileSnap('half');
    } else if (location.pathname === '/collections') {
      setSidebarTab('collections');
      setMobileSnap('half');
    } else if (location.pathname === '/layers') {
      setSidebarTab('layers');
      setMobileSnap('half');
    } else if (location.pathname === '/tools') {
      setSidebarTab('tools');
      setMobileSnap('half');
    } else {
      selectProvince(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, id, searchParams.toString()]);

  const navTabs: {
    id: SidebarTabId;
    label: string;
    Icon: typeof Compass;
    path: string;
  }[] = [
    { id: 'explore', label: t('nav.explore'), Icon: MapIcon, path: '/' },
    { id: 'geography', label: t('nav.geography'), Icon: Mountain, path: '/geography' },
    { id: 'history', label: t('nav.history'), Icon: ScrollText, path: '/history' },
    { id: 'stories', label: t('nav.stories'), Icon: BookMarked, path: '/stories' },
    { id: 'journeys', label: language === 'km' ? 'ហោះ 3D' : 'Journeys', Icon: PlayCircle, path: '/journeys' },
    { id: 'tours', label: language === 'km' ? 'មគ្គុទ្ទេសក៍' : t('nav.tours'), Icon: Navigation, path: '/tours' },
    { id: 'discover', label: t('nav.discover'), Icon: Sparkles, path: '/discover' },
    { id: 'layers', label: t('nav.layers'), Icon: Layers, path: '/layers' },
    { id: 'timeline', label: t('nav.timeline'), Icon: History, path: '/timeline' },
    { id: 'compare', label: t('nav.compare'), Icon: GitCompareArrows, path: '/compare' },
    { id: 'tools', label: t('nav.tools'), Icon: Ruler, path: '/tools' },
    { id: 'quiz', label: t('nav.quiz'), Icon: GraduationCap, path: '/quiz' },
    { id: 'collections', label: t('nav.collections'), Icon: Bookmark, path: '/collections' },
  ];

  const cycleTheme = () => {
    const order: ('light' | 'dark' | 'system')[] = ['light', 'dark', 'system'];
    const next = order[(order.indexOf(theme) + 1) % order.length];
    setTheme(next);
  };

  const panelFallback = (
    <div className="py-10 text-center text-xs text-[var(--text-muted)]">Loading…</div>
  );

  const renderPanelContent = () => {
    if (activeSidebarTab === 'geography') {
      return (
        <Suspense fallback={panelFallback}>
          <PhysicalGeographyPanel />
        </Suspense>
      );
    }
    if (activeSidebarTab === 'history') {
      return (
        <Suspense fallback={panelFallback}>
          <HistoryHeritagePanel />
        </Suspense>
      );
    }
    if (activeSidebarTab === 'stories') {
      return (
        <Suspense fallback={panelFallback}>
          <StoryMapsPanel />
        </Suspense>
      );
    }
    if (activeSidebarTab === 'journeys') {
      return (
        <Suspense fallback={panelFallback}>
          <VirtualJourneyPanel />
        </Suspense>
      );
    }
    if (activeSidebarTab === 'tours') {
      return (
        <Suspense fallback={panelFallback}>
          <GuidedToursPanel />
        </Suspense>
      );
    }
    if (activeSidebarTab === 'discover') {
      return (
        <Suspense fallback={panelFallback}>
          <DiscoverPanel />
        </Suspense>
      );
    }
    if (activeSidebarTab === 'quiz') {
      return (
        <Suspense fallback={panelFallback}>
          <LearnHubPanel />
        </Suspense>
      );
    }
    if (activeSidebarTab === 'layers') {
      return (
        <Suspense fallback={panelFallback}>
          <LayersPanel />
        </Suspense>
      );
    }
    if (activeSidebarTab === 'timeline') {
      return (
        <Suspense fallback={panelFallback}>
          <HistoricalTimelinePanel />
        </Suspense>
      );
    }
    if (activeSidebarTab === 'compare') {
      return (
        <Suspense fallback={panelFallback}>
          <ProvinceComparisonPanel />
        </Suspense>
      );
    }
    if (activeSidebarTab === 'tools') {
      return (
        <Suspense fallback={panelFallback}>
          <GeographicToolsPanel />
        </Suspense>
      );
    }
    if (activeSidebarTab === 'collections') {
      return (
        <Suspense fallback={panelFallback}>
          <CollectionsPanel />
        </Suspense>
      );
    }

    if (activeLandmark) {
      return (
        <Suspense fallback={panelFallback}>
          <LandmarkDetailPanel landmark={activeLandmark} />
        </Suspense>
      );
    }
    if (activeProvince) {
      return (
        <Suspense fallback={panelFallback}>
          <ProvinceDetailPanel province={activeProvince} />
        </Suspense>
      );
    }
    return <NationalOverviewPanel />;
  };

  const cycleMobileSnap = () => {
    setMobileSnap((cur) => (cur === 'peek' ? 'half' : cur === 'half' ? 'full' : 'peek'));
  };

  return (
    <div className="flex h-dvh w-screen flex-col overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Editorial Application Header */}
      <header className="z-30 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 sm:px-4">
        <div className="flex items-center gap-5">
          <Link
            to="/"
            onClick={() => {
              selectNational();
              setSidebarTab('explore');
            }}
            className="shrink-0 focus-visible:rounded-md"
          >
            <BrandLogo compact className="sm:hidden" />
            <BrandLogo className="hidden sm:flex" />
          </Link>

          {/* Desktop Primary Editorial Links — 5 Major Pillars */}
          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-1 border-l border-[var(--border-subtle)] pl-4 text-xs font-medium lg:flex"
          >
            <Link
              to="/"
              onClick={() => setSidebarTab('explore')}
              className={cn(
                'rounded-md px-2.5 py-1.5 transition',
                !isStoriesRoute && !isGeographyRoute && !isHistoryRoute && location.pathname !== '/learn' && location.pathname !== '/quiz'
                  ? 'bg-[var(--bg-subtle)] font-semibold text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              )}
            >
              {t('nav.atlas')}
            </Link>
            <Link
              to="/library"
              className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[var(--text-secondary)] transition hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            >
              <BookMarked className="h-3.5 w-3.5 text-[var(--accent-forest)]" />
              {language === 'km' ? 'បណ្ណាល័យ' : 'Library'}
            </Link>
            <Link
              to="/listen"
              className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[var(--text-secondary)] transition hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            >
              <Headphones className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
              {language === 'km' ? 'សៀវភៅសំឡេង' : 'Audiobooks'}
            </Link>
            <Link
              to="/museum"
              className="rounded-md px-2.5 py-1.5 text-[var(--text-secondary)] transition hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            >
              {t('nav.museum')}
            </Link>
            <Link
              to="/learn"
              className={cn(
                'rounded-md px-2.5 py-1.5 transition',
                location.pathname === '/learn' || location.pathname === '/quiz'
                  ? 'bg-[var(--bg-subtle)] font-semibold text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              )}
            >
              {language === 'km' ? 'សិក្សា' : 'Learn'}
            </Link>
          </nav>
        </div>

        <div className="flex min-w-0 flex-1 justify-center px-1 sm:px-3">
          <GlobalSearch />
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {/* Language Selector EN / ខ្មែរ */}
          <div
            role="group"
            aria-label="Language"
            className="flex items-center overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5 text-[11px] font-semibold"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={cn(
                'rounded-md px-2 py-1 transition',
                language === 'en'
                  ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              )}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('km')}
              aria-pressed={language === 'km'}
              className={cn(
                'rounded-md px-2 py-1 font-khmer transition',
                language === 'km'
                  ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              )}
            >
              ខ្មែរ
            </button>
          </div>

          {/* Theme Selector */}
          <button
            type="button"
            onClick={cycleTheme}
            title={`Theme: ${t(`theme.${theme}`)}`}
            aria-label={`Theme: ${t(`theme.${theme}`)}`}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)]"
          >
            {theme === 'light' ? (
              <Sun className="h-4 w-4 text-[var(--accent-bronze)]" />
            ) : theme === 'dark' ? (
              <Moon className="h-4 w-4 text-[var(--accent-sandstone)]" />
            ) : (
              <Monitor className="h-4 w-4 text-[var(--accent-mekong)]" />
            )}
          </button>
        </div>
      </header>

      {/* Main Map-First Workspace */}
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {/* Desktop Left Navigation Rail — w-[72px] prevents EN & Khmer label truncation */}
        <nav
          aria-label="Primary atlas tools"
          className="z-20 hidden w-[72px] shrink-0 flex-col items-center gap-0.5 overflow-y-auto border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 md:flex"
        >
          {navTabs.map(({ id: tabId, label, Icon, path }) => {
            const active = activeSidebarTab === tabId && sidebarOpen;
            return (
              <button
                key={tabId}
                type="button"
                onClick={() => {
                  if (activeSidebarTab === tabId && sidebarOpen) {
                    setSidebarOpen(false);
                  } else {
                    setSidebarTab(tabId);
                    if (tabId !== 'explore' && location.pathname !== path) {
                      navigate(path);
                    } else if (tabId === 'explore' && !isProvinceRoute && !isLandmarkRoute) {
                      navigate('/');
                    }
                  }
                }}
                aria-pressed={active}
                title={label}
                className={cn(
                  'flex w-[60px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1.5 text-[10px] leading-tight font-medium',
                  active
                    ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]',
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="max-w-[56px] truncate">{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Desktop Collapsible Exploration Sidebar */}
        <aside
          aria-label="Atlas exploration panel"
          inert={!sidebarOpen}
          className={cn(
            'relative z-20 hidden h-full shrink-0 border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-[width] duration-300 md:flex md:flex-col',
            sidebarOpen ? 'w-[320px] lg:w-[420px]' : 'w-0 overflow-hidden border-r-0',
          )}
        >
          <div ref={desktopScrollRef} className="h-full overflow-y-auto px-4 pt-4">
            <ErrorBoundary>{renderPanelContent()}</ErrorBoundary>
          </div>
        </aside>

        {/* Desktop Sidebar Collapse Toggle Handle */}
        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label={sidebarOpen ? 'Collapse exploration panel' : 'Expand exploration panel'}
          className={cn(
            'absolute top-1/2 z-20 hidden h-12 w-5 -translate-y-1/2 items-center justify-center rounded-r-md border border-l-0 border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] shadow-sm transition hover:bg-[var(--bg-subtle)] md:flex',
            sidebarOpen ? 'left-[392px] lg:left-[492px]' : 'left-[72px]',
          )}
        >
          {sidebarOpen ? (
            <ChevronLeft className="h-3.5 w-3.5" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5" />
          )}
        </button>

        {/* Full-Screen Interactive Map Canvas */}
        <main className="relative min-w-0 flex-1">
          <ErrorBoundary fallbackTitle="Map canvas encountered an error">
            <CambodiaMap />
          </ErrorBoundary>
        </main>

        {/* Mobile Draggable Bottom Information Sheet */}
        <section
          aria-label="Mobile place details sheet"
          className={cn(
            'fixed right-0 bottom-14 left-0 z-20 flex flex-col rounded-t-2xl border-t border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[var(--shadow-panel)] transition-[height] duration-300 md:hidden',
            mobileSnap === 'peek' ? 'h-12' : mobileSnap === 'half' ? 'h-[54dvh]' : 'h-[82dvh]',
          )}
        >
          <div className="flex shrink-0 items-center pr-2">
            <button
              type="button"
              onClick={() => {
                setMobileToolsOpen(false);
                cycleMobileSnap();
              }}
              onTouchStart={(e) => {
                dragStartY.current = e.touches[0]?.clientY ?? null;
              }}
              onTouchEnd={(e) => {
                if (dragStartY.current === null) return;
                const dy = (e.changedTouches[0]?.clientY ?? 0) - dragStartY.current;
                dragStartY.current = null;
                setMobileToolsOpen(false);
                if (dy < -30) {
                  setMobileSnap((s) => (s === 'peek' ? 'half' : 'full'));
                } else if (dy > 30) {
                  setMobileSnap((s) => (s === 'full' ? 'half' : 'peek'));
                }
              }}
              aria-label="Resize information sheet"
              className="flex h-12 min-w-0 flex-1 flex-col items-center justify-center gap-1 px-4"
            >
              <span className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
              <span className="max-w-full truncate text-[11px] font-medium text-[var(--text-muted)]">
                {mobileSnap === 'peek'
                  ? activeLandmark
                    ? language === 'km'
                      ? activeLandmark.name.km
                      : activeLandmark.name.en
                    : activeProvince
                      ? language === 'km'
                        ? activeProvince.name.km
                        : activeProvince.name.en
                      : t('overview.nationalTitle')
                  : language === 'km'
                    ? 'អូស ឬចុចដើម្បីប្ដូរទំហំ'
                    : 'Tap or drag to resize panel'}
              </span>
            </button>
            <button
              type="button"
              aria-expanded={mobileToolsOpen}
              aria-controls="mobile-atlas-tools"
              onClick={() => {
                setMobileToolsOpen(!mobileToolsOpen);
                if (!mobileToolsOpen && mobileSnap === 'peek') setMobileSnap('half');
              }}
              className="flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-[var(--accent-forest)] hover:bg-[var(--bg-subtle)]"
            >
              <Layers className="h-4 w-4" />
              {language === 'km' ? 'ឧបករណ៍ផែនទី' : 'Atlas tools'}
            </button>
          </div>
          <nav
            id="mobile-atlas-tools"
            aria-label={language === 'km' ? 'ឧបករណ៍ផែនទី' : 'Atlas tools'}
            hidden={!mobileToolsOpen}
            className="min-h-0 flex-1 overflow-y-auto px-3 pb-4"
          >
            <div className="grid grid-cols-2 gap-2">
              {navTabs.map(({ id: tabId, label, Icon, path }) => (
                <button
                  key={tabId}
                  type="button"
                  aria-pressed={activeSidebarTab === tabId}
                  onClick={() => {
                    setMobileToolsOpen(false);
                    setSidebarTab(tabId);
                    setMobileSnap('half');
                    if (tabId !== 'explore' || (!isProvinceRoute && !isLandmarkRoute)) navigate(path);
                  }}
                  className="flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-subtle)] px-2 text-left text-xs hover:bg-[var(--bg-subtle)] aria-pressed:border-[var(--accent-forest)]"
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {label}
                </button>
              ))}
            </div>
          </nav>
          <div
            ref={mobileScrollRef}
            className={cn(
              'min-h-0 flex-1 overflow-y-auto px-4 pb-6',
              (mobileSnap === 'peek' || mobileToolsOpen) && 'hidden',
            )}
          >
            <ErrorBoundary>{renderPanelContent()}</ErrorBoundary>
          </div>
        </section>
      </div>

      {/* Mobile Bottom Navigation Bar — All 5 Major Experiences Accessible */}
      <nav
        aria-label="Mobile navigation"
        className="pb-safe z-30 flex h-14 shrink-0 items-center justify-around border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1 lg:hidden"
      >
        <button
          type="button"
          onClick={() => {
            setMobileToolsOpen(false);
            setSidebarTab('explore');
            setMobileSnap((s) => (s === 'peek' ? 'half' : 'peek'));
            if (!isProvinceRoute && !isLandmarkRoute) navigate('/');
          }}
          className={cn(
            'flex flex-1 flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-medium',
            activeSidebarTab === 'explore' ? 'text-[var(--accent-forest)]' : 'text-[var(--text-muted)]',
          )}
        >
          <MapIcon className="h-4 w-4" />
          <span className="truncate">{t('nav.atlas')}</span>
        </button>
        <Link
          to="/library"
          className="flex flex-1 flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-medium text-[var(--text-muted)] hover:text-[var(--accent-forest)]"
        >
          <BookMarked className="h-4 w-4" />
          <span className="truncate">{language === 'km' ? 'បណ្ណាល័យ' : 'Library'}</span>
        </Link>
        <Link
          to="/listen"
          className="flex flex-1 flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-medium text-[var(--text-muted)] hover:text-[var(--accent-forest)]"
        >
          <Headphones className="h-4 w-4" />
          <span className="truncate">{language === 'km' ? 'សំឡេង' : 'Audio'}</span>
        </Link>
        <Link
          to="/museum"
          className="flex flex-1 flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-medium text-[var(--text-muted)] hover:text-[var(--accent-forest)]"
        >
          <ScrollText className="h-4 w-4" />
          <span className="truncate">{language === 'km' ? 'សារមន្ទីរ' : 'Museum'}</span>
        </Link>
        <button
          type="button"
          onClick={() => {
            setMobileToolsOpen(false);
            setSidebarTab('quiz');
            setMobileSnap('half');
            navigate('/learn');
          }}
          className={cn(
            'flex flex-1 flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-medium',
            activeSidebarTab === 'quiz' ? 'text-[var(--accent-forest)]' : 'text-[var(--text-muted)]',
          )}
        >
          <GraduationCap className="h-4 w-4" />
          <span className="truncate">{language === 'km' ? 'សិក្សា' : 'Learn'}</span>
        </button>
      </nav>
    </div>
  );
}
