# Khmer Map Book — Stage G Comprehensive Project Audit

**Audit Date:** 2026-12-15  
**Repository:** `https://github.com/AmCheachamroeun-Portfolio/khmer-map-book.git`  
**Branch / Commit Audited:** `main` @ `fdf3237` (clean working tree; Stages A–E Cloudinary migration completed; Stage F confirmed 0 existing videos)  
**Scope:** Investigation, live measurement, verification, and planning only. Zero source, asset, Cloudinary, audio, or provider modifications performed.

---

## 1. Executive Summary & Overall Project Rating

**Overall Project Rating: 76 / 100** (Strong foundational content, cartography, and Cloudinary media pipeline; held back by three concrete production issues—broken prerecorded audio delivery in clean checkouts/Vercel, broken code-splitting causing 1.20 MiB gzipped / 4.58 MiB decoded JS on every initial load, and responsive tablet/mobile navigation & overflow gaps).

| Audit Dimension | Score | Evidence Summary |
| --- | ---: | --- |
| **Geographic & Demographic Accuracy** | 88 / 100 | All 25 divisions, 2024 NIS CIPS population (`17,280,543`), 197 verified ADM2 polygons + 12 post-2014 NCDD units reconciled honestly; `0` out-of-bounds coordinates; 2014 polygon ceiling remains upstream in HDX COD-AB & geoBoundaries. |
| **Educational Content & Citations** | 84 / 100 | 406 entries (`40,499` EN words, `176,843` KM chars), 16 Digital Books, 36 authoritative sources, explicit evidence badges; held back by 38/117 photo-less landmarks (`32.5%`), pending native Khmer review, and 3 overlapping journey modules. |
| **Media & Cloudinary Architecture** | 92 / 100 | 191/191 canonical images verified under `khmer-map-book/`, `dist/` = `8.47 MiB` (`-89.2%`), `0` broken images, avg `18.9 KiB`/image delivered via `f_auto,q_auto`, `2.34/25` monthly credits; 5 minor metadata/photographer string anomalies remain. |
| **Audio System & Licensing** | 38 / 100 | **Critical defect:** 236 gitignored MP3s referenced in `public/audio/manifest.json` (`243.9 KiB`) do not exist in Git/`dist/`; SPA fallback returns HTTP 200 HTML; `useAudioGuideStore` misreports decode failure as autoplay block and never falls back to Web Speech; `sw.js` deletes `khmer-map-book-audio-v1`; all 236 assets tagged `dev-evaluation-only`. |
| **UI / UX & Accessibility** | 72 / 100 | Clean desktop EN/KM Light/Dark editorial aesthetic & passing axe-core WCAG checks; major responsive defects at Tablet `768px` (navigation black hole, map squeezed to `306px`, header overlap on `/library`) and Mobile `390px` (11/13 rail tools unreachable, `~150px` horizontal overflow on `/library` Continue Reading card), plus Global Search ranking & keyboard issues. |
| **Performance & Bundling** | 58 / 100 | Strong `CLS` (`0–0.001`) and fast local `FCP`/`LCP` (`216–660 ms` on localhost), **but severe bundling regression**: `index-*.js` (`493.9 kB` gz) statically imports `vendor-three` (`331.2 kB` gz), `vendor-map` (`285.1 kB` gz), and `vendor-charts` (`111.4 kB` gz), forcing **`1.20–1.22 MiB` gzipped (`4.58–4.64 MiB` decoded) JS** on every cold load—even on `/library`—plus 3 duplicate `/audio/manifest.json` fetches and unused `motion` dependency. |
| **SEO & Discoverability** | 56 / 100 | Good bilingual copy and JSON-LD start, but `sitemap.xml` is frozen at Phase 1 (266 URLs; missing `/library`, all 16 books/37 chapters, `/listen`, `/learn`, `/geography`, `/history`, `/journeys`, 4 Story Maps, 22 landmarks), `/museum` & `/glossary` leave `document.title` stale, `og:image` is relative, `og:url`/`canonical` are absent, and SPA client-side rendering limits non-JS crawler snippets. |
| **Architecture, Security & Testing** | 78 / 100 | Clean TypeScript strictness (`0` errors), ESLint (`0` errors), 33/33 unit tests, 9/9 Playwright E2E tests, zero `dangerouslySetInnerHTML`/`eval`/credential leaks; technical debt in monolithic files (`CambodiaMap.tsx` 1,974 LOC, `DigitalBookReaderPage.tsx` 1,061 LOC, `AudioEncyclopediaPage.tsx` 881 LOC), zero HTTP security headers in `vercel.json`, and missing tests for Audio/Search/Mobile/Tablet regressions. |

---

## 2. Geographic Accuracy & Data Freshness Audit

