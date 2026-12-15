# Performance Optimization & Measurements — Khmer Map Book

Last updated: **2026-12-15** (Stage H1 — Performance Optimization & Code-Splitting)

## Implemented Optimizations

1. **Verified Route-Based & Feature-Based Code Splitting (Stage H1):**
   - **Minimal `manualChunks` (`vite.config.ts`):** Only `vendor-react`, `vendor-i18n`, and `vendor-map` (`maplibre-gl`) are manually chunked via a function-based strategy. Async-only libraries (**Three.js / R3F / Drei**, **Recharts**, **Turf.js**, **Fuse.js**, and **Dexie**) are split naturally by Rollup so shared helpers (`zustand`, `clsx`, `vite/preload-helper`) are never hoisted into heavy chunks.
   - **Zero Heavy Preloads in `dist/index.html`:** Only `vendor-react` (`83.69 kB` gz) and `vendor-i18n` (`14.99 kB` gz) are preloaded; MapLibre, Three.js, Recharts, and Dexie are **never** preloaded.
   - **Lazy `AtlasLayout` (`src/app/App.tsx`):** Standalone routes (`/library`, `/library/:bookId`, `/listen`, `/museum`, `/glossary`, `/book/*`) never download `AtlasLayout` or `maplibre-gl` (`285.15 kB` gz).
   - **Lazy Non-Default Sidebar Panels (`src/layouts/AtlasLayout.tsx`):** `ProvinceDetailPanel`, `LandmarkDetailPanel`, `LayersPanel`, `HistoricalTimelinePanel`, `GeographicToolsPanel`, `CollectionsPanel`, and all 8 analytical/story panels load on demand.
   - **On-Demand Global Search Corpus (`src/features/search/GlobalSearch.tsx`):** `src/services/search.ts` (`Fuse.js` + 20+ datasets) loads lazily on first search focus, typing, or `Cmd/Ctrl+K` with loading and retryable error states.
   - **Lazy Digital Library Tabs & Dexie (`src/features/library/DigitalLibraryPage.tsx`, `src/services/storage.ts`):** Non-default tabs (`HistoricalGraphExplorer`, `InscriptionsExplorer`, `ResearchSourceExplorer`) and `Dexie` (`32.66 kB` gz) load lazily on demand.
   - **Dependency Hygiene:** Removed unused `motion` (`^12.6.3`, `0` imports).
   - **Regression Guards:** Automated unit test (`tests/unit/code-splitting.test.ts`) and Playwright E2E suite (`tests/e2e/code-splitting.spec.ts`) fail CI if MapLibre, Three.js, Recharts, Dexie, or the search corpus regress into eager startup bundles.
2. **Cloudinary Responsive Image Delivery (Stages A–E):**
   - All 191 canonical heritage images (`59.12 MiB`) served from `res.cloudinary.com/df3cyznc/image/upload/f_auto,q_auto,c_limit/.../khmer-map-book/...` with controlled width ladder (`200/400/480/640/1200/1920`).
   - Production `dist/` reduced from `78.40 MiB` → **`8.49 MiB`** (`-89.2%`, `0` local WebPs).
   - Measured average delivery size across 15 routes in Chromium: **`17.0 KiB`/image** (`227` responses, `0` local `/images/` requests).
3. **Geographic & 3D Payload Optimization:**
   - ADM0 (`83.1 KiB`), ADM1 (`296.5 KiB`), and lazy-fetched ADM2 (`624.2 KiB`) GeoJSON cached in-memory across style switches.
   - CC0 3D heritage scan (`public/models/khmer-garuda-finial-12c.glb`, `1,500.4 KiB`) loaded lazily only when opening 3D view.

## Measured Before vs. After Performance (Stage G Baseline vs. Stage H1)

Measured under identical Playwright Chromium localhost preview conditions (`http://127.0.0.1:4173/`, `vite preview`):

