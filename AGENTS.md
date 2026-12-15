# Khmer Map Book — Shared Agent & Engineering Instructions

> Authoritative shared instructions for all AI coding agents (Antigravity, Gemini, Claude Code, Codex) and developers working on **Khmer Map Book — សៀវភៅផែនទីខ្មែរ**.

## 1. Project Overview & Architecture

- **Repository:** `https://github.com/AmCheachamroeun-Portfolio/khmer-map-book.git`
- **Stack:** Frontend-first SPA built with React 19, TypeScript 5.8, Vite 6, Tailwind CSS 4, MapLibre GL JS 5, Three.js / React Three Fiber, Recharts, Dexie (IndexedDB), Zustand, Zod, and i18next (`en` & `km`).
- **Package Manager:** `pnpm` (always use `pnpm`, never `npm` or `yarn`).
- **No Backend / No Database:** Static Vite build deployed to Vercel (`vercel.json`). Never introduce a backend server or database solely for media delivery.
- **Persistent Progress File:** Always read and update [docs/IMPLEMENTATION_PROGRESS.md](docs/IMPLEMENTATION_PROGRESS.md) after every completed stage. Never create duplicate progress files.

## 2. Core Validation Commands

```bash
pnpm install
pnpm typecheck          # tsc --noEmit
pnpm lint               # eslint .
pnpm test               # vitest run (unit & component tests)
pnpm validate:data      # Zod schemas, Khmer NFC normalization, GeoJSON, books, manifests
pnpm build              # tsc -b && vite build
pnpm test:e2e           # playwright test
```

## 3. Cloudinary Media Architecture & Isolation Rules

### Account & Namespace (Mandatory)

- **Cloudinary Cloud Name:** `df3cyznc` (shared Free-plan account; **Dynamic Folder Mode** verified via Admin API)
- **Mandatory Application Namespace (Root-Level):** `khmer-map-book/` (sibling to the existing root-level `portfolio/` folder)
- **Reserved Portfolio Showcase Namespace:** `portfolio/khmer-map-book/` — reserved **exclusively** for future portfolio covers, screenshots, thumbnails, and demo videos (`kmb-portfolio-*`).
- **Never** upload application assets under `portfolio/` or `portfolio/khmer-map-book/`.
- **Never** modify, rename, overwrite, move, or delete assets in sibling portfolio projects (`portfolio/cashcompass`, `portfolio/resumecraft`, `portfolio/school-management-system`, `portfolio/stack-board`).

### Security Rules

