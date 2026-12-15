import { isCacheableOfflineUrl } from '@/services/offline';

const LIBRARY_CACHE = 'khmer-map-book-library-v1';
const RESOURCE_HEADER = 'X-Kmb-Offline-Resources';
const RESOURCE_LIMIT = 160;

interface Chunk {
  file: string;
  isEntry?: boolean;
  name?: string;
  isDynamicEntry?: boolean;
  imports?: string[];
  css?: string[];
  assets?: string[];
}

function bookPath(bookId: string) {
  return `/library/${bookId}`;
}

function supported() {
  return typeof caches !== 'undefined' && 'serviceWorker' in navigator && !import.meta.env.DEV;
}

export async function isDigitalBookOffline(bookId: string) {
  if (!supported()) return false;
  try {
    const cache = await caches.open(LIBRARY_CACHE);
    return Boolean(await cache.match(bookPath(bookId)));
  } catch {
    return false;
  }
}

function getBookResources(manifest: Record<string, Chunk>, bookId: string) {
  const entry = Object.keys(manifest).find((key) => manifest[key].isEntry);
  if (!entry) throw new Error('App entry is unavailable');
  const resources = new Set<string>();
  const visited = new Set<string>();
  function visit(key: string) {
    if (visited.has(key)) return;
    const chunk = manifest[key];
    if (!chunk) throw new Error('A required module is unavailable');
    visited.add(key);
    for (const path of [chunk.file, ...(chunk.css ?? []), ...(chunk.assets ?? [])]) {
      const url = new URL(path, location.origin);
      if (url.origin !== location.origin || !url.pathname.startsWith('/assets/')) {
        throw new Error('Invalid module path');
      }
      resources.add(url.href);
    }
    for (const dependency of chunk.imports ?? []) visit(dependency);
  }
  visit(entry);
  for (const name of ['DigitalLibraryPage', 'DigitalBookReaderPage']) {
    const key = Object.keys(manifest).find((key) => manifest[key].isDynamicEntry && manifest[key].name === name);
    if (!key) throw new Error('A reader screen is unavailable');
    visit(key);
  }
  visit(`src/data/library/books/${bookId}.ts`);
  return { resources, appEntry: manifest[entry].file };
}

async function retainedResources(cache: Cache, except?: string) {
  const kept = new Set<string>();
  for (const request of await cache.keys()) {
    const path = new URL(request.url).pathname;
    if (!path.startsWith('/library/') || path === except) continue;
    const cached = await cache.match(request);
    const links = cached?.headers.get(RESOURCE_HEADER);
    if (!links) continue;
    kept.add(request.url);
    for (const resource of JSON.parse(links) as string[]) kept.add(resource);
  }
  return kept;
}

async function removeUnusedResources(cache: Cache) {
  const kept = await retainedResources(cache);
  await Promise.all((await cache.keys()).filter((request) => !kept.has(request.url)).map((request) => cache.delete(request)));
}

async function withLibraryCache<T>(work: (cache: Cache) => Promise<T>) {
  if (!supported()) throw new Error('Offline Library unavailable');
  const run = async () => work(await caches.open(LIBRARY_CACHE));
  return navigator.locks ? navigator.locks.request(LIBRARY_CACHE, run) : run();
}

export async function saveDigitalBookOffline(bookId: string, imageUrls: string[]) {
  await withLibraryCache(async (cache) => {
    const [manifestResponse, shell] = await Promise.all([
      fetch('/offline-assets.json', { cache: 'no-store' }),
      fetch(bookPath(bookId), { cache: 'no-store' }),
    ]);
    if (!manifestResponse.ok || !shell.ok || !shell.headers.get('content-type')?.includes('text/html')) {
      throw new Error('Offline files unavailable');
    }
    const { resources, appEntry } = getBookResources(await manifestResponse.json(), bookId);
    const html = await shell.text();
    if (!html.includes(`src="/${appEntry}"`)) throw new Error('Reload after the app update');
    for (const url of imageUrls.filter(isCacheableOfflineUrl)) {
      resources.add(new URL(url, location.origin).href);
    }

    const path = bookPath(bookId);
    const kept = await retainedResources(cache, path);
    if (new Set([...kept, ...resources, new URL(path, location.origin).href]).size > RESOURCE_LIMIT) {
      throw new Error('Offline library is full');
    }
    const missing: Request[] = [];
    for (const url of resources) {
      if (!(await cache.match(url))) missing.push(new Request(url, { mode: 'cors', credentials: 'same-origin' }));
    }
    try {
      await cache.addAll(missing);
      const headers = new Headers({
        'Content-Type': 'text/html; charset=utf-8',
        [RESOURCE_HEADER]: JSON.stringify([...resources]),
      });
      const policy = shell.headers.get('Content-Security-Policy');
      if (policy) headers.set('Content-Security-Policy', policy);
      await cache.put(path, new Response(html, { headers }));
    } finally {
      await removeUnusedResources(cache);
    }
  });
}

export async function removeDigitalBookOffline(bookId: string) {
  await withLibraryCache(async (cache) => {
    await cache.delete(bookPath(bookId));
    await removeUnusedResources(cache);
  });
}
