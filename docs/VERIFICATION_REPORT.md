# Verification Report — Khmer Map Book

**Verification Date:** 2026-12-08 (Post-Refinement & Feature Expansion Release)

## 1. Automated Verification Results

| Check | Command | Result | Details |
| --- | --- | --- | --- |
| Sitemap & Source Manifest Generator | `tsx --tsconfig tsconfig.app.json scripts/generate-manifests/generate.ts` | **PASS** | Generated `public/sitemap.xml` (**266 URLs**) and `public/sources-manifest.json` (13 authoritative sources) |
| Data & Asset Integrity Validator | `tsx --tsconfig tsconfig.app.json scripts/validate-data/validate-all.ts` | **PASS** | 25 provinces, 197 districts, **95 landmarks** (25/25 provinces), **37 temples/archaeological sites**, 7 historical periods, **173 unique verified photos**, 1 CC0 `.glb` model, **5 Story Maps**, **4 Guided Tours**, **4 Architecture Guides**, **9 Museum Artifacts**, **3 Historical Then & Now Comparisons**, **1 360° Panorama** (6 cubemap faces), **6 Curated Collections**, **14 Glossary Terms**, **12 Quiz Questions**, 3 valid GeoJSON files |
| TypeScript Strict Typecheck | `tsc -b` | **PASS** | 0 errors across `tsconfig.app.json` and `tsconfig.node.json` |
| ESLint Static Analysis | `eslint .` | **PASS** | 0 errors, 0 warnings |
| Vitest Unit & Component Tests | `vitest run` | **PASS** | 3 test suites, **18/18 tests passed** in 1.45s (all Zod schemas, GeoJSON counts, photo/museum/historical/panorama existence, GLB header, v1 JSON backup parser valid & invalid payloads, EN/KM Fuse.js search, Turf.js GIS, store persistence, conditional 3D/360°/Architecture/Then&Now UI rendering, non-WebGL fallback) |
| Production Build | `vite build` | **PASS** | Clean build in 7.67s with lazy code-split chunks for MapBook, Digital Museum, Story Maps, Guided Tours, Discover, Quiz, Glossary, Elevation Chart, Recharts, Three.js 3D Viewer, and 360° Panorama Viewer |
| Playwright E2E + axe-core WCAG | `playwright test` | **PASS** | **3/3 E2E & accessibility specs passed** in 14.7s against live production preview covering map-first load, Angkor Wat search + Architecture Explorer + Then & Now, Khmer & Dark mode, Map Book reader, Story Maps, Guided Tours, Discover, Quiz, Digital Museum, Glossary, Route Planner, Compare, Timeline, Collections + Offline/Backup UI, mobile 390×844 sheet, and **zero critical/serious axe-core WCAG 2.1 AA violations** across `/`, `/province/siem-reap`, `/stories`, `/museum`, `/glossary`, and `/book/province/siem-reap` |

## 2. Live Visual & Accessibility Defects Discovered & Fixed

1. **CARTO Dark Mode Tile Watermark (Visual Audit Before):** CARTO dark vector tiles displayed `"API KEY REQUIRED"` across Cambodia in Nocturne Dark mode. Replaced all CARTO dependencies with HTTP-200 verified **OpenFreeMap** styles (`dark`, `fiord`, `liberty`, `positron`, `bright`), verified clean in `desktop-khmer-dark.png`.
2. **Bottom-Left Controls Overlapping Attribution (Visual Audit Before):** Coordinates and zoom badges collided with MapLibre's bottom-right attribution on 1440px screens. Relocated coordinates + zoom readout to a clean top-left floating pill, leaving bottom-left and bottom-right 100% unobstructed.
3. **Province Tab Label Bug & Wrapping (Visual Audit Before & After):** Fixed `t('overview.landmarksLabel').split(' ')[0]` producing `"Verified (16)"` by introducing dedicated EN/KM `tabs.*` keys on a clean single-row scrollable underline tab strip.
4. **Khmer Left-Rail Label Truncation (Visual Audit Before):** Widened desktop left rail to `72px` (`60px` inner width) and tightened Khmer labels so all 10 rail labels render completely without ellipsis.
5. **Mobile Map Centering Behind Sheet (Visual Audit Before):** Added mobile-responsive `fitBounds` bottom padding (`48%` of viewport height on `<768px`) so selected provinces center cleanly in the visible top half of the map above the sheet (verified on `mobile-province-kampot.png`).
6. **Digital Museum Card Line-Clamp Peeking (Visual Audit After):** Removed `flex-1` from `line-clamp-2` summary paragraphs in `DigitalMuseumPage.tsx` and moved spacing to `mt-auto` on the institution footer so third-line ascenders never clip.
7. **WCAG 2.5.3 Label-in-Name (`AudioNarrationBar` — Caught by axe-core):** Removed mismatched `aria-label="Play narration"` on button already rendering explicit visible text (`Listen` / `Pause` / `Resume`).
8. **WCAG 1.3.1 `<dl>` Semantics (`GlossaryPage` — Caught by axe-core):** Removed wrapper `<div>` around `<dt>` so `<dt>` and `<dd>` are direct children of `<dl> > <div>`.
9. **Transient Transition Contrast Frame (`AtlasLayout` — Caught by axe-core):** Removed muddy fade transition on active desktop rail buttons so active state snaps cleanly to full WCAG contrast (`#193C34` / `#F7F5EF`).
