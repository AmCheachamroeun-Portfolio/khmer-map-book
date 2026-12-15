# Claude Code Session Instructions — Khmer Map Book

Read and follow [AGENTS.md](AGENTS.md) first. It is the single source of truth for architecture, `pnpm` commands, Cloudinary isolation (`df3cyznc`, `khmer-map-book/`, `kmb-` prefix), licensing gates, rollback and the **Permanent Content Freshness & Media Quality Standard (Section 6)**. Do not copy its rules here.

## Resume checklist

1. [docs/IMPLEMENTATION_PROGRESS.md](docs/IMPLEMENTATION_PROGRESS.md): latest milestone and the exact resume point (see "Stage I3 media recovery").
2. [docs/MASTER_IMPLEMENTATION_PLAN.md](docs/MASTER_IMPLEMENTATION_PLAN.md): stages, approval gates, performance budget.
3. [docs/I3_MEDIA_LEDGER.md](docs/I3_MEDIA_LEDGER.md): every image added, replaced or aliased, with provenance and upload status.
4. [docs/CONTENT_AND_NARRATION_RESEARCH.md](docs/CONTENT_AND_NARRATION_RESEARCH.md): the 38-landmark screening and leads.
5. [docs/CLOUDINARY_WORKFLOW.md](docs/CLOUDINARY_WORKFLOW.md) before any Cloudinary command.

## Project-specific rules

- Run `git status` first. Never reset, stash or overwrite other agents' uncommitted work. No commit, push or deploy without explicit approval.
- Photo manifests (`public/images/manifest.json`, `src/data/generated/photo-manifest.json`) are written from `tmp/i3-media/photo-baseline.json` by `tmp/i3-media/prepare.mjs` (idempotent; reads `metadata.tsv`, `first.tsv`, `second.tsv`, `originals/`). Re-run it rather than hand-editing manifests during Stage I3. The `tmp/` folder is ignored by Git; keep it.
- One physical site with two registry records shares one photo set through `LANDMARK_PHOTO_ALIASES` in `src/data/media.ts`. The validator forbids duplicate hashes, so never duplicate an image entry.
- Staged photographs have no Cloudinary mapping until `pnpm cloudinary:upload` runs. Until then `pnpm test` fails two upload-gate tests and `pnpm validate:data` reports one missing thumbnail mapping per new photo. Do not weaken those tests.
- `pnpm typecheck` does not cover `scripts/`. `pnpm build` (`tsc -b`) does; run both.
- Keep the 236 missing development-only MP3 validation errors visible. Never claim a test passed that was not run.
- Cloudinary: never delete assets, never touch `portfolio/*`, never print credentials (`.env.local` only).

## Environment caveats

- `node_modules` on the owner's Mac holds darwin binaries (sharp, esbuild, rollup). A Linux sandbox cannot run them. Install a separate copy elsewhere (`pnpm install --frozen-lockfile` in a rsync copy) and sync generated outputs back.
- Some sandboxes block `api.cloudinary.com`, Wikimedia and APSARA. Uploads, `cloudinary:usage`, `cloudinary:verify`, new photo downloads and Playwright browser installs then have to run on the owner's Mac.
