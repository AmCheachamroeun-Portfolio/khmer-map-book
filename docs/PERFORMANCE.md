# Performance Optimization & Measurements — Khmer Map Book

## Implemented Optimizations

1. **Aggressive Code Splitting & Lazy Loading (`React.lazy` + Rollup `manualChunks`):**
   - `HeritageModelViewer` & `PanoramaViewer` + Three.js / React Three Fiber / Drei (`vendor-three`, 331.16 kB gzipped) are **never downloaded on initial page load**; loaded only when opening a 3D or 360° tab.
   - `ProvinceComparisonPanel` & `ElevationProfileChart` + Recharts (`vendor-charts`, 111.39 kB gzipped) are loaded only when opening `/compare` or charting an elevation profile.
   - `StoryMapsPanel`, `GuidedToursPanel`, `DiscoverPanel`, `CambodiaQuizPanel`, `DigitalMuseumPage`, `GlossaryPage`, and `MapBookReader` are all independently code-split (`2.7 kB`–`15.9 kB` raw each).
2. **Geographic Payload Optimization:**
   - Verified `geoBoundaries` ADM0 simplified and rounded to 5 decimal places: `83.1 KB`.
   - ADM1 (25 provinces) normalized and compacted: `296.5 KB`.
   - ADM2 (197 districts) compacted from `1.38 MB` down to `624.2 KB` and **lazy-fetched on demand** only when district boundaries are toggled on or inspected.
   - Module-level GeoJSON caching ensures switching between all 8 map styles never re-fetches boundary files.
3. **Media & Caching Optimization (Sharp + Vercel Headers):**
   - All 173 core photos, 8 museum plates, 4 archival prints, and 6 cubemap panorama faces are transcoded to responsive WebP with `loading="lazy"` and `decoding="async"`.
   - CC0 3D heritage scan repacked from `3,124.9 KB` binary STL to `1,500.4 KB` binary `.glb` (52% reduction) with automatic GPU disposal on unmount.
   - `vercel.json` scopes `Cache-Control: public, max-age=31536000, immutable` strictly to fingerprinted `/assets/*` bundles, while unhashed media/GeoJSON paths use `public, max-age=86400, stale-while-revalidate=604800` and `/sw.js` uses `no-cache` so updates propagate reliably.

## Measured Production Build Output (`vite build`)

| Chunk | Minified Size | Gzip Size | Loaded On |
| --- | --- | --- | --- |
| `index.html` | 3.76 kB | 1.42 kB | Initial load |
| `index.css` | 122.29 kB | 19.55 kB | Initial load |
| `vendor-react` | 43.81 kB | 15.66 kB | Initial load |
| `vendor-i18n` | 56.66 kB | 18.08 kB | Initial load |
| `vendor-geo` (Turf.js) | 5.83 kB | 2.11 kB | Initial load |
| `index.js` (App shell + normalized datasets + Fuse + Zod) | 1,242.14 kB | 301.79 kB | Initial load |
| `vendor-map` (MapLibre GL JS) | 1,054.22 kB | 285.09 kB | Initial load |
| `StoryMapsPanel` | 10.89 kB | 3.54 kB | Lazy (`/stories`) |
| `GuidedToursPanel` | 15.93 kB | 5.24 kB | Lazy (`/tours`) |
| `DiscoverPanel` | 5.51 kB | 2.25 kB | Lazy (`/discover`) |
| `CambodiaQuizPanel` | 12.20 kB | 3.87 kB | Lazy (`/quiz`) |
| `DigitalMuseumPage` | 11.07 kB | 3.50 kB | Lazy (`/museum`) |
| `GlossaryPage` | 3.91 kB | 1.56 kB | Lazy (`/glossary`) |
| `MapBookReader` | 15.01 kB | 3.84 kB | Lazy (`/book/*`) |
| `ProvinceComparisonPanel` + `ElevationProfileChart` + `vendor-charts` | 415.44 kB | 114.28 kB | Lazy (`/compare` or Elevation tool) |
| `HeritageModelViewer` + `PanoramaViewer` + `vendor-three` | 1,195.25 kB | 335.57 kB | Lazy (3D / 360° viewer only) |
