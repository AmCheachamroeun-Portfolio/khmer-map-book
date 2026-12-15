# Khmer Map Book — Persistent Implementation Progress

Last updated: **2026-12-15**  
Branch: `main`  
Previous Phase Baseline Commit: `9391382`  
Current Phase Baseline Commit: `f24d527`

---

## Phase 3 — Automated Cloudinary Media Asset Migration

### Stage Summary

| Stage | Scope | Status | Verified Output |
| --- | --- | --- | --- |
| **Stage A** | Context Recovery, Full Inventory, Cloudinary Verification, Reusable Scripts, Dry-Run & Documentation | **Completed (Awaiting User Approval)** | Audited **389 local media files on disk (74.55 MiB / 78.17 MB)** + **236 gitignored neural MP3s (59.74 MiB, 173.86 min)** in `public/audio/manifest.json`; verified Cloudinary account `df3cyznc` (`Free` plan, `dynamic` folder mode, `1.67 / 25` credits used, 0 existing KMB objects, 4 untouched sibling `portfolio/*` projects); implemented `scripts/cloudinary/*` (`config.ts`, `types.ts`, `inventory.ts`, `usage.ts`, `upload.ts`, `verify.ts`, `report.ts`) and 6 `pnpm cloudinary:*` scripts; generated `docs/CLOUDINARY_ASSET_INVENTORY.json`, `docs/CLOUDINARY_ASSET_INVENTORY.md`, and `src/data/generated/cloudinary-manifest.json` mapping **191 canonical images (59.12 MiB)** across 8 active folders under `portfolio/khmer-map-book/` with mandatory `kmb-` prefix; dry-run passed **191/191 (0 errors, 0 remote writes)**; `pnpm typecheck`, `pnpm lint`, `pnpm test` (**25/25**), and `pnpm build` (**dist = 89M on disk, 80M images**) all pass cleanly. |
| **Stage B** | Automated Batch Upload to Cloudinary (`portfolio/khmer-map-book/`) & Verification | **Pending Stage A Approval** | Will upload 191 canonical images (59.12 MiB), auto-create 8 folders, persist asset IDs/versions/URLs, and verify every upload. |
| **Stage C** | Application Integration (`mediaResolver.ts`, Responsive Image Delivery, CORS Panorama, Offline/SW Support) | **Pending Stage B** | Will switch delivery to Cloudinary `f_auto,q_auto,c_limit` with controlled width ladder (`200/400/480/640/1200/1920`), preserve uncropped archives/museum/inscriptions/panoramas, and enable CORS offline caching for verified Cloudinary URLs. |
| **Stage D** | Complete Automated & Live Browser Verification (EN & KM, Desktop/Tablet/Mobile) | **Pending Stage C** | `validate:data`, `typecheck`, `lint`, `test`, `build`, E2E / live browser inspection. |
| **Stage E** | External Verified Backup & Local Image Cleanup (376 WebP files, 69.93 MiB) | **Pending Explicit Stage E Approval** | External backup outside Git repo, remove migrated local WebPs, verify clean checkout build & measure actual savings. |

### Stage A — Technical Decisions, Changed Files & Resume Commands

- **Technical Decisions:**
  - Confirmed `df3cyznc` uses **Dynamic Folder Mode** (`folder_mode: "dynamic"`), so Stage B uploads will pass `asset_folder`, `public_id`, and `display_name` together to keep Media Library folders and delivery URLs isolated from sibling portfolio projects (`cashcompass`, `resumecraft`, `school-management-system`, `stack-board`).
  - Only **191 canonical images (59.12 MiB)** are uploaded to Cloudinary; **185 pre-generated `-thumb.webp` derivatives (10.81 MiB)** are skipped during upload (replaced by Cloudinary dynamic width transforms) and removed together in Stage E (**376 files / 69.93 MiB / ~88.7% of `dist/`** reclaimed).
  - **Keep Local:** `public/brand/*` (11 files, 105.6 KiB), `public/geo/*`, JSON datasets, `public/sw.js`, `public/manifest.webmanifest`, and `public/models/khmer-garuda-finial-12c.glb` (1.47 MiB, separate evaluation).
  - **Excluded by Licensing Gate:** All 236 Edge TTS neural MP3s in `public/audio/manifest.json` (`distributionRightsStatus: "dev-evaluation-only-review-before-redistribution"`, currently 0 bytes on disk).
  - **Reserved Namespace:** `portfolio/khmer-map-book/showcase/` reserved for future portfolio presentation media; not created now.
