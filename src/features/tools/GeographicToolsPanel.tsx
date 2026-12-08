import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertCircle, Compass, Mountain, Pentagon, Ruler, Trash2 } from 'lucide-react';
import { CAMBODIA_OVERVIEW } from '@/data/country';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { formatDecimal, tText } from '@/utils/format';
import { measurePathDistanceKm, measurePolygonAreaKm2 } from '@/utils/geo';

export function GeographicToolsPanel() {
  const { t } = useTranslation();
  const language = useAtlasStore((s) => s.language);
  const measureMode = useAtlasStore((s) => s.measureMode);
  const measurePoints = useAtlasStore((s) => s.measurePoints);
  const setMeasureMode = useAtlasStore((s) => s.setMeasureMode);
  const clearMeasure = useAtlasStore((s) => s.clearMeasure);
  const setIs3D = useAtlasStore((s) => s.setIs3D);
  const requestCamera = useAtlasStore((s) => s.requestCamera);

  const distanceKm = useMemo(() => measurePathDistanceKm(measurePoints), [measurePoints]);
  const areaKm2 = useMemo(() => measurePolygonAreaKm2(measurePoints), [measurePoints]);

  return (
    <div className="space-y-5 pb-8">
      <header className="space-y-1">
        <h2 className="flex items-center gap-2 font-editorial text-xl font-semibold text-[var(--text-primary)]">
          <Ruler className="h-4 w-4 text-[var(--accent-bronze)]" />
          {t('tools.title')}
        </h2>
        <p className="text-xs text-[var(--text-muted)]">{t('tools.measureHint')}</p>
      </header>

      {/* Turf.js Distance & Area Measurement */}
      <section className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setMeasureMode(measureMode === 'distance' ? 'off' : 'distance')}
            aria-pressed={measureMode === 'distance'}
            className={cn(
              'flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition',
              measureMode === 'distance'
                ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]',
            )}
          >
            <Ruler className="h-3.5 w-3.5" />
            {measureMode === 'distance' ? t('tools.stopMeasure') : t('tools.distanceMode')}
          </button>

          <button
            type="button"
            onClick={() => setMeasureMode(measureMode === 'area' ? 'off' : 'area')}
            aria-pressed={measureMode === 'area'}
            className={cn(
              'flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition',
              measureMode === 'area'
                ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]',
            )}
          >
            <Pentagon className="h-3.5 w-3.5" />
            {measureMode === 'area' ? t('tools.stopMeasure') : t('tools.areaMode')}
          </button>
        </div>

        <dl className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
            <dt className="text-[10px] uppercase tracking-wide text-[var(--text-muted)]">
              {t('tools.totalDistance')}
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-[var(--text-primary)] tabular-nums">
              {formatDecimal(distanceKm, 2)} km
            </dd>
          </div>
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
            <dt className="text-[10px] uppercase tracking-wide text-[var(--text-muted)]">
              {t('tools.totalArea')}
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-[var(--text-primary)] tabular-nums">
              {formatDecimal(areaKm2, 2)} km²
            </dd>
          </div>
        </dl>

        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span className="tabular-nums">
            {t('tools.pointsCount')}: {measurePoints.length}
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

        <div className="flex items-start gap-2 rounded-md bg-[var(--bg-surface)] p-2 text-[11px] text-[var(--text-muted)]">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-bronze)]" />
          <span>{t('tools.straightLineCaveat')}</span>
        </div>
      </section>

      {/* 3D Geographic Region Explorer */}
      <section className="space-y-2.5">
        <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          <Mountain className="h-3.5 w-3.5 text-[var(--accent-forest)]" />
          {t('tools.flyToTitle')}
        </h3>
        <div className="space-y-1.5">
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
              className="flex w-full items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-left text-xs transition hover:border-[var(--accent-bronze)] hover:bg-[var(--bg-subtle)]/60"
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
    </div>
  );
}
