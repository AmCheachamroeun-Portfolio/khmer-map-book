# Khmer Map Book — Stage G Project Improvement Roadmap

**Date:** 2026-12-15  
**Source Audit:** [docs/COMPREHENSIVE_PROJECT_AUDIT.md](COMPREHENSIVE_PROJECT_AUDIT.md)  
**Guiding Principles:**
1. Fix verified production defects before adding new features.
2. Preserve the frontend-first static architecture (no unnecessary backend, database, authentication, framework migration, or paid services).
3. Follow the Permanent Content Freshness & Media Quality Standard (`AGENTS.md` Section 6) and root-level `khmer-map-book/` Cloudinary namespace (`kmb-` prefix) for all future media work.
4. Distinguish **verified problems** from **subjective design enhancements**.

---

## Tier 1 — Critical Fixes (Execute First)

### C1. Fix Broken Code-Splitting & Eliminate `1.20 MiB` Eager Startup JS — **COMPLETED (Stage H1, 2026-12-15)**
- **Classification:** Verified performance defect — **Resolved in Stage H1**.
- **Verified Results:** Entry chunk reduced `493.94 kB → 55.10 kB` gz (`-88.8%`); `dist/index.html` preloads reduced `6 → 2` (`vendor-react`, `vendor-i18n` only); Desktop `/library` initial JS reduced `1,278.3 kB → 216.1 kB` gz (`-83.1%`, Heap `17.4 → 9.5 MB`); Desktop & Mobile `/` initial JS reduced `1,259.5 kB → 668.9 kB` gz (`-46.9%`, FCP `388 → 176 ms` desktop / `224 → 172 ms` mobile); unused `motion` removed; automated regression tests added (`tests/unit/code-splitting.test.ts` + `tests/e2e/code-splitting.spec.ts`); `37/37` unit tests and `11/11` Playwright E2E tests pass.
- **Current Problem:** `dist/index.html` eagerly preloads `vendor-three` (`331.2 kB` gz) and `vendor-charts` (`111.4 kB` gz) on every route due to Rollup's static `manualChunks` hoisting; `App.tsx` statically imports `AtlasLayout` (`CambodiaMap` + `maplibre-gl` = `285.1 kB` gz) even on `/library`, `/listen`, `/museum`, and `/glossary`; `GlobalSearch` eagerly imports 20+ datasets & `photo-manifest.json` (`248 kB`) and builds the Fuse index synchronously at startup.
- **Supporting Evidence:** Measured via Playwright Chromium on `127.0.0.1:4173`: `/` transfers `1,259.5 kB` JS (`4.58 MiB` decoded); `/library` transfers `1,278.3 kB` JS (`4.64 MiB` decoded). Static `from"./vendor-three-..."` and `from"./vendor-charts-..."` verified in `dist/assets/index-B55ABNZp.js`.
- **Proposed Solution:**
  1. Replace static object `manualChunks` in `vite.config.ts` with a function-based strategy so Rollup never forces shared React/CJS helpers into `vendor-three` or `vendor-charts`.
  2. Lazy-load `AtlasLayout` in `src/app/App.tsx` so standalone reading/museum/audio routes never download MapLibre GL JS.
  3. Lazy-load `GlobalSearch`'s Fuse corpus (`src/services/search.ts`) on first input focus/typing (and lazy-load `CollectionsPanel`, `HistoricalTimelinePanel`, `GeographicToolsPanel`, `LayersPanel` in `AtlasLayout.tsx`).
  4. Remove unused `motion` (`^12.6.3`) dependency (`0` imports) and add a build verification test asserting `dist/index.html` does not preload `vendor-three` or `vendor-charts`.
- **User / Educational Benefit:** Cuts initial JS download by ~55% on `/` and ~85% on `/library`, dramatically speeding up first load on Cambodian mobile networks.
- **Complexity / Effort:** Medium · ~1–2 days.
- **Dependencies:** None.
- **Risks:** Chunk-loading spinner flash on first search focus (mitigated with instant input + lightweight loading state).
- **Priority / Order:** **P0 — Task #1 (Recommended First Implementation Task for Stage H)**.

