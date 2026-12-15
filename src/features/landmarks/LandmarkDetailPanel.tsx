import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Bookmark,
  BookOpen,
  Box,
  Camera,
  Check,
  ChevronRight,
  Compass,
  Copy,
  Download,
  ExternalLink,
  Globe,
  Mountain,
  Route,
  Share2,
} from 'lucide-react';
import { AudioNarrationBar } from '@/components/AudioNarrationBar';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { PhotoGallery } from '@/components/PhotoGallery';
import { PronunciationButton } from '@/components/PronunciationButton';
import { TEMPLE_ARCHITECTURE_GUIDES } from '@/data/architecture-guides';
import { getComparisonsForLandmark } from '@/data/historical-comparisons';
import { LANDMARK_CATEGORY_META } from '@/data/landmarks';
import { getLandmarkPhotos, getModelById, getPanoramaForLandmark } from '@/data/media';
import { getProvinceById } from '@/data/provinces';
import { DATA_SOURCES } from '@/data/sources';
import { TEMPLE_COMPLEX_PLANS } from '@/data/temple-complexes';
import { ThenAndNowSlider } from '@/features/history/ThenAndNowSlider';
import { ArchitectureExplorer } from '@/features/temples/ArchitectureExplorer';
import { TempleComplexExplorer } from '@/features/temples/TempleComplexExplorer';
import type { Landmark } from '@/schemas/atlas.schema';
import {
  isSavedOffline,
  removeOfflineChapter,
  saveChapterForOffline,
} from '@/services/offline';
import { resolveOfflineImageUrls } from '@/services/mediaResolver';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { formatCoords, formatDecimal, tText } from '@/utils/format';
import { findNearbyLandmarks } from '@/utils/geo';

const HeritageModelViewer = lazy(() =>
  import('@/features/model-viewer/HeritageModelViewer').then((m) => ({
    default: m.HeritageModelViewer,
  })),
);

const PanoramaViewer = lazy(() =>
  import('@/features/panorama/PanoramaViewer').then((m) => ({
    default: m.PanoramaViewer,
  })),
);

interface LandmarkDetailPanelProps {
  landmark: Landmark;
}

