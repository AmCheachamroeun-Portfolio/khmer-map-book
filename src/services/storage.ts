import type Dexie from 'dexie';
import type { Table } from 'dexie';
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
  void getAtlasDb()
    .then(async (db) => {
      await db.collections.clear();
      await db.plans.clear();
    })
    .catch(() => {});
}

interface KhmerMapBookDBInstance extends Dexie {
  collections: Table<UserCollection, string>;
  plans: Table<ExplorationPlan, string>;
}

let atlasDbPromise: Promise<KhmerMapBookDBInstance> | null = null;

function getAtlasDb(): Promise<KhmerMapBookDBInstance> {
  if (!atlasDbPromise) {
    atlasDbPromise = import('dexie')
      .then(({ default: DexieCtor }) => {
        class KhmerMapBookDB extends DexieCtor {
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
        return new KhmerMapBookDB() as KhmerMapBookDBInstance;
      })
      .catch((err) => {
        atlasDbPromise = null;
        throw err;
      });
  }
  return atlasDbPromise;
}

export async function syncCollectionsToIndexedDB(collections: UserCollection[]): Promise<void> {
  try {
    const db = await getAtlasDb();
    await db.transaction('rw', db.collections, async () => {
      await db.collections.clear();
      if (collections.length > 0) await db.collections.bulkPut(collections);
    });
  } catch {
    // Fallback to localStorage
  }
}

export async function syncPlansToIndexedDB(plans: ExplorationPlan[]): Promise<void> {
  try {
    const db = await getAtlasDb();
    await db.transaction('rw', db.plans, async () => {
      await db.plans.clear();
      if (plans.length > 0) await db.plans.bulkPut(plans);
    });
  } catch {
    // Fallback to localStorage
  }
}
