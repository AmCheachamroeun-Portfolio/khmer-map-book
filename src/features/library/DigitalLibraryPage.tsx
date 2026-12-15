import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Headphones,
  Library,
  Network,
  ScrollText,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { DigitalBookOfflineButton } from '@/components/DigitalBookOfflineButton';
import { EditorialNavHeader } from '@/components/EditorialNavHeader';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import {
  DIGITAL_LIBRARY_CATALOG,
  LIBRARY_COLLECTIONS,
  LIBRARY_OVERVIEW_COUNTS,
} from '@/data/library/catalog';
import { getLandmarkPhotos, getProvincePhotos } from '@/data/media';
import type { LibraryCollectionId } from '@/schemas/library.schema';
import { loadLibraryState, toggleSavedBook } from '@/services/libraryStorage';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

const HistoricalGraphExplorer = lazy(() =>
  import('@/features/library/HistoricalGraphExplorer').then((m) => ({
    default: m.HistoricalGraphExplorer,
  })),
);
const InscriptionsExplorer = lazy(() =>
  import('@/features/library/InscriptionsExplorer').then((m) => ({
    default: m.InscriptionsExplorer,
  })),
);
const ResearchSourceExplorer = lazy(() =>
  import('@/features/library/ResearchSourceExplorer').then((m) => ({
    default: m.ResearchSourceExplorer,
  })),
);

const TabLoader = () => (
  <div
    role="status"
    aria-live="polite"
    className="py-12 text-center text-xs text-[var(--text-muted)]"
  >
    Loading section…
  </div>
);

type LibraryTab = 'books' | 'graph' | 'inscriptions' | 'sources';

function getBookCoverSrc(
  coverPhotoEntity?: { scope: 'provinces' | 'landmarks'; entityId: string },
): string | null {
  if (!coverPhotoEntity) return null;
  const photos =
    coverPhotoEntity.scope === 'landmarks'
      ? getLandmarkPhotos(coverPhotoEntity.entityId)
      : getProvincePhotos(coverPhotoEntity.entityId);
  const first = photos[0];
  return first ? first.src : null;
}