### C2. Repair Production Audio Delivery, Fallback, Manifest Deduplication & SW Cache — **COMPLETED (Stage H2)**
- **Classification:** Verified functional & licensing defect.
- **Current Problem:** 236 gitignored MP3s listed in `public/audio/manifest.json` do not exist in Git/`dist/`. Missing `/audio/*.mp3` requests return HTTP `200 index.html` on Vercel/Vite; `useAudioGuideStore` mislabels decode failure as browser autoplay block, uses wrong error language, and never falls back to Web Speech Synthesis. `sw.js` deletes `khmer-map-book-audio-v1` on activate; `/audio/manifest.json` (`243.9 KiB`) is fetched 3× on `/` startup; Book VII displays `6:60`.
- **Supporting Evidence:** Verified live on `/listen`, `vercel.json:8`, `public/sw.js:72`, `src/stores/useAudioGuideStore.ts:431-442,615-638`, and `pnpm validate:data` (`236` errors).
- **Proposed Solution:**
  1. Exclude `audio` from `vercel.json` SPA rewrites so missing files return real `404`.
  2. Deduplicate `manifest.json` fetch with a module-level in-flight promise (and fetch lazily or once); fix `formatTime` carry-over bug (`6:60 → 7:00`).
  3. In `useAudioGuideStore.ts`, verify audio playability cleanly and **automatically fall back to Browser Web Speech Synthesis** (never substituting EN for KM silently, showing UI-language-matched guidance) when a prerecorded MP3 is absent/unreachable.
  4. Preserve `khmer-map-book-audio-v1` in `public/sw.js` and add cache-first handling for cached audio.
  5. Separate local dev-evaluation audio manifest status from production-available audio (`remoteUrl` present) so UI never misleads users with 236 broken Play buttons before legal CDN audio is hosted.
- **User / Educational Benefit:** Restores reliable audio narration and honest playback status in production immediately with zero cost.
- **Complexity / Effort:** Medium · ~1–1.5 days.
- **Dependencies:** None (Phase 2 audio generation/R2 hosting is H4 below).
- **Risks:** Must keep `pnpm validate:data` transparent about missing local MP3s rather than hiding errors silently (separate `--strict-audio` or explicit warning/status distinction).
- **Priority / Order:** **P0 — Task #2**.

### C3. Fix Tablet (`768px`) Navigation Black Hole, Mobile Tool Reachability & `/library` Overflow — **COMPLETED (Stage H3)**
- **Classification:** Verified responsive UI/UX defects.
- **Current Problem:** (1) At `768–1023px`, `/` hides both desktop header nav (`lg:flex`) and mobile bottom nav (`md:hidden`), leaving zero route links to Library/Audiobooks/Museum/Learn, while the `390px` sidebar squeezes the map to `306px` and collides bottom controls; (2) `/library` header nav overlaps the `EN` language button at `768px`; (3) Mobile `390px` leaves 11/13 atlas rail tools unreachable; (4) Mobile `/library` `Continue Reading` card overflows horizontally by `~150px`.
- **Supporting Evidence:** Live multi-viewport browser audit screenshots & exact box measurements (`768×1024` and `390×844`).
- **Proposed Solution:**
  1. Align responsive breakpoints cleanly across `AtlasLayout.tsx` and `EditorialNavHeader.tsx` (e.g., collapsible drawer or compact top nav at `768–1023px`, narrower `320px` collapsible tablet sidebar defaulting collapsed on `768px`).
  2. Add a clean mobile **"Atlas Tools" sheet/drawer** (accessible from the Atlas tab or sheet header) exposing Geography, History, Stories & Journeys, Layers, Timeline, Compare, Tools, and Saved Collections on mobile.
  3. Fix `min-w-0` / `overflow-hidden` wrapping on `Continue Reading` in `DigitalLibraryPage.tsx` and add Playwright Tablet (`768×1024`) & Mobile (`390×844`) zero-overflow + nav-reachability regression tests.