- **Changed / Added Files (Stage A):**
  - Scripts: `scripts/cloudinary/config.ts`, `scripts/cloudinary/types.ts`, `scripts/cloudinary/inventory.ts`, `scripts/cloudinary/usage.ts`, `scripts/cloudinary/upload.ts`, `scripts/cloudinary/verify.ts`, `scripts/cloudinary/report.ts`
  - Manifests & Inventory: `src/data/generated/cloudinary-manifest.json`, `docs/CLOUDINARY_ASSET_INVENTORY.json`, `docs/CLOUDINARY_ASSET_INVENTORY.md`
  - Docs & Agent Context: `AGENTS.md`, `GEMINI.md`, `docs/CLOUDINARY_MIGRATION_PLAN.md`, `docs/CLOUDINARY_WORKFLOW.md`, `docs/IMPLEMENTATION_PROGRESS.md`
  - Config: `package.json` (`cloudinary` devDependency + 6 `cloudinary:*` scripts), `pnpm-lock.yaml`, `.env.example`, `.gitignore`
- **Known Stage A Notes / Follow-Ups for Stage C:**
  - `src/services/offline.ts` currently filters only `/` relative URLs and `public/sw.js` ignores cross-origin fetches — both must be updated in Stage C to cache verified `https://res.cloudinary.com/df3cyznc/` images for offline Map Book reading.
  - `src/features/panorama/PanoramaViewer.tsx` must set `loader.setCrossOrigin('anonymous')` for Cloudinary cubemap faces.
  - `src/schemas/atlas.schema.ts` and `scripts/validate-data/validate-all.ts` currently require `/images/` prefix and local file existence — must be updated in Stage C/E to support verified Cloudinary URLs.
  - `pnpm validate:data` currently checks local `public/audio/**/*.mp3` presence on disk (which are gitignored and absent in a fresh clone).
- **Exact Commands to Resume at Stage B (Only After User Approval):**
  ```bash
  pnpm cloudinary:usage
  pnpm cloudinary:upload:dry-run
  pnpm cloudinary:upload
  pnpm cloudinary:verify -- --check-http
  pnpm cloudinary:report
  ```

---

## Phase 2 — Comprehensive Historical Research, Digital Library, Audiobooks & Heritage Expansion

### Stage Summary

