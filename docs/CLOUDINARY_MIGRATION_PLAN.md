# Khmer Map Book — Cloudinary Asset Migration Plan

Last updated: **2026-12-15**  
Branch: `main` (Baseline commit: `f24d527`)  
Cloudinary Cloud Name: `df3cyznc` (`Free` plan, `dynamic` folder mode)  
Application Namespace: `khmer-map-book/` (root-level sibling of `portfolio/`)  
Reserved Portfolio Showcase Namespace: `portfolio/khmer-map-book/`

---

## 1. Objectives & Scope

Migrate Khmer Map Book's verified open-licensed content photography, museum plates, historical archival photographs, and 360° cubemap faces from `public/images/` to Cloudinary while preserving every existing feature, layout, attribution link, bilingual experience (`en` / `km`), and offline capability.

### Migration Scope Decision

| Asset Group | Files on Disk | Size on Disk | Decision | Rationale |
| --- | ---: | ---: | --- | --- |
| **Canonical Atlas Photos** (25 provinces + 131 landmarks) | 173 | 56.11 MiB | **Migrate to Cloudinary** | Open-licensed Wikimedia Commons photography (`CC0` / `PD` / `CC BY` / `CC BY-SA`). |
| **Canonical Museum Plates & Epigraphy** (`public/images/museum/`) | 8 | 2.16 MiB | **Migrate to Cloudinary** | Open-access museum plates & EFEO inscription rubbing (`CC0` / `PD` / `CC BY-SA`). |
| **Canonical Historical Archives** (`public/images/historical/`) | 4 | 831.9 KiB | **Migrate to Cloudinary** | Authentic 1866–1900 archival prints (`CC0` / `PD` / `CC BY 4.0`). |
| **360° Cubemap Panorama Faces** (`public/images/panoramas/`) | 6 | 1.04 MiB | **Migrate to Cloudinary** | 6× 1024×1024 CC0 cubemap faces; delivered uncropped with CORS for Three.js. |
| **Pre-generated `-thumb.webp` Derivatives** | 185 | 10.81 MiB | **Skip Upload; Remove in Stage E** | Replaced dynamically by Cloudinary width transformations (`w_480`/`w_640,c_limit,f_auto,q_auto`). |
| **Brand / Favicon / PWA / OG Assets** (`public/brand/`) | 11 | 105.6 KiB | **Keep Local** | Tiny shell/favicon/manifest/OG assets precached by `public/sw.js`. |
| **GeoJSON & JSON Datasets** (`public/geo/`, `src/data/`) | — | ~1.0 MiB | **Keep Local** | Required for map rendering, Zod validation, and offline app operation. |
| **3D Heritage Model** (`public/models/khmer-garuda-finial-12c.glb`) | 1 | 1.47 MiB | **Separate Evaluation (Recommend Keep Local)** | Lazy-loaded only on 3D tab; binary `.glb` on Cloudinary requires `raw` resource type and adds bandwidth credit cost for minimal local savings. |
| **Raw 3D Pipeline Source** (`scripts/collect-data/raw/*.stl`) | 1 | 3.05 MiB | **Keep Out of Cloudinary** | Offline build input only; never copied to `dist/`. |
| **Neural Audio MP3s** (`public/audio/manifest.json`) | 0 on disk (236 indexed) | 59.74 MiB when generated | **Exclude (Licensing + Free Plan)** | All 236 Edge TTS tracks are tagged `dev-evaluation-only-review-before-redistribution` and already gitignored (`public/audio/**/*.mp3`). |

---

## 2. Cloudinary Folder Structure & Naming Convention

### Verified Account Folder Mode

Queried live via `cloudinary.api.config({ settings: true })`:
- **`folder_mode: "dynamic"`**
- Existing root folder `portfolio/` contains sibling portfolio projects: `cashcompass`, `resumecraft`, `school-management-system`, `stack-board` (untouched).
- Existing resources under application namespace `khmer-map-book/`: **0**.
- Existing resources under reserved showcase namespace `portfolio/khmer-map-book/`: **0**.

Because the account uses **Dynamic Folder Mode**, every upload passes BOTH:
- `asset_folder`: places the asset in the root-level Media Library hierarchy under `khmer-map-book/<subfolder>`
- `public_id`: `khmer-map-book/<subfolder>/kmb-<category>-<subject>-<variant>` (isolates delivery URLs)
- `display_name`: `kmb-<category>-<subject>-<variant>`
- `overwrite: false`, `unique_filename: false`, `use_filename: false`

### Active Subfolders (8 Folders — Zero Empty Folders)

