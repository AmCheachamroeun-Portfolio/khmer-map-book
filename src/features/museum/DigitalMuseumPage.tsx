import { lazy, Suspense, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Box, ExternalLink, Landmark, Moon, Search, Sun } from 'lucide-react';
import { AudioNarrationBar } from '@/components/AudioNarrationBar';
import { BrandLogo } from '@/components/BrandLogo';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { getLandmarkById } from '@/data/landmarks';
import { getLandmarkPhotos, getModelById } from '@/data/media';
import { MUSEUM_ARTIFACTS, MUSEUM_MEDIA } from '@/data/museum-artifacts';
import type { MuseumArtifact } from '@/schemas/experiences.schema';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

const HeritageModelViewer = lazy(() =>
  import('@/features/model-viewer/HeritageModelViewer').then((m) => ({
    default: m.HeritageModelViewer,
  })),
);

const CATEGORY_LABELS: Record<MuseumArtifact['category'] | 'all', { en: string; km: string }> = {
  all: { en: 'All Exhibitions', km: 'វត្ថុតាំងបង្ហាញទាំងអស់' },
  bronze: { en: 'Bronze Artifacts', km: 'វត្ថុសំរឹទ្ធ' },
  sculpture: { en: 'Stone Sculptures', km: 'បដិមាថ្មភក់' },
  carving: { en: 'Architectural Carvings', km: 'ចម្លាក់ស្ថាបត្យកម្ម' },
  'religious-object': { en: 'Sacred Objects', km: 'វត្ថុស័ក្តិសិទ្ធិ' },
  inscription: { en: 'Epigraphy & Inscriptions', km: 'សិលាចារឹក' },
};

