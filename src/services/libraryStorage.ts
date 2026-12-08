/**
 * Local-first persistence for Khmer Digital Library reading state:
 * reading progress, bookmarks, highlights, personal notes, saved books,
 * completed chapters, and typography preferences.
 */

export interface BookReadingProgress {
  bookId: string;
  chapterId: string;
  scrollPct: number;
  completedChapterIds: string[];
  lastReadAt: string;
}

export interface LibraryBookmark {
  id: string;
  bookId: string;
  chapterId: string;
  label: string;
  createdAt: string;
}

export interface LibraryHighlight {
  id: string;
  bookId: string;
  chapterId: string;
  sectionId: string;
  quote: string;
  color: 'amber' | 'emerald' | 'sky';
  note?: string;
  createdAt: string;
}

export interface ChapterNote {
  bookId: string;
  chapterId: string;
  text: string;
  updatedAt: string;
}

export interface ReaderPreferences {
  fontSize: 'sm' | 'md' | 'lg' | 'xl';
  width: 'narrow' | 'comfortable' | 'wide';
  theme: 'app' | 'light' | 'sepia' | 'dark';
}

export interface LibraryLocalState {
  version: 1;
  progress: Record<string, BookReadingProgress>;
  savedBookIds: string[];
  bookmarks: LibraryBookmark[];
  highlights: LibraryHighlight[];
  notes: Record<string, ChapterNote>; // key: `${bookId}::${chapterId}`
  completedLearningStepIds: string[];
  prefs: ReaderPreferences;
}

const STORAGE_KEY = 'khmer-map-book:digital-library:v1';

const DEFAULT_STATE: LibraryLocalState = {
  version: 1,
  progress: {},
  savedBookIds: [],
  bookmarks: [],
  highlights: [],
  notes: {},
  completedLearningStepIds: [],
  prefs: {
    fontSize: 'md',
    width: 'comfortable',
    theme: 'app',
  },
};

export function loadLibraryState(): LibraryLocalState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<LibraryLocalState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      prefs: { ...DEFAULT_STATE.prefs, ...(parsed.prefs ?? {}) },
      progress: parsed.progress ?? {},
      savedBookIds: Array.isArray(parsed.savedBookIds) ? parsed.savedBookIds : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      highlights: Array.isArray(parsed.highlights) ? parsed.highlights : [],
      notes: parsed.notes ?? {},
      completedLearningStepIds: Array.isArray(parsed.completedLearningStepIds)
        ? parsed.completedLearningStepIds
        : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveLibraryState(state: LibraryLocalState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function updateReadingProgress(
  bookId: string,
  chapterId: string,
  scrollPct: number,
  markCompleted = false,
): LibraryLocalState {
  const st = loadLibraryState();
  const prev = st.progress[bookId];
  const completed = new Set(prev?.completedChapterIds ?? []);
  if (markCompleted) completed.add(chapterId);
  st.progress[bookId] = {
    bookId,
    chapterId,
    scrollPct: Math.max(0, Math.min(100, Math.round(scrollPct))),
    completedChapterIds: Array.from(completed),
    lastReadAt: new Date().toISOString(),
  };
  saveLibraryState(st);
  return st;
}

export function toggleSavedBook(bookId: string): LibraryLocalState {
  const st = loadLibraryState();
  const exists = st.savedBookIds.includes(bookId);
  st.savedBookIds = exists
    ? st.savedBookIds.filter((id) => id !== bookId)
    : [bookId, ...st.savedBookIds];
  saveLibraryState(st);
  return st;
}

export function toggleBookmark(bookId: string, chapterId: string, label: string): LibraryLocalState {
  const st = loadLibraryState();
  const existingIdx = st.bookmarks.findIndex((b) => b.bookId === bookId && b.chapterId === chapterId);
  if (existingIdx >= 0) {
    st.bookmarks.splice(existingIdx, 1);
  } else {
    st.bookmarks.unshift({
      id: `bm-${Date.now()}`,
      bookId,
      chapterId,
      label,
      createdAt: new Date().toISOString(),
    });
  }
  saveLibraryState(st);
  return st;
}

export function addHighlight(input: Omit<LibraryHighlight, 'id' | 'createdAt'>): LibraryLocalState {
  const st = loadLibraryState();
  st.highlights.unshift({
    ...input,
    id: `hl-${Date.now()}`,
    createdAt: new Date().toISOString(),
  });
  saveLibraryState(st);
  return st;
}

export function removeHighlight(highlightId: string): LibraryLocalState {
  const st = loadLibraryState();
  st.highlights = st.highlights.filter((h) => h.id !== highlightId);
  saveLibraryState(st);
  return st;
}

export function saveChapterNote(bookId: string, chapterId: string, text: string): LibraryLocalState {
  const st = loadLibraryState();
  const key = `${bookId}::${chapterId}`;
  if (!text.trim()) {
    delete st.notes[key];
  } else {
    st.notes[key] = {
      bookId,
      chapterId,
      text,
      updatedAt: new Date().toISOString(),
    };
  }
  saveLibraryState(st);
  return st;
}

export function updateReaderPreferences(patch: Partial<ReaderPreferences>): LibraryLocalState {
  const st = loadLibraryState();
  st.prefs = { ...st.prefs, ...patch };
  saveLibraryState(st);
  return st;
}

export function toggleLearningStepCompleted(stepKey: string): LibraryLocalState {
  const st = loadLibraryState();
  const exists = st.completedLearningStepIds.includes(stepKey);
  st.completedLearningStepIds = exists
    ? st.completedLearningStepIds.filter((k) => k !== stepKey)
    : [...st.completedLearningStepIds, stepKey];
  saveLibraryState(st);
  return st;
}