```text
khmer-map-book/                         # Root-level sibling of portfolio/
├── geography/
│   ├── provinces/          (42 assets, 7.94 MiB)   kmb-province-{id}-{nn}
│   └── landscapes/         (37 assets, 10.28 MiB)  kmb-landscape-{id}-{nn}
├── heritage/
│   ├── temples/            (60 assets, 26.75 MiB)  kmb-temple-{id}-{variant}
│   ├── landmarks/          (34 assets, 10.14 MiB)  kmb-landmark-{id}-{nn}
│   └── inscriptions/       (1 asset,   1.14 MiB)   kmb-inscription-{slug}
├── history/
│   └── archive/            (4 assets,  831.9 KiB)  kmb-history-{slug}
└── museum/
    ├── artifacts/          (7 assets,  1.02 MiB)   kmb-museum-{slug}
    └── panoramas/          (6 assets,  1.04 MiB)   kmb-panorama-{site}-{face}
```

Namespace `portfolio/khmer-map-book/` is reserved exclusively for future portfolio presentation media (covers, screenshots, thumbnails, demo videos) and is NOT created during this migration.

---

## 3. Free Plan Capacity & Resource Budget

Measured live from `cloudinary.api.usage()` (last updated `2026-12-14`):
- **Plan:** Free (`25.00` monthly credits; 1 credit = 1 GB storage, 1 GB bandwidth, or 1,000 transformations)
- **Current Usage:** `1.67 / 25.00` credits (`6.68%`), `61.13 MiB` storage, `81.46 MiB` bandwidth, `1,530` transformations, `110` original + `404` derived objects
- **Upload Limits:** Image max `10.00 MiB` (`25 MP`), Raw max `10.00 MiB`, Video max `100.00 MiB`
- **Khmer Map Book Upload Footprint:** `191` canonical WebP images = **`59.12 MiB` (`61.99 MB`)**
  - Largest single image: `1.14 MiB` (`public/images/museum/palhal-old-khmer-stele-k449.webp`) — **11.4%** of the 10 MiB limit
  - Highest pixel count: `3.48 MP` — **13.9%** of the 25 MP limit
  - Projected account storage after Stage B: `~120.25 MiB` (`~0.12` storage credits/month; `+0.06` delta)
  - Estimated transformation warm-up (controlled width ladder): `~573` initial derived variants (`~0.57` credits once)
- **Verdict:** All 191 canonical images fit comfortably inside the Free plan with ~23+ monthly credits remaining; no phased subsetting or paid upgrade is required.

---

## 4. Stage C — Image Delivery Architecture (Planned)

### Centralized Delivery (`src/services/mediaResolver.ts`)

Extend the existing `src/services/mediaResolver.ts` (zero backend, zero upload credentials at runtime) with:
- Manifest-backed lookup from `src/data/generated/cloudinary-manifest.json` keyed by `publicWebPath` (covering both full `src` and legacy `thumbSrc` lookups).
- Deterministic Cloudinary delivery URL builder:
  `https://res.cloudinary.com/df3cyznc/image/upload/f_auto,q_auto,c_limit,w_{width}/v{version}/{public_id}`
- **Controlled Width Ladder** (minimizes transformation credits):
  | Usage Preset | Target Width | Transform Mode |
  | --- | ---: | --- |
  | `thumbnail` (map popup, search result) | `200px` | `c_limit,w_200,f_auto,q_auto` |
  | `book-cover` (library & audiobook cards) | `400px` | `c_limit,w_400,f_auto,q_auto` |
  | `landmark-card` (panel cards, gallery grid) | `480px` | `c_limit,w_480,f_auto,q_auto` |
  | `province-card` (overview cards, quiz, journey) | `640px` | `c_limit,w_640,f_auto,q_auto` |
  | `detail` (editorial view, lightbox, museum, history) | `1200px` | `c_limit,w_1200,f_auto,q_auto` |
  | `hero` (large hero banners) | `1920px` (capped at original width via `c_limit`) | `c_limit,w_1920,f_auto,q_auto` |
  | `panorama-face` (360° cubemap faces) | Original `1024×1024` | `f_auto,q_auto` (no resize/crop) |
- **No Destructive Cropping:** Always use `c_limit` (never `c_fill`/`c_crop`) for historical archival photos, ancient inscriptions, museum artifacts, and cubemap faces so original proportions and edges are 100% preserved.
- **Responsive Attributes & Fallbacks:** Reusable `<CloudinaryImage />` (or helper consumed by `PhotoGallery`, `DigitalMuseumPage`, `ThenAndNowSlider`, `HistoryHeritagePanel`, `MapBookReader`, `ProvinceDetailPanel`, `LandmarkDetailPanel`, `NationalOverviewPanel`, `DigitalLibraryPage`, `DigitalBookReaderPage`, `AudioEncyclopediaPage`, `StoryMapsPanel`, `GuidedToursPanel`, `DiscoverPanel`, `VirtualJourneyPanel`, `CambodiaQuizPanel`, `ArchitectureExplorer`, `DailyDiscoveryCard`, `GlobalSearch`, and `CambodiaMap` popup HTML) supporting `srcSet`, `sizes`, `loading="lazy"` / `eager`, explicit `width`/`height` aspect ratios, dark/light-aware loading placeholder, and graceful fallback on error.

