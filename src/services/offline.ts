import { isTrustedCloudinaryImageUrl } from '@/services/mediaResolver';

const READING_CACHE_NAME = 'khmer-map-book-reading-v1';
const MAX_READING_CACHE_ENTRIES = 160;

export interface OfflineReadingItem {
  id: string;
  type: 'province' | 'landmark' | 'story';
  titleEn: string;
  titleKm: string;
  urls: string[];
  savedAt: string;
}

const OFFLINE_INDEX_KEY = 'khmer-map-book:offline-reading:v1';

export function listOfflineReadingItems(): OfflineReadingItem[] {
  try {
    const raw = window.localStorage.getItem(OFFLINE_INDEX_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as OfflineReadingItem[]) : [];
  } catch {
    return [];
  }
}

function saveIndex(items: OfflineReadingItem[]) {
  try {
    window.localStorage.setItem(OFFLINE_INDEX_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export function isSavedOffline(type: OfflineReadingItem['type'], id: string): boolean {
  return listOfflineReadingItems().some((item) => item.type === type && item.id === id);
}

/**
 * Allow ONLY same-origin paths or verified Khmer Map Book Cloudinary URLs.
 * Never caches third-party map tiles or arbitrary external hosts.
 */
export function isCacheableOfflineUrl(url: string): boolean {
  return /^\/(?![/\\])/.test(url) || isTrustedCloudinaryImageUrl(url);
}

async function trimReadingCache(cache: Cache): Promise<void> {
  const keys = await cache.keys();
  if (keys.length <= MAX_READING_CACHE_ENTRIES) return;
  const excess = keys.length - MAX_READING_CACHE_ENTRIES;
  await Promise.all(keys.slice(0, excess).map((req) => cache.delete(req)));
}

/**
 * Explicitly caches chapter imagery (local or verified Cloudinary CORS URLs)
 * for offline Map Book reading via the browser Cache API.
 * Strictly bounded and never bulk-downloads third-party map tiles.
 */
export async function saveChapterForOffline(
  item: Omit<OfflineReadingItem, 'savedAt'>,
): Promise<boolean> {
  const safeUrls = [...new Set(item.urls.filter(isCacheableOfflineUrl))];
  try {
    if ('caches' in window) {
      const cache = await caches.open(READING_CACHE_NAME);
      await Promise.all(
        safeUrls.map((url) => {
          const isRemote = isTrustedCloudinaryImageUrl(url);
          return fetch(
            url,
            isRemote ? { mode: 'cors', credentials: 'omit' } : undefined,
          )
            .then((res) => (res.ok ? cache.put(url, res.clone()) : undefined))
            .catch(() => undefined);
        }),
      );
      await trimReadingCache(cache);
    }
    const existing = listOfflineReadingItems().filter(
      (x) => !(x.type === item.type && x.id === item.id),
    );
    saveIndex([{ ...item, urls: safeUrls, savedAt: new Date().toISOString() }, ...existing]);
    return true;
  } catch {
    return false;
  }
}

export async function removeOfflineChapter(
  type: OfflineReadingItem['type'],
  id: string,
): Promise<void> {
  const all = listOfflineReadingItems();
  const target = all.find((x) => x.type === type && x.id === id);
  const rest = all.filter((x) => !(x.type === type && x.id === id));
  saveIndex(rest);

  if (target && 'caches' in window) {
    try {
      const cache = await caches.open(READING_CACHE_NAME);
      await Promise.all(target.urls.map((u) => cache.delete(u)));
    } catch {
      // Ignore
    }
  }
}

export async function estimateStorageUsageMB(): Promise<number | null> {
  try {
    if (navigator.storage?.estimate) {
      const est = await navigator.storage.estimate();
      if (typeof est.usage === 'number') {
        return +(est.usage / (1024 * 1024)).toFixed(2);
      }
    }
  } catch {
    // Ignore
  }
  return null;
}

export function registerAtlasServiceWorker(): void {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
  if (import.meta.env.DEV) return;
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register('/sw.js').catch(() => {
      // Service worker registration is optional
    });
  });
}
