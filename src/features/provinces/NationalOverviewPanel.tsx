import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  BookMarked,
  BookOpen,
  Box,
  Camera,
  ChevronRight,
  Compass,
  Filter,
  GraduationCap,
  Landmark as LandmarkIcon,
  MapPin,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { AudioNarrationBar } from '@/components/AudioNarrationBar';
import { DailyDiscoveryCard } from '@/components/DailyDiscoveryCard';
import { ResponsiveImage } from '@/components/ResponsiveImage';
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
    <div className="space-y-5 pb-8">
      {/* Editorial National Header */}
      <section className="space-y-3">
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

        <h1 className="font-editorial text-[26px] leading-tight font-semibold tracking-tight text-[var(--text-primary)]">
          {tText(CAMBODIA_OVERVIEW.name, language)}
        </h1>

        <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
          {tText(CAMBODIA_OVERVIEW.overview, language)}
        </p>

        <AudioNarrationBar
          articleId="country:cambodia"
          titleEn={CAMBODIA_OVERVIEW.name.en}
          titleKm={CAMBODIA_OVERVIEW.name.km}
          textEn={`${CAMBODIA_OVERVIEW.name.en}. ${CAMBODIA_OVERVIEW.overview.en}`}
          textKm={`${CAMBODIA_OVERVIEW.name.km}។ ${CAMBODIA_OVERVIEW.overview.km}`}
          routePath="/"
        />

        {/* Clean Editorial Hairline Ledger (No Boxed Dashboard Cards) */}
        <dl className="grid grid-cols-2 divide-x divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] py-3">
          <div className="pr-3">
            <dt className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              {t('overview.populationLabel')}
            </dt>
            <dd className="mt-0.5 font-editorial text-lg font-semibold text-[var(--text-primary)] tabular-nums">
              {formatNumber(NATIONAL_STATS.totalPopulation2024, language)}
            </dd>
            <dd className="text-[10px] text-[var(--text-muted)] tabular-nums">
              {t('overview.census2019Note')}
            </dd>
          </div>
          <div className="pl-3">
            <dt className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              {t('overview.areaLabel')}
            </dt>
            <dd className="mt-0.5 font-editorial text-lg font-semibold text-[var(--text-primary)] tabular-nums">
              {formatNumber(CAMBODIA_OVERVIEW.officialAreaKm2, language)} km²
            </dd>
            <dd className="text-[10px] text-[var(--text-muted)] tabular-nums">
              {NATIONAL_STATS.provinceCount} {t('overview.provincesCount')} ·{' '}
              {NATIONAL_STATS.totalDistricts} {t('overview.districtsCount')}
            </dd>
          </div>
        </dl>

        {/* Curated Editorial Entry Strip */}
        <div className="grid grid-cols-4 divide-x divide-[var(--border-subtle)] border-b border-[var(--border-subtle)] pb-3 text-center">
          {(
            [
              ['/journeys', language === 'km' ? 'ដំណើរ 3D' : 'Journeys', Compass],
              ['/stories', t('nav.stories'), BookMarked],
              ['/museum', t('nav.museum'), Sparkles],
              ['/quiz', language === 'km' ? 'សិក្សា' : 'Learn', GraduationCap],
            ] as const
          ).map(([path, label, Icon]) => (
            <button
              key={path}
              type="button"
              onClick={() => navigate(path)}
              className="group flex flex-col items-center gap-1 px-1 py-1 text-[11px] font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent-forest)]"
            >
              <Icon className="h-3.5 w-3.5 text-[var(--accent-bronze)] transition group-hover:scale-105" />
              <span className="truncate">{label}</span>
            </button>
          ))}
        </div>

        <DailyDiscoveryCard />
      </section>

      {/* Editorial Underline Switcher: Divisions vs Landmarks */}
      <div className="flex border-b border-[var(--border-subtle)] text-xs font-medium" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === 'provinces'}
          onClick={() => setViewMode('provinces')}
          className={cn(
            '-mb-px flex flex-1 items-center justify-center gap-1.5 border-b-2 pb-2 transition',
            viewMode === 'provinces'
              ? 'border-[var(--accent-forest)] font-semibold text-[var(--text-primary)]'
              : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]',
          )}
        >
          <MapPin className="h-3.5 w-3.5" />
          <span>
            {language === 'km' ? 'ខេត្ត-រាជធានី (២៥)' : `Provinces (${PROVINCES.length})`}
          </span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === 'landmarks'}
          onClick={() => setViewMode('landmarks')}
          className={cn(
            '-mb-px flex flex-1 items-center justify-center gap-1.5 border-b-2 pb-2 transition',
            viewMode === 'landmarks'
              ? 'border-[var(--accent-forest)] font-semibold text-[var(--text-primary)]'
              : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]',
          )}
        >
          <LandmarkIcon className="h-3.5 w-3.5" />
          <span>
            {language === 'km'
              ? `ទីតាំង (${filteredLandmarks.length})`
              : `Landmarks (${filteredLandmarks.length})`}
          </span>
        </button>
      </div>

      {viewMode === 'provinces' ? (
        <div className="space-y-3">
          {/* Region Filter Bar */}
          <div className="flex flex-wrap gap-1">
            {(['all', 'plains', 'tonle-sap', 'coastal', 'plateau-mountain'] as const).map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => setRegionFilter(reg)}
                className={cn(
                  'rounded-md px-2 py-1 text-[11px] font-medium transition',
                  regionFilter === reg
                    ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
                )}
              >
                {reg === 'all' ? t('overview.allRegions') : tText(REGION_LABELS[reg], language)}
              </button>
            ))}
          </div>

          {/* All 25 Administrative Divisions List */}
          <ul className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
            {filteredProvinces.map((prov) => {
              const cover = getProvincePhotos(prov.id)[0];
              return (
                <li key={prov.id}>
                  <button
                    type="button"
                    onClick={() => navigate(`/province/${prov.id}`)}
                    onMouseEnter={() => setHoveredProvinceId(prov.id)}
                    onMouseLeave={() => setHoveredProvinceId(null)}
                    className="group flex w-full items-center gap-3 py-2.5 text-left transition hover:bg-[var(--bg-subtle)]/50"
                  >
                    {cover ? (
                      <ResponsiveImage
                        src={cover.thumbSrc}
                        alt={language === 'km' ? cover.altKm : cover.altEn}
                        preset="thumbnail"
                        sizes="52px"
                        compactFallback
                        className="h-10 w-13 shrink-0 rounded-md object-cover"
                      />
                    ) : (
                      <div className="h-10 w-13 shrink-0 rounded-md bg-[var(--bg-subtle)]" />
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
                        {language === 'km'
                          ? prov.isCapitalMunicipality
                            ? 'ខណ្ឌ'
                            : 'ស្រុក/ក្រុង'
                          : prov.isCapitalMunicipality
                            ? 'Khans'
                            : prov.districtCount === 1
                              ? 'District'
                              : 'Districts'}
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
          <div className="space-y-2 border-b border-[var(--border-subtle)] pb-3">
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
                    e.target.value as
                      | 'all'
                      | 'world-heritage'
                      | 'tentative'
                      | 'national-heritage'
                      | 'none',
                  )
                }
                aria-label={t('overview.filterHeritage')}
                className="h-8 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-xs text-[var(--text-primary)]"
              >
                <option value="all">
                  {language === 'km' ? 'គ្រប់ស្ថានភាពបេតិកភណ្ឌ' : 'All Heritage Status'}
                </option>
                <option value="world-heritage">
                  {language === 'km' ? 'បេតិកភណ្ឌពិភពលោក UNESCO' : 'UNESCO World Heritage'}
                </option>
                <option value="tentative">
                  {language === 'km' ? 'បញ្ជីបម្រុង UNESCO' : 'UNESCO Tentative List'}
                </option>
                <option value="national-heritage">
                  {language === 'km' ? 'បេតិកភណ្ឌជាតិ' : 'National Heritage'}
                </option>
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
          <ul className="divide-y divide-[var(--border-subtle)]">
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
                    className="group flex w-full items-center gap-3 py-2.5 text-left transition hover:bg-[var(--bg-subtle)]/50"
                  >
                    {cover ? (
                      <ResponsiveImage
                        src={cover.thumbSrc}
                        alt={language === 'km' ? cover.altKm : cover.altEn}
                        preset="thumbnail"
                        sizes="52px"
                        compactFallback
                        className="h-10 w-13 shrink-0 rounded-md object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-13 shrink-0 items-center justify-center rounded-md bg-[var(--bg-subtle)] text-[var(--text-muted)]">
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
