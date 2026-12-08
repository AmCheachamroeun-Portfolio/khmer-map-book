import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Check,
  Compass,
  FolderOpen,
  Link2,
  Loader2,
  MapPin,
  Mountain,
  Pentagon,
  Plus,
  Route,
  Ruler,
  Save,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { CAMBODIA_OVERVIEW } from '@/data/country';
import { getLandmarkById, LANDMARKS } from '@/data/landmarks';
import { getProvinceById } from '@/data/provinces';
import {
  computeTerrainElevationProfile,
  type ElevationProfileResult,
} from '@/services/elevation';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { formatDecimal, tText } from '@/utils/format';
import { measurePathDistanceKm, measurePolygonAreaKm2 } from '@/utils/geo';

const ElevationProfileChart = lazy(() => import('@/features/tools/ElevationProfileChart'));

type ToolsSubTab = 'measure' | 'planner' | 'regions';

const SAMPLE_TRANSECTS: {
  id: string;
  labelEn: string;
  labelKm: string;
  points: [number, number][];
}[] = [
  {
    id: 'phnom-aural',
    labelEn: 'Phnom Aural Crest (Cardamom)',
    labelKm: 'ជួរភ្នំឱរ៉ាល់ (ក្រវាញ)',
    points: [
      [104.01, 11.98],
      [104.172, 12.033],
      [104.35, 12.08],
    ],
  },
  {
    id: 'bokor-ascent',
    labelEn: 'Kampot Coast to Bokor Plateau',
    labelKm: 'ឆ្នេរកំពត ទៅ ខ្ពង់រាបបូកគោ',
    points: [
      [104.175, 10.605],
      [104.065, 10.62],
      [104.022, 10.635],
    ],
  },
  {
    id: 'kulen-escarpment',
    labelEn: 'Angkor Plain to Phnom Kulen',
    labelKm: 'វាលរាបអង្គរ ទៅ ភ្នំគូលែន',
    points: [
      [103.867, 13.412],
      [104.01, 13.52],
      [104.115, 13.568],
    ],
  },
];

