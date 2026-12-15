import { ReadingProgressBar } from '@/components/ReadingProgressBar';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Compass,
  ExternalLink,
  Headphones,
  Highlighter,
  List,
  Maximize2,
  Minimize2,
  NotebookPen,
  Search,
  ShieldAlert,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import { DigitalBookOfflineButton } from '@/components/DigitalBookOfflineButton';
import { EditorialNavHeader } from '@/components/EditorialNavHeader';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { GLOSSARY_TERMS } from '@/data/discover-glossary-quiz';
import { DIGITAL_LIBRARY_BY_ID, DIGITAL_LIBRARY_CATALOG, loadDigitalBook } from '@/data/library/catalog';
import { getLandmarkPhotos, getProvincePhotos } from '@/data/media';
import { DATA_SOURCES } from '@/data/sources';
import type { DigitalBook, EvidenceLevel } from '@/schemas/library.schema';
import {
  addHighlight,
  loadLibraryState,
  removeHighlight,
  saveChapterNote,
  toggleBookmark,
  toggleSavedBook,
  updateReadingProgress,
  updateReaderPreferences,
  type ReaderPreferences,
} from '@/services/libraryStorage';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { useAudioGuideStore } from '@/stores/useAudioGuideStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

const EVIDENCE_BADGES: Record<EvidenceLevel, { en: string; km: string; tone: string }> = {
  'established-evidence': {
    en: 'Established Historical Evidence',
    km: 'ភស្តុតាងប្រវត្តិសាស្ត្រផ្ទៀងផ្ទាត់',
    tone: 'text-emerald-700 bg-emerald-500/10 border-emerald-600/30 dark:text-emerald-300',
  },
  'archaeological-interpretation': {
    en: 'Archaeological Interpretation',
    km: 'ការបកស្រាយបុរាណវិទ្យា',
    tone: 'text-sky-700 bg-sky-500/10 border-sky-600/30 dark:text-sky-300',
  },
  'scholarly-debate': {
    en: 'Active Scholarly Debate',
    km: 'ការពិភាក្សាក្នុងចំណោមអ្នកប្រាជ្ញ',
    tone: 'text-amber-800 bg-amber-500/10 border-amber-600/30 dark:text-amber-300',
  },
  'approximate-date': {
    en: 'Approximate Chronology',
    km: 'កាលបរិច្ឆេទប្រហាក់ប្រហែល',
    tone: 'text-slate-700 bg-slate-500/10 border-slate-500/30 dark:text-slate-300',
  },
  'traditional-legend': {
    en: 'Traditional Legend & Folklore',
    km: 'រឿងព្រេងប្រពៃណី (មិនមែនភស្តុតាងប្រវត្តិសាស្ត្រ)',
    tone: 'text-purple-800 bg-purple-500/10 border-purple-600/30 dark:text-purple-300',
  },
  'religious-narrative': {
    en: 'Religious Tradition',
    km: 'និទានសាសនាប្រពៃណី',
    tone: 'text-indigo-800 bg-indigo-500/10 border-indigo-600/30 dark:text-indigo-300',
  },
};

const FONT_SIZE_CLASS: Record<ReaderPreferences['fontSize'], string> = {
  sm: 'text-[15px] leading-[1.8]',
  md: 'text-[17px] leading-[1.9]',
  lg: 'text-[19px] leading-[1.95]',
  xl: 'text-[21px] leading-[2.0]',
};

const WIDTH_CLASS: Record<ReaderPreferences['width'], string> = {
  narrow: 'max-w-2xl',
  comfortable: 'max-w-3xl',
  wide: 'max-w-4xl',
};

const THEME_CLASS: Record<ReaderPreferences['theme'], string> = {
  app: 'bg-[var(--bg-canvas)] text-[var(--text-primary)]',
  light: 'bg-[#fcfaf5] text-[#1f2421]',
  sepia: 'bg-[#f4ecd8] text-[#3a2f22]',
  dark: 'bg-[#121614] text-[#e7e5df]',
};

