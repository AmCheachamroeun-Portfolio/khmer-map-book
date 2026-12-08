import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Check,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  GitCompareArrows,
  Info,
  Landmark as LandmarkIcon,
  MapPin,
  Share2,
} from 'lucide-react';
import { AudioNarrationBar } from '@/components/AudioNarrationBar';
import { PhotoGallery } from '@/components/PhotoGallery';
import { getDistrictsByProvince } from '@/data/districts';
import { getLandmarksByProvince, LANDMARK_CATEGORY_META } from '@/data/landmarks';
import { getLandmarkPhotos, getProvincePhotos } from '@/data/media';
import { PROVINCES_BY_ID, REGION_LABELS } from '@/data/provinces';
import { DATA_SOURCES } from '@/data/sources';
import type { ProvinceProfile } from '@/schemas/atlas.schema';
import {
  isSavedOffline,
  removeOfflineChapter,
  saveChapterForOffline,
} from '@/services/offline';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { formatCoords, formatDecimal, formatNumber, tText } from '@/utils/format';

interface ProvinceDetailPanelProps {
  province: ProvinceProfile;
}

export function ProvinceDetailPanel({ province }: ProvinceDetailPanelProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const selectedDistrictId = useAtlasStore((s) => s.selectedDistrictId);
  const selectDistrict = useAtlasStore((s) => s.selectDistrict);
  const requestCamera = useAtlasStore((s) => s.requestCamera);
  const favoriteProvinces = useAtlasStore((s) => s.favoriteProvinces);
  const toggleFavoriteProvince = useAtlasStore((s) => s.toggleFavoriteProvince);
  const comparedProvinceIds = useAtlasStore((s) => s.comparedProvinceIds);
  const toggleCompareProvince = useAtlasStore((s) => s.toggleCompareProvince);

  const [activeTab, setActiveTab] = useState<
    'overview' | 'geography' | 'districts' | 'history' | 'economy' | 'landmarks'
  >('overview');
  const [copiedKey, setCopiedKey] = useState<'coords' | 'link' | null>(null);
  const [savedOffline, setSavedOffline] = useState<boolean>(() =>
    isSavedOffline('province', province.id),
  );

  useEffect(() => {
    setSavedOffline(isSavedOffline('province', province.id));
  }, [province.id]);

  const photos = getProvincePhotos(province.id);
  const districts = getDistrictsByProvince(province.id);
  const landmarks = getLandmarksByProvince(province.id);
  const isFav = favoriteProvinces.includes(province.id);
  const isCompared = comparedProvinceIds.includes(province.id);
  const activeDistrict = districts.find((d) => d.id === selectedDistrictId) ?? null;

  const copyText = (val: string, key: 'coords' | 'link') => {
    void navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleToggleOffline = async () => {
    if (savedOffline) {
      await removeOfflineChapter('province', province.id);
      setSavedOffline(false);
    } else {
      const urls = photos.flatMap((p) => [p.src, p.thumbSrc]);
      const ok = await saveChapterForOffline({
        id: province.id,
        type: 'province',
        titleEn: province.name.en,
        titleKm: province.name.km,
        urls,
      });
      if (ok) setSavedOffline(true);
    }
  };

  const narrationText = `${tText(province.name, language)}. ${tText(province.overview, language)} ${tText(province.historyAndCulture.summary, language)}`;

  return (
    <div className="space-y-4 pb-8">
      {/* Breadcrumb & Back Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-1 font-medium text-[var(--text-secondary)] hover:text-[var(--accent-forest)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t('levels.country')}
        </button>
        <ChevronRight className="h-3 w-3" />
        <span className="truncate font-medium text-[var(--text-primary)]">
          {tText(province.name, language)}
        </span>
      </nav>

      {/* Cover Photograph */}
      {photos[0] && (
        <div className="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
          <img
            src={photos[0].thumbSrc}
            alt={language === 'km' ? photos[0].altKm : photos[0].altEn}
            className="aspect-[16/9] w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-3.5 pt-8 pb-3 text-white">
            <div className="text-[10px] font-medium uppercase tracking-widest text-[#e6d6bc]">
              {province.isoCode} · {tText(REGION_LABELS[province.region], language)}
            </div>
            <h1 className="font-editorial text-2xl font-semibold leading-tight">
              {tText(province.name, language)}
            </h1>
            <div className="text-xs text-white/85">
              {language === 'km' ? province.name.en : province.name.km}
            </div>
          </div>
        </div>
      )}

      {/* Primary Action Strip */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => navigate(`/book/province/${province.id}`)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-forest)] px-3 py-2 text-xs font-medium text-[var(--accent-on-primary)] transition hover:bg-[var(--accent-forest-hover)]"
        >
          <BookOpen className="h-3.5 w-3.5" />
          {t('overview.openMapBook')}
        </button>
        <button
          type="button"
          onClick={() => toggleFavoriteProvince(province.id)}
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
          onClick={() => toggleCompareProvince(province.id)}
          aria-pressed={isCompared}
          title={isCompared ? t('detail.inCompare') : t('detail.addToCompare')}
          className={cn(
            'inline-flex items-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-medium transition',
            isCompared
              ? 'border-[var(--accent-mekong)] bg-[var(--accent-mekong)]/15 text-[var(--accent-mekong)]'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
          )}
        >
          <GitCompareArrows className="h-3.5 w-3.5" />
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
      </div>

      {/* Editorial Hairline Verified Statistics Strip */}
      <dl className="grid grid-cols-3 divide-x divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] py-2.5">
        <div className="pr-2">
          <dt className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            Pop. ({province.population.year})
          </dt>
          <dd className="mt-0.5 text-xs font-semibold text-[var(--text-primary)] tabular-nums">
            {formatNumber(province.population.total, language)}
          </dd>
        </div>
        <div className="px-2">
          <dt className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {t('overview.areaLabel')}
          </dt>
          <dd className="mt-0.5 text-xs font-semibold text-[var(--text-primary)] tabular-nums">
            {formatNumber(province.areaKm2, language)} km²
          </dd>
        </div>
        <div className="pl-2">
          <dt className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {t('overview.densityLabel')}
          </dt>
          <dd className="mt-0.5 text-xs font-semibold text-[var(--text-primary)] tabular-nums">
            {formatDecimal(province.populationDensity, 1)} /km²
          </dd>
        </div>
      </dl>

      {/* Active District Banner (Level 3) */}
      {activeDistrict && (
        <div className="rounded-lg border border-[var(--accent-bronze)]/50 bg-[var(--accent-bronze)]/10 p-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
                {t(`levels.${activeDistrict.adminType}`)} · ADM2
              </div>
              <div className="text-sm font-semibold text-[var(--text-primary)]">
                {activeDistrict.nameEn}
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--text-muted)] tabular-nums">
                {formatCoords(activeDistrict.centroid)}
              </div>
            </div>
            <button
              type="button"
              onClick={() => selectDistrict(null)}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 text-[11px] font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Refined Editorial Underline Sub-Navigation Tabs — Single Row, Zero Wrapping */}
      <div
        className="flex flex-nowrap gap-3.5 overflow-x-auto border-b border-[var(--border-subtle)] whitespace-nowrap"
        role="tablist"
      >
        {(
          [
            ['overview', t('tabs.overview')],
            ['landmarks', `${t('tabs.landmarks')} (${landmarks.length})`],
            ['districts', `${t('tabs.districts')} (${districts.length})`],
            ['geography', t('tabs.geography')],
            ['history', t('tabs.history')],
            ['economy', t('tabs.economy')],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={activeTab === id}
            onClick={() => setActiveTab(id)}
            className={cn(
              '-mb-px shrink-0 border-b-2 pb-2 text-xs font-medium transition',
              activeTab === id
                ? 'border-[var(--accent-forest)] font-semibold text-[var(--text-primary)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          <AudioNarrationBar text={narrationText} />

          <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
            {tText(province.overview, language)}
          </p>

          <div className="border-y border-[var(--border-subtle)] py-3 text-xs">
            <div className="grid grid-cols-2 gap-y-2">
              <div className="text-[var(--text-muted)]">{t('detail.capitalLabel')}</div>
              <div className="font-medium text-[var(--text-primary)]">
                {tText(province.capital, language)}
              </div>
              <div className="text-[var(--text-muted)]">2019 Census</div>
              <div className="font-medium text-[var(--text-primary)] tabular-nums">
                {formatNumber(province.population.census2019, language)} (NIS)
              </div>
              <div className="text-[var(--text-muted)]">Coordinates</div>
              <div className="font-medium text-[var(--text-primary)] tabular-nums">
                {formatCoords(province.coordinates)}
              </div>
            </div>
            <div className="mt-3 flex gap-3 border-t border-[var(--border-subtle)] pt-2.5">
              <button
                type="button"
                onClick={() => copyText(formatCoords(province.coordinates), 'coords')}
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

          <section className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t('detail.photography')}
            </h2>
            <PhotoGallery photos={photos} />
          </section>

          <section className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t('detail.sources')}
            </h2>
            <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] text-xs">
              {province.sourceIds.map((sid) => {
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
      )}

      {activeTab === 'landmarks' && (
        <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
          {landmarks.map((lm) => {
            const cover = getLandmarkPhotos(lm.id)[0];
            const cat = LANDMARK_CATEGORY_META[lm.category];
            return (
              <button
                key={lm.id}
                type="button"
                onClick={() => {
                  navigate(`/landmark/${lm.id}`);
                  requestCamera({ center: lm.coordinates, zoom: 12.2 });
                }}
                className="flex w-full items-center gap-3 py-2.5 text-left transition hover:bg-[var(--bg-subtle)]/50"
              >
                {cover ? (
                  <img
                    src={cover.thumbSrc}
                    alt={language === 'km' ? cover.altKm : cover.altEn}
                    loading="lazy"
                    className="h-14 w-16 shrink-0 rounded-md object-cover"
                  />
                ) : (
                  <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded-md bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                    <LandmarkIcon className="h-5 w-5" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] font-semibold text-[var(--text-primary)]">
                    {tText(lm.name, language)}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium" style={{ color: cat.color }}>
                    {language === 'km' ? cat.km : cat.en}
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-[11px] text-[var(--text-muted)]">
                    {tText(lm.summary, language)}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
              </button>
            );
          })}
        </div>
      )}

      {activeTab === 'districts' && (
        <div className="space-y-3">
          <div className="flex items-start gap-2 rounded-lg bg-[var(--bg-canvas)] p-2.5 text-[11px] text-[var(--text-muted)]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-mekong)]" />
            <span>{t('detail.districtNotice')}</span>
          </div>
          <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {districts.map((dist) => {
              const selected = dist.id === selectedDistrictId;
              return (
                <li key={dist.id}>
                  <button
                    type="button"
                    onClick={() => {
                      selectDistrict(dist.id, province.id);
                      requestCamera({
                        bounds: [
                          [dist.bbox[0], dist.bbox[1]],
                          [dist.bbox[2], dist.bbox[3]],
                        ],
                      });
                    }}
                    className={cn(
                      'flex w-full items-center justify-between px-2 py-2.5 text-left text-xs transition',
                      selected
                        ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                        : 'hover:bg-[var(--bg-subtle)]',
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 opacity-75" />
                      <div>
                        <div className="font-medium">{dist.nameEn}</div>
                        <div className="text-[10px] opacity-75">
                          {t(`levels.${dist.adminType}`)}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] opacity-75 tabular-nums">
                      {dist.centroid[1].toFixed(2)}°N
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {activeTab === 'geography' && (
        <div className="space-y-3 text-[13px] text-[var(--text-secondary)]">
          <p className="leading-relaxed">{tText(province.geography.terrain, language)}</p>
          <div className="space-y-2.5 border-y border-[var(--border-subtle)] py-3 text-xs">
            {province.geography.mountains.length > 0 && (
              <div>
                <div className="font-semibold text-[var(--text-primary)]">
                  {t('detail.mountainsLabel')}
                </div>
                <div className="mt-0.5 text-[var(--text-secondary)]">
                  {province.geography.mountains.join(' · ')}
                </div>
              </div>
            )}
            <div>
              <div className="font-semibold text-[var(--text-primary)]">
                {t('detail.riversLabel')}
              </div>
              <div className="mt-0.5 text-[var(--text-secondary)]">
                {province.geography.rivers.join(' · ')}
              </div>
            </div>
            <div>
              <div className="font-semibold text-[var(--text-primary)]">
                {t('detail.climateLabel')}
              </div>
              <div className="mt-0.5 text-[var(--text-secondary)]">
                {tText(province.geography.climate, language)}
              </div>
            </div>
            <div>
              <div className="font-semibold text-[var(--text-primary)]">
                {t('detail.resourcesLabel')}
              </div>
              <div className="mt-0.5 text-[var(--text-secondary)]">
                {tText(province.geography.naturalResources, language)}
              </div>
            </div>
          </div>

          <div>
            <div className="mb-1.5 text-xs font-semibold text-[var(--text-primary)]">
              {t('detail.neighborsLabel')}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {province.geography.neighbors.map((nid) => {
                const np = PROVINCES_BY_ID[nid];
                if (!np) return null;
                return (
                  <button
                    key={nid}
                    type="button"
                    onClick={() => navigate(`/province/${nid}`)}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-bronze)]"
                  >
                    {tText(np.name, language)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="space-y-4 text-[13px] text-[var(--text-secondary)]">
          <p className="leading-relaxed">{tText(province.historyAndCulture.summary, language)}</p>
          <p className="leading-relaxed">
            {tText(province.historyAndCulture.culturalIdentity, language)}
          </p>
          {province.historyAndCulture.traditions.length > 0 && (
            <div>
              <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Living Traditions
              </h3>
              <ul className="list-disc space-y-1 pl-4 text-xs">
                {province.historyAndCulture.traditions.map((tr, i) => (
                  <li key={i}>{tText(tr, language)}</li>
                ))}
              </ul>
            </div>
          )}
          {province.historyAndCulture.milestones.length > 0 && (
            <div className="space-y-2 border-l-2 border-[var(--accent-bronze)]/50 pl-3">
              {province.historyAndCulture.milestones.map((m, i) => (
                <div key={i} className="text-xs">
                  <div className="font-semibold text-[var(--accent-bronze)]">{m.period}</div>
                  <div className="text-[var(--text-primary)]">{tText(m.event, language)}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'economy' && (
        <div className="space-y-3 text-[13px] text-[var(--text-secondary)]">
          <p className="leading-relaxed">{tText(province.economy.summary, language)}</p>
          <div className="space-y-2.5 border-y border-[var(--border-subtle)] py-3 text-xs">
            <div>
              <div className="font-semibold text-[var(--text-primary)]">Key Products</div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4">
                {province.economy.keyProducts.map((p, i) => (
                  <li key={i}>{tText(p, language)}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-semibold text-[var(--text-primary)]">
                {t('detail.transportLabel')}
              </div>
              <p className="mt-0.5">{tText(province.economy.transport, language)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
