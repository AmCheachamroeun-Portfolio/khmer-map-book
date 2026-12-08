# Performance Optimization & Measurements — Khmer Map Book

## Implemented Optimizations

1. **Code Splitting & Lazy Loading (`React.lazy` + Rollup `manualChunks`):**
   - `HeritageModelViewer` + Three.js / React Three Fiber / Drei (`vendor-three`, 331.15 kB gzipped) is **never downloaded on initial page load**; loaded only when a user opens the 3D Viewer tab on a landmark with a licensed model.
   - `ProvinceComparisonPanel` + Recharts (`vendor-charts`, 108.82 kB gzipped) is loaded only when opening `/compare`.
   - `MapBookReader` (`2.77 kB` gzipped) is route-split and loaded only on `/book/*`.
2. **Geographic Payload Optimization:**
   - Verified `geoBoundaries` ADM0 simplified and rounded to 5 decimal places: `83.1 KB`.
   - ADM1 (25 provinces) normalized and compacted: `296.5 KB`.
   - ADM2 (197 districts) compacted from `1.38 MB` down to `624.2 KB` and **lazy-fetched on demand** only when district boundaries are toggled on or inspected.
   - Module-level GeoJSON caching ensures switching between the 8 map styles never re-fetches boundary files.
3. **Media Optimization (Sharp):**
   - All 137 Wikimedia Commons photos transcoded to responsive WebP (`thumb` ≤ 640px for lists/cards; `full` ≤ 1400px for lightbox & Map Book hero) with `loading="lazy"` and `decoding="async"`.
   - CC0 3D heritage scan welded and repacked from `3,124.9 KB` binary STL to `1,500.4 KB` binary `.glb` (52% reduction) with automatic GPU geometry/material disposal on unmount.
4. **Map Rendering Efficiency:**
   - Single MapLibre GL JS instance persists across state updates; never unmounted/recreated on route or filter changes.
   - Native GeoJSON marker clustering (`clusterRadius: 42`, `clusterMaxZoom: 10.5`) prevents overlapping DOM markers.
   - Vercel static asset headers configure `Cache-Control: public, max-age=31536000, immutable` for `/geo/`, `/images/`, `/models/`, and `/brand/`.

## Measured Production Build Output (`vite build`)

| Chunk | Minified Size | Gzip Size | Loaded On |
| --- | --- | --- | --- |
| `index.html` | 3.70 kB | 1.40 kB | Initial load |
| `index.css` | 114.10 kB | 18.27 kB | Initial load |
| `vendor-react` | 43.81 kB | 15.66 kB | Initial load |
| `vendor-i18n` | 56.66 kB | 18.08 kB | Initial load |
| `vendor-geo` (Turf.js) | 5.83 kB | 2.11 kB | Initial load |
| `index.js` (App + data + Fuse + Zod) | 956.36 kB | 232.41 kB | Initial load |
| `vendor-map` (MapLibre GL JS) | 1,054.22 kB | 285.09 kB | Initial load |
| `ProvinceComparisonPanel` + `vendor-charts` | 401.30 kB | 110.74 kB | Lazy (`/compare`) |
| `HeritageModelViewer` + `vendor-three` | 1,191.47 kB | 333.99 kB | Lazy (3D tab only) |
| `MapBookReader` | 12.20 kB | 2.77 kB | Lazy (`/book/*`) |