| Stage | Scope | Status | Verified Output |
| --- | --- | --- | --- |
| **Stage 1** | Baseline Audit, Live Browser Inspection & Authoritative Research | **Completed** | Programmatic audit (`scripts/validate-data/audit-content.ts`) establishing baseline (**322 articles, 23,120 EN words, 94,874 KM chars, 0 long-form books**); live baseline desktop (`1440×900`) & mobile (`390×844`) browser audit; authoritative web research across Cambodian institutions (APSARA, NIS, NCDD, National Museum, CKS, Yosothor, Bophana, DC-Cam, ECCC) and international/academic sources (UNESCO, EFEO, CIK, Angkor Database, Persée, LOMAP, GAP/CALI LiDAR, Waseda Quarry Study, MRC, ODC, FAO, IUCN). |
| **Stage 2** | Authoritative Evidence & Citation Schema + 16 Bilingual Digital Books & Historical Datasets | **Completed** | Expanded `src/data/sources.ts` (`19 → 36` verified sources); created `src/schemas/library.schema.ts` with 6 evidence classification levels & review status; authored **16 lazy-loaded bilingual Digital Books** (`src/data/library/books/`, **37 chapters**, **14,136 EN words**, **66,091 KM chars**); created **39 Historical Events** (`src/data/historical-events.ts`), **12 Ancient Khmer Inscriptions** (`src/data/khmer-inscriptions.ts`), **29-node / 21-edge Historical Relationship Graph** (`src/data/historical-graph.ts`), **8 Guided Learning Paths** (`src/data/learning-paths.ts`); expanded Temple Complex Explorers (`4 → 8`), Historical Figures (`18 → 24`), Glossary (`33 → 44`), and Quiz (`48 → 60`). Total content grew from **23,120 → 40,499 EN words (+75.2%)** and **94,874 → 176,843 KM chars (+86.4%)**. |
| **Stage 3** | Dedicated Khmer Digital Library, Premium Book Reader & Unified 5-Pillar Navigation | **Completed** | Created `<EditorialNavHeader />` unifying top & mobile navigation across **Atlas**, **Library**, **Audiobooks**, **Museum**, and **Learn**; built `/library` (`DigitalLibraryPage.tsx`: Books shelf, Relationship Graph, Ancient Inscriptions, Research Sources), `/library/:bookId/:chapterId` (`DigitalBookReaderPage.tsx`: font size, width, Auto/Light/Sepia/Dark themes with scoped CSS vars, full-screen mode, search-in-book, evidence badges, inline citations, glossary popovers, map integration, read-while-listening, localStorage bookmarks/highlights/notes/progress via `libraryStorage.ts`). |
| **Stage 4** | Khmer Audiobook Library & Chapter-Based Neural MP3 Generation | **Completed** | Upgraded `/listen` (`AudioEncyclopediaPage.tsx`) into a full Audiobook Library with cover cards, expandable chapter lists, Sleep Timer (`Off / 15m / 30m / 45m / 60m`), Read-While-Listening deep links, and non-squeezed mobile rows; updated `export-narration-catalog.ts` (`752` entries) and `generate_edge_tts.py` (language-aware sentence chunking `260` chars KM / `550` chars EN + FFmpeg chapter stitching + progressive manifest saving). Generated **19 new chaptered audiobook MP3s** (**16/16 complete English audiobooks: 94.82 min, 32.56 MB** + **3 Khmer audiobooks including flagship Angkor Wat 7:34, Prehistoric Cambodia 7:21, and Khmer Writing & Epigraphy 1:56: 16.86 min, 5.79 MB**). Total manifest: **236 verified local MP3s (173.8 min, 59.72 MB, 0 errors)**. |
| **Stage 5** | Historical Time Machine, Learning Hub Expansion & Search Indexing | **Completed** | Upgraded `/timeline` (`HistoricalTimelinePanel.tsx`) into the Historical Time Machine (scrubber slider, Play/Pause, Prev/Next, camera fly-to, 39-event Historical Events Encyclopedia); upgraded `/learn` (`LearnHubPanel.tsx`) with 8 Guided Learning Paths as default tab + 60-question Quiz + local step tracking; indexed all 16 Digital Books, 39 Historical Events, and 12 Ancient Inscriptions in `src/services/search.ts` & `GlobalSearch.tsx`. |
| **Stage 6** | Map Clustering, Landmark Priority & Label Collision Fixes | **Completed** | Split tier-1 signature landmarks out of clustered `landmarks-source` (eliminating cluster badge double-counting), increased `clusterRadius` (`40 → 56`), enabled collision avoidance (`icon-allow-overlap: false`) so pins/clusters never stamp over province labels, elevated `tboung-khmum` label priority so `ត្បូងឃ្មុំ` renders clearly at default zoom `Z 6.6`, and added Landmark Display Modes (`All`, `Essential`, `Heritage`, `Nature`, `Historical`) + Cartographic Legend to `LayersPanel.tsx`. |
| **Stage 7** | Automated Tests, Post-Expansion Desktop & Mobile Browser Audit, Polish & Docs | **Completed** | Extended `scripts/validate-data/validate-all.ts` and `tests/unit/library-and-history.test.ts` + `ui-components.test.tsx` (**25/25 unit tests passing**); conducted live post-expansion browser verification at `1440×900` and `390×844` (EN & KM), caught and fixed 6 UI/routing/contrast issues, re-verified cleanly with **0 console errors and 0 network 404s**; `pnpm validate:data`, `pnpm typecheck`, `pnpm lint`, `pnpm test`, and `pnpm build` all pass cleanly. |

---

## Previous Phase Summary (Baseline Commit `ed1412e` → `9391382`)

