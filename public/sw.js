const SHELL_CACHE = 'khmer-map-book-shell-v3';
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

async function matchReadingCacheForCloudinary(request, url) {
  const cache = await caches.open(READING_CACHE);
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

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => {}),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== SHELL_CACHE && k !== READING_CACHE)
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
      matchReadingCacheForCloudinary(request, url).then((cached) => {
        if (cached) return cached;
        return fetch(request);
      }),
    );
    return;
  }

  // Strictly ignore all other third-party hosts (map tiles, elevation tiles, external APIs).
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const clone = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put('/index.html', clone)).catch(() => {});
          return res;
        })
        .catch(() => caches.match('/index.html')),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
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