export function LandmarkDetailPanel({ landmark }: LandmarkDetailPanelProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const favoriteLandmarks = useAtlasStore((s) => s.favoriteLandmarks);
  const toggleFavoriteLandmark = useAtlasStore((s) => s.toggleFavoriteLandmark);
  const visitedPlaces = useAtlasStore((s) => s.visitedPlaces);
  const toggleVisitedPlace = useAtlasStore((s) => s.toggleVisitedPlace);
  const activePlanLandmarkIds = useAtlasStore((s) => s.activePlanLandmarkIds);
  const addLandmarkToPlan = useAtlasStore((s) => s.addLandmarkToPlan);
  const removeLandmarkFromPlan = useAtlasStore((s) => s.removeLandmarkFromPlan);
  const selectNational = useAtlasStore((s) => s.selectNational);
  const requestCamera = useAtlasStore((s) => s.requestCamera);

  const province = getProvinceById(landmark.provinceId);
  const photos = getLandmarkPhotos(landmark.id);
  const model = getModelById(landmark.modelId);
  const panorama = getPanoramaForLandmark(landmark.id);
  const archGuide = TEMPLE_ARCHITECTURE_GUIDES[landmark.id];
  const complexPlan = TEMPLE_COMPLEX_PLANS[landmark.id];
  const comparisons = getComparisonsForLandmark(landmark.id);
  const catMeta = LANDMARK_CATEGORY_META[landmark.category];
  const isFav = favoriteLandmarks.includes(landmark.id);
  const isVisited = visitedPlaces.some((v) => v.type === 'landmark' && v.id === landmark.id);
  const inRoute = activePlanLandmarkIds.includes(landmark.id);

  const [mediaTab, setMediaTab] = useState<'photos' | '3d' | 'panorama'>('photos');
  const [copiedKey, setCopiedKey] = useState<'coords' | 'link' | null>(null);
  const [savedOffline, setSavedOffline] = useState<boolean>(() =>
    isSavedOffline('landmark', landmark.id),
  );

  useEffect(() => {
    setMediaTab('photos');
    setSavedOffline(isSavedOffline('landmark', landmark.id));
  }, [landmark.id]);

  const nearby = useMemo(
    () => findNearbyLandmarks(landmark.coordinates, landmark.id, 5),
    [landmark.coordinates, landmark.id],
  );

  const copyText = (val: string, key: 'coords' | 'link') => {
    void navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleToggleOffline = async () => {
    if (savedOffline) {
      await removeOfflineChapter('landmark', landmark.id);
      setSavedOffline(false);
    } else {
      const urls = resolveOfflineImageUrls(photos.map((p) => p.src));
      const ok = await saveChapterForOffline({
        id: landmark.id,
        type: 'landmark',
        titleEn: landmark.name.en,
        titleKm: landmark.name.km,
        urls,
      });
      if (ok) setSavedOffline(true);
    }
  };

  const hasExtraMediaTabs = Boolean(model || panorama);

  return (
    <div className="space-y-4 pb-8">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1 text-xs text-[var(--text-muted)]"
      >
        <button
          type="button"
          onClick={() => {
            selectNational();
            navigate('/');
          }}
          className="inline-flex items-center gap-1 font-medium text-[var(--text-secondary)] hover:text-[var(--accent-forest)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t('levels.country')}
        </button>
        {province && (
          <>
            <ChevronRight className="h-3 w-3" />
            <button
              type="button"
              onClick={() => navigate(`/province/${province.id}`)}
              className="font-medium text-[var(--text-secondary)] hover:text-[var(--accent-forest)]"
            >
              {tText(province.name, language)}
            </button>
          </>
        )}
        <ChevronRight className="h-3 w-3" />
        <span className="truncate font-medium text-[var(--text-primary)]">
          {tText(landmark.name, language)}
        </span>
      </nav>

      {/* Title & Category Header */}
      <header className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className="inline-flex items-center rounded px-2 py-0.5 text-[10px] font-semibold text-white"
            style={{ backgroundColor: catMeta.color }}
          >
            {language === 'km' ? catMeta.km : catMeta.en}
          </span>
          {landmark.unescoStatus === 'world-heritage' && (
            <span className="rounded border border-[var(--accent-bronze)]/40 bg-[var(--accent-bronze)]/15 px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-bronze)]">
              {language === 'km' ? 'បេតិកភណ្ឌពិភពលោក UNESCO' : 'UNESCO World Heritage'}
            </span>
          )}
          {landmark.unescoStatus === 'tentative' && (
            <span className="rounded border border-[var(--border-strong)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
              {language === 'km' ? 'បញ្ជីត្រៀម UNESCO' : 'UNESCO Tentative List'}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <h1 className="font-editorial text-2xl font-semibold leading-tight text-[var(--text-primary)]">
            {tText(landmark.name, language)}
          </h1>
          <PronunciationButton
            pronunciationId={`pronunciation:landmark:${landmark.id}`}
            khmerText={landmark.name.km}
            englishLabel={landmark.name.en}
          />
        </div>
        <div className="text-xs text-[var(--text-secondary)]">
          {language === 'km' ? landmark.name.en : landmark.name.km}
          {province
            ? landmark.districtName &&
              landmark.districtName.toLowerCase() !== province.name.en.toLowerCase()
              ? ` · ${landmark.districtName}, ${tText(province.name, language)}`
              : ` · ${tText(province.name, language)}`
            : ''}
        </div>
      </header>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => navigate(`/book/landmark/${landmark.id}`)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-forest)] px-3 py-2 text-xs font-medium text-[var(--accent-on-primary)] transition hover:bg-[var(--accent-forest-hover)]"
        >
          <BookOpen className="h-3.5 w-3.5" />
          {t('overview.openMapBook')}
        </button>
        <button
          type="button"
          onClick={() => toggleFavoriteLandmark(landmark.id)}
          aria-pressed={isFav}
          title={isFav ? t('detail.favorited') : t('detail.favorite')}
          className={cn(
            'inline-flex items-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-medium transition',
            isFav
              ? 'border-[var(--accent-bronze)] bg-[var(--accent-bronze)]/15 text-[var(--accent-bronze)]'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
          )}
        >
          <Bookmark className={cn('h-3.5 w-3.5', isFav && 'fill-current')} />
        </button>
        <button
          type="button"
          onClick={() => toggleVisitedPlace('landmark', landmark.id)}
          aria-pressed={isVisited}
          title={
            isVisited
              ? language === 'km'
                ? 'បានទៅទស្សនាផ្ទាល់'
                : 'Marked as visited'
              : language === 'km'
                ? 'សម្គាល់ថាបានទៅទស្សនា'
                : 'Mark as visited'
          }
          className={cn(
            'inline-flex items-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-medium transition',
            isVisited
              ? 'border-emerald-600 bg-emerald-600/15 text-emerald-700 dark:text-emerald-300'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
          )}
        >
          <Check className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() =>
            inRoute ? removeLandmarkFromPlan(landmark.id) : addLandmarkToPlan(landmark.id)
          }
          aria-pressed={inRoute}
          title={inRoute ? 'Remove from Exploration Route Plan' : 'Add to Exploration Route Plan'}
          className={cn(
            'inline-flex items-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-medium transition',
            inRoute
              ? 'border-[var(--accent-mekong)] bg-[var(--accent-mekong)]/15 text-[var(--accent-mekong)]'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
          )}
        >
          <Route className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => void handleToggleOffline()}
          aria-pressed={savedOffline}
          title={savedOffline ? 'Saved for offline reading' : 'Save chapter for offline reading'}
          className={cn(
            'inline-flex items-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-medium transition',
            savedOffline
              ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)]/15 text-[var(--accent-forest)]'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
          )}
        >
          {savedOffline ? <Check className="h-3.5 w-3.5" /> : <Download className="h-3.5 w-3.5" />}
        </button>
        <button
          type="button"
          onClick={() => requestCamera({ center: landmark.coordinates, zoom: 13.8, pitch: 58 })}
          title="Fly 3D Camera Here"
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
        >
          <Compass className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Media Switcher — ONLY shows 3D or 360° Panorama tabs when authentic verified assets exist */}
      {hasExtraMediaTabs ? (
        <div className="space-y-2.5">
          <div className="flex border-b border-[var(--border-subtle)] text-xs font-medium" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mediaTab === 'photos'}
              onClick={() => setMediaTab('photos')}
              className={cn(
                '-mb-px flex flex-1 items-center justify-center gap-1.5 border-b-2 pb-2 transition',
                mediaTab === 'photos'
                  ? 'border-[var(--accent-forest)] font-semibold text-[var(--text-primary)]'
                  : 'border-transparent text-[var(--text-muted)]',
              )}
            >
              <Camera className="h-3.5 w-3.5" />
              {t('detail.viewPhotos')} ({photos.length})
            </button>
            {model && (
              <button
                type="button"
                role="tab"
                aria-selected={mediaTab === '3d'}
                onClick={() => setMediaTab('3d')}
                className={cn(
                  '-mb-px flex flex-1 items-center justify-center gap-1.5 border-b-2 pb-2 transition',
                  mediaTab === '3d'
                    ? 'border-[var(--accent-forest)] font-semibold text-[var(--text-primary)]'
                    : 'border-transparent text-[var(--text-muted)]',
                )}
              >
                <Box className="h-3.5 w-3.5" />
                {t('detail.view3D')}
              </button>
            )}
            {panorama && (
              <button
                type="button"
                role="tab"
                aria-selected={mediaTab === 'panorama'}
                onClick={() => setMediaTab('panorama')}
                className={cn(
                  '-mb-px flex flex-1 items-center justify-center gap-1.5 border-b-2 pb-2 transition',
                  mediaTab === 'panorama'
                    ? 'border-[var(--accent-forest)] font-semibold text-[var(--text-primary)]'
                    : 'border-transparent text-[var(--text-muted)]',
                )}
              >
                <Globe className="h-3.5 w-3.5" />
                360°
              </button>
            )}
          </div>

          {mediaTab === '3d' && model ? (
            <ErrorBoundary fallbackTitle="3D Viewer unavailable">
              <Suspense
                fallback={
                  <div className="flex h-72 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs text-[var(--text-muted)]">
                    {t('viewer3d.loading')}
                  </div>
                }
              >
                <HeritageModelViewer model={model} />
              </Suspense>
            </ErrorBoundary>
          ) : mediaTab === 'panorama' && panorama ? (
            <ErrorBoundary fallbackTitle="360° Panorama unavailable">
              <Suspense
                fallback={
                  <div className="flex h-72 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs text-[var(--text-muted)]">
                    Loading 360° panorama…
                  </div>
                }
              >
                <PanoramaViewer panorama={panorama} />
              </Suspense>
            </ErrorBoundary>
          ) : (
            <PhotoGallery photos={photos} />
          )}
        </div>
      ) : (
        <PhotoGallery photos={photos} />
      )}

      {/* Shared Bilingual Audio Guide Bar */}
      <AudioNarrationBar
        articleId={`landmark:${landmark.id}`}
        titleEn={landmark.name.en}
        titleKm={landmark.name.km}
        textEn={`${landmark.name.en}. ${landmark.summary.en} ${landmark.history.en} ${landmark.culturalSignificance.en}`}
        textKm={`${landmark.name.km}។ ${landmark.summary.km} ${landmark.history.km} ${landmark.culturalSignificance.km}`}
        routePath={`/landmark/${landmark.id}`}
      />

      {/* Core Narrative */}
      <section className="space-y-2.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
        <p className="font-medium text-[var(--text-primary)]">{tText(landmark.summary, language)}</p>
        <p>{tText(landmark.history, language)}</p>
        <p>{tText(landmark.culturalSignificance, language)}</p>
      </section>

      {/* Interactive Temple Complex Plan Explorer (Angkor Wat, Bayon, Preah Vihear, Koh Ker) */}
      {complexPlan && <TempleComplexExplorer plan={complexPlan} />}

      {/* Interactive Temple Architecture Explorer (when verified guide exists) */}
      {archGuide && <ArchitectureExplorer guide={archGuide} />}

      {/* Authentic Historical Then & Now Comparison Sliders (when archival photos exist) */}
      {comparisons.map((cmp) => (
        <ThenAndNowSlider key={cmp.id} comparison={cmp} />
      ))}

      {/* Coordinates & Deep Link Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-y border-[var(--border-subtle)] py-2.5 text-xs">
        <span className="font-medium text-[var(--text-primary)] tabular-nums">
          {formatCoords(landmark.coordinates)}
        </span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => copyText(formatCoords(landmark.coordinates), 'coords')}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--accent-forest)]"
          >
            {copiedKey === 'coords' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            {copiedKey === 'coords' ? t('detail.copied') : t('detail.copyCoords')}
          </button>
          <button
            type="button"
            onClick={() => copyText(window.location.href, 'link')}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--accent-forest)]"
          >
            {copiedKey === 'link' ? <Check className="h-3 w-3" /> : <Share2 className="h-3 w-3" />}
            {copiedKey === 'link' ? t('detail.copied') : t('detail.shareLink')}
          </button>
        </div>
      </div>

      {/* Category-Specific Layout: TEMPLE & ARCHAEOLOGICAL METADATA */}
      {landmark.templeMeta && (
        <section className="space-y-3 border-b border-[var(--border-subtle)] pb-4">
          <h2 className="font-editorial text-base font-semibold text-[var(--text-primary)]">
            {t('detail.templeArchitecture')}
          </h2>

          <dl className="divide-y divide-[var(--border-subtle)] text-xs">
            {[
              [t('detail.constructionPeriod'), tText(landmark.templeMeta.constructionPeriod, language)],
              [t('detail.associatedKing'), tText(landmark.templeMeta.associatedKing, language)],
              [t('detail.historicalEra'), tText(landmark.templeMeta.historicalEra, language)],
              [t('detail.architecturalStyle'), tText(landmark.templeMeta.architecturalStyle, language)],
              [t('detail.originalDedication'), tText(landmark.templeMeta.originalDedication, language)],
              [t('detail.laterSignificance'), tText(landmark.templeMeta.laterSignificance, language)],
              [t('detail.architecturalFeatures'), tText(landmark.templeMeta.architecturalFeatures, language)],
              [
                t('detail.archaeologicalSignificance'),
                tText(landmark.templeMeta.archaeologicalSignificance, language),
              ],
              [t('detail.heritageRecognition'), tText(landmark.templeMeta.heritageRecognition, language)],
              [t('detail.conservation'), tText(landmark.templeMeta.conservation, language)],
              [t('detail.visitorInfo'), tText(landmark.templeMeta.visitorInfo, language)],
            ].map(([label, val]) => (
              <div key={label} className="py-2 first:pt-0">
                <dt className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                  {label}
                </dt>
                <dd className="mt-0.5 leading-relaxed text-[var(--text-primary)]">{val}</dd>
              </div>
            ))}
          </dl>

          {landmark.templeMeta.uncertaintyNote && (
            <div className="flex items-start gap-2 rounded-lg border border-[var(--accent-bronze)]/35 bg-[var(--accent-bronze)]/10 p-2.5 text-[11px] text-[var(--text-secondary)]">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-bronze)]" />
              <div>
                <div className="font-semibold text-[var(--text-primary)]">
                  {t('detail.historicalNote')}
                </div>
                <p className="mt-0.5">{tText(landmark.templeMeta.uncertaintyNote, language)}</p>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Category-Specific Layout: NATURAL ATTRACTION PROFILE */}
      {landmark.natureMeta && (
        <section className="space-y-3 border-b border-[var(--border-subtle)] pb-4">
          <h2 className="flex items-center gap-1.5 font-editorial text-base font-semibold text-[var(--text-primary)]">
            <Mountain className="h-4 w-4 text-[var(--accent-forest)]" />
            {t('detail.natureProfile')}
          </h2>

          <dl className="divide-y divide-[var(--border-subtle)] text-xs">
            {typeof landmark.natureMeta.elevationMeters === 'number' && (
              <div className="pb-2">
                <dt className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                  {t('detail.elevation')}
                </dt>
                <dd className="mt-0.5 font-semibold text-[var(--text-primary)] tabular-nums">
                  {landmark.natureMeta.elevationMeters.toLocaleString()} m
                </dd>
              </div>
            )}
            {[
              [t('detail.ecosystem'), tText(landmark.natureMeta.ecosystem, language)],
              [t('detail.biodiversity'), tText(landmark.natureMeta.biodiversity, language)],
              [t('detail.bestSeason'), tText(landmark.natureMeta.bestSeason, language)],
              [t('detail.conservationStatus'), tText(landmark.natureMeta.conservationStatus, language)],
            ].map(([label, val]) => (
              <div key={label} className="py-2">
                <dt className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                  {label}
                </dt>
                <dd className="mt-0.5 leading-relaxed text-[var(--text-primary)]">{val}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Nearby Landmarks (Turf.js straight-line geodesic distance) */}
      <section className="space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {t('detail.nearbyLandmarks')}
        </h2>
        <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {nearby.map(({ landmark: nl, distanceKm }) => (
            <li key={nl.id}>
              <button
                type="button"
                onClick={() => {
                  navigate(`/landmark/${nl.id}`);
                  requestCamera({ center: nl.coordinates, zoom: 12.2 });
                }}
                className="flex w-full items-center justify-between py-2 text-left text-xs transition hover:text-[var(--accent-forest)]"
              >
                <span className="truncate font-medium text-[var(--text-primary)]">
                  {tText(nl.name, language)}
                </span>
                <span className="shrink-0 pl-2 text-[11px] text-[var(--text-muted)] tabular-nums">
                  {formatDecimal(distanceKm, 1)} km
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Verified Data Sources */}
      <section className="space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {t('detail.sources')}
        </h2>
        <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] text-xs">
          {landmark.sourceIds.map((sid) => {
            const src = DATA_SOURCES[sid];
            if (!src) return null;
            return (
              <li key={sid} className="py-2">
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] hover:text-[var(--accent-bronze)]"
                >
                  {src.title}
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
                <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  {src.organization} · {src.referenceYear}
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
