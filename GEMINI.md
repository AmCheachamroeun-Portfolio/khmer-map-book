# Gemini Session Instructions — Khmer Map Book

Read and follow all shared project rules in [AGENTS.md](AGENTS.md) before making changes.

## Session Quick-Start Checklist

1. Read [AGENTS.md](AGENTS.md) for architecture, `pnpm` commands, Cloudinary isolation (`df3cyznc`, root-level `khmer-map-book/` app namespace, `portfolio/khmer-map-book/` reserved for portfolio showcase media, `kmb-` prefix), licensing gates, security constraints, rollback restoration rules, and the **Permanent Content Freshness & Media Quality Standard** (Section 6).
2. Read [docs/IMPLEMENTATION_PROGRESS.md](docs/IMPLEMENTATION_PROGRESS.md) and [docs/MASTER_IMPLEMENTATION_PLAN.md](docs/MASTER_IMPLEMENTATION_PLAN.md) for the latest completed stage, measured results, approval gates and the next action.
3. For Cloudinary asset operations, consult [docs/CLOUDINARY_WORKFLOW.md](docs/CLOUDINARY_WORKFLOW.md) and [docs/CLOUDINARY_MIGRATION_PLAN.md](docs/CLOUDINARY_MIGRATION_PLAN.md).
4. After completing any stage, update [docs/IMPLEMENTATION_PROGRESS.md](docs/IMPLEMENTATION_PROGRESS.md) and keep `src/data/generated/cloudinary-manifest.json` + `src/data/generated/cloudinary-runtime-map.json` synchronized (via `pnpm cloudinary:report`).
5. Never commit, push, deploy, upload to Cloudinary, or delete local media assets without explicit user approval for that stage.