const THEME_CSS_VARS: Record<ReaderPreferences['theme'], Record<string, string>> = {
  app: {},
  light: {
    '--bg-canvas': '#fcfaf5',
    '--bg-surface': '#ffffff',
    '--bg-subtle': '#f3efe6',
    '--text-primary': '#1f2421',
    '--text-secondary': '#4b554e',
    '--text-muted': '#6b756e',
    '--border-subtle': '#e3ddd0',
  },
  sepia: {
    '--bg-canvas': '#f4ecd8',
    '--bg-surface': '#fbf5e6',
    '--bg-subtle': '#eadfc6',
    '--text-primary': '#3a2f22',
    '--text-secondary': '#5c4b37',
    '--text-muted': '#7a6852',
    '--border-subtle': '#dcd0b3',
  },
  dark: {
    '--bg-canvas': '#121614',
    '--bg-surface': '#1b221e',
    '--bg-subtle': '#242d28',
    '--text-primary': '#eceae4',
    '--text-secondary': '#c2c8c2',
    '--text-muted': '#96a097',
    '--border-subtle': '#2f3a34',
    '--accent-forest': '#49a888',
    '--accent-bronze': '#e0ad6b',
    '--accent-on-primary': '#0e1714',
  },
};

export function DigitalBookReaderPage() {
  const { bookId, chapterId } = useParams<{ bookId: string; chapterId?: string }>();
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const requestCamera = useAtlasStore((s) => s.requestCamera);

  const playTrack = useAudioGuideStore((s) => s.playTrack);
  const currentTrack = useAudioGuideStore((s) => s.currentTrack);
  const audioStatus = useAudioGuideStore((s) => s.status);
  const activeSectionIndex = useAudioGuideStore((s) => s.activeSectionIndex);
  const initAudio = useAudioGuideStore((s) => s.init);

  const [book, setBook] = useState<DigitalBook | null>(null);
  const [loading, setLoading] = useState(true);
  const [libState, setLibState] = useState(() => loadLibraryState());
  const [tocOpen, setTocOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [fullScreen, setFullScreen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGlossaryId, setActiveGlossaryId] = useState<string | null>(null);

  useEffect(() => {
    initAudio();
  }, [initAudio]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setNotesOpen(false);
        setTocOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!bookId) return;
    let cancelled = false;
    setLoading(true);
    void loadDigitalBook(bookId).then((loaded) => {
      if (cancelled) return;
      setBook(loaded);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [bookId]);

  const activeChapterIndex = useMemo(() => {
    if (!book) return 0;
    if (!chapterId) return 0;
    const idx = book.chapters.findIndex((c) => c.id === chapterId);
    return idx >= 0 ? idx : 0;
  }, [book, chapterId]);

  const activeChapter = book?.chapters[activeChapterIndex] ?? null;
  useDocumentMeta(book
    ? chapterId && activeChapter
      ? { title: activeChapter.title, description: activeChapter.quickOverview, type: 'Chapter' }
      : { title: book.title, description: book.subtitle, type: 'Book' }
    : undefined);

  // Save reading progress on chapter open
  useEffect(() => {
    if (!book || !activeChapter) return;
    setLibState(updateReadingProgress(book.id, activeChapter.id, 10, false));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [book, activeChapter]);

  // Note state for active chapter
  const noteKey = book && activeChapter ? `${book.id}::${activeChapter.id}` : '';
  const [noteDraft, setNoteDraft] = useState('');
  useEffect(() => {
    setNoteDraft(noteKey ? libState.notes[noteKey]?.text ?? '' : '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [noteKey]);

  const prefs = libState.prefs;
  const catalogEntry = bookId ? DIGITAL_LIBRARY_BY_ID[bookId] : undefined;

  const coverSrc = useMemo(() => {
    if (!book?.coverPhotoEntity) return null;
    const photos =
      book.coverPhotoEntity.scope === 'landmarks'
        ? getLandmarkPhotos(book.coverPhotoEntity.entityId)
        : getProvincePhotos(book.coverPhotoEntity.entityId);
    return photos[0] ? photos[0].src : null;
  }, [book]);

  // Search within current book
  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!book || q.length < 2) return [];
    const hits: { chapterId: string; chapterTitle: string; snippet: string }[] = [];
    for (const ch of book.chapters) {
      for (const sec of ch.sections) {
        for (const p of sec.paragraphs) {
          const text = tText(p, language);
          const pos = text.toLowerCase().indexOf(q);
          if (pos >= 0) {
            const start = Math.max(0, pos - 40);
            const snippet = text.slice(start, start + 140);
            hits.push({
              chapterId: ch.id,
              chapterTitle: tText(ch.title, language),
              snippet: `${start > 0 ? '…' : ''}${snippet}…`,
            });
            break;
          }
        }
      }
    }
    return hits.slice(0, 8);
  }, [book, searchQuery, language]);

  const glossaryById = useMemo(
    () => new Map(GLOSSARY_TERMS.map((g) => [g.id, g])),
    [],
  );

  const activeGlossaryTerm = activeGlossaryId ? glossaryById.get(activeGlossaryId) ?? null : null;

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <EditorialNavHeader />
        <div className="py-24 text-center text-sm text-[var(--text-muted)]">
          {language === 'km' ? 'កំពុងបើកសៀវភៅ…' : 'Opening digital book…'}
        </div>
      </div>
    );
  }

  if (!book || !activeChapter) {
    return (
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <EditorialNavHeader />
        <div className="mx-auto max-w-xl px-4 py-20 text-center space-y-4">
          <h1 className="font-editorial text-2xl font-semibold">
            {language === 'km' ? 'រកមិនឃើញសៀវភៅនេះទេ' : 'Book not found'}
          </h1>
          <Link
            to="/library"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-forest)] px-4 py-2 text-xs font-medium text-[var(--accent-on-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{language === 'km' ? 'ត្រឡប់ទៅបណ្ណាល័យ' : 'Return to Library'}</span>
          </Link>
        </div>
      </div>
    );
  }

  const isSaved = libState.savedBookIds.includes(book.id);
  const isBookmarked = libState.bookmarks.some(
    (b) => b.bookId === book.id && b.chapterId === activeChapter.id,
  );
  const isChapterDone =
    libState.progress[book.id]?.completedChapterIds.includes(activeChapter.id) ?? false;
  const chapterHighlights = libState.highlights.filter(
    (h) => h.bookId === book.id && h.chapterId === activeChapter.id,
  );

  const prevChapter = activeChapterIndex > 0 ? book.chapters[activeChapterIndex - 1] : null;
  const nextChapter =
    activeChapterIndex < book.chapters.length - 1 ? book.chapters[activeChapterIndex + 1] : null;

  const isThisBookPlaying =
    currentTrack?.articleId === `book:${book.id}` && audioStatus === 'playing';

  const handleListenBook = (startChapterIdx = activeChapterIndex) => {
    const sectionsEn = book.chapters.map((ch) => ({
      id: ch.id,
      title: ch.title.en,
      text: `${ch.title.en}. ${ch.quickOverview.en} ${ch.sections
        .map((s) => `${s.heading.en}. ${s.paragraphs.map((p) => p.en).join(' ')}`)
        .join(' ')}`,
    }));
    const sectionsKm = book.chapters.map((ch) => ({
      id: ch.id,
      title: ch.title.km,
      text: `${ch.title.km}។ ${ch.quickOverview.km} ${ch.sections
        .map((s) => `${s.heading.km}។ ${s.paragraphs.map((p) => p.km).join(' ')}`)
        .join(' ')}`,
    }));
    playTrack(
      {
        articleId: `book:${book.id}`,
        titleEn: book.title.en,
        titleKm: book.title.km,
        textEn: sectionsEn.map((s) => s.text).join('\n\n'),
        textKm: sectionsKm.map((s) => s.text).join('\n\n'),
        sectionsEn,
        sectionsKm,
        routePath: `/library/${book.id}/${activeChapter.id}`,
        category: 'books',
      },
      undefined,
      startChapterIdx,
    );
  };

  const handleOpenOnMap = () => {
    if (activeChapter.mapFocus) {
      requestCamera({
        center: activeChapter.mapFocus.coordinates,
        zoom: activeChapter.mapFocus.zoom,
      });
      if (activeChapter.mapFocus.landmarkId) {
        navigate(`/landmark/${activeChapter.mapFocus.landmarkId}`);
      } else if (activeChapter.mapFocus.provinceId) {
        navigate(`/province/${activeChapter.mapFocus.provinceId}`);
      } else {
        navigate('/');
      }
    }
  };

  const ChapterHeading = activeChapterIndex === 0 && coverSrc ? 'h2' : 'h1';

  const relatedBooks = DIGITAL_LIBRARY_CATALOG.filter(
    (b) => b.id !== book.id && b.collectionId === book.collectionId,
  ).slice(0, 3);

  return (
    <div
      className={cn('min-h-screen transition-colors', THEME_CLASS[prefs.theme])}
      style={THEME_CSS_VARS[prefs.theme] as React.CSSProperties}
    >
      {!fullScreen && <EditorialNavHeader />}

      {/* Sticky Reader Toolbar */}
      <div className="sticky top-0 z-20 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-5">
          <div className="flex items-center gap-2">
            <Link
              to="/library"
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{language === 'km' ? 'បណ្ណាល័យ' : 'Library'}</span>
            </Link>
            <button
              type="button"
              onClick={() => setTocOpen((v) => !v)}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
            >
              <List className="h-3.5 w-3.5" />
              <span>
                {language === 'km'
                  ? `ជំពូក ${activeChapter.number}/${book.chapters.length}`
                  : `Ch. ${activeChapter.number}/${book.chapters.length}`}
              </span>
            </button>
          </div>

          <DigitalBookOfflineButton key={book.id} bookId={book.id} coverSrc={coverSrc} />

          {/* Reading Appearance Controls */}
          <div className="flex flex-wrap items-center gap-1.5">
            {/* Font size */}
            <div className="flex items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5 text-[11px]">
              {(['sm', 'md', 'lg', 'xl'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setLibState(updateReaderPreferences({ fontSize: sz }))}
                  className={cn(
                    'rounded px-1.5 py-0.5 font-medium',
                    prefs.fontSize === sz
                      ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                      : 'text-[var(--text-secondary)]',
                  )}
                >
                  {sz === 'sm' ? 'A-' : sz === 'md' ? 'A' : sz === 'lg' ? 'A+' : 'A++'}
                </button>
              ))}
            </div>

            {/* Reading Theme */}
            <div className="hidden items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5 text-[11px] sm:flex">
              {(
                [
                  ['app', 'Auto'],
                  ['light', 'Light'],
                  ['sepia', 'Sepia'],
                  ['dark', 'Dark'],
                ] as const
              ).map(([th, label]) => (
                <button
                  key={th}
                  type="button"
                  onClick={() => setLibState(updateReaderPreferences({ theme: th }))}
                  className={cn(
                    'rounded px-2 py-0.5 font-medium',
                    prefs.theme === th
                      ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                      : 'text-[var(--text-secondary)]',
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Reading Width */}
            <div className="hidden items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5 text-[11px] md:flex">
              {(['narrow', 'comfortable', 'wide'] as const).map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setLibState(updateReaderPreferences({ width: w }))}
                  className={cn(
                    'rounded px-2 py-0.5 capitalize',
                    prefs.width === w
                      ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                      : 'text-[var(--text-secondary)]',
                  )}
                >
                  {w === 'comfortable' ? 'Std' : w}
                </button>
              ))}
            </div>

            {/* Listen (Read-While-Listening) */}
            <button
              type="button"
              onClick={() => handleListenBook(activeChapterIndex)}
              className="inline-flex items-center gap-1 rounded-md bg-[var(--accent-bronze)] px-2.5 py-1 text-xs font-medium text-white hover:opacity-90"
            >
              <Headphones className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {isThisBookPlaying
                  ? language === 'km'
                    ? 'កំពុងអានសំឡេង'
                    : 'Listening…'
                  : language === 'km'
                    ? 'ស្តាប់ជំពូកនេះ'
                    : 'Listen'}
              </span>
            </button>

            {/* Bookmark */}
            <button
              type="button"
              onClick={() =>
                setLibState(
                  toggleBookmark(book.id, activeChapter.id, tText(activeChapter.title, language)),
                )
              }
              aria-pressed={isBookmarked}
              title={language === 'km' ? 'ចំណាំជំពូក' : 'Bookmark chapter'}
              className={cn(
                'flex h-7 w-7 items-center justify-center rounded-md border',
                isBookmarked
                  ? 'border-[var(--accent-bronze)] bg-[var(--accent-bronze)]/15 text-[var(--accent-bronze)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
              )}
            >
              <Bookmark className={cn('h-3.5 w-3.5', isBookmarked && 'fill-current')} />
            </button>

            {/* Notes & Highlights */}
            <button
              type="button"
              onClick={() => setNotesOpen((v) => !v)}
              title={language === 'km' ? 'កំណត់ចំណាំផ្ទាល់ខ្លួន' : 'Personal notes & highlights'}
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
            >
              <NotebookPen className="h-3.5 w-3.5" />
            </button>

            {/* Full-screen toggle */}
            <button
              type="button"
              onClick={() => setFullScreen((v) => !v)}
              aria-label="Toggle full-screen reading"
              className="hidden h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] sm:flex"
            >
              {fullScreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        <ReadingProgressBar
          label={language === 'km' ? 'វឌ្ឍនភាពនៃការអាន' : 'Reading progress'}
          percent={Math.round(((activeChapterIndex + 1) / book.chapters.length) * 100)}
        />
      </div>

      {/* Main Reader Body */}
      <main className="mx-auto flex max-w-6xl gap-6 px-4 pt-6 pb-28 sm:px-6">
        {/* Table of Contents & In-Book Search Sidebar */}
        <aside
          className={cn(
            'w-72 shrink-0 space-y-5',
            tocOpen
              ? 'fixed inset-y-0 left-0 z-40 overflow-y-auto border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 shadow-xl lg:static lg:z-auto lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none'
              : 'hidden lg:block',
          )}
        >
          <div className="flex items-center justify-between lg:hidden">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {language === 'km' ? 'មាតិកាសៀវភៅ' : 'Table of Contents'}
            </span>
            <button type="button" onClick={() => setTocOpen(false)} aria-label="Close contents">
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Search within book */}
          <div className="space-y-2">
            <div className="relative">
              <Search className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-[var(--text-muted)]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'km' ? 'ស្វែងរកក្នុងសៀវភៅនេះ…' : 'Search inside this book…'}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-1.5 pr-3 pl-8 text-xs text-[var(--text-primary)] focus:border-[var(--accent-forest)] focus:outline-none"
              />
            </div>
            {searchMatches.length > 0 && (
              <div className="max-h-48 space-y-1.5 overflow-y-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[11px]">
                {searchMatches.map((m, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      navigate(`/library/${book.id}/${m.chapterId}`);
                      setTocOpen(false);
                    }}
                    className="block w-full rounded p-1.5 text-left hover:bg-[var(--bg-subtle)]"
                  >
                    <div className="font-semibold text-[var(--accent-forest)]">{m.chapterTitle}</div>
                    <div className="line-clamp-2 text-[var(--text-secondary)]">{m.snippet}</div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Chapter list */}
          <nav aria-label="Book chapters" className="space-y-1">
            <div className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              {language === 'km' ? 'ជំពូកទាំងអស់' : 'Chapters'}
            </div>
            {book.chapters.map((ch, idx) => {
              const isActive = ch.id === activeChapter.id;
              const done = libState.progress[book.id]?.completedChapterIds.includes(ch.id);
              const isAudioChapter =
                currentTrack?.articleId === `book:${book.id}` && activeSectionIndex === idx;
              return (
                <Link
                  key={ch.id}
                  to={`/library/${book.id}/${ch.id}`}
                  onClick={() => setTocOpen(false)}
                  className={cn(
                    'flex items-start gap-2 rounded-lg px-2.5 py-2 text-xs transition',
                    isActive
                      ? 'bg-[var(--accent-forest)] font-semibold text-[var(--accent-on-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]',
                  )}
                >
                  <span className="mt-0.5 shrink-0 font-mono text-[10px] opacity-75">
                    {String(ch.number).padStart(2, '0')}
                  </span>
                  <span className="flex-1 leading-snug">{tText(ch.title, language)}</span>
                  {isAudioChapter && <Volume2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />}
                  {done && !isActive && (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Book actions */}
          <div className="space-y-2 border-t border-[var(--border-subtle)] pt-4 text-xs">
            <button
              type="button"
              onClick={() => setLibState(toggleSavedBook(book.id))}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
            >
              <Bookmark className={cn('h-3.5 w-3.5', isSaved && 'fill-current text-[var(--accent-bronze)]')} />
              <span>{isSaved ? (language === 'km' ? 'បានរក្សាទុកសៀវភៅ' : 'Saved in Library') : (language === 'km' ? 'រក្សាទុកសៀវភៅ' : 'Save Book')}</span>
            </button>

            {book.translationReviewStatus === 'native-khmer-review-needed' && (
              <p className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
                {language === 'km'
                  ? 'ចំណាំ៖ អត្ថបទខ្មែរនេះត្រូវបានរៀបចំយ៉ាងយកចិត្តទុកដាក់ ប៉ុន្តែនៅរង់ចាំការពិនិត្យផ្ទៀងផ្ទាត់ចុងក្រោយពីអ្នកជំនាញភាសាខ្មែរ។'
                  : 'Editorial transparency: Khmer edition is complete and structured, pending final native Khmer linguist review.'}
              </p>
            )}
          </div>
        </aside>

        {/* Reading Article Column */}
        <article className={cn('mx-auto min-w-0 flex-1 space-y-8', WIDTH_CLASS[prefs.width])}>
          {/* Book Cover Banner (shown cleanly on Chapter 1) */}
          {activeChapterIndex === 0 && (
            <header className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              {coverSrc && (
                <div className="relative h-52 sm:h-64">
                  <ResponsiveImage
                    src={coverSrc}
                    alt={tText(book.title, language)}
                    preset="detail"
                    priority
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                  <div className="absolute inset-x-5 bottom-4 space-y-1 text-white">
                    <div className="text-[11px] font-semibold uppercase tracking-widest text-amber-200">
                      {book.bookNumber} · {catalogEntry?.estimatedReadMinutes ?? 10}{' '}
                      {language === 'km' ? 'នាទីអាន' : 'min read'}
                    </div>
                    <h1 className="font-editorial text-2xl font-semibold leading-tight sm:text-3xl">
                      {tText(book.title, language)}
                    </h1>
                  </div>
                </div>
              )}
              <div className="space-y-3 p-5">
                <p className="text-sm font-medium text-[var(--text-secondary)]">
                  {tText(book.subtitle, language)}
                </p>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {tText(book.introduction, language)}
                </p>
              </div>
            </header>
          )}

          {/* Active Chapter Header */}
          <div className="space-y-3 border-b border-[var(--border-subtle)] pb-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold uppercase tracking-widest text-[var(--accent-bronze)]">
                {language === 'km'
                  ? `ជំពូកទី ${activeChapter.number} នៃ ${book.chapters.length}`
                  : `Chapter ${activeChapter.number} of ${book.chapters.length}`}
              </span>
              {activeChapter.mapFocus && (
                <button
                  type="button"
                  onClick={handleOpenOnMap}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--accent-forest)] hover:bg-[var(--bg-subtle)]"
                >
                  <Compass className="h-3.5 w-3.5" />
                  <span>
                    {language === 'km' ? 'មើលលើផែនទី៖ ' : 'Explore on Atlas: '}
                    {tText(activeChapter.mapFocus.label, language)}
                  </span>
                </button>
              )}
            </div>

            <ChapterHeading className="font-editorial text-2xl font-semibold leading-snug sm:text-3xl">
              {tText(activeChapter.title, language)}
            </ChapterHeading>
            {activeChapter.subtitle && (
              <p className="text-sm opacity-80">{tText(activeChapter.subtitle, language)}</p>
            )}

            {/* Level 1 Quick Overview Callout */}
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <div className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-forest)]">
                {language === 'km' ? 'សង្ខេបខ្លឹមសារជំពូក (កម្រិត ១)' : 'Quick Overview (Level 1 Summary)'}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {tText(activeChapter.quickOverview, language)}
              </p>
            </div>
          </div>

          {/* Chapter Sections */}
          <div className="space-y-9">
            {activeChapter.sections.map((section) => {
              const badge = EVIDENCE_BADGES[section.evidenceLevel];
              return (
                <section key={section.id} className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-editorial text-xl font-semibold">
                      {tText(section.heading, language)}
                    </h3>
                    <span
                      className={cn(
                        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold',
                        badge.tone,
                      )}
                    >
                      {language === 'km' ? badge.km : badge.en}
                    </span>
                  </div>

                  {section.paragraphs.map((para, pIdx) => {
                    const paraText = tText(para, language);
                    return (
                      <div key={pIdx} className="group relative">
                        <p className={cn(FONT_SIZE_CLASS[prefs.fontSize], 'tracking-normal')}>
                          {paraText}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setLibState(
                              addHighlight({
                                bookId: book.id,
                                chapterId: activeChapter.id,
                                sectionId: section.id,
                                quote: paraText.slice(0, 180) + (paraText.length > 180 ? '…' : ''),
                                color: 'amber',
                              }),
                            );
                            setNotesOpen(true);
                          }}
                          title={language === 'km' ? 'រក្សាទុកកថាខណ្ឌសំខាន់' : 'Highlight paragraph'}
                          className="mt-1 inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-muted)] opacity-0 transition hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-bronze)] group-hover:opacity-100 focus:opacity-100"
                        >
                          <Highlighter className="h-3 w-3" />
                          <span>{language === 'km' ? 'គូសបញ្ជាក់' : 'Save highlight'}</span>
                        </button>
                      </div>
                    );
                  })}

                  {/* Explicit Historical Uncertainty / Methodological Note */}
                  {section.uncertaintyNote && (
                    <div className="flex gap-2.5 rounded-xl border border-amber-600/25 bg-amber-500/5 p-3.5 text-xs leading-relaxed">
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
                      <div>
                        <div className="font-semibold text-amber-900 dark:text-amber-300">
                          {language === 'km'
                            ? 'កំណត់សម្គាល់ភស្តុតាង និងការពិភាក្សាស្រាវជ្រាវ'
                            : 'Historical Evidence & Uncertainty Note'}
                        </div>
                        <p className="mt-0.5 opacity-90">
                          {tText(section.uncertaintyNote, language)}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Interactive Glossary Pills & Inline Source Links */}
                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
                    {section.glossaryTermIds.map((gid) => {
                      const g = glossaryById.get(gid);
                      if (!g) return null;
                      return (
                        <button
                          key={gid}
                          type="button"
                          onClick={() =>
                            setActiveGlossaryId((cur) => (cur === gid ? null : gid))
                          }
                          className="rounded-full border border-[var(--accent-forest)]/35 bg-[var(--accent-forest)]/8 px-2.5 py-0.5 font-medium text-[var(--accent-forest)] hover:bg-[var(--accent-forest)]/15"
                        >
                          {language === 'km' ? g.term.km : g.term.en}
                        </button>
                      );
                    })}
                    {section.sourceIds.map((sid) => {
                      const src = DATA_SOURCES[sid];
                      if (!src) return null;
                      return (
                        <a
                          key={sid}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[var(--text-secondary)] hover:text-[var(--accent-forest)]"
                        >
                          <span>[{src.organization.split('(')[0].trim()}]</span>
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Expandable Glossary Popover Box */}
          {activeGlossaryTerm && (
            <div className="rounded-xl border border-[var(--accent-forest)]/40 bg-[var(--bg-surface)] p-4 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-forest)]">
                    {language === 'km' ? 'និយមន័យសទ្ទានុក្រម' : 'Glossary Definition'}
                  </div>
                  <div className="font-editorial text-base font-semibold text-[var(--text-primary)]">
                    {tText(activeGlossaryTerm.term, language)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveGlossaryId(null)}
                  aria-label="Close definition"
                >
                  <X className="h-4 w-4 text-[var(--text-muted)]" />
                </button>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {tText(activeGlossaryTerm.definition, language)}
              </p>
            </div>
          )}

          {/* Key Takeaways */}
          {activeChapter.keyTakeaways.length > 0 && (
            <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-bronze)]">
                {language === 'km' ? 'ចំណុចសំខាន់គួរចងចាំ' : 'Key Historical Takeaways'}
              </h3>
              <ul className="list-disc space-y-1.5 pl-4 text-sm text-[var(--text-secondary)]">
                {activeChapter.keyTakeaways.map((kt, idx) => (
                  <li key={idx}>{tText(kt, language)}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Chapter Sources & Related Geographic Sites */}
          <section className="space-y-4 border-t border-[var(--border-subtle)] pt-6">
            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                {language === 'km' ? 'ឯកសារយោងសម្រាប់ជំពូកនេះ' : 'Authoritative References for This Chapter'}
              </h3>
              <ul className="space-y-1.5 text-xs">
                {activeChapter.sourceIds.map((sid) => {
                  const src = DATA_SOURCES[sid];
                  if (!src) return null;
                  return (
                    <li key={sid} className="flex flex-wrap items-center gap-1.5">
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[var(--accent-forest)] hover:underline"
                      >
                        <span>{src.title}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <span className="text-[var(--text-muted)]">
                        — {src.organization} ({src.referenceYear})
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Chapter Completion & Prev / Next Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
              {prevChapter ? (
                <Link
                  to={`/library/${book.id}/${prevChapter.id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{language === 'km' ? 'ជំពូកមុន' : 'Previous Chapter'}</span>
                </Link>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={() =>
                  setLibState(updateReadingProgress(book.id, activeChapter.id, 100, true))
                }
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition',
                  isChapterDone
                    ? 'border-emerald-600/40 bg-emerald-600/10 text-emerald-700 dark:text-emerald-300'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]',
                )}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>
                  {isChapterDone
                    ? language === 'km'
                      ? 'បានអានចប់ជំពូកនេះ'
                      : 'Chapter Completed'
                    : language === 'km'
                      ? 'គូសថាអានចប់'
                      : 'Mark Chapter Completed'}
                </span>
              </button>

              {nextChapter ? (
                <Link
                  to={`/library/${book.id}/${nextChapter.id}`}
                  onClick={() =>
                    setLibState(updateReadingProgress(book.id, activeChapter.id, 100, true))
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-forest)] px-4 py-2 text-xs font-medium text-[var(--accent-on-primary)] hover:opacity-90"
                >
                  <span>{language === 'km' ? 'ជំពូកបន្ទាប់' : 'Next Chapter'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ) : (
                <Link
                  to="/library"
                  onClick={() =>
                    setLibState(updateReadingProgress(book.id, activeChapter.id, 100, true))
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-forest)] px-4 py-2 text-xs font-medium text-[var(--accent-on-primary)] hover:opacity-90"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{language === 'km' ? 'បញ្ចប់ & ត្រឡប់ទៅបណ្ណាល័យ' : 'Finish & Browse Library'}</span>
                </Link>
              )}
            </div>

            {/* Related Books */}
            {relatedBooks.length > 0 && (
              <div className="space-y-2 border-t border-[var(--border-subtle)] pt-5">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                  {language === 'km' ? 'សៀវភៅដែលទាក់ទង' : 'Related Books in This Collection'}
                </div>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {relatedBooks.map((rb) => (
                    <Link
                      key={rb.id}
                      to={`/library/${rb.id}`}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs transition hover:border-[var(--accent-forest)]"
                    >
                      <div className="text-[10px] font-semibold uppercase text-[var(--accent-bronze)]">
                        {rb.bookNumber}
                      </div>
                      <div className="mt-0.5 line-clamp-2 font-editorial font-semibold text-[var(--text-primary)]">
                        {tText(rb.title, language)}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>
        </article>
      </main>

      {/* Personal Notes & Highlights Drawer */}
      {notesOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setNotesOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px]"
          />
          <aside className="fixed inset-y-0 right-0 z-50 flex w-80 max-w-full flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-[var(--text-primary)] shadow-2xl">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
            <h3 className="font-editorial text-sm font-semibold">
              {language === 'km' ? 'កំណត់ចំណាំ និងការគូសបញ្ជាក់' : 'Notes & Highlights (Local)'}
            </h3>
            <button type="button" onClick={() => setNotesOpen(false)} aria-label="Close notes">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto py-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-[var(--text-muted)]">
                {language === 'km' ? 'កំណត់ចំណាំជំពូកនេះ' : 'Personal Chapter Note'}
              </label>
              <textarea
                rows={4}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                onBlur={() => setLibState(saveChapterNote(book.id, activeChapter.id, noteDraft))}
                placeholder={
                  language === 'km'
                    ? 'សរសេរចំណាំផ្ទាល់ខ្លួនរបស់អ្នក… (រក្សាទុកក្នុងឧបករណ៍នេះ)'
                    : 'Write study notes… (saved locally on this device)'
                }
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-forest)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setLibState(saveChapterNote(book.id, activeChapter.id, noteDraft))}
                className="rounded-md bg-[var(--accent-forest)] px-3 py-1 text-[11px] font-medium text-[var(--accent-on-primary)]"
              >
                {language === 'km' ? 'រក្សាទុកចំណាំ' : 'Save Note'}
              </button>
            </div>

            <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
              <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                {language === 'km'
                  ? `ការគូសបញ្ជាក់ (${chapterHighlights.length})`
                  : `Saved Highlights (${chapterHighlights.length})`}
              </div>
              {chapterHighlights.length === 0 ? (
                <p className="text-xs text-[var(--text-muted)]">
                  {language === 'km'
                    ? 'ដាក់ព្រួញលើកថាខណ្ឌណាមួយ ហើយចុច «គូសបញ្ជាក់» ដើម្បីរក្សាទុក។'
                    : 'Hover over any paragraph and click “Save highlight” to keep key excerpts here.'}
                </p>
              ) : (
                chapterHighlights.map((hl) => (
                  <div
                    key={hl.id}
                    className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-2.5 text-xs"
                  >
                    <p className="leading-relaxed">{hl.quote}</p>
                    <button
                      type="button"
                      onClick={() => setLibState(removeHighlight(hl.id))}
                      className="mt-1.5 inline-flex items-center gap-1 text-[10px] text-[var(--text-muted)] hover:text-red-600"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>{language === 'km' ? 'លុប' : 'Remove'}</span>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </aside>
        </>
      )}
    </div>
  );
}
