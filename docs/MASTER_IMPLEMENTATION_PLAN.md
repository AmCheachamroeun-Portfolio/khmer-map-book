# Khmer Map Book master implementation plan

Updated 2026-12-15. Takeover checkpoint `af63ea546bca1bdd0450fcee33015ac32496f5e7` on `main`. The working tree was clean at takeover. Stages A–G and H1 are complete. See the [progress log](IMPLEMENTATION_PROGRESS.md) for evidence and the current resume point, the [roadmap](PROJECT_IMPROVEMENT_ROADMAP.md) for task details, and the [audit](COMPREHENSIVE_PROJECT_AUDIT.md) for original measurements and reproduction notes.

| Stage | Roadmap task | Scope and acceptance |
| --- | --- | --- |
| H2 | C2 | Audio requests return static responses or 404s. Deduplicate manifest fetches, distinguish unavailable media from autoplay restrictions, use available browser voices for the requested language, preserve playable offline audio and correct duration display. Add regressions. |
| H3 | C3 | Restore all pillar links at tablet widths and Atlas tools on phones. Fix Digital Library overflow and overlapping map controls. Verify desktop, tablet and mobile in Khmer and English, light and dark. |
| I1 | H1 | Share global search across relevant pages, improve ranking and matching in both languages, implement keyboard navigation and ARIA, preserve the lazy corpus and synchronize map labels. |
| I2 | H2 | Add bilingual route metadata, generated sitemap, canonical and Open Graph URLs, structured data, compatible security headers, and PWA installation and offline improvements. Evaluate static metadata pre-rendering in Vite. |
| I3 | H3, O3 and ADM2 follow-up | Audit current images and educational information, research 38 landmarks missing photos, and correct attribution and verified capture dates. Update contemporary statistics, administrative, tourism and geographic content bilingually from authoritative sources. Evaluate newer ADM2 data and preserve the current reconciliation until a reliable replacement is verified. **Status 2026-12-15:** text, statistics and ADM2 review complete; 17 photographs staged locally (landmark coverage 79 → 92 of 117, 4 replacements) and awaiting Cloudinary upload on the owner's machine; 25 landmarks still need a cleared photograph. See the [media ledger](I3_MEDIA_LEDGER.md). |
| I4 | H4 | Research sustainable Khmer and English narration using local models, browser voices, authorized providers and Cloudflare R2. Document licensing, costs, prerequisites and any decision needed. Continue independent work if provisioning is blocked. |
| J1 | M1, M3 | Refactor focused seams in large components and shared reader and journey behavior, preserving distinct experiences and existing entry points. Investigate the React 19 / Drei Html portal error and improve test maintainability. |
| J2 | M2 | Save and remove bilingual Digital Library chapters offline with storage-limit feedback. Preserve progress, bookmarks, accessibility and existing offline reading. |
| K | O1, O2 and educational proposals | Evaluate documentaries, authentic panoramas, licensed models, quizzes, flashcards, learning paths and classroom resources. Obtain approval before substantial new features. |

Follow [shared project instructions](../AGENTS.md) on each stage. Preserve the static Vite architecture, bilingual design, theme and responsive support, working changes, and the H1 performance budget. The handover baseline was 55.10 kB gzipped entry JS, 216.1 kB Digital Library startup JS, 668.9 kB homepage startup JS, an 8.49 MiB build, 37 unit tests, 11 E2E tests and 191 verified Cloudinary images.

Use recent verified contemporary content where available (current year and preceding two years), preserve authentic historical material and record verified provenance and licensing. Follow the existing Cloudinary inventory, usage, namespace, checksum, dry-run and verification workflow. Retain existing assets until verified replacements work.

Run the relevant `pnpm` typecheck, lint, unit, E2E, data validation and build checks per milestone. Report measurements, check failures, limitations, changes and the next step in the progress log. Keep missing development audio visible in validation. Obtain approval before spending, opening accounts, accepting uncertain terms, redistributing restricted audio, uploading production recordings, destructive changes, major redesigns, framework changes, substantial new features, commits, pushes or deployments.

## Stage K proposals awaiting approval

| Proposal | First release | Acceptance |
| --- | --- | --- |
| Educational documentaries | One bilingual source card for a documentary from a Cambodian institution, with Khmer captions or a transcript where available. Verify embedding rights and record the source date. | The card names the publisher, works with keyboard navigation, and provides a source link. |
| Panoramas and 3D heritage | Evaluate one authentic additional panorama and one openly licensed artifact model. Preserve capture dates, attribution, geometry and uncropped textures. | Verify CORS, responsive rendering, attribution, loading budget and an accessible fallback. |
| Practice and classroom materials | Design a bilingual map-reading worksheet, a short quiz and flashcards using existing Atlas and Library content. | A teacher can print or share the material. A Khmer editorial reviewer validates terminology and answers. |

## Static metadata pre-rendering evaluation

A Vite post-build step could generate per-route HTML by putting page metadata into a copy of the built shell. It would reuse the existing fingerprinted JavaScript and avoid server rendering. Keep one URL per bilingual page because language is a local preference. A production trial should verify Vercel filesystem precedence, SPA fallback routing, deployment size and sitemap agreement. The current build generates the sitemap and sets route metadata in the browser. Static HTML link previews use the site-level card. [Vercel rewrites](https://vercel.com/docs/project-configuration/vercel-json#rewrites), [Google canonical URL guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
