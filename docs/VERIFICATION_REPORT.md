# Verification Report — Khmer Map Book

**Verification Date:** 2026-12-08

## 1. Automated Verification Results

| Check | Command | Result | Details |
| --- | --- | --- | --- |
| Data & Asset Integrity Validator | `tsx --tsconfig tsconfig.app.json scripts/validate-data/validate-all.ts` | **PASS** | 25 provinces, 197 districts, 65 landmarks (25/25 provinces covered), 26 temples/archaeological sites, 7 historical periods, 137 unique verified photos (all files present), 1 CC0 `.glb` model, 3 valid GeoJSON files |
| TypeScript Strict Typecheck | `tsc -b` | **PASS** | 0 errors across `tsconfig.app.json` and `tsconfig.node.json` |
| ESLint Static Analysis | `eslint .` | **PASS** | 0 errors, 0 warnings |
| Vitest Unit & Component Tests | `vitest run` | **PASS** | 3 test suites, **16/16 tests passed** (dataset schemas, GeoJSON counts, photo existence, GLB header, EN/KM Fuse.js search, Turf.js distance/area, store persistence & corrupted storage recovery, UI components & non-WebGL fallback) |
| Production Build | `vite build` | **PASS** | Clean build in 5.53s with code-split MapBook, Recharts, and Three.js chunks |
| Playwright E2E + axe-core WCAG | `playwright test` | **PASS** | **3/3 E2E & accessibility specs passed** in 8.2s against live production preview (`127.0.0.1:4173`) covering map-first load, Angkor Wat search, Khmer switching, Dark theme, Map Book reader, Compare, Timeline, Collections, mobile 390×844 sheet, and zero critical/serious axe-core WCAG AA violations across `/`, `/province/siem-reap`, and `/book/province/siem-reap` |

## 2. Bugs Discovered & Fixed During Verification

1. **WCAG 2.1 AA Color Contrast Failure (Caught by axe-core):** Initial `--accent-bronze` (`#A5824E`) on Warm Ivory surface (`#FDFCF9`) measured `3.46:1` on 11px uppercase labels (below `4.5:1` AA threshold). Adjusted Light Mode `--accent-bronze` to `#7F5F2F` (`5.66:1` on `#FDFCF9`, `5.25:1` on `#F7F5EF`) and `--accent-mekong` to `#3B677A`, eliminating all axe-core serious/critical violations.
2. **OG Card Typography Spacing (Caught by Visual Inspection):** On the initial 1200×630 social card, the final letter of `"Khmer Map Book"` touched the western border of Cambodia's GeoJSON silhouette. Repositioned the silhouette right (`x=715, width=415`) for clean editorial separation.
3. **3D Heritage Provenance Filtering:** Verified Minneapolis Institute of Art Wikimedia Commons 3D scans individually; excluded Javanese Ganesha and South Asian Uma-Maheshvara scans and retained strictly the authentic Cambodian 12th–13th century bronze Garuda finial (`CC0`).
4. **Recharts Startup Bundle Elimination:** Converted `ProvinceComparisonPanel` to `React.lazy()` so the 395 kB Recharts chunk is never loaded until the user opens Compare.
5. **jsdom `URL.createObjectURL` Polyfill for MapLibre Tests:** Added `window.URL.createObjectURL` stub in `tests/setup.ts` so UI tests importing `CambodiaMap` cleanly test the WebGL fallback path.

## 3. Verification Scope Notes

- Automated Lighthouse CLI audit was not executed in headless CI (external tile/font CDN timing varies in local preview); production bundle metrics and Playwright + axe-core WCAG audits were executed and verified directly.