export function DigitalLibraryPage() {
  useDocumentMeta();
  const language = useAtlasStore((s) => s.language);
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as LibraryTab) || 'books';

  const [activeTab, setActiveTab] = useState<LibraryTab>(
    ['books', 'graph', 'inscriptions', 'sources'].includes(initialTab) ? initialTab : 'books',
  );
  const [collectionFilter, setCollectionFilter] = useState<LibraryCollectionId | 'all' | 'saved'>('all');
  const [durationFilter, setDurationFilter] = useState<'all' | 'short' | 'deep'>('all');
  const [query, setQuery] = useState('');
  const [libState, setLibState] = useState(() => loadLibraryState());

  useEffect(() => {
  }, []);

  useEffect(() => {
    const paramTab = searchParams.get('tab') as LibraryTab | null;
    if (paramTab && ['books', 'graph', 'inscriptions', 'sources'].includes(paramTab)) {
      setActiveTab(paramTab);
    }
  }, [searchParams]);

  const switchTab = (next: LibraryTab) => {
    setActiveTab(next);
    setSearchParams(next === 'books' ? {} : { tab: next }, { replace: true });
  };

  const recentBooks = useMemo(() => {
    return Object.values(libState.progress)
      .sort((a, b) => b.lastReadAt.localeCompare(a.lastReadAt))
      .slice(0, 3)
      .map((prog) => ({
        prog,
        book: DIGITAL_LIBRARY_CATALOG.find((b) => b.id === prog.bookId),
      }))
      .filter((item): item is { prog: typeof item.prog; book: NonNullable<typeof item.book> } =>
        Boolean(item.book),
      );
  }, [libState.progress]);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DIGITAL_LIBRARY_CATALOG.filter((book) => {
      if (collectionFilter === 'saved' && !libState.savedBookIds.includes(book.id)) return false;
      if (collectionFilter !== 'all' && collectionFilter !== 'saved' && book.collectionId !== collectionFilter) {
        return false;
      }
      if (durationFilter === 'short' && book.estimatedReadMinutes > 9) return false;
      if (durationFilter === 'deep' && book.estimatedReadMinutes < 10) return false;
      if (!q) return true;
      return (
        book.title.en.toLowerCase().includes(q) ||
        book.title.km.toLowerCase().includes(q) ||
        book.subtitle.en.toLowerCase().includes(q) ||
        book.summary.en.toLowerCase().includes(q)
      );
    });
  }, [collectionFilter, durationFilter, query, libState.savedBookIds]);

  const totalChapters = useMemo(
    () => DIGITAL_LIBRARY_CATALOG.reduce((s, b) => s + b.chapterCount, 0),
    [],
  );
  const totalReadMins = useMemo(
    () => DIGITAL_LIBRARY_CATALOG.reduce((s, b) => s + b.estimatedReadMinutes, 0),
    [],
  );

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <EditorialNavHeader />

      <main className="mx-auto max-w-7xl space-y-8 px-4 pt-6 pb-24 sm:px-6">
        {/* Editorial Hero Header */}
        <section className="space-y-4 border-b border-[var(--border-subtle)] pb-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-bronze)]">
                {language === 'km'
                  ? 'បណ្ណាល័យឌីជីថល និងការស្រាវជ្រាវប្រវត្តិសាស្ត្រខ្មែរ'
                  : 'Khmer Digital Library & Historical Research'}
              </div>
              <h1 className="font-editorial text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {language === 'km'
                  ? 'បណ្ណាល័យសៀវភៅប្រវត្តិសាស្ត្រ ប្រាសាទ និងភូមិសាស្ត្រកម្ពុជា'
                  : 'Cambodian Historical Books, Temple Monographs & Primary Sources'}
              </h1>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {language === 'km'
                  ? 'អានសៀវភៅលម្អិតជាភាសាខ្មែរ និងអង់គ្លេស រួមជាមួយប្រភពស្រាវជ្រាវ សិលាចារឹកបុរាណ ក្រាហ្វិកទំនាក់ទំនងប្រវត្តិសាស្ត្រ និងសៀវភៅសំឡេង។'
                  : 'Long-form bilingual books researched from Cambodian institutions, UNESCO dossiers, EFEO epigraphy, and modern archaeology—paired with chapter audio, bookmarks, notes, and atlas maps.'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4 lg:shrink-0">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
                <div className="font-editorial text-lg font-semibold text-[var(--text-primary)]">
                  {DIGITAL_LIBRARY_CATALOG.length}
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  {language === 'km' ? 'សៀវភៅឌីជីថល' : 'Digital Books'}
                </div>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
                <div className="font-editorial text-lg font-semibold text-[var(--text-primary)]">
                  {totalChapters}
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  {language === 'km' ? 'ជំពូកសិក្សា' : 'Chapters'} (~{totalReadMins}m)
                </div>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
                <div className="font-editorial text-lg font-semibold text-[var(--text-primary)]">
                  {LIBRARY_OVERVIEW_COUNTS.khmerInscriptions}
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  {language === 'km' ? 'សិលាចារឹក CIK' : 'CIK Inscriptions'}
                </div>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
                <div className="font-editorial text-lg font-semibold text-[var(--text-primary)]">
                  {LIBRARY_OVERVIEW_COUNTS.verifiedSources}
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  {language === 'km' ? 'ប្រភពផ្ទៀងផ្ទាត់' : 'Verified Sources'}
                </div>
              </div>
            </div>
          </div>

          {/* Primary Library Section Tabs */}
          <div className="flex flex-wrap gap-2 pt-2" role="tablist" aria-label="Library sections">
            {(
              [
                ['books', language === 'km' ? 'សៀវភៅឌីជីថល' : 'Books & Collections', Library],
                ['graph', language === 'km' ? 'ក្រាហ្វិកទំនាក់ទំនង' : 'Relationship Graph', Network],
                ['inscriptions', language === 'km' ? 'សិលាចារឹកបុរាណ' : 'Ancient Inscriptions', ScrollText],
                ['sources', language === 'km' ? 'ប្រភពស្រាវជ្រាវ' : 'Research Sources', ShieldCheck],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={activeTab === id}
                onClick={() => switchTab(id)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition',
                  activeTab === id
                    ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]',
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            ))}

            <Link
              to="/listen"
              className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--accent-bronze)] hover:bg-[var(--bg-subtle)]"
            >
              <Headphones className="h-3.5 w-3.5" />
              <span>{language === 'km' ? 'បើកបណ្ណាល័យសៀវភៅសំឡេង' : 'Open Audiobook Library'}</span>
            </Link>
          </div>
        </section>

        {/* TAB 1: DIGITAL BOOKS */}
        {activeTab === 'books' && (
          <div className="space-y-8">
            {/* Continue Reading Shelf */}
            {recentBooks.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-editorial text-lg font-semibold text-[var(--text-primary)]">
                  {language === 'km' ? 'បន្តការអានរបស់អ្នក' : 'Continue Reading'}
                </h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {recentBooks.map(({ book, prog }) => {
                    const doneCount = prog.completedChapterIds.length;
                    const pct = Math.min(100, Math.round((doneCount / book.chapterCount) * 100));
                    return (
                      <Link
                        key={book.id}
                        to={`/library/${book.id}/${prog.chapterId}`}
                        className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 transition hover:border-[var(--accent-forest)]"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
                            {book.bookNumber}
                          </div>
                          <div className="truncate font-editorial text-sm font-semibold text-[var(--text-primary)]">
                            {tText(book.title, language)}
                          </div>
                          <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
                            <span>
                              {doneCount}/{book.chapterCount}{' '}
                              {language === 'km' ? 'ជំពូក' : 'chapters'}
                            </span>
                            <span>·</span>
                            <span>{pct}%</span>
                          </div>
                        </div>
                        <BookOpen className="h-4 w-4 shrink-0 text-[var(--accent-forest)]" />
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Search & Collection Filters */}
            <section className="space-y-3">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:max-w-md">
                  <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[var(--text-muted)]" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={
                      language === 'km'
                        ? 'ស្វែងរកសៀវភៅ អង្គរវត្ត ហ្វូណន ជីវ តាក្វាន់…'
                        : 'Search books, Angkor Wat, Funan, Zhou Daguan, engineering…'
                    }
                    className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2 pr-3 pl-9 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-forest)] focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-1.5 text-xs">
                  {(
                    [
                      ['all', language === 'km' ? 'គ្រប់ប្រវែង' : 'Any length'],
                      ['short', language === 'km' ? '< ១០ នាទី' : 'Under 10 min'],
                      ['deep', language === 'km' ? 'សិក្សាស៊ីជម្រៅ ១០+ នាទី' : 'Deep Study 10+ min'],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setDurationFilter(val)}
                      className={cn(
                        'rounded-md border px-2.5 py-1.5 font-medium transition',
                        durationFilter === val
                          ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setCollectionFilter('all')}
                  className={cn(
                    'rounded-full border px-3 py-1 text-xs font-medium transition',
                    collectionFilter === 'all'
                      ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
                  )}
                >
                  {language === 'km'
                    ? `ទាំងអស់ (${DIGITAL_LIBRARY_CATALOG.length})`
                    : `All Books (${DIGITAL_LIBRARY_CATALOG.length})`}
                </button>
                <button
                  type="button"
                  onClick={() => setCollectionFilter('saved')}
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition',
                    collectionFilter === 'saved'
                      ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
                  )}
                >
                  <Bookmark className="h-3 w-3" />
                  <span>
                    {language === 'km'
                      ? `បានរក្សាទុក (${libState.savedBookIds.length})`
                      : `Saved (${libState.savedBookIds.length})`}
                  </span>
                </button>
                {LIBRARY_COLLECTIONS.map((col) => (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => setCollectionFilter(col.id)}
                    className={cn(
                      'rounded-full border px-3 py-1 text-xs font-medium transition',
                      collectionFilter === col.id
                        ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
                    )}
                  >
                    {tText(col.title, language)}
                  </button>
                ))}
              </div>
            </section>

            {/* Editorial Book Grid */}
            <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredBooks.map((book) => {
                const coverSrc = getBookCoverSrc(book.coverPhotoEntity);
                const isSaved = libState.savedBookIds.includes(book.id);
                const prog = libState.progress[book.id];
                const completedAll =
                  prog && prog.completedChapterIds.length >= book.chapterCount;

                return (
                  <article
                    key={book.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition hover:border-[var(--accent-forest)]/60"
                  >
                    {/* Editorial Book Cover (Authentic Photography + Classic Typography) */}
                    <Link
                      to={`/library/${book.id}`}
                      className="relative block h-44 overflow-hidden"
                      style={{ backgroundColor: book.coverAccent }}
                    >
                      {coverSrc && (
                        <ResponsiveImage
                          src={coverSrc}
                          alt={tText(book.title, language)}
                          preset="book-cover"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                          className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-[1.03]"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/15" />
                      <div className="absolute inset-x-4 bottom-3 space-y-1 text-white">
                        <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-widest text-amber-200/95">
                          <span>{book.bookNumber ?? 'Digital Volume'}</span>
                          {completedAll && (
                            <span className="inline-flex items-center gap-1 rounded bg-emerald-700/90 px-1.5 py-0.5 text-[10px] text-white">
                              <CheckCircle2 className="h-3 w-3" />
                              {language === 'km' ? 'បានអានចប់' : 'Completed'}
                            </span>
                          )}
                        </div>
                        <h3 className="font-editorial line-clamp-2 text-base font-semibold leading-snug">
                          {tText(book.title, language)}
                        </h3>
                      </div>
                    </Link>

                    {/* Editorial Book Metadata */}
                    <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
                      <div className="space-y-2">
                        <p className="line-clamp-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {tText(book.summary, language)}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--text-muted)]">
                          <span className="inline-flex items-center gap-1">
                            <BookOpen className="h-3 w-3" />
                            {book.chapterCount}{' '}
                            {language === 'km'
                              ? 'ជំពូក'
                              : book.chapterCount === 1
                                ? 'chapter'
                                : 'chapters'}
                          </span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            ~{book.estimatedReadMinutes} {language === 'km' ? 'នាទី' : 'min'}
                          </span>
                          <span>·</span>
                          <span>
                            {book.sourceIds.length} {language === 'km' ? 'ប្រភព' : 'sources'}
                          </span>
                        </div>
                      </div>

                      <DigitalBookOfflineButton bookId={book.id} coverSrc={coverSrc} />

                      <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
                        <Link
                          to={
                            prog
                              ? `/library/${book.id}/${prog.chapterId}`
                              : `/library/${book.id}`
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-forest)] px-3 py-1.5 text-xs font-medium text-[var(--accent-on-primary)] transition hover:opacity-90"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>
                            {prog
                              ? language === 'km'
                                ? 'បន្តអាន'
                                : 'Continue'
                              : language === 'km'
                                ? 'អានសៀវភៅ'
                                : 'Read Book'}
                          </span>
                        </Link>

                        <button
                          type="button"
                          onClick={() => setLibState(toggleSavedBook(book.id))}
                          aria-pressed={isSaved}
                          aria-label={isSaved ? 'Remove from saved books' : 'Save book'}
                          className={cn(
                            'inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition',
                            isSaved
                              ? 'border-[var(--accent-bronze)] bg-[var(--accent-bronze)]/10 text-[var(--accent-bronze)]'
                              : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
                          )}
                        >
                          <Bookmark className={cn('h-3.5 w-3.5', isSaved && 'fill-current')} />
                          <span>{isSaved ? (language === 'km' ? 'បានរក្សា' : 'Saved') : (language === 'km' ? 'រក្សាទុក' : 'Save')}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>

            {/* Quick Chronological Events Banner */}
            <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-bronze)]">
                    {language === 'km' ? 'សព្វវចនាធិប្បាយព្រឹត្តិការណ៍ប្រវត្តិសាស្ត្រ' : 'Historical Events Encyclopedia'}
                  </div>
                  <h2 className="font-editorial text-lg font-semibold text-[var(--text-primary)]">
                    {language === 'km'
                      ? `${LIBRARY_OVERVIEW_COUNTS.historicalEvents} ព្រឹត្តិការណ៍ប្រវត្តិសាស្ត្រផ្ទៀងផ្ទាត់ ពី ៧១.០០០ ឆ្នាំមុន ដល់ឆ្នាំ ២០២៥`
                      : `${LIBRARY_OVERVIEW_COUNTS.historicalEvents} Verified Historical Events — From 71,000 BP to 2025`}
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {language === 'km'
                      ? 'រុករកមូលហេតុ ផលវិបាក និងទីតាំងភូមិសាស្ត្រលើផែនទីម៉ាស៊ីនពេលវេលាប្រវត្តិសាស្ត្រ។'
                      : 'Explore causes, consequences, monarchs, and map transitions inside the interactive Historical Time Machine.'}
                  </p>
                </div>
                <Link
                  to="/timeline"
                  className="shrink-0 rounded-lg bg-[var(--accent-forest)] px-4 py-2 text-xs font-medium text-[var(--accent-on-primary)] hover:opacity-90"
                >
                  {language === 'km' ? 'បើកម៉ាស៊ីនពេលវេលា →' : 'Open Historical Time Machine →'}
                </Link>
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: HISTORICAL RELATIONSHIP GRAPH */}
        {activeTab === 'graph' && (
          <ErrorBoundary>
            <Suspense fallback={<TabLoader />}>
              <HistoricalGraphExplorer />
            </Suspense>
          </ErrorBoundary>
        )}

        {/* TAB 3: ANCIENT KHMER INSCRIPTIONS */}
        {activeTab === 'inscriptions' && (
          <ErrorBoundary>
            <Suspense fallback={<TabLoader />}>
              <InscriptionsExplorer />
            </Suspense>
          </ErrorBoundary>
        )}

        {/* TAB 4: RESEARCH SOURCES */}
        {activeTab === 'sources' && (
          <ErrorBoundary>
            <Suspense fallback={<TabLoader />}>
              <ResearchSourceExplorer />
            </Suspense>
          </ErrorBoundary>
        )}
      </main>
    </div>
  );
}