- **User / Educational Benefit:** Makes the entire platform usable on iPads/tablets and phones (the primary device class for Cambodian students and travelers).
- **Complexity / Effort:** Medium · ~1.5 days.
- **Dependencies:** None.
- **Risks:** Careful testing across EN and longer Khmer labels to avoid wrapping regressions.
- **Priority / Order:** **P0 — Task #3**.

---

## Tier 2 — High-Priority Improvements

### H1. Fix Global Search Coverage, Ranking & Keyboard Accessibility — **COMPLETED (Stage I1)**
- **Classification:** Verified UX & accessibility defects.
- **Current Problem:** Global Search is absent on `/library`, `/listen`, `/museum`, and `/glossary`; searching `Angkor` ranks `Ratanakiri` #1 ahead of `Angkor Wat` #2; pressing `ArrowDown` leaves `aria-activedescendant: null` with no visible keyboard focus ring.
- **Supporting Evidence:** Live desktop browser inspection (`screenshots/step_10_shot_1.png`) + `src/components/EditorialNavHeader.tsx` + `src/services/search.ts`.
- **Proposed Solution:** Share `<GlobalSearch />` inside `EditorialNavHeader.tsx` (or unify header shell); fix Fuse scoring/exact-title match boost so exact/prefix matches (`Angkor Wat`) always outrank fuzzy province matches; implement full ARIA combobox keyboard navigation (`ArrowDown`/`ArrowUp`/`Enter`/`Escape` + `aria-activedescendant`) with unit tests.
- **User / Educational Benefit:** Fast, accurate, keyboard-accessible discovery across all 5 pillars.
- **Complexity / Effort:** Low–Medium · ~1 day.
- **Dependencies:** Pairs cleanly with C1 (lazy-loading the search corpus on focus).
- **Risks:** Low.
- **Priority / Order:** **P1 — Task #4**.

