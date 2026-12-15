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
import { PronunciationButton } from '@/components/PronunciationButton';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { getCommunesByProvince, getVillagesByCommune } from '@/data/admin-hierarchy';
import { getDistrictsByProvince } from '@/data/districts';
import { getLandmarksByProvince, LANDMARK_CATEGORY_META } from '@/data/landmarks';
import { getLandmarkPhotos, getProvincePhotos } from '@/data/media';
import { getAuthoritativeProvinceName, PROVINCES_BY_ID, REGION_LABELS } from '@/data/provinces';
import { DATA_SOURCES } from '@/data/sources';
import type { ProvinceProfile } from '@/schemas/atlas.schema';
import {
  isSavedOffline,
  removeOfflineChapter,
  saveChapterForOffline,
} from '@/services/offline';
import { resolveOfflineImageUrls } from '@/services/mediaResolver';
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
  const selectNational = useAtlasStore((s) => s.selectNational);
  const requestCamera = useAtlasStore((s) => s.requestCamera);
  const favoriteProvinces = useAtlasStore((s) => s.favoriteProvinces);
  const toggleFavoriteProvince = useAtlasStore((s) => s.toggleFavoriteProvince);
  const visitedPlaces = useAtlasStore((s) => s.visitedPlaces);
  const toggleVisitedPlace = useAtlasStore((s) => s.toggleVisitedPlace);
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
    setActiveTab('overview');
  }, [province.id]);

  const authName = getAuthoritativeProvinceName(province.id);
  const photos = getProvincePhotos(province.id);
  const districts = getDistrictsByProvince(province.id);
  const communes = getCommunesByProvince(province.id);
  const landmarks = getLandmarksByProvince(province.id);
  const isFav = favoriteProvinces.includes(province.id);
  const isVisited = visitedPlaces.some((v) => v.type === 'province' && v.id === province.id);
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
      const urls = resolveOfflineImageUrls(photos.map((p) => p.src));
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

  const fullTitle =
    language === 'km'
      ? (authName?.fullAdminNameKm ?? province.name.km)
      : (authName?.fullAdminNameEn ?? province.name.en);

  const narrationTextEn = `${authName?.fullAdminNameEn ?? province.name.en}. ${province.overview.en} ${province.historyAndCulture.summary.en}`;
  const narrationTextKm = `${authName?.fullAdminNameKm ?? province.name.km}។ ${province.overview.km} ${province.historyAndCulture.summary.km}`;

  return (
    <div className="space-y-4 pb-8">
      {/* Breadcrumb & Back Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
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
        <ChevronRight className="h-3 w-3" />
        <span className="truncate font-medium text-[var(--text-primary)]">{fullTitle}</span>
      </nav>

      {/* Cover Photograph with High-Contrast Editorial Scrim */}
      {photos[0] && (
        <div className="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
          <ResponsiveImage
            src={photos[0].src}
            alt={language === 'km' ? photos[0].altKm : photos[0].altEn}
            preset="province-card"
            priority
            className="aspect-[16/9] w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-3.5 pt-10 pb-3 text-white">
            <div className="text-[10px] font-medium uppercase tracking-widest text-[#e6d6bc]">
              {province.isoCode}
              {authName?.ncddCode ? ` · NCDD ${authName.ncddCode}` : ''} ·{' '}
              {tText(REGION_LABELS[province.region], language)}
            </div>
            <div className="flex items-center gap-2">
              <h1 className="font-editorial text-2xl leading-tight font-semibold">
                {tText(province.name, language)}
              </h1>
              <PronunciationButton
                pronunciationId={`pronunciation:province:${province.id}`}
                khmerText={province.name.km}
                englishLabel={province.name.en}
                className="border-white/30 bg-black/40 text-[#f3dfb8] hover:bg-black/60"
              />
            </div>
            <div className="text-xs text-white/90">
              {language === 'km'
                ? `${authName?.fullAdminNameKm ?? province.name.km} · ${authName?.nameEn ?? province.name.en}`
                : `${authName?.fullAdminNameKm ?? province.name.km} · ${authName?.fullAdminNameEn ?? province.name.en}`}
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
          onClick={() => toggleVisitedPlace('province', province.id)}
          aria-pressed={isVisited}
          title={
            isVisited
              ? language === 'km'
                ? 'បានទៅទស្សនាផ្ទាល់'
                : 'Marked as visited in person'
              : language === 'km'
                ? 'សម្គាល់ថាបានទៅទស្សនា'
                : 'Mark province as visited'
          }
          className={cn(
            'inline-flex items-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-medium transition',
            isVisited
              ? 'border-emerald-600 bg-emerald-600/15 text-emerald-700 dark:text-emerald-300'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
          )}
        >
          <Check className="h-3.5 w-3.5" />
          <span>{language === 'km' ? 'បានទៅ' : 'Visited'}</span>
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
          title={
            savedOffline
              ? language === 'km'
                ? 'បានរក្សាទុកសម្រាប់អានក្រៅបណ្ដាញ'
                : 'Saved for offline reading'
              : language === 'km'
                ? 'រក្សាទុកជំពូកសម្រាប់អានក្រៅបណ្ដាញ'
                : 'Save chapter for offline reading'
          }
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
            {language === 'km'
              ? `ប្រជាជន (${province.population.year})`
              : `Pop. (${province.population.year})`}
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
            {formatNumber(province.areaKm2, language)} {language === 'km' ? 'គ.ម²' : 'km²'}
          </dd>
        </div>
        <div className="pl-2">
          <dt className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {t('overview.densityLabel')}
          </dt>
          <dd className="mt-0.5 text-xs font-semibold text-[var(--text-primary)] tabular-nums">
            {formatDecimal(province.populationDensity, 1)} {language === 'km' ? '/គ.ម²' : '/km²'}
          </dd>
        </div>
      </dl>

      {/* Active District Banner (Level 2) */}
      {activeDistrict && (
        <div className="rounded-lg border border-[var(--accent-bronze)]/50 bg-[var(--accent-bronze)]/10 p-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
                {t(`levels.${activeDistrict.adminType}`)} · ADM2
                {activeDistrict.establishedYear ? ` · Est. ${activeDistrict.establishedYear}` : ''}
              </div>
              <div className="text-sm font-semibold text-[var(--text-primary)]">
                {language === 'km'
                  ? (activeDistrict.fullAdminNameKm ?? activeDistrict.nameKm ?? activeDistrict.nameEn)
                  : activeDistrict.nameEn}
              </div>
              <div className="text-[11px] text-[var(--text-secondary)]">
                {language === 'km'
                  ? activeDistrict.nameEn
                  : (activeDistrict.fullAdminNameKm ?? activeDistrict.nameKm)}
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--text-muted)] tabular-nums">
                {formatCoords(activeDistrict.centroid)}
              </div>
              {activeDistrict.subDecreeNote && (
                <p className="mt-1 text-[10px] text-[var(--text-muted)]">
                  {activeDistrict.subDecreeNote}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => selectDistrict(null)}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 text-[11px] font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
            >
              {language === 'km' ? 'បិទ' : 'Clear'}
            </button>
          </div>
        </div>
      )}

      {/* Compact 3×2 Tab Switcher — Zero Right-Edge Clipping in EN & Khmer */}
      <div
        className="grid grid-cols-3 gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1 text-[11px] font-medium"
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
              'truncate rounded-md px-2 py-1.5 text-center transition',
              activeTab === id
                ? 'bg-[var(--accent-forest)] font-semibold text-[var(--accent-on-primary)]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          <AudioNarrationBar
            articleId={`province:${province.id}`}
            titleEn={authName?.fullAdminNameEn ?? province.name.en}
            titleKm={authName?.fullAdminNameKm ?? province.name.km}
            textEn={narrationTextEn}
            textKm={narrationTextKm}
          />

          <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
            {tText(province.overview, language)}
          </p>

          <div className="border-y border-[var(--border-subtle)] py-3 text-xs">
            <div className="grid grid-cols-2 gap-y-2">
              <div className="text-[var(--text-muted)]">{t('detail.capitalLabel')}</div>
              <div className="font-medium text-[var(--text-primary)]">
                {tText(province.capital, language)}
              </div>
              <div className="text-[var(--text-muted)]">
                {language === 'km' ? 'ជំរឿនឆ្នាំ ២០១៩' : '2019 Census'}
              </div>
              <div className="font-medium text-[var(--text-primary)] tabular-nums">
                {formatNumber(province.population.census2019, language)}{' '}
                {language === 'km' ? '(វិទ្យាស្ថានជាតិស្ថិតិ)' : '(NIS)'}
              </div>
              <div className="text-[var(--text-muted)]">
                {language === 'km' ? 'ស្រុក-ក្រុង-ខណ្ឌ (២០២៣)' : 'ADM2 Units (2023)'}
              </div>
              <div className="font-medium text-[var(--text-primary)] tabular-nums">
                {authName?.gazetteer2023DistrictCount ?? districts.length}
                {authName && authName.gazetteer2024DistrictCount > authName.gazetteer2023DistrictCount
                  ? ` (${authName.gazetteer2024DistrictCount} in 2024)`
                  : ''}
              </div>
              <div className="text-[var(--text-muted)]">
                {language === 'km' ? 'កូអរដោនេ' : 'Coordinates'}
              </div>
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

          {photos.length > 1 ? (
            <section className="space-y-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {t('detail.photography')}
              </h2>
              <PhotoGallery photos={photos} />
            </section>
          ) : photos[0] ? (
            <div className="text-[11px] text-[var(--text-muted)]">
              <span className="font-medium text-[var(--text-secondary)]">
                {t('detail.photoCredits')}:{' '}
              </span>
              {photos[0].photographer} ({photos[0].license}) ·{' '}
              <a
                href={photos[0].sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[var(--accent-bronze)]"
              >
                Wikimedia Commons
              </a>
            </div>
          ) : null}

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
                  <ResponsiveImage
                    src={cover.thumbSrc}
                    alt={language === 'km' ? cover.altKm : cover.altEn}
                    preset="thumbnail"
                    sizes="64px"
                    compactFallback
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
        <div className="space-y-4">
          <div className="flex items-start gap-2 rounded-lg bg-[var(--bg-canvas)] p-2.5 text-[11px] text-[var(--text-muted)]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-mekong)]" />
            <span>
              {language === 'km'
                ? 'ឈ្មោះស្រុក ក្រុង និងខណ្ឌយោងតាមបញ្ជីភូមិសាស្ត្រកម្ពុជាឆ្នាំ ២០២៣–២០២៤ (NCDD)។ ព្រំប្រទល់ពហុកោណយោងតាម geoBoundaries (២០១៤, ១៩៧ ស្រុក-ខណ្ឌ) ហើយអង្គភាពថ្មីក្រោយឆ្នាំ ២០១៤ បង្ហាញទីតាំងចំណុចដោយមិនប្រឌិតព្រំប្រទល់ឡើយ។'
                : 'District, Municipality, and Khan names follow the 2023–2024 Cambodia Gazetteer (NCDD). Polygon geometries come from geoBoundaries (ADM2) (2014, 197 polygons); post-2014 creations are mapped by documented center without fabricating boundaries.'}
            </span>
          </div>

          <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {districts.map((dist) => {
              const selected = dist.id === selectedDistrictId;
              const isPost2014 = dist.boundaryStatus === 'post-2014-no-polygon';
              return (
                <li key={dist.id}>
                  <button
                    type="button"
                    onClick={() => {
                      selectDistrict(dist.id, province.id);
                      if (isPost2014) {
                        requestCamera({ center: dist.centroid, zoom: 11.4 });
                      } else {
                        requestCamera({
                          bounds: [
                            [dist.bbox[0], dist.bbox[1]],
                            [dist.bbox[2], dist.bbox[3]],
                          ],
                        });
                      }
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
                        <div className="font-medium">
                          {language === 'km'
                            ? (dist.fullAdminNameKm ?? dist.nameKm ?? dist.nameEn)
                            : dist.nameEn}
                        </div>
                        <div className="text-[10px] opacity-80">
                          {language === 'km'
                            ? dist.nameEn
                            : `${dist.fullAdminNameKm ?? dist.nameKm ?? ''} · ${t(`levels.${dist.adminType}`)}`}
                          {isPost2014 && dist.establishedYear ? ` · Est. ${dist.establishedYear}` : ''}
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

          {/* Level 3 (Communes / Sangkats) & Level 4 (Villages) where verified records exist */}
          {communes.length > 0 && (
            <section className="space-y-2">
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {language === 'km'
                  ? `ឃុំ-សង្កាត់ និងភូមិសំខាន់ៗបានផ្ទៀងផ្ទាត់ (${communes.length})`
                  : `Verified Communes, Sangkats & Villages (${communes.length})`}
              </h3>
              <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {communes.map((cm) => {
                  const villages = getVillagesByCommune(cm.id);
                  return (
                    <li key={cm.id} className="py-2.5 text-xs">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <button
                            type="button"
                            onClick={() => requestCamera({ center: cm.coordinates, zoom: 12.6 })}
                            className="font-semibold text-[var(--text-primary)] hover:text-[var(--accent-forest)] hover:underline"
                          >
                            {language === 'km'
                              ? `${cm.adminType === 'sangkat' ? 'សង្កាត់' : 'ឃុំ'}${cm.nameKm}`
                              : `${cm.adminType === 'sangkat' ? 'Sangkat' : 'Commune'} ${cm.nameEn}`}
                          </button>
                          <span className="ml-1.5 text-[10px] text-[var(--text-muted)]">
                            {language === 'km' ? cm.nameEn : cm.nameKm}
                            {cm.ncddCode ? ` · #${cm.ncddCode}` : ''}
                          </span>
                        </div>
                        <span className="shrink-0 text-[10px] text-[var(--text-muted)] tabular-nums">
                          {cm.coordinates[1].toFixed(3)}°N
                        </span>
                      </div>
                      {(cm.noteEn || cm.noteKm) && (
                        <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                          {language === 'km' ? (cm.noteKm ?? cm.noteEn) : cm.noteEn}
                        </p>
                      )}
                      {villages.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {villages.map((v) => (
                            <button
                              key={v.id}
                              type="button"
                              onClick={() => requestCamera({ center: v.coordinates, zoom: 13.5 })}
                              className="rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[10px] text-[var(--text-secondary)] hover:border-[var(--accent-bronze)]"
                            >
                              {language === 'km' ? `ភូមិ${v.nameKm}` : `Phum ${v.nameEn}`}
                            </button>
                          ))}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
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
                {language === 'km' ? 'ប្រពៃណី និងវប្បធម៌រស់រវើក' : 'Living Traditions'}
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
              <div className="font-semibold text-[var(--text-primary)]">
                {language === 'km' ? 'ផលិតផលសំខាន់ៗ' : 'Key Products'}
              </div>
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
