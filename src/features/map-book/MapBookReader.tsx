import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, ExternalLink, MapPin } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { PhotoGallery } from '@/components/PhotoGallery';
import { getDistrictsByProvince } from '@/data/districts';
import { getLandmarkById, getLandmarksByProvince, LANDMARK_CATEGORY_META } from '@/data/landmarks';
import { getLandmarkPhotos, getProvincePhotos } from '@/data/media';
import { getProvinceById, PROVINCES_BY_ID, REGION_LABELS } from '@/data/provinces';
import { DATA_SOURCES } from '@/data/sources';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { formatCoords, formatDecimal, formatNumber, tText } from '@/utils/format';
import { findNearbyLandmarks } from '@/utils/geo';

interface MapBookReaderProps {
  mode: 'province' | 'landmark';
}

export function MapBookReader({ mode }: MapBookReaderProps) {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);

  const province = mode === 'province' && id ? getProvinceById(id) : undefined;
  const landmark = mode === 'landmark' && id ? getLandmarkById(id) : undefined;
  const parentProvince = landmark ? getProvinceById(landmark.provinceId) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const title = province
      ? `${province.name.en} — Khmer Map Book`
      : landmark
        ? `${landmark.name.en} — Khmer Map Book`
        : 'Khmer Map Book';
    document.title = title;
  }, [province, landmark]);

  if ((mode === 'province' && !province) || (mode === 'landmark' && !landmark)) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-canvas)] p-6 text-center">
        <BookOpen className="mb-3 h-10 w-10 text-[var(--accent-bronze)]" />
        <h1 className="font-editorial text-2xl font-semibold">Chapter not found</h1>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[var(--accent-forest)] px-4 py-2 text-sm font-medium text-[var(--accent-on-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('nav.backToMap')}
        </button>
      </div>
    );
  }

  const photos = province
    ? getProvincePhotos(province.id)
    : landmark
      ? getLandmarkPhotos(landmark.id)
      : [];
  const hero = photos[0];
  const returnPath = province ? `/province/${province.id}` : `/landmark/${landmark?.id}`;

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Editorial Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="hover:opacity-90">
            <BrandLogo />
          </Link>
          <button
            type="button"
            onClick={() => navigate(returnPath)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t('nav.backToMap')}
          </button>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Chapter Folio Header */}
        <header className="space-y-4 border-b border-[var(--border-subtle)] pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-bronze)]">
            <span>{t('nav.mapBook')}</span>
            <span>·</span>
            {province && (
              <span>
                {province.isoCode} · {tText(REGION_LABELS[province.region], language)}
              </span>
            )}
            {landmark && (
              <span>
                {language === 'km'
                  ? LANDMARK_CATEGORY_META[landmark.category].km
                  : LANDMARK_CATEGORY_META[landmark.category].en}
                {parentProvince ? ` · ${tText(parentProvince.name, language)}` : ''}
              </span>
            )}
          </div>

          <h1 className="font-editorial text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {province ? tText(province.name, language) : tText(landmark!.name, language)}
          </h1>
          <p className="font-khmer text-lg text-[var(--text-muted)]">
            {province
              ? language === 'km'
                ? province.name.en
                : province.name.km
              : language === 'km'
                ? landmark!.name.en
                : landmark!.name.km}
          </p>

          <p className="max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {province ? tText(province.overview, language) : tText(landmark!.summary, language)}
          </p>
        </header>

        {/* Full-Width Editorial Cover Photograph */}
        {hero && (
          <figure className="my-8 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-sm">
            <img
              src={hero.src}
              alt={language === 'km' ? hero.altKm : hero.altEn}
              className="aspect-[16/9] w-full object-cover"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs text-[var(--text-muted)]">
              <span>{language === 'km' ? hero.captionKm : hero.captionEn}</span>
              <span>
                {hero.photographer} · {hero.license}
              </span>
            </figcaption>
          </figure>
        )}

        {/* PROVINCE CHAPTER BODY */}
        {province && (
          <div className="space-y-10">
            {/* Geographic Fact Ledger */}
            <dl className="grid grid-cols-2 gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:grid-cols-4">
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  {t('detail.capitalLabel')}
                </dt>
                <dd className="mt-1 font-editorial text-lg font-semibold">
                  {tText(province.capital, language)}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Pop. ({province.population.year})
                </dt>
                <dd className="mt-1 font-editorial text-lg font-semibold tabular-nums">
                  {formatNumber(province.population.total, language)}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  {t('overview.areaLabel')}
                </dt>
                <dd className="mt-1 font-editorial text-lg font-semibold tabular-nums">
                  {formatNumber(province.areaKm2, language)} km²
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  {t('overview.densityLabel')}
                </dt>
                <dd className="mt-1 font-editorial text-lg font-semibold tabular-nums">
                  {formatDecimal(province.populationDensity, 1)} /km²
                </dd>
              </div>
            </dl>

            <section className="space-y-3">
              <h2 className="font-editorial text-2xl font-semibold">I. {t('detail.geography')}</h2>
              <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {tText(province.geography.terrain, language)}
              </p>
              <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {tText(province.geography.climate, language)}{' '}
                {tText(province.geography.naturalResources, language)}
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-editorial text-2xl font-semibold">
                II. {t('detail.historyCulture')}
              </h2>
              <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {tText(province.historyAndCulture.summary, language)}
              </p>
              <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {tText(province.historyAndCulture.culturalIdentity, language)}
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-editorial text-2xl font-semibold">III. {t('detail.economy')}</h2>
              <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {tText(province.economy.summary, language)}
              </p>
              <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {tText(province.economy.transport, language)}
              </p>
            </section>

            {/* Landmarks in this Province */}
            <section className="space-y-4">
              <h2 className="font-editorial text-2xl font-semibold">
                IV. {t('detail.attractions')}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {getLandmarksByProvince(province.id).map((lm) => (
                  <Link
                    key={lm.id}
                    to={`/book/landmark/${lm.id}`}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition hover:border-[var(--accent-bronze)]"
                  >
                    <div className="font-editorial text-lg font-semibold text-[var(--text-primary)]">
                      {tText(lm.name, language)}
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-[var(--text-secondary)]">
                      {tText(lm.summary, language)}
                    </p>
                  </Link>
                ))}
              </div>
            </section>

            {/* Administrative Districts */}
            <section className="space-y-3">
              <h2 className="font-editorial text-2xl font-semibold">
                V. {t('detail.administration')} ({getDistrictsByProvince(province.id).length})
              </h2>
              <div className="flex flex-wrap gap-2">
                {getDistrictsByProvince(province.id).map((d) => (
                  <span
                    key={d.id}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                  >
                    {d.nameEn}
                  </span>
                ))}
              </div>
            </section>

            {/* Neighboring Chapters */}
            <section className="space-y-3 border-t border-[var(--border-subtle)] pt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {t('detail.neighborsLabel')}
              </h3>
              <div className="flex flex-wrap gap-2">
                {province.geography.neighbors.map((nid) => {
                  const np = PROVINCES_BY_ID[nid];
                  if (!np) return null;
                  return (
                    <Link
                      key={nid}
                      to={`/book/province/${nid}`}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium hover:border-[var(--accent-bronze)]"
                    >
                      {tText(np.name, language)}
                    </Link>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* LANDMARK CHAPTER BODY */}
        {landmark && (
          <div className="space-y-10">
            <section className="space-y-4">
              <h2 className="font-editorial text-2xl font-semibold">
                I. Historical Context & Significance
              </h2>
              <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {tText(landmark.history, language)}
              </p>
              <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {tText(landmark.culturalSignificance, language)}
              </p>
              <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-[var(--text-muted)] tabular-nums">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
                {formatCoords(landmark.coordinates)}
              </div>
            </section>

            {landmark.templeMeta && (
              <section className="space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
                <h2 className="font-editorial text-2xl font-semibold">
                  II. {t('detail.templeArchitecture')}
                </h2>
                <dl className="grid gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-[var(--text-muted)]">
                      {t('detail.constructionPeriod')}
                    </dt>
                    <dd className="mt-1 font-medium">
                      {tText(landmark.templeMeta.constructionPeriod, language)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-[var(--text-muted)]">
                      {t('detail.associatedKing')}
                    </dt>
                    <dd className="mt-1 font-medium">
                      {tText(landmark.templeMeta.associatedKing, language)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-[var(--text-muted)]">
                      {t('detail.architecturalStyle')}
                    </dt>
                    <dd className="mt-1 font-medium">
                      {tText(landmark.templeMeta.architecturalStyle, language)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-[var(--text-muted)]">
                      {t('detail.originalDedication')}
                    </dt>
                    <dd className="mt-1 font-medium">
                      {tText(landmark.templeMeta.originalDedication, language)}
                    </dd>
                  </div>
                </dl>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {tText(landmark.templeMeta.architecturalFeatures, language)}
                </p>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {tText(landmark.templeMeta.conservation, language)}
                </p>
              </section>
            )}

            {landmark.natureMeta && (
              <section className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
                <h2 className="font-editorial text-2xl font-semibold">
                  II. {t('detail.natureProfile')}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {tText(landmark.natureMeta.ecosystem, language)}
                </p>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {tText(landmark.natureMeta.biodiversity, language)}
                </p>
              </section>
            )}

            {/* Nearby Related Chapters */}
            <section className="space-y-3">
              <h2 className="font-editorial text-2xl font-semibold">
                {t('detail.nearbyLandmarks')}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {findNearbyLandmarks(landmark.coordinates, landmark.id, 4).map(
                  ({ landmark: nl, distanceKm }) => (
                    <Link
                      key={nl.id}
                      to={`/book/landmark/${nl.id}`}
                      className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 transition hover:border-[var(--accent-bronze)]"
                    >
                      <span className="font-medium text-[var(--text-primary)]">
                        {tText(nl.name, language)}
                      </span>
                      <span className="text-xs text-[var(--text-muted)] tabular-nums">
                        {formatDecimal(distanceKm, 1)} km
                      </span>
                    </Link>
                  ),
                )}
              </div>
            </section>
          </div>
        )}

        {/* Editorial Photography Gallery */}
        {photos.length > 1 && (
          <section className="mt-10 space-y-4">
            <h2 className="font-editorial text-2xl font-semibold">{t('detail.photography')}</h2>
            <PhotoGallery photos={photos} variant="editorial" />
          </section>
        )}

        {/* Verified Source Bibliography */}
        <footer className="mt-12 border-t border-[var(--border-subtle)] pt-6">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {t('detail.sources')}
          </h3>
          <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
            {(province?.sourceIds ?? landmark?.sourceIds ?? []).map((sid) => {
              const src = DATA_SOURCES[sid];
              if (!src) return null;
              return (
                <li key={sid}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] hover:text-[var(--accent-bronze)]"
                  >
                    {src.title} ({src.organization}, {src.referenceYear})
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              );
            })}
          </ul>
        </footer>
      </article>
    </div>
  );
}