| Metric | Before (Stage G) | After (Stage H1) | Delta |
| --- | ---: | ---: | ---: |
| **Entry Chunk (`index-*.js`)** | `493.94 kB` gz (`2,047.25 kB` raw) | **`55.10 kB` gz (`224.33 kB` raw)** | **`-88.8%`** |
| **`dist/index.html` Preloads** | 6 chunks (incl. Three, Recharts, MapLibre) | **2 chunks** (`vendor-react`, `vendor-i18n`) | **-4 heavy preloads** |
| **Desktop `/library` Compressed JS** | `1,278.3 kB` (`1.22 MiB`) | **`216.1 kB` (`211.1 KiB`)** | **`-83.1%`** |
| **Desktop `/library` Decoded JS** | `4,865.5 kB` (`4.64 MiB`) | **`823.2 kB` (`0.79 MiB`)** | **`-83.1%`** |
| **Desktop `/library` Used Heap** | `17.4 MB` | **`9.5 MB`** | **`-45.4%`** |
| **Desktop `/library` FCP / LCP / CLS** | `216 ms` / `660 ms` / `0.001` | **`188 ms` / `640 ms` / `0.001`** | Faster FCP/LCP |
| **Desktop `/` Compressed JS** | `1,259.5 kB` (`1.20 MiB`) | **`668.9 kB` (`653.2 KiB`)** | **`-46.9%`** |
| **Desktop `/` Decoded JS** | `4,798.4 kB` (`4.58 MiB`) | **`2,574.9 kB` (`2.46 MiB`)** | **`-46.3%`** |
| **Desktop `/` Used Heap** | `45.2 MB` | **`37.8 MB`** | **`-16.4%`** |
| **Desktop `/` DCL / FCP / LCP / CLS** | `258 ms` / `388 ms` / `388 ms` / `0.0004` | **`151 ms` / `176 ms` / `492 ms` / `0.0003`** | `-54.6%` FCP |
| **Mobile `/` Compressed JS** | `1,259.5 kB` (`1.20 MiB`) | **`668.9 kB` (`653.2 KiB`)** | **`-46.9%`** |
| **Mobile `/` FCP / LCP / CLS** | `224 ms` / `224 ms` / `0` | **`172 ms` / `172 ms` / `0`** | **`-23.2%` FCP/LCP** |
| **Total `dist/` Size** | `8,881,983 B` (`8.47 MiB`) | **`8,904,251 B` (`8.49 MiB`)** | `+0.2%` |

## Remaining Performance Limitations (Explained)

- **Homepage `/` (`653.2 KiB` compressed vs. `450–550 KiB` stretch target):** `maplibre-gl` (`285.4 kB` gz = `43%` of `/`) plus core Cambodia Atlas datasets (`landmarks` `82.0 kB` gz, `provinces` `39.8 kB` gz, `photo-manifest.json` `36.4 kB` gz, `physical-geography` `16.2 kB` gz, `districts` `12.2 kB` gz) are required for immediate map markers and provincial list rendering without adding an extra client-side data waterfall or layout shift.
- **Digital Library `/library` (`211.1 KiB` compressed vs. `120–180 KiB` stretch target):** Includes `vendor-react` (`84.0 kB` gz), core app shell (`55.4 kB` gz), `vendor-i18n` (`15.3 kB` gz), and `ResponsiveImage`/`photo-manifest.json` (`36.4 kB` gz for book cover lookups). Splitting `photo-manifest.json` into a lightweight cover-index or runtime JSON fetch could shave another `~30 kB` gz in a future phase if needed.

## Handover follow-up measurement

On 15 December 2026, the production build measured 8.59 MiB and 55.86 kB gzipped entry JavaScript. Cold Chromium runs on local production preview (1440 × 900, fresh context per route, service workers blocked for the transfer measurement) recorded 676.9 kB encoded JavaScript for the homepage across 20 files and 219.6 kB for the Library across 13 files. Both H1 startup regression tests passed. The homepage continued to defer Three.js, Recharts and the search corpus, and the Library continued to defer MapLibre. The offline asset manifest is fetched when a user downloads a Digital Library book.