### H2. SEO, Metadata, Sitemap & Security Headers Modernization — **IMPLEMENTED LOCALLY (Stage I2)**
- **Classification:** Verified SEO & security gaps.
- **Current Problem:** `public/sitemap.xml` is frozen at Phase 1 (266 URLs; missing `/library`, 16 books, 37 chapters, `/listen`, `/learn`, `/geography`, `/history`, `/journeys`, 4 stories, 22 landmarks); `/museum` & `/glossary` leave `document.title` stale; `index.html` uses relative `/brand/og-card.png`, lacks `canonical`/`og:url`, and says `"197 districts"`; `DigitalBookReaderPage` lacks `<main>`; `manifest.webmanifest` lacks a `512×512` icon; `vercel.json` has zero security headers.
- **Supporting Evidence:** Direct inspection of `public/sitemap.xml`, `index.html`, `vercel.json`, `public/manifest.webmanifest`, and live browser `document.title` checks.
- **Proposed Solution:**
  1. Create a central `useDocumentMeta` helper updating `<title>` (bilingual EN/KM), `<meta name="description">`, `og:*`, and `<link rel="canonical">` on every route (including `/museum` and `/glossary`).
  2. Add a script (`pnpm generate:sitemap`) generating `public/sitemap.xml` automatically from live datasets (`~360+` URLs covering all 25 provinces, 117 landmarks, 16 books, 37 chapters, 9 stories, 9 museum items, and all pillar routes) + absolute OG URLs and `512×512` PWA icon.
  3. Add `<main>` landmark to `DigitalBookReaderPage.tsx` and update `index.html` copy (`209 districts`).
  4. Add practical `vercel.json` security headers (`CSP`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`).
  5. **Static SEO Shell Pre-rendering (compatible with Vercel static hosting, no framework migration):** Add an optional lightweight post-build script generating static route HTML files in `dist/` (provinces, landmarks, books) with baked-in `<title>`, OG tags, canonical URL, and `Place`/`Book` JSON-LD so social cards & crawlers see rich per-page metadata without running JS.
- **User / Educational Benefit:** Rich link previews on Telegram/Facebook/X for every province, temple, and digital book, plus much stronger Khmer & English Google indexing.
- **Complexity / Effort:** Medium · ~1.5 days.
- **Dependencies:** None.
- **Risks:** CSP must explicitly whitelist `res.cloudinary.com`, `tiles.openfreemap.org`, `server.arcgisonline.com`, `s3.amazonaws.com`, `fonts.googleapis.com`, `fonts.gstatic.com`, and `blob:` (for MapLibre workers) and be E2E-tested before deployment.
- **Priority / Order:** **P1 — Task #5**.

### H3. Media Metadata Cleanup & Photo Coverage Expansion (38 Photo-less Landmarks) — **TEXT AND RESEARCH COMPLETE; 13 PHOTOS STAGED, UPLOAD PENDING (Stage I3, 2026-12-15)**
- **Classification:** Verified content completeness & attribution hygiene gap (`AGENTS.md` Section 6).
- **Current Problem:** 38/117 landmarks (`32.5%`) have zero dedicated photos (including Angkor Borei, Phimeanakas, Thommanon, Chau Say Tevoda, West Mebon, Ta Nei, Spean Praptos, Longvek Citadel, Prasat Ta Moan Thom); 5 manifest entries contain raw URLs or boilerplate in `photographer`; `photo-manifest.json` lacks `capturedDate` fields for freshness auditing.
- **Supporting Evidence:** Programmatic dataset audit (`audit-datasets.ts`).
- **Proposed Solution:**
  1. Clean the 5 malformed `photographer` strings and backfill verified `capturedDate` metadata into `photo-manifest.json` from Wikimedia Commons provenance.
  2. Source verified open-licensed (CC0/CC BY/CC BY-SA, prioritizing 2024–2026 captures for contemporary views) photography for the 38 uncovered landmarks and upload via the existing `pnpm cloudinary:*` workflow (`khmer-map-book/`, `kmb-` prefix).
- **User / Educational Benefit:** Eliminates blank/fallback states on one-third of Cambodia's heritage landmarks and brings media provenance into full compliance with `AGENTS.md` Section 6.
- **Complexity / Effort:** Medium · ~2 days (phased in batches of 15–20 landmarks).
- **Dependencies:** Existing Cloudinary pipeline (`khmer-map-book/`).
- **Risks:** Strict license & historical authenticity verification required before any upload (skip any landmark lacking an open-licensed authentic photo rather than substituting unrelated images).
- **Priority / Order:** **P1 — Task #6**.

### H4. Sustainable, Legally Compliant Khmer & English Audio Hosting (Cloudflare R2) — **RESEARCH COMPLETE (Stage I4)**
- **Classification:** Strategic resolution of the 236 missing / `dev-evaluation-only` MP3s.
- **Current Problem:** Unofficial `edge-tts` files cannot be legally redistributed publicly, and 13/16 Khmer audiobooks were never generated.
- **Supporting Evidence:** Audio pipeline & licensing audit (Section 4 of `COMPREHENSIVE_PROJECT_AUDIT.md`).
- **Proposed Solution:**
  - Host verified MP3s on **Cloudflare R2 Free Tier** (`10 GB` storage, `10M` reads/mo, `$0` egress) and populate `remoteUrl` in `public/audio/manifest.json` (zero UI rewrite needed via `mediaResolver.ts`).
  - **Voice Licensing Path (User Decision):**
    - *Option A (Zero-cost strictly non-commercial):* Evaluate **Meta MMS-TTS Khmer (`CC BY-NC 4.0`)** + community/human CC BY 4.0 Khmer recordings for the 74 place pronunciations and flagship books.
    - *Option B (Studio-quality commercial-safe, ~$6–$8 one-time):* Synthesize all 16 KM + 16 EN audiobooks and core atlas articles once via an official **Azure AI Speech `S0`** resource (`km-KH-SreymomNeural` / `km-KH-PisethNeural`), then serve permanently at `$0/mo` from Cloudflare R2.
- **User / Educational Benefit:** Delivers working, high-clarity Khmer & English audiobooks and pronunciation guides to all production users legally and sustainably.
- **Complexity / Effort:** Medium · ~2 days (once voice licensing choice is approved).
- **Dependencies:** C2 completed first; user decision between Option A (non-commercial $0) and Option B (one-time ~$6–8 Azure S0).
- **Risks:** Native Khmer pronunciation verification still needed for Sanskrit/Pali temple names.
- **Priority / Order:** **P1 — Task #7**.

---

## Tier 3 — Medium-Priority Improvements

### M1. Refactor Monolithic Components & Unify Overlapping Navigation/Journey Modules
- **Classification:** Verified technical debt & subjective IA simplification.
- **Current Problem:** `CambodiaMap.tsx` (1,974 LOC), `DigitalBookReaderPage.tsx` (1,061 LOC), `AudioEncyclopediaPage.tsx` (881 LOC), and `useAudioGuideStore.ts` (853 LOC) are hard to maintain and test. Meanwhile, `/stories`, `/journeys`, and `/tours` fragment multi-stop map experiences across 3 separate left-rail tabs, and `AtlasLayout.tsx` + `EditorialNavHeader.tsx` duplicate top-bar controls.
- **Proposed Solution:**
  1. Decompose `CambodiaMap.tsx` into focused hooks/modules (`useMapLayers`, `useMapInteractions`, `useMapCameraSync`, `useMapOverlays`) without changing map providers or behavior.
  2. Extract shared `<AppHeaderControls />` (language, theme, GlobalSearch) used by both Atlas and standalone pages; sync map-label language cleanly when switching UI language.
  3. Consolidate `/stories`, `/journeys`, and `/tours` into a unified **"Journeys & Stories"** explorer (preserving legacy routes as redirects/tabs so zero links break), reducing desktop rail clutter from 13 tabs to ~9–10 clearer tools.
- **User / Educational Benefit:** Simpler mental model for learners, faster onboarding, and lower regression risk for future development.
- **Complexity / Effort:** Medium–High · ~3–4 days.
- **Dependencies:** C1 and C3.
- **Risks:** Map WebGL lifecycle regressions (mitigate via existing + expanded Playwright tests).
- **Priority / Order:** **P2 — Task #8**.

### M2. Offline Reading for Digital Library Books & Native Khmer Editorial Review Workflow
- **Classification:** Educational & accessibility enhancement.
- **Current Problem:** Explicit offline saving works for `/book/province/:id` and `/book/landmark/:id`, but **not** for the 16 flagship `/library/:bookId` Digital Books; all Khmer book chapters remain flagged `native-khmer-review-needed`.
- **Proposed Solution:** Extend `src/services/offline.ts` to cache lazy book JS chunks + cover/inline Cloudinary images for offline reading of Digital Books (crucial for rural Cambodian classrooms with intermittent connectivity), and add a structured export/review checklist for native Cambodian historian/linguist review.
- **User / Educational Benefit:** Enables genuine offline study of Cambodia's full history monographs in low-connectivity environments.
- **Complexity / Effort:** Low–Medium · ~1–2 days.
- **Dependencies:** C2 (SW cache hygiene).
- **Risks:** Keep cache bounded cleanly within `MAX_READING_CACHE_ENTRIES`.
- **Priority / Order:** **P2 — Task #9**.

### M3. Expand Automated Regression Test Coverage & Silence Test Noise
- **Classification:** Engineering quality improvement.
- **Current Problem:** No automated tests cover audio fallback, search ranking/keyboard navigation, tablet/mobile layout regressions, or bundle-preload regressions; `ui-components.test.tsx` emits `act(...)` and jsdom `getContext` noise.
- **Proposed Solution:** Add targeted Vitest + Playwright assertions alongside C1, C2, C3, H1, and H2; clean up jsdom canvas mock and `act(...)` wrapping in `tests/unit/ui-components.test.tsx`; footnote the `178,035 km²` land area vs `181,035 km²` total area (incl. Tonle Sap lake) in National Overview.
- **Complexity / Effort:** Low · ~1 day (incrementally alongside each task).
- **Priority / Order:** **P2 — Ongoing with Tasks #1–#5**.

---

## Tier 4 — Optional Enhancements (Post-Core Stabilization)

### O1. Curated Authoritative Khmer & International Documentary Embeds (2024–2026)
- **Context:** Stage F confirmed zero existing videos in the app. Once core fixes land, selectively adding **verified, legally embeddable** documentaries/short explainers (UNESCO World Heritage, APSARA Conservation, National Museum of Cambodia, Bophana Center, preferring 2024–2026 and Khmer-language releases with captions) inside relevant temple/province/library pages would enrich multimodal learning without hosting video files.
- **Complexity / Effort:** Medium · ~2 days.

### O2. Expand 360° Panoramas & Open-Licensed 3D Heritage Models
- **Context:** Currently only 1 panorama (Phnom Penh Central Market) and 1 3D model (Garuda finial, `1.50 MiB` uncompressed `.glb`) exist.
- **Proposed Solution:** Compress `khmer-garuda-finial-12c.glb` via glTF-Transform Meshopt/Draco (`~60–75%` smaller), and add 3–5 verified open-licensed 360° panoramas (e.g., Angkor Wat courtyard, Bayon, Royal Palace) and 2–3 additional CC0 museum 3D scans (Minneapolis Institute of Art / Smithsonian / Sketchfab CC0) via the `khmer-map-book/museum/` Cloudinary pipeline.
- **Complexity / Effort:** Medium · ~2–3 days.

### O3. Contemporary 2024–2026 Photography Refresh Audit — **PARTIAL (Stage I3, 2026-12-15)**
- **Progress:** four existing images were replaced with documented 2024–2025 alternatives (Wat Phnom, Ta Prohm, Siem Reap, Battambang) and one added (Phnom Penh market). Remaining outdated contemporary images (for example the 2016 Phnom Penh courthouse hero and several 2010–2019 fallbacks listed in the [ledger](I3_MEDIA_LEDGER.md)) await cleared 2024–2026 replacements. Staged images need `pnpm cloudinary:upload` on a machine that can reach Cloudinary.
- **Context:** Once `capturedDate` metadata is backfilled (H3), systematically review contemporary provincial/city/infrastructure photos older than 2023 and upgrade to verified 2024–2026 open-licensed photography where higher-quality authentic replacements exist, while strictly preserving all 1866–1900 historical archives.
- **Complexity / Effort:** Medium · ~2 days.

---

## Tier 5 — Long-Term Features

1. **Authoritative 209-Unit ADM2 Polygon Upgrade:** Monitor HDX OCHA COD-AB (`cod-ab-khm`), geoBoundaries, and MLMUPC/ODC for an open-licensed post-2024 ADM2 GeoJSON covering all 209 districts/municipalities/khans, replacing the 2014 197-polygon baseline only when an authoritative, legally reusable dataset is published.
2. **Classroom & Study Mode Packs:** Printable bilingual province/temple worksheets, teacher-shareable Learning Path links (URL-encoded stateless sets — no backend required), and Khmer script / Old Khmer inscription interactive study cards.
3. **Self-Hosted Subsetted Khmer/Latin WOFF2 Fonts:** Eliminates Google Fonts network dependency for 100% offline PWA typography rendering.

---

## Tier 6 — Features & Technologies to Avoid

| Item to Avoid | Rationale |
| --- | --- |
| **Framework Migration (e.g., Next.js / Remix / Astro rewrite)** | Unjustified high-cost rewrite. Static Vite + build-time HTML metadata pre-rendering solves SEO/OG sharing cleanly while preserving the persistent WebGL MapLibre canvas. |
| **Introducing a Backend Server, Database, or User Auth** | Violates the zero-ops frontend-first architecture; Dexie IndexedDB + localStorage + portable JSON v1 backup already handle persistence at `$0/mo`. |
| **Paid Map Providers (MapTiler / Stadia Maps / Mapbox) or Paid Cloudinary Tier** | OpenFreeMap + Esri + AWS Terrarium + local GeoJSON fallback work reliably at `$0/mo`; Cloudinary sits safely at `2.34 / 25` credits (`9.36%`). |
| **Hosting MP3 Audiobooks on Cloudinary or Re-committing MP3s to Git** | Audio files consume Cloudinary video/audio transformation/bandwidth credits on a shared portfolio account and bloat Git/Vercel `dist/`; Cloudflare R2 Free Tier (`$0` egress) is purpose-built for static audio. |
| **Publicly Redistributing Unofficial `edge-tts` MP3s** | Unclear legal redistribution rights (`dev-evaluation-only`); never publish them to a public CDN without authorized licensing. |
| **AI-Generated Historical Photographs or Fabricated District Polygons** | Directly violates `AGENTS.md` Section 6 and undermines Khmer Map Book's credibility as an educational/historical Cambodian reference. |
| **Decorative Seasonal Effects (e.g., Snowfall) or Feature Bloat** | Unrelated to Cambodian geography/culture, adds GPU overhead, and dilutes the editorial atlas identity. |

---

The [implementation progress log](IMPLEMENTATION_PROGRESS.md) records current outcomes and gates. The [content and narration research](CONTENT_AND_NARRATION_RESEARCH.md) records current facts, candidate sources and provider terms. The sections above preserve the original audit proposals.

## Recommended Implementation Sequence

| Order | ID | Milestone | Estimated Effort | Gate / Success Metric |
| :---: | :---: | --- | --- | --- |
| **1** | **C1** | **Bundle Splitting & Lazy Loading Fix** *(Stage H1 — **COMPLETED**)* | 1–2 days | **Done:** `0` Three.js/Recharts/MapLibre preloads; `/library` `211 KiB` gz (`-83.1%`); `/` `653 KiB` gz (`-46.9%`); `motion` removed; 11/11 E2E pass. |
| **2** | **C2** | **Production Audio Reliability & SW Cache Fix** *(Stage H2 completed)* | 1–1.5 days | `0` false autoplay errors on missing MP3s; working Web Speech fallback; `1×` `manifest.json` fetch; `6:60` fixed; `vercel.json` excludes `audio`; `sw.js` preserves audio cache. |
| **3** | **C3** | **Tablet `768px` & Mobile `390px` Navigation/Overflow Fixes** | 1.5 days | `0` horizontal overflow on `/library` mobile; full pillar nav at `768px`; all atlas tools reachable on mobile; Playwright multi-viewport tests green. |
| **4** | **H1** | **Global Search Unification, Ranking & ARIA Keyboard Fix** | 1 day | Search present on all 5 pillars; `Angkor` returns `Angkor Wat` #1; `ArrowDown`/`Enter` + `aria-activedescendant` verified. |
| **5** | **H2** | **SEO, Dynamic Meta, Sitemap Generator & `vercel.json` Security Headers** | 1.5 days | `~360+` sitemap URLs; dynamic bilingual `<title>`/`meta`/canonical on all routes; CSP & security headers verified; `512×512` PWA icon. |
| **6** | **H3** | **Attribution Cleanup, Capture Dates & 38 Photo-less Landmarks** | 2 days | `0` malformed `photographer` URLs; `capturedDate` backfilled; priority uncovered landmarks photographed via `khmer-map-book/`. |
| **7** | **H4** | **Legally Compliant Audio Hosting (Cloudflare R2 + Approved TTS/Human Voice)** | 2 days | Live `remoteUrl` audio streaming at `$0/mo` egress with verified license compliance. |
| **8** | **M1–M3** | **Component Refactor, Journey Consolidation & Offline Digital Books** | 4–5 days | `CambodiaMap.tsx` modularized; unified Stories & Journeys; offline reading for all 16 Digital Books. |
