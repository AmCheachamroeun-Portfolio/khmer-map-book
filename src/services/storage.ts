import Dexie, { type Table } from 'dexie';
import { z } from 'zod';
import { UserCollectionSchema, type UserCollection } from '@/schemas/atlas.schema';

const STORAGE_KEY = 'khmer-map-book:prefs:v1';

const PersistedPrefsSchema = z.object({
  language: z.enum(['en', 'km']).default('en'),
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
});

export type PersistedPrefs = z.infer<typeof PersistedPrefsSchema>;

export const DEFAULT_PREFS: PersistedPrefs = PersistedPrefsSchema.parse({});

export function loadPrefsSafe(): PersistedPrefs {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw);
    const result = PersistedPrefsSchema.safeParse(parsed);
    if (result.success) return result.data;
    // Recover gracefully from corrupted storage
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
    // Storage unavailable (private browsing / quota) — fail silently without crashing UI
  }
}

export function clearLocalAtlasData(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  void atlasDb.collections.clear().catch(() => {});
}

class KhmerMapBookDB extends Dexie {
  collections!: Table<UserCollection, string>;

  constructor() {
    super('KhmerMapBookDB');
    this.version(1).stores({
      collections: 'id, name, createdAt',
    });
  }
}

export const atlasDb = new KhmerMapBookDB();

export async function syncCollectionsToIndexedDB(collections: UserCollection[]): Promise<void> {
  try {
    await atlasDb.transaction('rw', atlasDb.collections, async () => {
      await atlasDb.collections.clear();
      if (collections.length > 0) {
        await atlasDb.collections.bulkPut(collections);
      }
    });
  } catch {
    // IndexedDB may be disabled in restricted environments; localStorage remains primary
  }
}