### Offline & Service Worker Updates (Stage C)

Currently:
- `src/services/offline.ts` line 44 filters `item.urls.filter((u) => u.startsWith('/'))`, which would skip `https://res.cloudinary.com/df3cyznc/...` URLs!
- `public/sw.js` line 46 ignores all cross-origin requests (`if (url.origin !== self.location.origin) return;`), so saved offline chapters could not serve cached Cloudinary images while offline!
- `src/features/panorama/PanoramaViewer.tsx` uses `THREE.CubeTextureLoader` — must set `loader.setCrossOrigin('anonymous')` so WebGL textures load cleanly from `res.cloudinary.com`!

In Stage C, we will:
1. Allow `https://res.cloudinary.com/df3cyznc/image/upload/` URLs in `saveChapterForOffline()` using CORS-enabled `fetch(url, { mode: 'cors' })` into `READING_CACHE`.
2. Update `public/sw.js` fetch handler to check `READING_CACHE` ONLY for verified `https://res.cloudinary.com/df3cyznc/` image requests (still never intercepting or bulk-caching map tiles or external APIs).
3. Update `src/schemas/atlas.schema.ts` and `scripts/validate-data/validate-all.ts` to accept either local `/images/...` paths or verified `https://res.cloudinary.com/df3cyznc/...` URLs.

---

## 5. Staged Execution & Rollback Strategy

| Stage | Scope | Status | Gate |
| --- | --- | --- | --- |
| **Stage A** | Context recovery, full inventory, Cloudinary verification, scripts, dry-run, docs | **Completed** | Approved |
| **Stage B** | Batch upload 191 canonical images to `khmer-map-book/`, create 8 folders, verify every upload & CORS | **Completed** | Approved |
| **Stage C** | Compact runtime map (`cloudinary-runtime-map.json`), `mediaResolver.ts`, `<ResponsiveImage />` across all 18 UI consumers, CORS panorama, bounded offline/SW caching | **Completed** | Verified in Stage D |
| **Stage D** | Automated unit/E2E tests (`33/33` unit + `9/9` Playwright E2E), build & performance measurements, live browser inspection across EN/KM, Light/Dark, Desktop/Tablet/Mobile, Panorama, Offline, Failure & Slow 3G | **Completed** | Approved |
| **Stage E** | External verified backup (`/Users/amcheachamroeun/Backups/khmer-map-book-stage-e-2026-12-15-1041`, 384/384 SHA-256 verified) & safe removal of 376 migrated local WebPs (`69.93 MiB`), reducing `dist/` from `78.40 MiB` → **`8.47 MiB` (`-89.2%`)** and `public/` from `73.00 MiB` → **`3.07 MiB` (`-95.8%`)**; isolated clean-copy build + 33/33 unit + 9/9 E2E passed | **Completed** | Awaiting Stage F approval |
| **Stage F** | Content Freshness & Media Quality Audit (governed by permanent standard in `AGENTS.md` Section 6) | **Next Stage** | Pending user approval |

### Rollback Procedure (`VITE_MEDIA_PROVIDER_MODE=local`)

Because Stage E removed all **376 migrated `public/images/**/*.webp` files** (`191` canonical + `185` thumbnails) from the working tree, enabling `VITE_MEDIA_PROVIDER_MODE=local` **requires restoring the local WebP files first**:

```bash
# 1. Verify external Stage E backup integrity (384 files, 100% SHA-256 verified):
cd "/Users/amcheachamroeun/Backups/khmer-map-book-stage-e-2026-12-15-1041"
shasum -a 256 -c SHA256SUMS.txt

# 2a. Restore all 376 WebP files from the verified external backup:
rsync -av "/Users/amcheachamroeun/Backups/khmer-map-book-stage-e-2026-12-15-1041/public/images/" \
  "/Users/amcheachamroeun/Documents/Personal/khmer-map-book/public/images/"

# 2b. (Alternative) Restore directly from pre-Stage-E Git commit:
git checkout 4730bcf159fd37f765ce9417e1fa17e8ac83eeed -- public/images

# 3. Run in local mode (dev or production preview):
VITE_MEDIA_PROVIDER_MODE=local pnpm dev
# or:
VITE_MEDIA_PROVIDER_MODE=local pnpm build && pnpm preview
```

- **Git History Note:** Stage E only removed files from the current working tree and future production builds (`dist/`). Historical Git commits still retain prior image blobs; Git history was **never** rewritten and no force-push was performed.
- **Cloudinary Safety:** No remote Cloudinary assets were deleted or modified, and `portfolio/*` remains completely untouched.
