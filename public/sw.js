const SHELL_CACHE = 'khmer-map-book-shell-v4';
const LIBRARY_CACHE = 'khmer-map-book-library-v1';
const AUDIO_CACHE = 'khmer-map-book-audio-v1';
const READING_CACHE = 'khmer-map-book-reading-v1';
const TRUSTED_CLOUDINARY_ORIGIN = 'https://res.cloudinary.com';
const TRUSTED_CLOUDINARY_PREFIX = '/df3cyznc/image/upload/';
const TRUSTED_CLOUDINARY_NAMESPACE = '/khmer-map-book/';

const SHELL_ASSETS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/brand/favicon.svg',
  '/brand/favicon-192.png',
  '/brand/favicon-512.png',
  '/geo/country/cambodia-adm0.geojson',
  '/geo/provinces/cambodia-adm1.geojson',
];

function isTrustedKmbCloudinaryUrl(url) {
  return (
    url.origin === TRUSTED_CLOUDINARY_ORIGIN &&
    url.pathname.startsWith(TRUSTED_CLOUDINARY_PREFIX) &&
    url.pathname.includes(TRUSTED_CLOUDINARY_NAMESPACE)
  );
}

function extractKmbPublicId(pathname) {
  const idx = pathname.indexOf(TRUSTED_CLOUDINARY_NAMESPACE);
  return idx >= 0 ? pathname.slice(idx) : null;
}

async function matchReadingCacheForCloudinary(request, url, name) {
  const cache = await caches.open(name);
  const exact = await cache.match(request);
  if (exact) return exact;

  // Responsive srcSet fallback: if user saved a chapter offline at w_1200 or w_480
  // and the browser requests a different controlled width for the same public ID, serve the saved copy.
  const targetPublicId = extractKmbPublicId(url.pathname);
  if (!targetPublicId) return undefined;

  const keys = await cache.keys();
  for (const keyReq of keys) {
    try {
      const keyUrl = new URL(keyReq.url);
      if (isTrustedKmbCloudinaryUrl(keyUrl) && extractKmbPublicId(keyUrl.pathname) === targetPublicId) {
        const hit = await cache.match(keyReq);
        if (hit) return hit;
      }
    } catch {
      // Ignore malformed URLs
    }
  }
  return undefined;
}

async function fetchAudio(request) {
  try {
    const cache = await caches.open(AUDIO_CACHE);
    const cached = await cache.match(request);
    const contentType = cached?.headers.get('Content-Type');
    if (cached?.status === 200 && contentType?.startsWith('audio/')) {
      const range = request.headers.get('Range');
      if (!range) return cached;
      const match = /^bytes=(\d*)-(\d*)$/i.exec(range);
      if (match && (match[1] || match[2])) {
        const data = await cached.blob();
        const start = match[1] ? Number(match[1]) : Math.max(0, data.size - Number(match[2]));
        const end = match[1] && match[2] ? Math.min(Number(match[2]), data.size - 1) : data.size - 1;
        if (start > end) return new Response(null, {
          status: 416,
          headers: { 'Content-Range': `bytes */${data.size}` },
        });
        return new Response(data.slice(start, end + 1), {
          status: 206,
          headers: {
            'Content-Type': contentType,
            'Accept-Ranges': 'bytes',
            'Content-Range': `bytes ${start}-${end}/${data.size}`,
            'Content-Length': String(end - start + 1),
          },
        });
      }
    }
  } catch {
    // Cache failures should still allow normal network playback.
  }
  return fetch(request);
}

async function installShell() {
  const cache = await caches.open(SHELL_CACHE);
  await cache.addAll(SHELL_ASSETS);
  const shell = await cache.match('/index.html');
  const html = await shell.text();
  // Vite emits the hashed entry, its preload dependencies, and the stylesheet here.
  const paths = [...new Set(Array.from(html.matchAll(/(?:href|src)="(\/assets\/[^"#?]+)"/g), (match) => match[1]))];
  await cache.addAll(paths);
  await self.skipWaiting();
}

self.addEventListener('install', (event) => {
  event.waitUntil(installShell());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('khmer-map-book-') && ![SHELL_CACHE, READING_CACHE, AUDIO_CACHE, LIBRARY_CACHE].includes(k))
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Trusted Khmer Map Book Cloudinary images: serve from explicitly saved READING_CACHE when available,
  // otherwise fetch from network (never bulk-caching unrequested images into unbounded storage).
  if (isTrustedKmbCloudinaryUrl(url)) {
    event.respondWith(
      matchReadingCacheForCloudinary(request, url, READING_CACHE)
        .then(async (cached) => cached ?? await matchReadingCacheForCloudinary(request, url, LIBRARY_CACHE) ?? fetch(request)),
    );
    return;
  }

  const localAudio = url.origin === self.location.origin && url.pathname.startsWith('/audio/');
  if (request.destination === 'audio' || (localAudio && url.pathname.endsWith('.mp3'))) {
    event.respondWith(fetchAudio(request));
    return;
  }
  if (localAudio) {
    event.respondWith(url.pathname === '/audio/manifest.json'
      ? fetch(request).then(async (response) => {
        if (response.ok && response.headers.get('Content-Type')?.includes('application/json')) {
          const clone = response.clone();
          try {
            const cache = await caches.open(AUDIO_CACHE);
            await cache.put(request, clone);
          } catch {
            // Manifest access should survive a full cache.
          }
        }
        return response;
      }).catch(async () => (await caches.match(request)) ?? Response.error())
      : fetch(request));
    return;
  }

  // Strictly ignore all other third-party hosts (map tiles, elevation tiles, external APIs).
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok && res.headers.get('Content-Type')?.includes('text/html')) {
            const clone = res.clone();
            event.waitUntil(caches.open(SHELL_CACHE).then((c) => c.put('/index.html', clone)).catch(() => {}));
          }
          return res;
        })
        .catch(async () => {
          const book = /^\/library\/([a-z0-9-]+)(?:\/|$)/.exec(url.pathname);
          if (book) {
            const saved = await caches.open(LIBRARY_CACHE).then((cache) => cache.match(`/library/${book[1]}`));
            if (saved) return saved;
          }
          return (await caches.match('/index.html')) ?? Response.error();
        }),
    );
    return;
  }

  event.respondWith(
    // Asset URLs are content-addressed. A module preload can have a different
    // Origin header from the fetch that saved identical bytes for offline use.
    caches.match(request, { ignoreVary: url.pathname.startsWith('/assets/') }).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((res) => {
        if (res.ok && (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/brand/'))) {
          const clone = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put(request, clone)).catch(() => {});
        }
        return res;
      });
    }),
  );
});
