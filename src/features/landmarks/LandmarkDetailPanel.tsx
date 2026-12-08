import { lazy, Suspense, useMemo, useState } from 'react';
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
  ExternalLink,
  Mountain,
  Share2,
} from 'lucide-react';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { PhotoGallery } from '@/components/PhotoGallery';
import { LANDMARK_CATEGORY_META } from '@/data/landmarks';
import { getLandmarkPhotos, getModelById } from '@/data/media';
import { getProvinceById } from '@/data/provinces';
import { DATA_SOURCES } from '@/data/sources';
import type { Landmark } from '@/schemas/atlas.schema';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { formatCoords, formatDecimal, tText } from '@/utils/format';
import { findNearbyLandmarks } from '@/utils/geo';

const HeritageModelViewer = lazy(() =>
  import('@/features/model-viewer/HeritageModelViewer').then((m) => ({
    default: m.HeritageModelViewer,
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
  const requestCamera = useAtlasStore((s) => s.requestCamera);

  const province = getProvinceById(landmark.provinceId);
  const photos = getLandmarkPhotos(landmark.id);
  const model = getModelById(landmark.modelId);
  const catMeta = LANDMARK_CATEGORY_META[landmark.category];
  const isFav = favoriteLandmarks.includes(landmark.id);

  const [mediaTab, setMediaTab] = useState<'photos' | '3d'>('photos');
  const [copiedKey, setCopiedKey] = useState<'coords' | 'link' | null>(null);

  const nearby = useMemo(
    () => findNearbyLandmarks(landmark.coordinates, landmark.id, 5),
    [landmark.coordinates, landmark.id],
  );

  const copyText = (val: string, key: 'coords' | 'link') => {
    void navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div className="space-y-4 pb-8">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs text-[var(--text-muted)]">
        <button
          type="button"
          onClick={() => navigate('/')}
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
            className="inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-semibold text-white"
            style={{ backgroundColor: catMeta.color }}
          >
            {language === 'km' ? catMeta.km : catMeta.en}
          </span>
          {landmark.unescoStatus === 'world-heritage' && (
            <span className="rounded-md border border-[var(--accent-bronze)]/40 bg-[var(--accent-bronze)]/15 px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-bronze)]">
              UNESCO World Heritage
            </span>
          )}
          {landmark.unescoStatus === 'tentative' && (
            <span className="rounded-md border border-[var(--border-strong)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
              UNESCO Tentative List
            </span>
          )}
        </div>

        <h1 className="font-editorial text-2xl font-semibold leading-tight text-[var(--text-primary)]">
          {tText(landmark.name, language)}
        </h1>
        <div className="text-xs text-[var(--text-muted)]">
          {language === 'km' ? landmark.name.en : landmark.name.km}
          {landmark.districtName && province
            ? ` · ${landmark.districtName}, ${tText(province.name, language)}`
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
          className={cn(
            'inline-flex items-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-medium transition',
            isFav
              ? 'border-[var(--accent-bronze)] bg-[var(--accent-bronze)]/15 text-[var(--accent-bronze)]'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
          )}
        >
          <Bookmark className={cn('h-3.5 w-3.5', isFav && 'fill-current')} />
          <span>{isFav ? t('detail.favorited') : t('detail.favorite')}</span>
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

      {/* Media Switcher — ONLY shows 3D Viewer tab if a verified licensed 3D model exists */}
      {model ? (
        <div className="space-y-2.5">
          <div className="flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5">
            <button
              type="button"
              onClick={() => setMediaTab('photos')}
              className={cn(
                'flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition',
                mediaTab === 'photos'
                  ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                  : 'text-[var(--text-secondary)]',
              )}
            >
              <Camera className="h-3.5 w-3.5" />
              {t('detail.viewPhotos')} ({photos.length})
            </button>
            <button
              type="button"
              onClick={() => setMediaTab('3d')}
              className={cn(
                'flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition',
                mediaTab === '3d'
                  ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                  : 'text-[var(--text-secondary)]',
              )}
            >
              <Box className="h-3.5 w-3.5" />
              {t('detail.view3D')}
            </button>
          </div>

          {mediaTab === '3d' ? (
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
          ) : (
            <PhotoGallery photos={photos} />
          )}
        </div>
      ) : (
        <PhotoGallery photos={photos} />
      )}

      {/* Core Narrative */}
      <section className="space-y-2.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
        <p className="font-medium text-[var(--text-primary)]">{tText(landmark.summary, language)}</p>
        <p>{tText(landmark.history, language)}</p>
        <p>{tText(landmark.culturalSignificance, language)}</p>
      </section>

      {/* Coordinates & Deep Link Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs">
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
        <section className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
          <h2 className="font-editorial text-base font-semibold text-[var(--text-primary)]">
            {t('detail.templeArchitecture')}
          </h2>

          <dl className="space-y-2 text-xs">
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
              <div key={label} className="border-t border-[var(--border-subtle)] pt-2 first:border-t-0 first:pt-0">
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
        <section className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
          <h2 className="flex items-center gap-1.5 font-editorial text-base font-semibold text-[var(--text-primary)]">
            <Mountain className="h-4 w-4 text-[var(--accent-forest)]" />
            {t('detail.natureProfile')}
          </h2>

          <dl className="space-y-2 text-xs">
            {typeof landmark.natureMeta.elevationMeters === 'number' && (
              <div>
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
              <div key={label} className="border-t border-[var(--border-subtle)] pt-2">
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
        <ul className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          {nearby.map(({ landmark: nl, distanceKm }) => (
            <li key={nl.id}>
              <button
                type="button"
                onClick={() => {
                  navigate(`/landmark/${nl.id}`);
                  requestCamera({ center: nl.coordinates, zoom: 12.2 });
                }}
                className="flex w-full items-center justify-between px-3 py-2 text-left text-xs transition hover:bg-[var(--bg-subtle)]"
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
        <ul className="space-y-1.5 text-xs">
          {landmark.sourceIds.map((sid) => {
            const src = DATA_SOURCES[sid];
            if (!src) return null;
            return (
              <li
                key={sid}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2"
              >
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