- Credentials (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`) live ONLY in the Git-ignored `.env.local` file.
- **Never** print API keys or secrets in logs, documentation, or manifests.
- **Never** expose upload credentials via `VITE_*` variables or frontend code.
- Authenticated Cloudinary APIs are invoked ONLY by local scripts under `scripts/cloudinary/`.

### Active Folder Organization (No Empty Folders)

```text
khmer-map-book/
├── geography/
│   ├── provinces/          # 25 provinces & capital photography
│   └── landscapes/         # Mountains, waterfalls, parks, rivers, islands, wildlife
├── heritage/
│   ├── temples/            # Ancient Khmer temples
│   ├── landmarks/          # Monuments, cultural, religious, museum buildings
│   └── inscriptions/       # Ancient Khmer/Sanskrit epigraphy rubbings
├── history/
│   └── archive/            # Historical archival photographs (1866–1900)
└── museum/
    ├── artifacts/          # Museum sculpture/bronze/carving plates
    └── panoramas/          # 360° cubemap faces (uncropped 1024×1024)
```

Create additional subfolders (`geography/districts/`, `history/historical-figures/`, `history/historical-events/`, `library/book-covers/`, `library/illustrations/`, `learning/illustrations/`, `learning/educational-media/`, `branding/banners/`, `branding/backgrounds/`) only when actual assets exist for them.

### Reserved Future Portfolio Namespace

`portfolio/khmer-map-book/` is **reserved exclusively** for future portfolio presentation media (`kmb-portfolio-cover.webp`, `kmb-portfolio-thumbnail.webp`, `kmb-portfolio-hero.webp`, `kmb-portfolio-desktop-*.webp`, `kmb-portfolio-mobile-*.webp`, `kmb-portfolio-demo.mp4`, `kmb-portfolio-preview.gif`, `kmb-portfolio-og-cover.webp`). Do not create this folder early or upload application assets into it.

### Mandatory Naming Convention (`kmb-`)

- Prefix: `kmb-` (lowercase ASCII kebab-case).
- Pattern: `kmb-{category}-{subject}-{optional-description}`.
- Dynamic Folder Mode upload parameters MUST set BOTH:
  - `asset_folder`: `khmer-map-book/<subfolder>`
  - `public_id`: `khmer-map-book/<subfolder>/kmb-...`
  - `display_name`: `kmb-...`
  - `overwrite: false`, `unique_filename: false`, `use_filename: false`

### Duplicate Prevention

- Deduplicate local files via SHA-256 checksum before uploading.
- Check existing remote public IDs under `khmer-map-book/` before uploading.
- Resolve distinct-file public ID collisions by appending deterministic `-{sha256.slice(0, 8)}` (never random IDs or timestamps).
- Never upload pre-generated `-thumb.webp` files — use Cloudinary delivery transformations from the single canonical uploaded image.

## 4. Automated Cloudinary Commands

```bash
pnpm cloudinary:inventory        # Scan repo, hash files, generate JSON inventory & manifest
pnpm cloudinary:usage            # Verify auth, folder mode, live Free plan usage & limits
pnpm cloudinary:upload:dry-run   # Zero-write preflight validation of all planned uploads
pnpm cloudinary:upload           # Controlled batch upload (Stage B — ONLY after user approval)
pnpm cloudinary:verify           # Verify remote assets, folders, SHA-256 context & URLs
pnpm cloudinary:report           # Regenerate docs/CLOUDINARY_ASSET_INVENTORY.md
```

Key files:
- Compact frontend runtime map (imported by `src/services/mediaResolver.ts`, ~5.4 KiB gzipped): [src/data/generated/cloudinary-runtime-map.json](src/data/generated/cloudinary-runtime-map.json)
- Full machine-readable migration manifest (CLI/audit only — never bundle in frontend): [src/data/generated/cloudinary-manifest.json](src/data/generated/cloudinary-manifest.json)
- Reusable responsive image component: [src/components/ResponsiveImage.tsx](src/components/ResponsiveImage.tsx)
- Machine-readable full inventory: [docs/CLOUDINARY_ASSET_INVENTORY.json](docs/CLOUDINARY_ASSET_INVENTORY.json)
- Migration plan: [docs/CLOUDINARY_MIGRATION_PLAN.md](docs/CLOUDINARY_MIGRATION_PLAN.md)
- Operational workflow: [docs/CLOUDINARY_WORKFLOW.md](docs/CLOUDINARY_WORKFLOW.md)
- Inventory report: [docs/CLOUDINARY_ASSET_INVENTORY.md](docs/CLOUDINARY_ASSET_INVENTORY.md)

## 5. Image Delivery & Retention Rules

- **Delivery transforms:** Use `f_auto,q_auto` with controlled width ladder (`200`, `400`, `480`, `640`, `1200`, `1920` via `c_limit`, zero upscaling) through centralized `src/services/mediaResolver.ts` and `<ResponsiveImage />`.
- **No destructive cropping:** Never crop historical archival photographs, ancient inscriptions, museum artifact plates, book covers, or 360° cubemap panorama faces (`panorama-face` preset delivers exact `1024×1024` with `crossOrigin="anonymous"`).
- **Offline caching:** `src/services/offline.ts` and `public/sw.js` (`khmer-map-book-reading-v1`, bounded to 160 entries) cache ONLY same-origin and trusted `https://res.cloudinary.com/df3cyznc/image/upload/.../khmer-map-book/...` URLs when a user saves a chapter offline.
- **Instant rollback toggle (`VITE_MEDIA_PROVIDER_MODE=local`):** After Stage E cleanup, the 376 migrated `public/images/**/*.webp` files are no longer in the working tree. Switching to `VITE_MEDIA_PROVIDER_MODE=local` **requires restoring those images first** from the verified external backup (`/Users/amcheachamroeun/Backups/khmer-map-book-stage-e-2026-12-15-1041`) or pre-Stage-E commit `4730bcf159fd37f765ce9417e1fa17e8ac83eeed` (see Section 7 below).
- **Keep Local:** `public/brand/*` (logos, favicons, PWA icons, OG card), GeoJSON boundaries (`public/geo/*`), JSON datasets, `public/images/manifest.json`, `public/images/panoramas/manifest.json`, fonts, `public/sw.js`, `public/manifest.webmanifest`, and `public/models/khmer-garuda-finial-12c.glb` (separate evaluation).
- **Licensing Gate:** Only upload assets with verified open redistribution licenses (`CC0`, `Public Domain`, `CC BY`, `CC BY-SA`, `GFDL`). Preserve attribution & source links in UI and Cloudinary context metadata. **Never** upload Edge TTS audio (`dev-evaluation-only-review-before-redistribution`) without explicit licensing clearance and approval.
- **No AI fabrication:** Never generate synthetic replacements for authentic Cambodian historical photographs.

## 6. Permanent Content Freshness & Media Quality Standard (Mandatory)

This is a permanent project requirement for all AI coding agents (Antigravity, Gemini, Claude Code, Codex) and developers across all future media-related work:

1. **Prefer Latest Authentic Resources:** Prefer the latest available authentic images, videos, documentaries, maps, statistics, and educational documents.
2. **Recent Window for Present-Day Subjects:** For present-day subjects (contemporary provinces, cities, infrastructure, landscapes, living culture, demographics), prioritize media and statistics from the **current year and the preceding two years** whenever suitable resources exist.
3. **Audit Existing Content Too:** Actively review outdated existing content — not only newly added content.
4. **Upgrade When Verified Alternatives Exist:** Replace outdated photographs, videos, and documentaries whenever newer, more accurate, higher-quality, and legally usable alternatives exist.
5. **Verify Provenance Rigorously:** Verify capture dates, publication dates, source credibility, licensing, and attribution before accepting any asset.
6. **Protect Authentic Historical Archives:** Preserve historically significant photographs (e.g., 1866–1900 Gsell/Thomson/Dieulefils plates), archival footage, ancient documents, inscriptions, and authoritative historical research regardless of age.
7. **Zero Fabrication:** Never fabricate historical imagery, sources, capture dates, or publication dates.
8. **Authoritative Source Priority:** Prefer official Cambodian and international institutions (APSARA, NIS, NCDD, MoE, National Museum of Cambodia, UNESCO, EFEO, CIK, CKS, Bophana, reputable museums, academic institutions, and reliable media sources).
9. **Permitted Video Embeds:** Use legally permitted video embeds (with verified attribution and source URLs) where appropriate instead of re-hosting restricted video files.
10. **Full Metadata Recording:** Record source URLs, capture/publication dates, licenses, attribution, and last verification dates in project datasets/manifests.
11. **Zero-Downtime Replacement Discipline:** Preserve existing verified assets until replacement assets are downloaded, verified, uploaded, and confirmed working.
12. **Cloudinary Namespace & Naming Compliance:** All new or replacement media uploaded to Cloudinary MUST follow the root-level `khmer-map-book/` namespace, `kmb-` lowercase kebab-case naming, dynamic folder mode (`asset_folder` + `public_id` + `display_name`), and duplicate prevention rules in Section 3.
13. **Document Every Replacement:** Record all future content replacements and their concrete reasons in project documentation and [docs/IMPLEMENTATION_PROGRESS.md](docs/IMPLEMENTATION_PROGRESS.md).

## 7. Rollback & Git Safety

- Never rewrite Git history, force-push, or delete local media assets without an external verified backup and explicit user approval.
- Removing files from the current working tree (Stage E) reduces working-tree and production deployment (`dist/`) size without rewriting historical Git commits.
- **Exact Restoration Procedure for `VITE_MEDIA_PROVIDER_MODE=local`:**
  ```bash
  # Option A — Restore from the verified external Stage E backup (376 WebPs + 8 manifests):
  shasum -a 256 -c "/Users/amcheachamroeun/Backups/khmer-map-book-stage-e-2026-12-15-1041/SHA256SUMS.txt"
  rsync -av "/Users/amcheachamroeun/Backups/khmer-map-book-stage-e-2026-12-15-1041/public/images/" "./public/images/"

  # Option B — Restore directly from the pre-Stage-E Git commit:
  git checkout 4730bcf159fd37f765ce9417e1fa17e8ac83eeed -- public/images

  # Then run in local mode:
  VITE_MEDIA_PROVIDER_MODE=local pnpm dev
  ```