export function GeographicToolsPanel() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const measureMode = useAtlasStore((s) => s.measureMode);
  const measurePoints = useAtlasStore((s) => s.measurePoints);
  const setMeasureMode = useAtlasStore((s) => s.setMeasureMode);
  const clearMeasure = useAtlasStore((s) => s.clearMeasure);
  const addMeasurePoint = useAtlasStore((s) => s.addMeasurePoint);
  const setElevationHoverCoord = useAtlasStore((s) => s.setElevationHoverCoord);
  const setIs3D = useAtlasStore((s) => s.setIs3D);
  const requestCamera = useAtlasStore((s) => s.requestCamera);

  // Route Planner store state
  const activePlanLandmarkIds = useAtlasStore((s) => s.activePlanLandmarkIds);
  const savedPlans = useAtlasStore((s) => s.savedPlans);
  const addLandmarkToPlan = useAtlasStore((s) => s.addLandmarkToPlan);
  const removeLandmarkFromPlan = useAtlasStore((s) => s.removeLandmarkFromPlan);
  const movePlanLandmark = useAtlasStore((s) => s.movePlanLandmark);
  const clearActivePlan = useAtlasStore((s) => s.clearActivePlan);
  const saveCurrentPlan = useAtlasStore((s) => s.saveCurrentPlan);
  const deleteSavedPlan = useAtlasStore((s) => s.deleteSavedPlan);
  const loadSavedPlan = useAtlasStore((s) => s.loadSavedPlan);

  const [subTab, setSubTab] = useState<ToolsSubTab>('measure');
  const [elevationResult, setElevationResult] = useState<ElevationProfileResult | null>(null);
  const [elevationLoading, setElevationLoading] = useState(false);
  const [elevationError, setElevationError] = useState<string | null>(null);

  const [selectedAddLandmarkId, setSelectedAddLandmarkId] = useState<string>(LANDMARKS[0]?.id ?? '');
  const [planNameInput, setPlanNameInput] = useState('');
  const [copiedPlanLink, setCopiedPlanLink] = useState(false);

  const distanceKm = useMemo(() => measurePathDistanceKm(measurePoints), [measurePoints]);
  const areaKm2 = useMemo(() => measurePolygonAreaKm2(measurePoints), [measurePoints]);

  // Automatically sample Terrarium elevation when in elevation mode with >= 2 points
  useEffect(() => {
    if (measureMode !== 'elevation' || measurePoints.length < 2) {
      setElevationResult(null);
      setElevationError(null);
      setElevationHoverCoord(null);
      return;
    }

    let cancelled = false;
    setElevationLoading(true);
    setElevationError(null);

    computeTerrainElevationProfile(measurePoints, 32)
      .then((res) => {
        if (!cancelled) setElevationResult(res);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setElevationResult(null);
          setElevationError(
            err instanceof Error
              ? err.message
              : 'Unable to fetch AWS Terrarium elevation tiles (requires internet access).',
          );
        }
      })
      .finally(() => {
        if (!cancelled) setElevationLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [measureMode, measurePoints, setElevationHoverCoord]);

  const activePlanLandmarks = useMemo(
    () =>
      activePlanLandmarkIds
        .map((id) => getLandmarkById(id))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [activePlanLandmarkIds],
  );

  const planDistanceKm = useMemo(() => {
    if (activePlanLandmarks.length < 2) return 0;
    return measurePathDistanceKm(activePlanLandmarks.map((l) => l.coordinates));
  }, [activePlanLandmarks]);

  const sortedLandmarks = useMemo(
    () =>
      [...LANDMARKS].sort((a, b) =>
        tText(a.name, language).localeCompare(tText(b.name, language)),
      ),
    [language],
  );

  const handleLoadTransect = (points: [number, number][]) => {
    clearMeasure();
    setMeasureMode('elevation');
    for (const pt of points) {
      addMeasurePoint(pt);
    }
    const lngs = points.map((p) => p[0]);
    const lats = points.map((p) => p[1]);
    requestCamera({
      bounds: [
        [Math.min(...lngs) - 0.08, Math.min(...lats) - 0.08],
        [Math.max(...lngs) + 0.08, Math.max(...lats) + 0.08],
      ],
      pitch: 42,
    });
  };

  const handleFitPlanBounds = () => {
    if (activePlanLandmarks.length === 0) return;
    if (activePlanLandmarks.length === 1) {
      requestCamera({ center: activePlanLandmarks[0].coordinates, zoom: 12 });
      return;
    }
    const lngs = activePlanLandmarks.map((l) => l.coordinates[0]);
    const lats = activePlanLandmarks.map((l) => l.coordinates[1]);
    requestCamera({
      bounds: [
        [Math.min(...lngs) - 0.15, Math.min(...lats) - 0.15],
        [Math.max(...lngs) + 0.15, Math.max(...lats) + 0.15],
      ],
    });
  };

  const handleCopyPlanLink = () => {
    if (activePlanLandmarkIds.length === 0) return;
    const url = `${window.location.origin}/tools?plan=${encodeURIComponent(activePlanLandmarkIds.join(','))}`;
    void navigator.clipboard?.writeText(url).then(() => {
      setCopiedPlanLink(true);
      setTimeout(() => setCopiedPlanLink(false), 1800);
    });
  };

  return (
    <div className="space-y-5 pb-8">
      <header className="space-y-1">
        <h2 className="flex items-center gap-2 font-editorial text-xl font-semibold text-[var(--text-primary)]">
          <Ruler className="h-4 w-4 text-[var(--accent-bronze)]" />
          {t('tools.title')}
        </h2>
        <p className="text-xs text-[var(--text-muted)]">{t('tools.measureHint')}</p>
      </header>

      {/* Editorial underline sub-tabs */}
      <div className="flex border-b border-[var(--border-subtle)] text-xs font-medium" role="tablist">
        {(
          [
            ['measure', language === 'km' ? 'វាស់វែង & កម្ពស់ដី' : 'Measure & Elevation'],
            ['planner', language === 'km' ? 'ផែនការដំណើរ' : `Route Plan (${activePlanLandmarks.length})`],
            ['regions', language === 'km' ? 'តំបន់ 3D' : '3D Regions'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={subTab === id}
            onClick={() => setSubTab(id)}
            className={cn(
              '-mb-px flex-1 border-b-2 pb-2 text-center transition',
              subTab === id
                ? 'border-[var(--accent-forest)] font-semibold text-[var(--text-primary)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* TAB 1: Measurement & Terrain Elevation Profile */}
      {subTab === 'measure' && (
        <section className="space-y-4">
          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => setMeasureMode(measureMode === 'distance' ? 'off' : 'distance')}
              aria-pressed={measureMode === 'distance'}
              className={cn(
                'flex flex-col items-center justify-center gap-1 rounded-lg border px-2 py-2 text-[11px] font-medium transition',
                measureMode === 'distance'
                  ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]',
              )}
            >
              <Ruler className="h-3.5 w-3.5" />
              <span>{t('tools.distanceMode')}</span>
            </button>

            <button
              type="button"
              onClick={() => setMeasureMode(measureMode === 'area' ? 'off' : 'area')}
              aria-pressed={measureMode === 'area'}
              className={cn(
                'flex flex-col items-center justify-center gap-1 rounded-lg border px-2 py-2 text-[11px] font-medium transition',
                measureMode === 'area'
                  ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]',
              )}
            >
              <Pentagon className="h-3.5 w-3.5" />
              <span>{t('tools.areaMode')}</span>
            </button>

            <button
              type="button"
              onClick={() => setMeasureMode(measureMode === 'elevation' ? 'off' : 'elevation')}
              aria-pressed={measureMode === 'elevation'}
              className={cn(
                'flex flex-col items-center justify-center gap-1 rounded-lg border px-2 py-2 text-[11px] font-medium transition',
                measureMode === 'elevation'
                  ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]',
              )}
            >
              <TrendingUp className="h-3.5 w-3.5" />
              <span>{language === 'km' ? 'កម្ពស់ដី' : 'Elevation'}</span>
            </button>
          </div>

          {/* Live Readout Ledger */}
          <dl className="grid grid-cols-2 divide-x divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] py-2.5">
            <div className="pr-3">
              <dt className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {t('tools.totalDistance')}
              </dt>
              <dd className="mt-0.5 text-base font-semibold text-[var(--text-primary)] tabular-nums">
                {formatDecimal(distanceKm, 2)} km
              </dd>
            </div>
            <div className="pl-3">
              <dt className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {t('tools.totalArea')}
              </dt>
              <dd className="mt-0.5 text-base font-semibold text-[var(--text-primary)] tabular-nums">
                {formatDecimal(areaKm2, 2)} km²
              </dd>
            </div>
          </dl>

          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span className="tabular-nums">
              {t('tools.pointsCount')}: {measurePoints.length}
              {measureMode !== 'off' && (
                <span className="ml-1.5 font-medium text-[var(--accent-forest)]">
                  · {language === 'km' ? 'ចុចលើផែនទីដើម្បីបន្ថែមចំណុច' : 'Click map to place points'}
                </span>
              )}
            </span>
            {measurePoints.length > 0 && (
              <button
                type="button"
                onClick={clearMeasure}
                className="inline-flex items-center gap-1 font-medium text-[var(--accent-bronze)] hover:underline"
              >
                <Trash2 className="h-3 w-3" />
                {t('tools.clearMeasure')}
              </button>
            )}
          </div>

          {/* Elevation Profile Chart */}
          {measureMode === 'elevation' && (
            <div className="space-y-2.5 border-t border-[var(--border-subtle)] pt-3">
              <div className="flex items-center justify-between">
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {language === 'km' ? 'ទម្រង់កម្ពស់ដី (AWS Terrarium)' : 'Terrain Elevation Profile'}
                </h3>
                {elevationResult && (
                  <span className="text-[10px] text-[var(--text-muted)] tabular-nums">
                    DEM z{elevationResult.zoomUsed}
                  </span>
                )}
              </div>

              {elevationLoading && (
                <div className="flex items-center gap-2 py-6 text-xs text-[var(--text-muted)]">
                  <Loader2 className="h-4 w-4 animate-spin text-[var(--accent-forest)]" />
                  <span>
                    {language === 'km'
                      ? 'កំពុងអានទិន្នន័យកម្ពស់ដី AWS Terrarium…'
                      : 'Sampling AWS Terrarium DEM tiles…'}
                  </span>
                </div>
              )}

              {elevationError && (
                <div className="flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-xs text-[var(--text-secondary)]">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-bronze)]" />
                  <span>{elevationError}</span>
                </div>
              )}

              {elevationResult && !elevationLoading && (
                <Suspense
                  fallback={
                    <div className="h-44 animate-pulse rounded-lg bg-[var(--bg-subtle)]" />
                  }
                >
                  <ElevationProfileChart
                    profile={elevationResult}
                    onHoverCoord={setElevationHoverCoord}
                  />
                </Suspense>
              )}

              {measurePoints.length < 2 && !elevationLoading && (
                <p className="text-xs text-[var(--text-muted)]">
                  {language === 'km'
                    ? 'ចុចយ៉ាងតិច ២ ចំណុចលើផែនទី ឬជ្រើសរើសផ្លូវកាត់គំរូខាងក្រោម ដើម្បីមើលកម្ពស់ដីពិតប្រាកដ។'
                    : 'Click at least 2 points on the map — or try a sample Cambodian transect below — to chart real elevation.'}
                </p>
              )}
            </div>
          )}

          {/* Sample Elevation Transects */}
          <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {language === 'km' ? 'ផ្លូវកាត់កម្ពស់ដីគំរូ' : 'Sample Terrain Transects'}
            </div>
            <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {SAMPLE_TRANSECTS.map((tr) => (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => handleLoadTransect(tr.points)}
                  className="flex w-full items-center justify-between py-2 text-left text-xs transition hover:text-[var(--accent-forest)]"
                >
                  <span className="font-medium text-[var(--text-primary)]">
                    {language === 'km' ? tr.labelKm : tr.labelEn}
                  </span>
                  <TrendingUp className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-lg bg-[var(--bg-canvas)] p-2.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-bronze)]" />
            <span>
              {t('tools.straightLineCaveat')}{' '}
              {language === 'km'
                ? 'ទិន្នន័យកម្ពស់ដីគណនាពីផ្ទាំង AWS Open Data Terrarium DEM (កម្រិតប្រមាណ 75–300ម)។'
                : 'Elevation values are decoded client-side from AWS Open Data Terrarium RGB tiles (~75–300m pixel resolution) and represent approximate terrain height.'}
            </span>
          </div>
        </section>
      )}

      {/* TAB 2: Exploration Route Planner */}
      {subTab === 'planner' && (
        <section className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="route-landmark-select"
              className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]"
            >
              {language === 'km' ? 'បន្ថែមទីតាំងទៅក្នុងផែនការ' : 'Add Landmark Stop'}
            </label>
            <div className="flex gap-1.5">
              <select
                id="route-landmark-select"
                value={selectedAddLandmarkId}
                onChange={(e) => setSelectedAddLandmarkId(e.target.value)}
                className="h-8 min-w-0 flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-xs text-[var(--text-primary)]"
              >
                {sortedLandmarks.map((lm) => {
                  const prov = getProvinceById(lm.provinceId);
                  return (
                    <option key={lm.id} value={lm.id}>
                      {tText(lm.name, language)}
                      {prov ? ` — ${tText(prov.name, language)}` : ''}
                    </option>
                  );
                })}
              </select>
              <button
                type="button"
                onClick={() => {
                  if (selectedAddLandmarkId) addLandmarkToPlan(selectedAddLandmarkId);
                }}
                className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg bg-[var(--accent-forest)] px-2.5 text-xs font-medium text-[var(--accent-on-primary)] hover:opacity-95"
              >
                <Plus className="h-3.5 w-3.5" />
                {language === 'km' ? 'បន្ថែម' : 'Add'}
              </button>
            </div>
          </div>

          {/* Active Stops List */}
          {activePlanLandmarks.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[var(--border-subtle)] p-4 text-center text-xs text-[var(--text-muted)]">
              <Route className="mx-auto mb-1.5 h-5 w-5 text-[var(--accent-bronze)]" />
              <p>
                {language === 'km'
                  ? 'ជ្រើសរើសទីតាំងយ៉ាងតិច ២ ដើម្បីគូរផ្លូវរុករកលើផែនទី និងគណនាចម្ងាយ។'
                  : 'Add 2 or more landmarks to draw an exploration route on the map and calculate straight-line distance.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <dl className="grid grid-cols-2 divide-x divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] py-2">
                <div className="pr-3">
                  <dt className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {language === 'km' ? 'ចំនួនចំណុច' : 'Stops'}
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                    {activePlanLandmarks.length}
                  </dd>
                </div>
                <div className="pl-3">
                  <dt className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {language === 'km' ? 'ចម្ងាយបន្ទាត់ត្រង់' : 'Straight-Line Span'}
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                    {formatDecimal(planDistanceKm, 1)} km
                  </dd>
                </div>
              </dl>

              <ol className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {activePlanLandmarks.map((lm, idx) => (
                  <li key={lm.id} className="flex items-center gap-2 py-2 text-xs">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-forest)] text-[10px] font-semibold text-[var(--accent-on-primary)] tabular-nums">
                      {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        navigate(`/landmark/${lm.id}`);
                        requestCamera({ center: lm.coordinates, zoom: 12.2 });
                      }}
                      className="min-w-0 flex-1 truncate text-left font-medium text-[var(--text-primary)] hover:text-[var(--accent-forest)]"
                    >
                      {tText(lm.name, language)}
                    </button>
                    <div className="flex items-center gap-0.5">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => movePlanLandmark(idx, -1)}
                        aria-label="Move stop up"
                        className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] disabled:opacity-30"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === activePlanLandmarks.length - 1}
                        onClick={() => movePlanLandmark(idx, 1)}
                        aria-label="Move stop down"
                        className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] disabled:opacity-30"
                      >
                        <ArrowDown className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeLandmarkFromPlan(lm.id)}
                        aria-label={`Remove ${lm.name.en}`}
                        className="rounded p-1 text-[var(--text-muted)] hover:text-red-600"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleFitPlanBounds}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                >
                  <MapPin className="h-3 w-3 text-[var(--accent-forest)]" />
                  {language === 'km' ? 'មើលលើផែនទី' : 'Fit on Map'}
                </button>
                <button
                  type="button"
                  onClick={handleCopyPlanLink}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                >
                  {copiedPlanLink ? (
                    <Check className="h-3 w-3 text-[var(--accent-forest)]" />
                  ) : (
                    <Link2 className="h-3 w-3 text-[var(--accent-bronze)]" />
                  )}
                  {copiedPlanLink
                    ? language === 'km'
                      ? 'បានចម្លង!'
                      : 'Copied!'
                    : language === 'km'
                      ? 'ចម្លងតំណ'
                      : 'Copy Route Link'}
                </button>
                <button
                  type="button"
                  onClick={clearActivePlan}
                  className="ml-auto text-[11px] font-medium text-[var(--text-muted)] hover:text-red-600"
                >
                  {language === 'km' ? 'សម្អាត' : 'Clear'}
                </button>
              </div>

              {/* Save Plan Form */}
              {activePlanLandmarks.length >= 2 && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!planNameInput.trim()) return;
                    saveCurrentPlan(planNameInput);
                    setPlanNameInput('');
                  }}
                  className="flex gap-1.5 pt-1"
                >
                  <input
                    type="text"
                    value={planNameInput}
                    onChange={(e) => setPlanNameInput(e.target.value)}
                    placeholder={
                      language === 'km' ? 'ឈ្មោះផែនការ (ឧ. ដំណើរអង្គរ)' : 'Plan name (e.g. Angkor Loop)'
                    }
                    className="h-8 flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs text-[var(--text-primary)]"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-8 items-center gap-1 rounded-lg bg-[var(--accent-forest)] px-2.5 text-xs font-medium text-[var(--accent-on-primary)]"
                  >
                    <Save className="h-3 w-3" />
                    {language === 'km' ? 'រក្សាទុក' : 'Save'}
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Saved Local Route Plans */}
          {savedPlans.length > 0 && (
            <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {language === 'km' ? 'ផែនការដែលបានរក្សាទុក' : `Saved Plans (${savedPlans.length})`}
              </h3>
              <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {savedPlans.map((plan) => (
                  <li key={plan.id} className="flex items-center justify-between gap-2 py-2 text-xs">
                    <div className="min-w-0">
                      <div className="truncate font-medium text-[var(--text-primary)]">
                        {plan.name}
                      </div>
                      <div className="text-[10px] text-[var(--text-muted)] tabular-nums">
                        {plan.landmarkIds.length} stops
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => loadSavedPlan(plan.id)}
                        className="inline-flex items-center gap-1 rounded border border-[var(--border-subtle)] px-2 py-1 text-[10px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                      >
                        <FolderOpen className="h-3 w-3" />
                        {language === 'km' ? 'បើក' : 'Load'}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteSavedPlan(plan.id)}
                        aria-label={`Delete plan ${plan.name}`}
                        className="rounded p-1 text-[var(--text-muted)] hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex items-start gap-2 rounded-lg bg-[var(--bg-canvas)] p-2.5 text-[11px] text-[var(--text-muted)]">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-bronze)]" />
            <span>
              {language === 'km'
                ? 'ផែនការដំណើរគណនាចម្ងាយបន្ទាត់ត្រង់តាមភូមិសាស្ត្រ មិនមែនជាការណែនាំផ្លូវបើកបរតាមដងផ្លូវទេ។'
                : 'Exploration routes plot geographic straight-line legs between coordinates, not turn-by-turn road driving distances.'}
            </span>
          </div>
        </section>
      )}

      {/* TAB 3: 3D Geographic Region Explorer */}
      {subTab === 'regions' && (
        <section className="space-y-2.5">
          <h3 className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            <Mountain className="h-3.5 w-3.5 text-[var(--accent-forest)]" />
            {t('tools.flyToTitle')}
          </h3>
          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {CAMBODIA_OVERVIEW.mountainRanges.map((region) => (
              <button
                key={region.id}
                type="button"
                onClick={() => {
                  setIs3D(true);
                  requestCamera({
                    center: region.coordinates,
                    zoom: region.zoom,
                    pitch: region.pitch,
                    bearing: region.bearing,
                  });
                }}
                className="flex w-full items-center justify-between py-2.5 text-left text-xs transition hover:text-[var(--accent-forest)]"
              >
                <div>
                  <div className="font-semibold text-[var(--text-primary)]">
                    {tText(region.name, language)}
                  </div>
                  <div className="text-[10px] text-[var(--text-muted)] tabular-nums">
                    {region.coordinates[1].toFixed(2)}°N, {region.coordinates[0].toFixed(2)}°E · Pitch{' '}
                    {region.pitch}°
                  </div>
                </div>
                <Compass className="h-4 w-4 shrink-0 text-[var(--accent-bronze)]" />
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
