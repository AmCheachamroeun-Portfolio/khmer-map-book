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
- **Instant rollback toggle:** Setting `VITE_MEDIA_PROVIDER_MODE=local` (with local `public/images/` present or restored from backup) reverts delivery to local files immediately.
- **Keep Local:** `public/brand/*` (logos, favicons, PWA icons, OG card), GeoJSON boundaries (`public/geo/*`), JSON datasets, fonts, `public/sw.js`, `public/manifest.webmanifest`, and `public/models/khmer-garuda-finial-12c.glb` (separate evaluation).
- **Licensing Gate:** Only upload assets with verified open redistribution licenses (`CC0`, `Public Domain`, `CC BY`, `CC BY-SA`, `GFDL`). Preserve attribution & source links in UI and Cloudinary context metadata. **Never** upload Edge TTS audio (`dev-evaluation-only-review-before-redistribution`) without explicit licensing clearance and approval.
- **No AI fabrication:** Never generate synthetic replacements for authentic Cambodian historical photographs.

## 6. Rollback & Git Safety

- Never rewrite Git history, force-push, or delete local media assets without an external verified backup and explicit user approval (Stage E).
- Switching `mediaResolver.ts` back to `'local'` mode (with local images restored from backup or Git checkout) immediately reverts image delivery with zero data loss.
