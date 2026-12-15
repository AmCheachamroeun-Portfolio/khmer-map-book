import { describe, expect, it } from 'vitest';
import { HISTORICAL_EVENTS } from '@/data/historical-events';
import { HISTORICAL_GRAPH_EDGES, HISTORICAL_GRAPH_NODES } from '@/data/historical-graph';
import { KHMER_INSCRIPTIONS } from '@/data/khmer-inscriptions';
import { GUIDED_LEARNING_PATHS } from '@/data/learning-paths';
import {
  DIGITAL_LIBRARY_CATALOG,
  LIBRARY_OVERVIEW_COUNTS,
  loadAllDigitalBooks,
} from '@/data/library/catalog';
import { DATA_SOURCES, DATA_SOURCES_LIST } from '@/data/sources';
import {
  DigitalBookSchema,
  HistoricalEventSchema,
  KhmerInscriptionSchema,
} from '@/schemas/library.schema';
import {
  addHighlight,
  loadLibraryState,
  saveChapterNote,
  toggleBookmark,
  toggleSavedBook,
  updateReadingProgress,
  updateReaderPreferences,
} from '@/services/libraryStorage';
import { searchAtlas } from '@/services/search';

describe('Khmer Digital Library, History, Inscriptions & Knowledge Graph', () => {
  it('loads and validates all Digital Library Books with substantive EN & KM chapters', async () => {
    const books = await loadAllDigitalBooks();
    expect(books.length).toBe(DIGITAL_LIBRARY_CATALOG.length);
    expect(books.length).toBeGreaterThanOrEqual(12);

    for (const book of books) {
      const parsed = DigitalBookSchema.safeParse(book);
      expect(parsed.success, `Book ${book.id} schema failed`).toBe(true);
      for (const sid of book.sourceIds) {
        expect(DATA_SOURCES[sid], `Book ${book.id} unknown source ${sid}`).toBeDefined();
      }
      for (const ch of book.chapters) {
        expect(ch.quickOverview.en.length).toBeGreaterThan(40);
        expect(ch.quickOverview.km.length).toBeGreaterThan(40);
        for (const sec of ch.sections) {
          expect(sec.paragraphs.length).toBeGreaterThan(0);
          for (const p of sec.paragraphs) {
            expect(p.en.length).toBeGreaterThan(80);
            expect(p.km.length).toBeGreaterThan(80);
          }
        }
      }
    }
  });

  it('validates all Historical Events and Ancient Khmer Inscriptions against schemas & sources', () => {
    expect(HISTORICAL_EVENTS.length).toBeGreaterThanOrEqual(20);
    for (const ev of HISTORICAL_EVENTS) {
      expect(HistoricalEventSchema.safeParse(ev).success).toBe(true);
      for (const sid of ev.sourceIds) {
        expect(DATA_SOURCES[sid]).toBeDefined();
      }
    }

    expect(KHMER_INSCRIPTIONS.length).toBeGreaterThanOrEqual(10);
    for (const ins of KHMER_INSCRIPTIONS) {
      expect(KhmerInscriptionSchema.safeParse(ins).success).toBe(true);
      for (const sid of ins.sourceIds) {
        expect(DATA_SOURCES[sid]).toBeDefined();
      }
    }
  });

  it('validates Historical Knowledge Graph referential & source integrity', () => {
    const nodeIds = new Set(HISTORICAL_GRAPH_NODES.map((n) => n.id));
    expect(nodeIds.size).toBe(HISTORICAL_GRAPH_NODES.length);
    expect(HISTORICAL_GRAPH_EDGES.length).toBeGreaterThanOrEqual(15);

    for (const edge of HISTORICAL_GRAPH_EDGES) {
      expect(nodeIds.has(edge.from)).toBe(true);
      expect(nodeIds.has(edge.to)).toBe(true);
      expect(edge.sourceIds.length).toBeGreaterThan(0);
      for (const sid of edge.sourceIds) {
        expect(DATA_SOURCES[sid]).toBeDefined();
      }
    }
  });

  it('provides structured Guided Learning Paths and searchable books & inscriptions', () => {
    expect(GUIDED_LEARNING_PATHS.length).toBe(8);
    const k600 = searchAtlas('K.557');
    const insHit = k600.history.find((i) => i.id === 'inscription:k-600');
    expect(insHit).toBeDefined();
    expect(insHit?.routePath).toBe('/library?tab=inscriptions');

    const aw = searchAtlas('Angkor Wat');
    const awBook = aw.history.find((i) => i.id === 'book:book-angkor-wat');
    expect(awBook).toBeDefined();
    expect(awBook?.routePath).toBe('/library/book-angkor-wat');

    const zhou = searchAtlas('Zhou Daguan');
    expect(zhou.history.length).toBeGreaterThan(0);
  });

  it('persists reading progress, bookmarks, highlights, notes, and reader prefs locally', () => {
    updateReadingProgress('book-angkor-wat', 'aw-origins-and-suryavarman-ii', 50, true);
    toggleSavedBook('book-angkor-wat');
    toggleBookmark('book-angkor-wat', 'aw-origins-and-suryavarman-ii', 'Chapter 1');
    addHighlight({
      bookId: 'book-angkor-wat',
      chapterId: 'aw-origins-and-suryavarman-ii',
      sectionId: 'aw-historical-setting',
      quote: 'Suryavarman II reunited the kingdom in 1113 CE.',
      color: 'amber',
    });
    saveChapterNote('book-angkor-wat', 'aw-origins-and-suryavarman-ii', 'Study Vishnu orientation');
    updateReaderPreferences({ fontSize: 'lg', theme: 'sepia' });

    const st = loadLibraryState();
    expect(st.progress['book-angkor-wat']?.completedChapterIds).toContain('aw-origins-and-suryavarman-ii');
    expect(st.savedBookIds).toContain('book-angkor-wat');
    expect(st.bookmarks.length).toBeGreaterThan(0);
    expect(st.highlights.length).toBeGreaterThan(0);
    expect(st.notes['book-angkor-wat::aw-origins-and-suryavarman-ii']?.text).toBe('Study Vishnu orientation');
    expect(st.prefs.fontSize).toBe('lg');
    expect(st.prefs.theme).toBe('sepia');
  });

  it('keeps lightweight LIBRARY_OVERVIEW_COUNTS synchronized with authoritative datasets', () => {
    expect(LIBRARY_OVERVIEW_COUNTS.historicalEvents).toBe(HISTORICAL_EVENTS.length);
    expect(LIBRARY_OVERVIEW_COUNTS.khmerInscriptions).toBe(KHMER_INSCRIPTIONS.length);
    expect(LIBRARY_OVERVIEW_COUNTS.verifiedSources).toBe(DATA_SOURCES_LIST.length);
  });
});