| Stage | Scope | Status | Verified Output |
| --- | --- | --- | --- |
| **Stage 1** | Khmer Neural Audio (Edge TTS, local MP3s, manifest v2, global player, chapters, pronunciation, `/listen`) | **Completed** | 217 baseline MP3s (`206` KM incl. `74` pronunciation clips + `3` Piseth male samples, `11` EN; `62.1 min`, `21.38 MB`), `mediaResolver.ts`, `PronunciationButton.tsx`, `AudioEncyclopediaPage.tsx` |
| **Stage 2** | Custom Cartographic Icon System, LOD, Heritage Map, Split Map Comparison | **Completed** | 13 signature architectural silhouettes + full category icon family + Canvas2D numbered cluster badges + Heritage styling + `MapCompareView.tsx` |
| **Stage 3** | Geographic Completeness, Hydrology Reversal, Wildlife, Forest, Climate, Agriculture, Transport + Tboung Khmum photo fix | **Completed** | `environment-wildlife-atlas.ts` (10 IUCN species, 5 FAO/MoE forest benchmarks, 3 climate seasons, 6 crops, 7 transport corridors), Tonle Sap Wet/Dry visualizer |
| **Stage 4** | Temple Complex Explorer, Architecture Evolution, Historical Archive, Festivals, Cuisine | **Completed** | `temple-complexes.ts` & `TempleComplexExplorer.tsx` (expanded to 8 temples in Phase 2), `heritage-expansion.ts` |
| **Stage 5** | Virtual Cambodia Journeys & Digital Heritage Museum UX fixes | **Completed** | `virtual-journeys.ts` (4 journeys / 17 chapters at `/journeys`), Museum lang/theme/narration/3D-scan-plate fixes |
| **Stage 6** | 25-Province GeoJSON Puzzle, Timeline Challenge, Bilingual Flashcards, Learning Progress, Daily Discovery, Print Fact Sheets | **Completed** | `CambodiaProvincePuzzle.tsx`, `TimelineChallenge.tsx`, `BilingualFlashcards.tsx`, `LearnHubPanel.tsx`, `DailyDiscoveryCard.tsx`, `@media print` |
| **Stage 7** | Personal Exploration: Visited Places, Exploration Progress, Travel Journal, Personal Map Markers, Enhanced Backup | **Completed** | `PersonalExplorationTabs.tsx`, one-click Visited toggles, `personal-markers` map layer, portable JSON backup |
| **Stage 8** | Bilingual Search Expansion, UI/Khmer/Mobile Polish, Live Browser Inspection, Full Build/Tests/Lint/Docs | **Completed** | All checks passing at baseline commit `9391382` |

---

## Known Limitations & Remaining Follow-Up Work

1. **Remaining 13 Khmer Audiobook MP3s:** Microsoft Edge TTS's `km-KH-SreymomNeural` endpoint intermittently closes WebSocket streams (`close code 1006`) under sustained load, requiring smaller `260`-char chunks and retries (~2–8 min per long Khmer book). All 16 books have verified English chaptered MP3s (`94.82 min`) and 3 flagship Khmer chaptered MP3s (`Angkor Wat`, `Prehistoric Cambodia`, `Khmer Writing & Epigraphy`; `16.86 min`) are generated and verified; the remaining 13 Khmer book MP3s can be generated incrementally anytime with the resumable command in `docs/AUDIO_PIPELINE.md`.
2. **Native Khmer Editorial & Pronunciation Review:** All newly authored Khmer book chapters, historical events, inscriptions, and generated Khmer neural audio carry `translationReviewStatus: "native-khmer-review-needed"` / `pronunciationReviewStatus: "pending-native-review"` and should undergo native Cambodian historian and linguist review prior to public scholarly release.
3. **Audio Redistribution Licensing:** Local MP3s generated via Python `edge-tts` are tagged `distributionRightsStatus: "dev-evaluation-only-review-before-redistribution"`. Review applicable Microsoft usage/redistribution terms or switch to an authorized commercial speech API (e.g. Azure AI Speech) before public redistribution.
4. **Long-Term Content Depth:** Future expansion can deepen individual chapter counts toward 2,000–5,000 words per monograph, expand the quiz bank from 60 to 100+ questions, add original Old Khmer / Sanskrit Unicode transcriptions alongside scholarly summaries in the Inscriptions Explorer, and migrate media to Cloudinary/CDN via `src/services/mediaResolver.ts` when ready.