export function DigitalMuseumPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const setLanguage = useAtlasStore((s) => s.setLanguage);
  const resolvedTheme = useAtlasStore((s) => s.resolvedTheme);
  const setTheme = useAtlasStore((s) => s.setTheme);
  const [category, setCategory] = useState<MuseumArtifact['category'] | 'all'>('all');
  const [query, setQuery] = useState('');

  const activeArtifact = id ? MUSEUM_ARTIFACTS.find((a) => a.id === id) : undefined;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MUSEUM_ARTIFACTS.filter((a) => {
      if (category !== 'all' && a.category !== category) return false;
      if (!q) return true;
      return (
        a.title.en.toLowerCase().includes(q) ||
        a.title.km.toLowerCase().includes(q) ||
        a.material.en.toLowerCase().includes(q) ||
        a.holdingInstitution.en.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const getArtifactImage = (art: MuseumArtifact) => {
    if (art.mediaKey && MUSEUM_MEDIA[art.mediaKey]) return MUSEUM_MEDIA[art.mediaKey];
    if (art.fallbackPhotoLandmarkId) {
      const ph = getLandmarkPhotos(art.fallbackPhotoLandmarkId)[0];
      if (ph) return { src: ph.src, thumbSrc: ph.thumbSrc, license: ph.license, sourceUrl: ph.sourceUrl };
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Editorial Museum Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="hover:opacity-90">
            <BrandLogo />
          </Link>
          <div className="flex items-center gap-2">
            <div className="flex overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={cn(
                  'rounded px-2 py-0.5',
                  language === 'en'
                    ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                    : 'text-[var(--text-secondary)]',
                )}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('km')}
                className={cn(
                  'rounded px-2 py-0.5 font-khmer',
                  language === 'km'
                    ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                    : 'text-[var(--text-secondary)]',
                )}
              >
                ខ្មែរ
              </button>
            </div>
            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle theme"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-[var(--accent-forest)]" />
              )}
            </button>
            {activeArtifact && (
              <button
                type="button"
                onClick={() => navigate('/museum')}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {language === 'km' ? 'ត្រឡប់ទៅសាលតាំងបង្ហាញ' : 'All Artifacts'}
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {language === 'km' ? 'ត្រឡប់ទៅផែនទី' : 'Return to Atlas'}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        {activeArtifact ? (
          <article className="mx-auto max-w-4xl space-y-8">
            <header className="space-y-3 border-b border-[var(--border-subtle)] pb-6">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-bronze)]">
                {tText(CATEGORY_LABELS[activeArtifact.category], language)} ·{' '}
                {tText(activeArtifact.dateLabel, language)}
              </div>
              <h1 className="font-editorial text-3xl font-semibold tracking-tight sm:text-4xl">
                {tText(activeArtifact.title, language)}
              </h1>
              <p className="font-khmer text-base text-[var(--text-secondary)]">
                {language === 'km' ? activeArtifact.title.en : activeArtifact.title.km}
              </p>
              <AudioNarrationBar
                articleId={`museum:${activeArtifact.id}`}
                titleEn={activeArtifact.title.en}
                titleKm={activeArtifact.title.km}
                textEn={`${activeArtifact.title.en} (${activeArtifact.dateLabel.en}). ${activeArtifact.summary.en} ${activeArtifact.culturalSignificance.en}`}
                textKm={`${activeArtifact.title.km} (${activeArtifact.dateLabel.km})។ ${activeArtifact.summary.km} ${activeArtifact.culturalSignificance.km}`}
                routePath={`/museum/${activeArtifact.id}`}
              />
            </header>

            {/* Interactive 3D Scan OR Museum Plate Photograph */}
            {activeArtifact.modelId && getModelById(activeArtifact.modelId) ? (
              <ErrorBoundary fallbackTitle="3D artifact viewer unavailable">
                <Suspense
                  fallback={
                    <div className="flex h-80 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs text-[var(--text-muted)]">
                      Loading verified 3D artifact scan…
                    </div>
                  }
                >
                  <HeritageModelViewer model={getModelById(activeArtifact.modelId)!} />
                </Suspense>
              </ErrorBoundary>
            ) : (
              (() => {
                const img = getArtifactImage(activeArtifact);
                if (!img) return null;
                return (
                  <figure className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#141d1a]">
                    <img
                      src={img.src}
                      alt={tText(activeArtifact.title, language)}
                      className="mx-auto max-h-[540px] w-full object-contain"
                    />
                  </figure>
                );
              })()
            )}

            {/* Curatorial Ledger */}
            <dl className="grid gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {language === 'km' ? 'សម្ភារៈ' : 'Material'}
                </dt>
                <dd className="mt-1 font-medium">{tText(activeArtifact.material, language)}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {language === 'km' ? 'ប្រភពដើម' : 'Verified Origin'}
                </dt>
                <dd className="mt-1 font-medium">{tText(activeArtifact.originLabel, language)}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {language === 'km' ? 'ស្ថាប័នរក្សាទុក និងប្រភព' : 'Holding Institution & Provenance'}
                </dt>
                <dd className="mt-1 font-medium">
                  {tText(activeArtifact.holdingInstitution, language)}
                </dd>
              </div>
            </dl>

            <section className="space-y-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              <p className="text-[var(--text-primary)]">{tText(activeArtifact.summary, language)}</p>
              <p>{tText(activeArtifact.culturalSignificance, language)}</p>
            </section>

            {/* Related Cambodian Landmarks */}
            <section className="space-y-3 border-t border-[var(--border-subtle)] pt-6">
              <h2 className="font-editorial text-xl font-semibold">
                {language === 'km' ? 'ទីតាំងប្រវត្តិសាស្ត្រពាក់ព័ន្ធលើផែនទី' : 'Related Sites on the Atlas'}
              </h2>
              <div className="flex flex-wrap gap-2">
                {activeArtifact.relatedLandmarkIds.map((lid) => {
                  const lm = getLandmarkById(lid);
                  if (!lm) return null;
                  return (
                    <Link
                      key={lid}
                      to={`/landmark/${lid}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium hover:border-[var(--accent-bronze)]"
                    >
                      <Landmark className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
                      {tText(lm.name, language)}
                    </Link>
                  );
                })}
              </div>
            </section>

            <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-5 text-xs text-[var(--text-muted)]">
              <span>License: {activeArtifact.license}</span>
              <a
                href={activeArtifact.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--accent-bronze)] hover:underline"
              >
                Open Archival Record <ExternalLink className="h-3 w-3" />
              </a>
            </footer>
          </article>
        ) : (
          <div className="space-y-8">
            <header className="max-w-3xl space-y-3">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-bronze)]">
                {language === 'km' ? 'ការតាំងពិព័រណ៍បេតិកភណ្ឌឌីជីថល' : 'Curated Digital Exhibition'}
              </div>
              <h1 className="font-editorial text-4xl font-semibold tracking-tight sm:text-5xl">
                {language === 'km' ? 'សារមន្ទីរបេតិកភណ្ឌឌីជីថលខ្មែរ' : 'Digital Heritage Museum'}
              </h1>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {language === 'km'
                  ? 'ស្វែងយល់ពីស្នាដៃបដិមាថ្មភក់ វត្ថុសំរឹទ្ធ ចម្លាក់ និងសិលាចារឹកខ្មែរពិតប្រាកដដែលមានប្រភព និងអាជ្ញាប័ណ្ណច្បាស់លាស់ពីសារមន្ទីរជាតិកម្ពុជា និងសារមន្ទីរអន្តរជាតិ។'
                  : 'An open-licensed gallery of verified Cambodian sculptures, bronze ritual objects, sandstone carvings, and Old Khmer epigraphy from the National Museum of Cambodia and international open-access collections.'}
              </p>
            </header>

            {/* Exhibition Controls */}
            <div className="flex flex-col gap-3 border-y border-[var(--border-subtle)] py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(CATEGORY_LABELS) as (MuseumArtifact['category'] | 'all')[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={cn(
                      'rounded-md border px-2.5 py-1.5 text-xs font-medium transition',
                      category === cat
                        ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
                    )}
                  >
                    {tText(CATEGORY_LABELS[cat], language)}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={language === 'km' ? 'ស្វែងរកវត្ថុបុរាណ…' : 'Filter artifacts…'}
                  aria-label="Filter museum artifacts"
                  className="h-9 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] pr-3 pl-8 text-xs text-[var(--text-primary)]"
                />
              </div>
            </div>

            {/* Museum Exhibition Plates */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((art) => {
                const img = getArtifactImage(art);
                return (
                  <Link
                    key={art.id}
                    to={`/museum/${art.id}`}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition hover:border-[var(--accent-bronze)]"
                  >
                    <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#141d1a]">
                      {art.modelId && !art.mediaKey ? (
                        <div className="flex flex-col items-center justify-center gap-2 px-4 text-center text-[#e6d6bc]">
                          <Box className="h-10 w-10 text-[#c6ad8b]" />
                          <span className="text-xs font-semibold uppercase tracking-wider">
                            {language === 'km' ? 'ស្កេន 3D ពិតប្រាកដ (CC0)' : 'Verified 3D Artifact Scan (CC0)'}
                          </span>
                          <span className="text-[11px] text-white/70">
                            {language === 'km' ? 'ចុចដើម្បីបង្វិលមើល 3D' : 'Open to inspect 360° in Three.js'}
                          </span>
                        </div>
                      ) : img ? (
                        <img
                          src={img.thumbSrc}
                          alt={tText(art.title, language)}
                          loading="lazy"
                          className="h-full w-full object-contain p-1 transition duration-500 group-hover:scale-[1.03]"
                        />
                      ) : null}
                      {art.modelId && (
                        <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded bg-[#193c34]/90 px-2 py-0.5 text-[10px] font-semibold text-[#f7f5ef] backdrop-blur-sm">
                          <Box className="h-3 w-3" /> Interactive 3D
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
                        {tText(art.dateLabel, language)}
                      </div>
                      <h2 className="mt-1 font-editorial text-lg font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-forest)]">
                        {tText(art.title, language)}
                      </h2>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {tText(art.summary, language)}
                      </p>
                      <div className="mt-auto pt-3">
                        <div className="border-t border-[var(--border-subtle)] pt-2 text-[11px] text-[var(--text-muted)]">
                          {tText(art.holdingInstitution, language)}
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