### Verified Measurements (Direct Script Audit of Datasets & GeoJSON)
- **Administrative Level 1 (Provinces & Capital):** **25 / 25** divisions (24 provinces + Phnom Penh Autonomous Municipality), all with Khmer/English names, ISO-3166-2 codes, NCDD codes, centroids, bounding boxes, and 2024 NIS CIPS population (`year: 2024`, `sourceType: "official-survey"`) plus 2019 Census baseline.
  - Sum of provincial populations: **`17,280,543`** (2024 NIS CIPS).
  - Sum of provincial land areas: **`178,035 km²`** (Cambodia's official total area including Tonle Sap lake waterbody is `181,035 km²`; the `3,000 km²` difference is the Tonle Sap water surface and should be explicitly footnoted in National Overview / Area comparisons so users do not misread it as an error).
- **Administrative Level 2 (Districts / Municipalities / Khans):** **209** records in `ALL_OFFICIAL_DISTRICTS` (`src/data/districts.ts`):
  - **197** polygon-backed records matching `public/geo/districts/cambodia-adm2.geojson` (`624.2 KiB`, 197 features).
  - **12** post-2014 administrative units (`POST_2014_DISTRICT_RECORDS`: 11 from the Oct 2023 MLMUPC/NCDD Gazetteer = 208 units, plus Run Ta Aek Techo Sen City created Jan 2024 = 209 units), each documented honestly with `boundaryStatus: 'post-2014-no-polygon'`, approximate centroid, and parent 2014 polygon reference.
- **Administrative Level 3 & 4:** Curated verified subsets (`29` communes/sangkats, `14` villages) — accurate as selective examples, not exhaustive (Cambodia has 1,652 communes/sangkats and 14,595 villages per NCDD 2023).
- **Landmarks & Coordinate Sanity:** **117** landmarks (`59` detailed temples), **`0`** out-of-bounds coordinates outside Cambodia (`102.2°–107.7°E`, `9.8°–14.8°N`).
- **GeoJSON File Footprint:**
  - `public/geo/country/cambodia-adm0.geojson`: `83.1 KiB` (1 feature)
  - `public/geo/provinces/cambodia-adm1.geojson`: `296.5 KiB` (25 features)
  - `public/geo/districts/cambodia-adm2.geojson`: `624.2 KiB` (197 features, lazy-fetched on demand)

### Investigation of Newer Authoritative ADM2 Polygon Datasets (2014 Baseline)
Web research across **Humanitarian Data Exchange (HDX) COD-AB (`cod-ab-khm`)**, **geoBoundaries (`wmgeolab/geoBoundaries` KHM ADM2)**, and **Open Development Cambodia (ODC)** confirms:
1. **HDX OCHA COD-AB (`cod-ab-khm`, CC BY 4.0):** The official UN OCHA Common Operational Dataset for Cambodia *still* contains **25 ADM1, 197 ADM2, and 1,633 ADM3** polygons sourced originally from MLMUPC's Department of Geography.
2. **geoBoundaries (`gbOpen/KHM/ADM2`, CC BY 4.0):** Mirrors the same 197-polygon baseline derived from HDX/ODC.
3. **Open Development Cambodia (CC BY-SA 4.0):** Hosts MLMUPC/OCHA administrative layers; open-licensed post-2022/2024 vectorized polygons covering all 209 units (including Bokor Municipality, Akreiy Ksatr, Sampeou Poun, Ou Krieng Saenchey, and Run Ta Aek Techo Sen City) are **not** yet published in a single unified open-license CC BY GeoJSON release.
4. **Evaluation of Current 197 vs. 209 Reconciliation:** The project's current reconciliation (`verified-2014-polygon` vs. `post-2014-no-polygon` with parent-polygon reference and non-fabricated centroids) is **scientifically honest, legally compliant, and best-in-class** given upstream open-data availability. Two minor inconsistencies exist in metadata copy:
   - `index.html` (`og:description` and JSON-LD) and `docs/ARCHITECTURE.md` / `docs/MAP_PROVIDERS.md` still state `"197 districts"` / `"95 landmarks"` instead of `"209 districts (197 polygon-backed + 12 post-2014 units)"` and `"117 landmarks"`.
   - `ProvinceDetailPanel.tsx` uses `geoMeta.districtCount` (which reflects 2014 polygon counts on some summary badges) alongside the reconciled 209 list — verify UI labels clearly distinguish polygon count vs. official NCDD unit count.

---

## 3. Module-by-Module Content & Educational Quality Audit

| # | Module & Routes | Current State & Completeness | Strengths | Gaps, Defects & Overlap |
| --- | --- | --- | --- | --- |
| 1 | **Interactive Cambodia Atlas** (`/`, `/layers`, `/compare`, `/tools`) | Persistent MapLibre GL 5 canvas, 7 map styles (OpenFreeMap + Esri Satellite + AWS Terrarium 3D terrain), ADM0/1/2 layers, 117 landmarks, split compare, Turf.js measure, elevation profile. | Smooth single-instance map, solid offline fallback style (`createOfflineFallbackStyle`), clean Khmer label renderer, good clustering collision fix. | `CambodiaMap.tsx` is 1,974 lines; Tablet `768px` squeezes map to `306px` with colliding bottom pills; switching UI lang `ខ្មែរ → EN` leaves Map label toggle stuck on `ខ្មែរ`. |
| 2 | **Provinces & Districts** (`/province/:id`, `?district=`) | All 25 divisions with 2024 NIS stats, 209 districts, Cloudinary photos (all 25 provinces covered), cultural highlights, landmarks. | Comprehensive, bilingual, honest 2014/2024 district reconciliation, zero photo-less provinces. | `ProvinceDetailPanel.tsx` is 765 lines; audio narration fails in production due to missing MP3s. |
| 3 | **Temples & Landmarks** (`/landmark/:id`) | 117 landmarks (`59` detailed temples), 8 Temple Complex Explorers, Architecture Explorer, Then & Now slider. | Rich temple metadata (dynasty, king, architectural style, religion, sources), verified coordinates. | **38 / 117 landmarks (`32.5%`) have zero dedicated photos** (incl. Angkor Borei, Phimeanakas, Thommanon, Chau Say Tevoda, West Mebon, Ta Nei, Spean Praptos, Longvek Citadel, Prasat Ta Moan Thom). |
| 4 | **Historical Timeline & History/Heritage** (`/timeline`, `/history`) | 7 eras, 39 historical events (71,000 BP–2025), 24 historical figures, 10 ancient capitals, 6 historical archive documents, festivals, cuisine. | Scrubber time machine with map fly-to, strong scholarly citations, preserved 1866–1900 Gsell/Thomson plates. | Two separate rail tabs (`History` + `Timeline`) split closely related historical content; 2 Thomson plates in `historical-media.json` have raw Wellcome URLs in `photographer`. |
| 5 | **Digital Museum** (`/museum`, `/museum/:id`) | 9 museum artifacts (8 open-licensed plates + 1 interactive 3D Garuda finial `.glb`). | High-resolution uncropped Cloudinary museum plates, interactive 3D viewer, institutional attributions. | **`document.title` stays stale** on `/museum` & `/museum/:id`; `naga-enthroned-buddha-12c` has raw URL (`https://clevelandart.org/art/1963.263`) as `photographer`; `khmer-garuda-finial-12c.glb` (`1.50 MiB`) has no meshopt/Draco compression or LOD fallback. |
| 6 | **Digital Library** (`/library`, `/library/:bookId/:chapterId`) | 16 bilingual Digital Books (37 chapters, `14,136` EN words / `66,091` KM chars), Relationship Graph (29 nodes/21 edges), 12 Ancient Inscriptions, 36 Research Sources. | Flagship educational asset: evidence-level badges, inline citations, Sepia/Dark/Light reader, bookmarks/highlights/notes, glossary popovers. | `DigitalBookReaderPage.tsx` (1,061 LOC) lacks `<main>` landmark; Mobile `/library` Continue Reading card overflows horizontally (`+150px`); all Khmer chapters await native Khmer linguist review; not in `sitemap.xml`. |
| 7 | **Audio Encyclopedia / Audiobooks** (`/listen`) | UI for 16 chaptered audiobooks + atlas narrations + 74 Khmer pronunciation clips + sleep timer + queue + resume positions. | Well-designed UI & MediaSession integration. | **Broken in clean checkout / Vercel:** 0/236 MP3s exist on disk; only 3/16 KM books even cataloged; Book VII displays `6:60` formatting bug; `edge-tts` files are `dev-evaluation-only`; no fallback to Web Speech when MP3 fails. |
| 8 | **Map Book Reader** (`/book/province/:id`, `/book/landmark/:id`) | Editorial long-form chapter view for provinces & landmarks with print styling & offline chapter save. | Clean reading presentation & working offline image cache via Service Worker. | **Partial UI duplication** with `DigitalBookReaderPage` (two separate reader chrome/typography systems). |
| 9 | **Story Maps** (`/stories`, `/stories/:id`) | 9 scroll-synchronized geographic stories (36 chapters) with map camera moves. | Engaging geographic storytelling. | **Feature overlap** with Virtual Journeys (`/journeys`) and Guided Tours (`/tours`) — three separate rail buttons & schemas doing multi-stop map narratives. |
| 10 | **Guided Tours** (`/tours`) | 8 curated multi-stop map tours (37 stops) with playback speed & reduced-motion support. | Helpful curated itineraries. | Overlaps conceptually with `/stories` and `/journeys`; zero imagery rendered on `/tours` overview cards (verified `imgCount: 0` in Playwright). |
| 11 | **Virtual Journeys** (`/journeys`) | 4 thematic 3D flyover journeys (17 chapters). | Visually distinct 3D camera framing. | Strong candidate to unify with Story Maps & Guided Tours under one **"Stories & Journeys"** hub with mode tabs (Read / Flyover / Tour). |
| 12 | **Architecture Explorer & Temple Complexes** (inside `/landmark/:id` & `/history`) | 8 temple complex plans + 6 Khmer architectural style evolutions. | High educational value for students of Khmer architecture. | Buried inside landmark/history tabs; limited cross-linking from Digital Library books. |
| 13 | **Quizzes & Learning Hub** (`/learn`, `/quiz`) | 8 Guided Learning Paths, 60-question bilingual Quiz (incl. click-a-province map challenge), 25-Province GeoJSON Puzzle, Timeline Challenge, Bilingual Flashcards. | Strong active-recall pedagogy & local progress persistence. | `/quiz` and `/learn` alias the same panel (`LearnHubPanel`), while `sitemap.xml` only lists `/quiz`; `DailyDiscoveryCard` / Discover panel overlaps with Learning Hub discovery. |
| 14 | **360° Panoramas** (inside `/landmark/:id`) | 1 verified 360° cubemap panorama (Phnom Penh Central Market, 6× `1024×1024` Cloudinary faces with anonymous CORS). | Verified crisp, seamless, CORS-clean WebGL cubemap rendering. | Only **1 landmark** currently has a 360° panorama; no panorama showcase entry point (e.g., Angkor Wat, Bayon, Royal Palace remain without panoramas). |
| 15 | **3D Heritage Models** (inside `/museum` & `/landmark/:id`) | 1 verified CC0 3D scan (`khmer-garuda-finial-12c.glb`, `1.50 MiB`, Minneapolis Institute of Art). | Authentic CC0 museum scan with orbit controls. | Single 3D model only; `vendor-three` (`331.2 kB` gz) leaks into initial page load even when user never visits `/museum` or a 3D landmark! |
| 16 | **Global Search** (Header on Atlas routes) | Fuse.js bilingual search across provinces, landmarks, districts, communes, villages, books, events, inscriptions, artifacts, stories, geography. | Broad cross-domain coverage and fast NFC Khmer normalization. | **3 concrete defects:** (1) Absent from `/library`, `/listen`, `/museum`, `/glossary`; (2) `Angkor` ranks `Ratanakiri` #1 above `Angkor Wat` #2; (3) `ArrowDown` leaves `aria-activedescendant: null` (broken keyboard selection); (4) Eagerly imports 20+ datasets at startup! |
| 17 | **Offline Reading & Personal Collections** (`/collections`) | Explicit chapter offline caching (`READING_CACHE`, max 160 entries), favorites, visited places, travel journal, custom map markers, Dexie IndexedDB + JSON v1 backup. | Verified working offline Cloudinary image serving in Playwright; honest bounded cache. | `sw.js` `activate` event deletes `khmer-map-book-audio-v1` (breaking offline audio); no offline support for `/library/:bookId` Digital Books (only `/book/province` and `/book/landmark`). |

### Content Freshness & Media Metadata Findings (`AGENTS.md` Section 6)
- **Zero video/documentary embeds exist** (confirmed in Stage F; no redundant re-audit needed).
- **5 metadata/attribution strings need cleanup** (without replacing the verified images themselves):
  1. `historical-media.json` → `angkor-wat-1866-thomson` (`photographer` contains raw Wellcome URL string)
  2. `historical-media.json` → `terrace-elephants-1866-thomson` (`photographer` contains raw Wellcome URL string)
  3. `museum-media.json` → `naga-enthroned-buddha-12c` (`photographer` is raw URL `https://clevelandart.org/art/1963.263`)
  4. `photo-manifest.json` → `landmarks-kbal-spean-2` (`photographer` embeds Flickr URL: `Prerit https://www.flickr.com/people/prerit/`)
  5. `photo-manifest.json` → `landmarks-tuol-sleng-museum-1` (`photographer` contains Wikimedia boilerplate `"No machine-readable author provided. Devilslord assumed..."`)
- **Missing capture dates in `photo-manifest.json`:** Entries record `retrievedAt` (`2026-12-08`) but **do not record `capturedDate` / `publishedDate`**, making automated 2024–2026 contemporary freshness auditing impossible until EXIF/Wikimedia `DateTimeOriginal` metadata is backfilled into the manifest.
- **38 photo-less landmarks (`32.5%`)** represent the highest-impact future media expansion under the `AGENTS.md` Section 6 standard (preferring 2024–2026 open-licensed Wikimedia/institutional photos uploaded to `khmer-map-book/` with `kmb-` naming).

---

## 4. Audio System Audit (236 Missing MP3s & Sustainable Path Forward)

### Verified Current State & Production Failure Analysis
1. **Inventory & Disk Reality:** `public/audio/manifest.json` (`243.9 KiB`, tracked in Git and copied into `dist/audio/manifest.json`) indexes **236** neural MP3s (`173.8 min`, `59.72 MiB` when generated locally): `135` Khmer narrations (only `3/16` books), `27` English narrations (`16/16` books + 11 articles), and `74` Khmer pronunciation clips. Because `.gitignore` excludes `public/audio/**/*.mp3`, **0 of 236 MP3s exist in Git or in production `dist/`**.
2. **Exact Failure Chain Observed Live on `http://127.0.0.1:4173/listen`:**
   - User clicks `Listen` on Angkor Wat → `useAudioGuideStore.ts` finds the manifest entry (`localPath: "/audio/en/books/audiobook-book-angkor-wat-en.mp3"`, `remoteUrl: null`) and instantiates `new Audio(...)`.
   - Both `vite preview` AND `vercel.json` (which omits `audio` from its SPA rewrite exclusion regex on line 8!) rewrite missing `/audio/*.mp3` paths to **`/index.html` with HTTP `200` (`text/html`)**.
   - Chromium's `<audio>` element fails to decode HTML as MP3 and rejects `audio.play()`.
   - `useAudioGuideStore.ts:629` catches the rejection and **incorrectly tells the user `"Playback was blocked by browser audio policy. Click Play again."`** (and displays Khmer error text even in English UI when `audioLang === 'km'`), and **never falls back to Web Speech Synthesis** (even for English tracks!).
3. **Offline Audio Cache Conflict:** `PersistentAudioPlayer.tsx:25` writes to `khmer-map-book-audio-v1`, while `public/sw.js:72` **deletes any cache other than `SHELL_CACHE` and `READING_CACHE` on activation** and never serves from `khmer-map-book-audio-v1`.
4. **Redundant Startup Fetches:** `useAudioGuideStore.init()` has no in-flight promise guard, causing `/audio/manifest.json` (`243.9 KiB`) to be fetched **3× on `/` initial load** (and 5× cumulatively by `/listen`).
5. **Formatting Bug:** Book VII duration renders as `6:60` on `/listen` (rounding `Math.round(sec % 60)` producing `60` without incrementing minutes).
6. **Licensing & Legal Audit:**
   - **Python `edge-tts` (current):** Unofficial wrapper around Microsoft Edge's consumer Read Aloud service. All 236 manifest entries are accurately flagged `distributionRightsStatus: "dev-evaluation-only-review-before-redistribution"`. **Not legally clear for public redistribution on a CDN or production website.**
   - **Google Cloud TTS:** Verified via official documentation that **native `km-KH` (Khmer) voices are NOT supported** in Google Cloud Text-to-Speech (only Speech-to-Text supports `km-KH`).
   - **Azure AI Speech (`km-KH-SreymomNeural`, `km-KH-PisethNeural`):**
     - `F0` Free tier: `500,000` characters/month, but Microsoft terms restrict `F0` from broad commercial/public redistribution of synthesized audio files.
     - `S0` Pay-As-You-Go: Official commercial redistribution rights at `$15 / 1M characters`. Generating the *entire* Khmer Map Book corpus (`~177K` Khmer chars + `~245K` English chars = `~422K` chars total) as a **one-time** batch costs **~$6.30 total once** (not recurring!) — or $0 if staying non-commercial with open-weights below.
   - **Meta MMS-TTS Khmer (`facebook/mms-tts-khm`):** Free local open-weights synthesis, **CC BY-NC 4.0** (free for **strictly non-commercial** educational projects with attribution; lower naturalness than Azure Neural, requires listening evaluation; disallows commercial monetization).
   - **Community / Human Khmer Narration (CC BY 4.0 / CC0):** Highest cultural authenticity and zero TTS pronunciation errors for Sanskrit/Pali temple names, ideal long-term for flagship books & 74 place-name pronunciations.
   - **Hosting (Zero-Cost Sustainable CDN):** **Cloudflare R2 Free Tier** (`10 GB` storage, `10M` reads/mo, **`$0` egress bandwidth forever**) easily hosts the full bilingual MP3 library (`~120–150 MiB` = `<1.5%` of free tier) without touching Cloudinary's `25`-credit video/audio transformation budget or bloating Vercel/Git.

### Recommended Sustainable Audio Strategy (Two-Phase)
- **Phase 1 (Immediate Code Fix — $0):**
  1. Add `audio` to `vercel.json` rewrite exclusions so missing MP3s return true `404` instead of `200 index.html`.
  2. Fix `useAudioGuideStore.ts`: deduplicate `manifest.json` fetch (1× lazy on demand or single promise), verify `Content-Type: audio/*` / handle `NotSupportedError` cleanly, **automatically fall back to Web Speech Synthesis** (for EN, or KM if OS has a `km-KH` voice) whenever a manifest MP3 fails to load, and respect UI `language` for error copy.
  3. Only advertise prerecorded MP3s in `public/audio/manifest.json` that actually have a live `remoteUrl` (or ship a build-time toggle so production doesn't advertise 236 missing local files as "available").
  4. Preserve `khmer-map-book-audio-v1` in `public/sw.js` and fix the `6:60` duration formatter.
- **Phase 2 (Legally Compliant Audio Generation & Hosting):**
  - For a **free, non-commercial educational platform**: evaluate **Meta MMS-TTS Khmer (CC BY-NC 4.0)** + **human/community CC BY 4.0 Khmer recordings** for the 74 pronunciation clips & flagship Angkor Wat chapters, hosted on **Cloudflare R2 (Free Tier, `$0` egress)** via `remoteUrl` in `public/audio/manifest.json` (zero code rewrite needed thanks to `resolveAudioUrl`).
  - If **full commercial-safe studio neural quality** is desired across all 16 KM + 16 EN audiobooks: synthesize once via an authorized **Azure AI Speech `S0`** account (estimated one-time cost `~$6–$8` for the entire corpus) and host statically on **Cloudflare R2 Free Tier (`$0/mo`)**.

---

## 5. UI / UX & Accessibility Audit (Live Browser Verified)

Inspected live across `http://127.0.0.1:4173/` at Desktop (`1440×900` / `1280×800` pane), Tablet (`768×1024`), and Mobile (`390×844`), in English & Khmer and Light & Dark themes, plus Playwright `axe-core` WCAG 2.1 AA checks (`0` axe violations on the 6 tested desktop routes).

### Verified Strengths
- Desktop EN & KM Light/Dark visual polish is cohesive, legible, and culturally grounded (forest green, sandstone/bronze accents, crisp `Noto Sans Khmer` + `Newsreader` + `Inter` typography).
- All 13 desktop left-rail icons render cleanly in Khmer without wrapping or clipping (`60×42.5px` each).
- `DigitalBookReaderPage` typography, width (`narrow`/`Std`/`wide`), and theme (`Auto`/`Light`/`Sepia`/`Dark`) controls provide an excellent long-form reading experience.

### Verified Reproducible UI/UX Defects
1. **[Critical — Tablet `768px–1023px` Navigation Black Hole]** On `/` at `768×1024`, desktop top nav (`lg:flex`, `>=1024px`) is hidden AND mobile bottom nav (`md:hidden`, `<768px`) is hidden — leaving **zero links to Library, Audiobooks, Museum, or Learn** on Atlas routes at tablet widths. Meanwhile, left rail (`72px`) + sidebar (`390px`) consume `60.2%` of the viewport, crushing the map to `306px` and colliding bottom map pills (`Standard Atlas`, `Atlas Legend`, `Compare`) with the attribution & `50 km` scale bar (`src/layouts/AtlasLayout.tsx:320,472,563`).
2. **[Critical — Tablet `768px` Header Overlap on Standalone Pages]** On `/library` at `768×1024`, `EditorialNavHeader.tsx:86` renders all 5 nav links at `md:flex`, causing the `EN` language toggle button to overlap `"Learn"`.
3. **[High — Mobile `390×844` Unreachable Atlas Tools]** On Mobile `/`, `0/13` desktop left-rail tools appear in `peek` mode and **11 / 13 tools** (`Geography`, `History`, `Tours`, `Discover`, `Layers`, `Timeline`, `Compare`, `Tools`, `Collections`, etc.) have no mobile navigation drawer or tab entry point (`src/layouts/AtlasLayout.tsx:561-616`).
4. **[High — Mobile `390×844` Horizontal Overflow on `/library`]** The `Continue Reading` link card renders at `502.24px` wide inside a `352px` container (`~150px` overflow), causing horizontal scroll and clipping long book titles (`src/features/library/DigitalLibraryPage.tsx`).
5. **[High — Global Search Absent on Standalone Pillars + Ranking & Keyboard Bugs]**
   - `EditorialNavHeader.tsx` omits `<GlobalSearch />`, so search vanishes on `/library`, `/listen`, `/museum`, and `/glossary`.
   - Searching `Angkor` ranks `Ratanakiri` #1 above `Angkor Wat` #2 (province group rendered/boosted ahead of exact landmark title match in `src/services/search.ts` & `GlobalSearch.tsx`).
   - Pressing `ArrowDown` in the search combobox leaves `aria-activedescendant: null` with no visible active highlight.
6. **[Medium — Missing `<main>` Landmark & State Coupling]**
   - `DigitalBookReaderPage.tsx` lacks a `<main>` landmark (`mainBox: null`).
   - Switching UI language from `ខ្មែរ` back to `EN` leaves the Map label language control stuck on `ខ្មែរ`.
   - `Book VII` displays `6:60` duration on `/listen`.
   - Feature discoverability is diluted by 3 separate multi-stop narrative tabs (`/stories`, `/journeys`, `/tours`) and 2 separate book readers (`/book/*` vs `/library/*`).

---

## 6. Performance Audit (Measured vs. Baseline)

### Stage E Production Build Baseline (Verified Fresh via `pnpm build`, 5.54s)
- **Total `dist/` Exact Size:** **`8,881,983 B` (`8.47 MiB` exact / `9.4M` on disk)** (`0` local WebP files).
  - `dist/assets/`: `5.5M` | `dist/models/`: `2.1M` (`khmer-garuda-finial-12c.glb` = `1.50 MiB`) | `dist/geo/`: `1.1M` | `dist/audio/`: `256K` (`manifest.json`) | `dist/brand/`: `180K`
- **Largest Built Chunks (`pnpm build` actual output):**

| Chunk | Raw Size | Gzip Size | Loaded on `/`? | Loaded on `/library`? |
| --- | ---: | ---: | :---: | :---: |
| `index-B55ABNZp.js` | **2,047.25 kB** | **493.94 kB** | Yes (eager) | Yes (eager) |
| `vendor-three-BjOFg2Nj.js` | **1,183.58 kB** | **331.16 kB** | **YES (BUG!)** | **YES (BUG!)** |
| `vendor-map-CrLWx9AL.js` | **1,054.22 kB** | **285.09 kB** | Yes | **YES (BUG!)** |
| `vendor-charts-DAbrz1u4.js` | **407.07 kB** | **111.39 kB** | **YES (BUG!)** | **YES (BUG!)** |
| `index-BMjqROIH.css` | 140.0 kB | ~22 kB | Yes | Yes |
| `DigitalLibraryPage-*.js` | 58.90 kB | 13.80 kB | No | Yes |
| `LearnHubPanel-*.js` | 58.69 kB | 16.19 kB | No | No |
| `vendor-i18n-*.js` | 56.66 kB | 18.08 kB | Yes | Yes |
| `vendor-react-*.js` | 43.81 kB | 15.66 kB | Yes | Yes |
| `vendor-geo-*.js` | 5.83 kB | 2.41 kB | Yes | Yes |

### Measured Chromium Core Web Vitals & Network Transfer (Localhost Preview `127.0.0.1:4173`)
*Note: Lighthouse CLI was not installed/run directly; metrics below are directly measured via Playwright Chromium Navigation/Paint/Layout-Shift PerformanceObservers on localhost (zero network RTT — real-world 3G/4G latencies will be significantly higher due to the `1.20 MiB` JS payload).*

| Route & Viewport | DCL | FCP | LCP | CLS | JS Files | JS Transferred (Gzip) | JS Decoded | Used Heap | `/audio/manifest.json` Fetches |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Desktop `/` (`1440×900`)** | 258 ms | 388 ms | 388 ms | `0.0004` | 7 | **1,259.5 kB (1.20 MiB)** | **4,798.4 kB (4.58 MiB)** | 45.2 MB | **3×** (redundant) |
| **Desktop `/library` (`1440×900`)** | 188 ms | 216 ms | 660 ms | `0.0010` | 12 | **1,278.3 kB (1.22 MiB)** | **4,865.5 kB (4.64 MiB)** | 17.4 MB | 1× |
| **Mobile `/` (`390×844`)** | 176 ms | 224 ms | 224 ms | `0.0000` | 7 | **1,259.5 kB (1.20 MiB)** | **4,798.4 kB (4.58 MiB)** | 31.6 MB | **3×** (redundant) |

### Root Causes of the `493.9 kB` Entry Chunk & `1.20 MiB` Eager JS Load
1. **Broken `manualChunks` Static Hoisting (`vite.config.ts:18-32`):** Verified directly in `dist/assets/index-B55ABNZp.js` (`from"./vendor-three-BjOFg2Nj.js"` & `from"./vendor-charts-DAbrz1u4.js"`) and `dist/index.html` `<link rel="modulepreload">`! Even though `HeritageModelViewer`, `PanoramaViewer`, `ProvinceComparisonPanel`, and `ElevationProfileChart` use `React.lazy()`, Rollup's static `manualChunks` object forces shared React/CJS interop helpers into `vendor-three` and `vendor-charts`, causing the entry chunk to eagerly preload **`442.5 kB` gzipped (`1.59 MB` decoded)** of completely unused Three.js + Recharts code on every single page load!
2. **Eager `AtlasLayout` on Non-Map Routes (`src/app/App.tsx:5`):** `AtlasLayout` (and therefore `CambodiaMap` + `maplibre-gl` = `285.1 kB` gz) is statically imported by `App.tsx`, so users visiting `/library`, `/listen`, `/museum`, or `/glossary` download MapLibre GL JS unnecessarily.
3. **Eager Global Search Corpus + `photo-manifest.json` (`src/services/search.ts` & `src/data/media.ts`):** `AtlasLayout` eagerly imports `GlobalSearch` → `search.ts`, which statically imports **20+ data files** (`landmarks-*.ts`, `provinces-*.ts`, `districts.json`, `historical-events.ts`, `historical-figures.ts`, `photo-manifest.json` `248 KB`, etc.) AND builds the `Fuse` index synchronously on startup! Combined with eagerly imported `CollectionsPanel`, `HistoricalTimelinePanel`, `LandmarkDetailPanel`, `ProvinceDetailPanel`, `LayersPanel`, and `GeographicToolsPanel`, this bloats `index-*.js` to **`2,047 kB` raw / `493.9 kB` gz**.
4. **Cloudinary Delivery (Measured Strength):** Playwright verified `227` Cloudinary responses across 15 routes averaging **`18.9 KiB`/image** (`221` JPEG XL / `6` JPEG, controlled widths `w_200/400/480/640/1200`), `0` local `/images/` requests, `0` broken images.
5. **Estimated Optimization Impact (Estimate):** Fixing `manualChunks` (function-based splitting) + lazy-loading `AtlasLayout`, heavy sidebar panels, and `search.ts` index-on-focus can cut initial JS transfer on `/library` from **`1.22 MiB` → `~120–180 KiB` (`-85%`)** and on `/` from **`1.20 MiB` → `~450–550 KiB` (`-55%`)**.

---

## 7. SEO & Discoverability Audit

| SEO Criterion | Verified Status | Evidence & File Reference |
| --- | --- | --- |
| **Dynamic `<title>` per route** | **Partial (Defect)** | Updates on Atlas/Library/Listen/MapBook, **stays stale on `/museum` & `/glossary`**, and stays English-only on most routes even in Khmer mode (`src/layouts/AtlasLayout.tsx:146-190`, `DigitalMuseumPage.tsx`, `GlossaryPage.tsx`). |
| **Dynamic `<meta description>` & OG tags** | **Missing** | Never updated after initial `index.html` load; all shared province/landmark/book links show identical homepage metadata. |
| **Absolute OG/Twitter image URLs** | **Defect** | `index.html:24,33` use relative `/brand/og-card.png` (social scrapers require absolute `https://khmer-map-book.vercel.app/brand/og-card.png`). |
| **Canonical URL & `og:url`** | **Missing** | Zero `<link rel="canonical">` and zero `og:url` in `index.html` or route transitions. |
| **Sitemap completeness (`public/sitemap.xml`)** | **Stale (Phase 1)** | `266` URLs (`lastmod: 2026-12-08`): missing `/library`, all 16 books & 37 chapters, `/listen`, `/learn`, `/geography`, `/history`, `/journeys`, 4/9 Story Maps, and 22/117 landmarks (`95` listed vs `117` actual). |
| **Accuracy of `index.html` metadata** | **Outdated copy** | `og:description` & JSON-LD still state `"197 districts"` instead of `"209 districts (25 divisions)"`. |
| **`robots.txt` & `manifest.webmanifest`** | **Mostly good / minor gap** | `robots.txt` clean; `manifest.webmanifest` lacks a `512×512` PNG icon for full PWA installability. |
| **Structured Data (JSON-LD)** | **Minimal** | Only root `WebApplication` in `index.html`; no `Place`/`TouristAttraction`/`Book`/`BreadcrumbList` JSON-LD on detail routes. |
| **SPA CSR Crawler Limitation** | **Architectural constraint** | Static Vite SPA serves identical empty `<div id="root"></div>` HTML to non-JS social bots (Facebook, Telegram, X, LinkedIn) and slow crawlers. Compatible static solution (no framework migration needed): **build-time HTML pre-rendering / static metadata shell generation** (e.g., Vite post-build script generating lightweight static HTML shells with route-specific `<title>`, `<meta>`, OG tags, `<link rel="canonical">`, and JSON-LD for the 25 provinces, 117 landmarks, and 16 books in `dist/`). |

---

## 8. Architecture, Code Quality & Security Audit

### Code Quality & Technical Debt
- **Zero compile/lint errors:** `pnpm typecheck` and `pnpm lint` pass cleanly (`0` errors, `0` warnings).
- **Unused production dependency:** `motion` (`^12.6.3`) in `package.json` has **`0` imports** across `src/`.
- **Monolithic files (>500 LOC) hurting maintainability:**
  - `src/features/map/CambodiaMap.tsx` (**1,974 LOC** — manages map init, 7 styles, terrain, ADM0/1/2 layers, clusters, popups, measurements, route lines, story camera choreography, quiz click mode, and WebGL fallback in one component!)
  - `src/features/library/DigitalBookReaderPage.tsx` (**1,061 LOC**)
  - `src/features/audio/AudioEncyclopediaPage.tsx` (**881 LOC**)
  - `src/stores/useAudioGuideStore.ts` (**853 LOC** — mixes audio element lifecycle, SpeechSynthesis, MediaSession, localStorage, and manifest fetch)
  - `src/features/provinces/ProvinceDetailPanel.tsx` (**765 LOC**), `src/stores/useAtlasStore.ts` (**763 LOC**), `HistoryHeritagePanel.tsx` (**746 LOC**), `PhysicalGeographyPanel.tsx` (**746 LOC**), `GeographicToolsPanel.tsx` (**708 LOC**), `AtlasLayout.tsx` (**619 LOC**).
- **Duplicate UI / Logic:** Language/theme switchers and 5-pillar links duplicated between `AtlasLayout.tsx` and `EditorialNavHeader.tsx`; `AtlasLayout.tsx:195` uses `eslint-disable-next-line react-hooks/exhaustive-deps`.
- **Unit test console noise:** `tests/unit/ui-components.test.tsx` logs React `act(...)` warning and jsdom `HTMLCanvasElement.getContext` stderr noise despite passing.

### Security & Environment Audit
- **Clean frontend security hygiene:** `0` occurrences of `dangerouslySetInnerHTML`, `innerHTML`, `eval(`, `new Function`, or hardcoded secrets in `src/`. Cloudinary credentials live strictly in Git-ignored `.env.local` and are never exposed to `VITE_*`.
- **Missing HTTP Security Headers (`vercel.json`):** Currently sets `Cache-Control` headers only; missing `Content-Security-Policy` (allowing `res.cloudinary.com`, `tiles.openfreemap.org`, `server.arcgisonline.com`, `s3.amazonaws.com`, `fonts.googleapis.com`, `fonts.gstatic.com`, plus R2 if added), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `X-Frame-Options: DENY`.
- **SPA Rewrite Exclusion Bug (`vercel.json:8`):** Excludes `assets|brand|geo|images|models|fonts|icons|...` but omits `audio`, returning HTTP 200 HTML for missing `/audio/*.mp3` URLs.

### Test Coverage Gaps
- **Current Verified Suites (All Passing):** 6 Vitest files (`33/33` tests) + 2 Playwright specs (`9/9` tests, incl. axe-core WCAG on 6 routes).
- **Missing Coverage:** Zero automated tests for (1) `useAudioGuideStore` missing-MP3 fallback & `formatTime` edge cases (`6:60`), (2) Global Search ranking (`Angkor` → `Angkor Wat` #1) & keyboard `ArrowDown`/`Enter` navigation, (3) Tablet `768px` nav reachability & Mobile `/library` zero-overflow assertions, (4) `sitemap.xml` freshness vs. live route counts, (5) bundle-split regression check (ensuring `vendor-three` and `vendor-charts` are NOT preloaded in `dist/index.html`).

---

## 9. External Services, Licensing & Cost Audit

| Service | Usage | Free Tier / Cost | Licensing & Attribution | Production Reliability & Risk |
| --- | --- | --- | --- | --- |
| **Cloudinary (`df3cyznc`)** | 191 canonical images (`59.12 MiB`) under `khmer-map-book/` (`f_auto,q_auto`, 6 widths) | Free (`25` credits/mo); live measured: **`2.34 / 25` (`9.36%`)** across all shared portfolio projects | Open-licensed Wikimedia/museum assets; attribution preserved in UI & Cloudinary context | High reliability & global CDN; shared across 4 sibling `portfolio/*` apps — monitor monthly credits if traffic scales sharply. |
| **OpenFreeMap** (`tiles.openfreemap.org`) | 6 vector map styles + glyphs | Free, no API key, no general view cap | OpenStreetMap ODbL + OpenMapTiles attribution displayed | Community-hosted, **no SLA** ("as-is"); mitigated well by `createOfflineFallbackStyle()` keeping local GeoJSON & 117 landmarks interactive on outage. |
| **CARTO** | **Removed** (none active in `mapStyles.ts`) | N/A | N/A | Properly retired after CARTO dark-style API-key watermarks. |
| **Esri World Imagery** (`server.arcgisonline.com`) | Satellite basemap style | Free for non-commercial / attribution use | Esri, Maxar, Earthstar Geographics, GIS User Community attribution required | High availability; commercial/monetized scaling would require an ArcGIS Location Platform key. |
| **AWS Open Data Terrarium** (`s3.amazonaws.com/elevation-tiles-prod`) | 3D terrain relief, hillshade, Elevation Profile Explorer | Free public AWS Open Data, no API key | Mapzen / SRTM / GMTED / ETOPO1 attribution required | Very reliable S3 open bucket, though un-cached at AWS CDN source; suitable for current scale without CDN proxy. |
| **Google Fonts** | Inter, Newsreader, Noto Sans Khmer | Free | SIL OFL | Reliable; minor privacy/render-blocking latency on slow mobile networks (optional future self-hosting of subsetted WOFF2 if offline font rendering is prioritized). |
| **Vercel** | Static SPA hosting (`dist/` = `8.47 MiB`) | Hobby Free Tier (`100 GB` bandwidth/mo) | Static deployment | Fast global edge; needs security headers + `audio` rewrite exclusion in `vercel.json`. |
| **MapTiler & Stadia Maps** | Deferred / disabled | Paid/keyed beyond low quotas | N/A | Keep disabled — no demonstrated requirement while OpenFreeMap + local fallback works cleanly. |

---

## 10. Automated Validation & Verification Results (Executed 2026-12-15)

| Command | Result | Exact Measured Output |
| --- | :---: | --- |
| `pnpm typecheck` (`tsc --noEmit`) | **PASS** | `0` errors |
| `pnpm lint` (`eslint .`) | **PASS** | `0` errors, `0` warnings |
| `pnpm test` (`vitest run`) | **PASS** | **6 suites, 33 / 33 passed** (`2.12s`) |
| `pnpm build` (`tsc -b && vite build`) | **PASS** | Built in `5.54s`; `dist/` = **`8,881,983 B` (`8.47 MiB` / `9.4M` disk)**; Vite chunk-size warning on `index` (`2,047 kB`), `vendor-three` (`1,184 kB`), `vendor-map` (`1,054 kB`) |
| `pnpm test:e2e` (`playwright test`) | **PASS** | **9 / 9 passed** (`30.4s`): `atlas.spec.ts` (`3/3`, incl. axe-core WCAG on 6 routes) + `cloudinary-verification.spec.ts` (`6/6`, 15 routes, `227` Cloudinary responses, `0` local `/images/`, `0` broken images, 6/6 CORS panorama faces, offline SW reading, bounded failure fallback, Slow 3G) |
| `pnpm validate:data` | **FAIL (Known Audio Only)** | **`0`** province/district/landmark/schema/image/book/translation errors; fails strictly on **236 missing local `.mp3` files** (`public/audio/**/*.mp3`, gitignored) |
| `pnpm cloudinary:usage` | **PASS** | `df3cyznc` Free plan, `dynamic` mode, **`2.34 / 25` credits (`9.36%`)**, `191` KMB assets verified, `0` showcase assets, 4 sibling `portfolio/*` untouched |
