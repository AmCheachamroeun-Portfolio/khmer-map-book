# Khmer Map Book — Cloudinary Asset Migration & Maintenance Workflow

Last updated: **2026-12-15**  
Cloud Name: `df3cyznc` · App Namespace: `khmer-map-book/` · Reserved Showcase: `portfolio/khmer-map-book/` · Prefix: `kmb-`

---

## 1. Prerequisites & Security

1. Ensure dependencies are installed via `pnpm install` (`cloudinary` v2 SDK and `sharp` are `devDependencies` only).
2. Configure local-only credentials in `.env.local` (already listed in `.gitignore`):
   ```bash
   CLOUDINARY_CLOUD_NAME=df3cyznc
   CLOUDINARY_API_KEY=<your-api-key>
   CLOUDINARY_API_SECRET=<your-api-secret>
   ```
3. **Never** use `VITE_CLOUDINARY_*` for API keys or secrets, **never** print secrets, and **never** commit `.env.local`.

---

## 2. Automated Commands

| Command | Purpose | Writes to Cloudinary? |
| --- | --- | --- |
| `pnpm cloudinary:inventory` | Recursively scans local media, computes SHA-256 & dimensions, verifies licenses, generates deterministic `kmb-` public IDs, updates `docs/CLOUDINARY_ASSET_INVENTORY.json` & `src/data/generated/cloudinary-manifest.json`. | No |
| `pnpm cloudinary:usage` | Verifies auth (`api.ping()`), folder mode (`dynamic`), sibling folder isolation, live Free-plan credit/storage/bandwidth usage, and upload limits. | No |
| `pnpm cloudinary:upload:dry-run` | Runs full preflight validation (namespace, `kmb-` naming, SHA-256 uniqueness, file sizes/pixels, license allowlist, existing remote collision check). | **No (zero writes)** |
| `pnpm cloudinary:upload` | Creates only required subfolders under `khmer-map-book/` and uploads approved canonical images in controlled batches (`concurrency: 3`, `overwrite: false`, exponential backoff, per-asset atomic checkpointing). | **Yes (Stage B+ only)** |
| `pnpm cloudinary:verify` | Audits live Cloudinary assets under `khmer-map-book/` against the manifest (public ID, `asset_folder`, SHA-256 context, optional `--check-http` HEAD checks). | No |
| `pnpm cloudinary:report` | Regenerates human-readable [docs/CLOUDINARY_ASSET_INVENTORY.md](CLOUDINARY_ASSET_INVENTORY.md) AND syncs the compact frontend runtime map (`src/data/generated/cloudinary-runtime-map.json`, ~5.4 KiB gzipped) from the full manifest. | No |

### Optional CLI Flags for `cloudinary:upload`

```bash
# Dry-run a specific category only
pnpm cloudinary:upload:dry-run -- --category heritage

# Upload in smaller batches (e.g., 25 assets at a time, concurrency 2)
pnpm cloudinary:upload -- --limit 25 --concurrency 2

# Verify including live HTTP HEAD requests on every secure URL
pnpm cloudinary:verify -- --check-http
```

---

## 3. Adding New Images in the Future

1. Place the verified open-licensed image in the appropriate local folder and register its provenance/license metadata in the corresponding dataset (`public/images/manifest.json` + `src/data/generated/photo-manifest.json`, `museum-media.json`, `historical-media.json`, or `panorama-manifest.json`).
2. Run `pnpm cloudinary:inventory` — existing uploaded entries in `src/data/generated/cloudinary-manifest.json` are preserved idempotently, and only new canonical images are marked `planned`.
3. Run `pnpm cloudinary:upload:dry-run` to confirm the proposed `kmb-` public ID, folder placement, and license gate.
4. Run `pnpm cloudinary:upload` to upload only the newly added assets (`overwrite: false`, skips existing).
5. Run `pnpm cloudinary:verify -- --check-http` and `pnpm cloudinary:report`.

---

## 4. Resuming After Interruption or Rate Limits

- `scripts/cloudinary/upload.ts` writes `src/data/generated/cloudinary-manifest.json` atomically (`tmp` + `rename`) and updates the gitignored `scripts/cloudinary/.upload-checkpoint.json` after **every** uploaded asset.
- On `SIGINT` (`Ctrl+C`) or transient HTTP 420/429/5xx errors, the script finishes in-flight items or retries with exponential backoff (up to 5 attempts).
- Simply re-run `pnpm cloudinary:upload` — already-uploaded assets are automatically skipped without creating duplicates.

---

## 5. Folder Mode & Naming Enforcement

`scripts/cloudinary/config.ts` enforces:
- `CLOUDINARY_CLOUD_NAME === 'df3cyznc'`
- `asset_folder` starts with `khmer-map-book/` (root-level sibling of `portfolio/`) and is **never** inside `portfolio/` (protecting both `portfolio/khmer-map-book/` reserved for portfolio showcase assets and all sibling portfolio projects)
- `assetName` starts with `kmb-` and matches lowercase ASCII kebab-case `^[a-z0-9]+(?:-[a-z0-9]+)*$`
- `public_id === `${asset_folder}/${assetName}``
- Dynamic Folder Mode passes `asset_folder`, `public_id`, and `display_name` together so Media Library folders and delivery URLs both remain cleanly isolated from `portfolio/*`.

---

## 6. Post-Stage-E Incremental Uploads & Local Mode Rollback

- **Incremental Additions After Stage E:** `scripts/cloudinary/upload.ts` skips local file existence checks for entries already verified remotely in Cloudinary (`uploaded` / `skipped-existing`), so adding new local images in the future and running `pnpm cloudinary:inventory && pnpm cloudinary:upload:dry-run && pnpm cloudinary:upload && pnpm cloudinary:report` works cleanly without needing the 376 cleaned-up legacy WebPs on disk.
- **Rolling Back to `VITE_MEDIA_PROVIDER_MODE=local`:** Because Stage E deleted the 376 migrated local WebPs (`public/images/**/*.webp`), local mode requires restoring them first:
  ```bash
  # Verify backup checksums
  shasum -a 256 -c "/Users/amcheachamroeun/Backups/khmer-map-book-stage-e-2026-12-15-1041/SHA256SUMS.txt"
  # Restore local WebP images from external backup (or: git checkout 4730bcf159fd37f765ce9417e1fa17e8ac83eeed -- public/images)
  rsync -av "/Users/amcheachamroeun/Backups/khmer-map-book-stage-e-2026-12-15-1041/public/images/" "./public/images/"
  # Run in local mode
  VITE_MEDIA_PROVIDER_MODE=local pnpm dev
  ```
