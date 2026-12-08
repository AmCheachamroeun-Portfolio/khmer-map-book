import Dexie, { type Table } from 'dexie';
import { z } from 'zod';
import { UserCollectionSchema, type UserCollection } from '@/schemas/atlas.schema';
import { ExplorationPlanSchema, type ExplorationPlan } from '@/schemas/experiences.schema';

const STORAGE_KEY = 'khmer-map-book:prefs:v1';

export const QuizAttemptSchema = z.object({
  id: z.string(),
  score: z.number().int().min(0),
  total: z.number().int().positive(),
  category: z.string(),
  difficulty: z.string(),
  completedAt: z.string(),
});
export type QuizAttempt = z.infer<typeof QuizAttemptSchema>;

export const VisitedPlaceSchema = z.object({
  type: z.enum(['province', 'landmark']),
  id: z.string().min(1),
  visitedAt: z.string().optional(),
  note: z.string().max(400).optional(),
});
export type VisitedPlace = z.infer<typeof VisitedPlaceSchema>;

export const JournalEntrySchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(120),
  date: z.string(),
  locationType: z.enum(['province', 'landmark']).optional(),
  locationId: z.string().optional(),
  notes: z.string().max(4000),
  updatedAt: z.string(),
});
export type JournalEntry = z.infer<typeof JournalEntrySchema>;

export const PersonalMarkerSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(100),
  category: z.enum(['note', 'photo-spot', 'heritage', 'nature', 'other']).default('note'),
  coordinates: z.tuple([z.number(), z.number()]),
  notes: z.string().max(600).default(''),
  createdAt: z.string(),
});
export type PersonalMarker = z.infer<typeof PersonalMarkerSchema>;

const PersistedPrefsSchema = z.object({
  language: z.enum(['en', 'km']).default('en'),
  mapLabelMode: z.enum(['en', 'km', 'bilingual']).default('bilingual'),
  theme: z.enum(['light', 'dark', 'system']).default('light'),
  mapStyle: z
    .enum([
      'standard',
      'light',
      'dark',
      'terrain',
      'satellite',
      'administrative',
      'population',
      'heritage',
    ])
    .default('standard'),
  is3D: z.boolean().default(false),
  terrainExaggeration: z.number().min(0.5).max(3).default(1.4),
  favoriteProvinces: z.array(z.string()).default([]),
  favoriteLandmarks: z.array(z.string()).default([]),
  recentSearches: z.array(z.string()).default([]),
  recentlyViewed: z
    .array(
      z.object({
        type: z.enum(['province', 'landmark']),
        id: z.string(),
        viewedAt: z.string(),
      }),
    )
    .default([]),
  collections: z.array(UserCollectionSchema).default([]),
  savedPlans: z.array(ExplorationPlanSchema).default([]),
  savedTourIds: z.array(z.string()).default([]),
  quizHistory: z.array(QuizAttemptSchema).default([]),
  visitedPlaces: z.array(VisitedPlaceSchema).default([]),
  journalEntries: z.array(JournalEntrySchema).default([]),
  personalMarkers: z.array(PersonalMarkerSchema).default([]),
});

export type PersistedPrefs = z.infer<typeof PersistedPrefsSchema>;
export const DEFAULT_PREFS: PersistedPrefs = PersistedPrefsSchema.parse({});

export const AtlasBackupSchema = z.object({
  app: z.literal('khmer-map-book'),
  schemaVersion: z.literal(1),
  exportedAt: z.string(),
  favoriteProvinces: z.array(z.string()),
  favoriteLandmarks: z.array(z.string()),
  collections: z.array(UserCollectionSchema),
  savedPlans: z.array(ExplorationPlanSchema).default([]),
  visitedPlaces: z.array(VisitedPlaceSchema).default([]),
  journalEntries: z.array(JournalEntrySchema).default([]),
  personalMarkers: z.array(PersonalMarkerSchema).default([]),
});
export type AtlasBackup = z.infer<typeof AtlasBackupSchema>;

export function parseAtlasBackup(rawText: string): { ok: true; data: AtlasBackup } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(rawText);
    const res = AtlasBackupSchema.safeParse(parsed);
    if (!res.success) {
      return { ok: false, error: 'File does not match the Khmer Map Book v1 backup schema.' };
    }
    return { ok: true, data: res.data };
  } catch {
    return { ok: false, error: 'Invalid JSON file.' };
  }
}

export function loadPrefsSafe(): PersistedPrefs {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw);
    const result = PersistedPrefsSchema.safeParse(parsed);
    if (result.success) return result.data;
    window.localStorage.removeItem(STORAGE_KEY);
    return DEFAULT_PREFS;
  } catch {
    return DEFAULT_PREFS;
  }
}

export function savePrefsSafe(prefs: PersistedPrefs): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Storage unavailable
  }
}

export function clearLocalAtlasData(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  void atlasDb.collections.clear().catch(() => {});
  void atlasDb.plans.clear().catch(() => {});
}

class KhmerMapBookDB extends Dexie {
  collections!: Table<UserCollection, string>;
  plans!: Table<ExplorationPlan, string>;

  constructor() {
    super('KhmerMapBookDB');
    this.version(1).stores({
      collections: 'id, name, createdAt',
    });
    this.version(2).stores({
      collections: 'id, name, createdAt',
      plans: 'id, name, createdAt',
    });
  }
}

export const atlasDb = new KhmerMapBookDB();

export async function syncCollectionsToIndexedDB(collections: UserCollection[]): Promise<void> {
  try {
    await atlasDb.transaction('rw', atlasDb.collections, async () => {
      await atlasDb.collections.clear();
      if (collections.length > 0) await atlasDb.collections.bulkPut(collections);
    });
  } catch {
    // Fallback to localStorage
  }
}

export async function syncPlansToIndexedDB(plans: ExplorationPlan[]): Promise<void> {
  try {
    await atlasDb.transaction('rw', atlasDb.plans, async () => {
      await atlasDb.plans.clear();
      if (plans.length > 0) await atlasDb.plans.bulkPut(plans);
    });
  } catch {
    // Fallback to localStorage
  }
}
