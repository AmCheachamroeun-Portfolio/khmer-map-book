import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Box, Camera, ChevronRight, Filter, Landmark as LandmarkIcon, MapPin, RotateCcw } from 'lucide-react';
import { CAMBODIA_OVERVIEW } from '@/data/country';
import { LANDMARK_CATEGORY_META, LANDMARKS } from '@/data/landmarks';
import { getLandmarkPhotos, getProvincePhotos, hasLandmarkPhotos } from '@/data/media';
import { NATIONAL_STATS, PROVINCES, REGION_LABELS } from '@/data/provinces';
import type { LandmarkCategory, ProvinceRegion } from '@/schemas/atlas.schema';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { formatNumber, tText } from '@/utils/format';

export function NationalOverviewPanel() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const filters = useAtlasStore((s) => s.filters);
  const setFilter = useAtlasStore((s) => s.setFilter);
  const resetFilters = useAtlasStore((s) => s.resetFilters);
  const setHoveredProvinceId = useAtlasStore((s) => s.setHoveredProvinceId);
  const requestCamera = useAtlasStore((s) => s.requestCamera);

  const [viewMode, setViewMode] = useState<'provinces' | 'landmarks'>('provinces');
  const [regionFilter, setRegionFilter] = useState<ProvinceRegion | 'all'>('all');

  const filteredProvinces = useMemo(
    () =>
      regionFilter === 'all'
        ? PROVINCES
        : PROVINCES.filter((p) => p.region === regionFilter),
    [regionFilter],
  );

  const filteredLandmarks = useMemo(
    () =>
      LANDMARKS.filter((l) => {
        if (filters.provinceId !== 'all' && l.provinceId !== filters.provinceId) return false;
        if (filters.category !== 'all' && l.category !== filters.category) return false;
        if (filters.periodId !== 'all' && l.periodId !== filters.periodId) return false;
        if (filters.unescoStatus !== 'all' && l.unescoStatus !== filters.unescoStatus) return false;
        if (filters.onlyWithPhotos && !hasLandmarkPhotos(l.id)) return false;
        if (filters.onlyWith3DModel && !l.modelId) return false;
        return true;
      }),
    [filters],
  );

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.unescoStatus !== 'all' ||
    filters.periodId !== 'all' ||
    filters.onlyWithPhotos ||
    filters.onlyWith3DModel;

  return (
    <div className="space-y-5 pb-6">
      {/* Editorial National Header */}
      <section className="space-y-2.5 border-b border-[var(--border-subtle)] pb-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-bronze)]">
            {t('brand.tagline')}
          </span>
          <button
            type="button"
            onClick={() => navigate('/book/province/siem-reap')}
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-forest)] hover:underline"
          >
            <BookOpen className="h-3.5 w-3.5" />
            {t('nav.mapBook')}
          </button>
        </div>
        <h1 className="font-editorial text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          {tText(CAMBODIA_OVERVIEW.name, language)}
        </h1>
        <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
          {tText(CAMBODIA_OVERVIEW.overview, language)}
        </p>

        {/* Verified National Ledger */}
        <dl className="grid grid-cols-2 gap-2 pt-2">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2">
            <dt className="text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
              {t('overview.populationLabel')}
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-[var(--text-primary)] tabular-nums">
              {formatNumber(NATIONAL_STATS.totalPopulation2024, language)}
            </dd>
            <dd className="text-[10px] text-[var(--text-muted)] tabular-nums">
              {t('overview.census2019Note')}
            </dd>
          </div>
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2">
            <dt className="text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
              {t('overview.areaLabel')}
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-[var(--text-primary)] tabular-nums">
              {formatNumber(CAMBODIA_OVERVIEW.officialAreaKm2, language)} km²
            </dd>
            <dd className="text-[10px] text-[var(--text-muted)] tabular-nums">
              {NATIONAL_STATS.provinceCount} {t('overview.provincesCount')} · {NATIONAL_STATS.totalDistricts}{' '}
              {t('overview.districtsCount')}
            </dd>
          </div>
        </dl>
      </section>

      {/* Switch between 25 Provinces List & 65 Landmarks Explorer */}
      <div className="flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5">
        <button
          type="button"
          onClick={() => setViewMode('provinces')}
          className={cn(
            'flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition',
            viewMode === 'provinces'
              ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
          )}
        >
          <MapPin className="h-3.5 w-3.5" />
          <span>{t('overview.browseProvinces')}</span>
        </button>
        <button
          type="button"
          onClick={() => setViewMode('landmarks')}
          className={cn(
            'flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition',
            viewMode === 'landmarks'
              ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
          )}
        >
          <LandmarkIcon className="h-3.5 w-3.5" />
          <span>
            {t('overview.browseLandmarks')} ({filteredLandmarks.length})
          </span>
        </button>
      </div>

      {viewMode === 'provinces' ? (
        <div className="space-y-3">
          {/* Region Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {(['all', 'plains', 'tonle-sap', 'coastal', 'plateau-mountain'] as const).map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => setRegionFilter(reg)}
                className={cn(
                  'rounded-md border px-2 py-1 text-[11px] font-medium transition',
                  regionFilter === reg
                    ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
                )}
              >
                {reg === 'all' ? t('overview.allRegions') : tText(REGION_LABELS[reg], language)}
              </button>
            ))}
          </div>

          {/* All 25 Administrative Divisions List */}
          <ul className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            {filteredProvinces.map((prov) => {
              const cover = getProvincePhotos(prov.id)[0];
              return (
                <li key={prov.id}>
                  <button
                    type="button"
                    onClick={() => navigate(`/province/${prov.id}`)}
                    onMouseEnter={() => setHoveredProvinceId(prov.id)}
                    onMouseLeave={() => setHoveredProvinceId(null)}
                    className="group flex w-full items-center gap-3 px-3 py-2.5 text-left transition hover:bg-[var(--bg-subtle)]/70"
                  >
                    {cover ? (
                      <img
                        src={cover.thumbSrc}
                        alt={language === 'km' ? cover.altKm : cover.altEn}
                        loading="lazy"
                        className="h-10 w-12 shrink-0 rounded-md object-cover"
                      />
                    ) : (
                      <div className="h-10 w-12 shrink-0 rounded-md bg-[var(--bg-subtle)]" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-[13px] font-semibold text-[var(--text-primary)]">
                          {tText(prov.name, language)}
                        </span>
                        <span className="shrink-0 text-[10px] font-medium text-[var(--text-muted)]">
                          {prov.isoCode}
                        </span>
                      </div>
                      <div className="truncate text-[11px] text-[var(--text-muted)] tabular-nums">
                        {formatNumber(prov.population.total, language)} ·{' '}
                        {formatNumber(prov.areaKm2, language)} km² · {prov.districtCount}{' '}
                        {t('levels.district')}
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)]" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Landmark Filters */}
          <div className="space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                <Filter className="h-3 w-3" />
                {t('overview.filterCategory')}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--accent-bronze)] hover:underline"
                >
                  <RotateCcw className="h-3 w-3" />
                  {t('overview.resetFilters')}
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <select
                value={filters.category}
                onChange={(e) => setFilter('category', e.target.value as LandmarkCategory | 'all')}
                aria-label={t('overview.filterCategory')}
                className="h-8 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-xs text-[var(--text-primary)]"
              >
                <option value="all">{t('overview.allRegions')}</option>
                {(Object.keys(LANDMARK_CATEGORY_META) as LandmarkCategory[]).map((cat) => (
                  <option key={cat} value={cat}>
                    {language === 'km'
                      ? LANDMARK_CATEGORY_META[cat].km
                      : LANDMARK_CATEGORY_META[cat].en}
                  </option>
                ))}
              </select>

              <select
                value={filters.unescoStatus}
                onChange={(e) =>
                  setFilter(
                    'unescoStatus',
                    e.target.value as 'all' | 'world-heritage' | 'tentative' | 'national-heritage' | 'none',
                  )
                }
                aria-label={t('overview.filterHeritage')}
                className="h-8 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-xs text-[var(--text-primary)]"
              >
                <option value="all">All Heritage Status</option>
                <option value="world-heritage">UNESCO World Heritage</option>
                <option value="tentative">UNESCO Tentative List</option>
                <option value="national-heritage">National Heritage</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-3 pt-1 text-xs text-[var(--text-secondary)]">
              <label className="flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={filters.onlyWithPhotos}
                  onChange={(e) => setFilter('onlyWithPhotos', e.target.checked)}
                  className="accent-[var(--accent-forest)]"
                />
                <Camera className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                <span>{t('overview.onlyPhotos')}</span>
              </label>
              <label className="flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={filters.onlyWith3DModel}
                  onChange={(e) => setFilter('onlyWith3DModel', e.target.checked)}
                  className="accent-[var(--accent-forest)]"
                />
                <Box className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
                <span>{t('overview.only3D')}</span>
              </label>
            </div>
          </div>

          {/* Filtered Landmarks List */}
          <ul className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            {filteredLandmarks.map((lm) => {
              const cover = getLandmarkPhotos(lm.id)[0];
              const cat = LANDMARK_CATEGORY_META[lm.category];
              return (
                <li key={lm.id}>
                  <button
                    type="button"
                    onClick={() => {
                      navigate(`/landmark/${lm.id}`);
                      requestCamera({ center: lm.coordinates, zoom: 12.2 });
                    }}
                    className="group flex w-full items-center gap-3 px-3 py-2.5 text-left transition hover:bg-[var(--bg-subtle)]/70"
                  >
                    {cover ? (
                      <img
                        src={cover.thumbSrc}
                        alt={language === 'km' ? cover.altKm : cover.altEn}
                        loading="lazy"
                        className="h-10 w-12 shrink-0 rounded-md object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-12 shrink-0 items-center justify-center rounded-md bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                        <LandmarkIcon className="h-4 w-4" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-[13px] font-semibold text-[var(--text-primary)]">
                          {tText(lm.name, language)}
                        </span>
                        {lm.modelId && (
                          <span className="shrink-0 rounded bg-[var(--accent-bronze)]/15 px-1.5 py-0.5 text-[9px] font-bold text-[var(--accent-bronze)]">
                            3D
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: cat.color }}
                        />
                        <span className="truncate">{language === 'km' ? cat.km : cat.en}</span>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition group-hover:translate-x-0.5" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
