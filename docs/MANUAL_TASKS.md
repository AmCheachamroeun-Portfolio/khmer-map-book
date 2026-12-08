# Manual Tasks & Optional Enhancements — Khmer Map Book

Last updated: **2026-12-08**

The core Khmer Map Book application works completely out of the box with **zero API keys, zero accounts, and zero paid infrastructure**. The manual tasks below document how to complete the remaining Khmer audiobooks, review Khmer content, or expand media/hosting later.

---

## 1. Generate the Remaining 13 Khmer Digital Library Audiobooks

All **16 / 16 English chaptered audiobooks** (`94.82 min`, `32.56 MB`) and **3 / 16 Khmer chaptered audiobooks** (`16.86 min`, `5.79 MB`) are already generated and verified in `public/audio/manifest.json`:

- **Completed Khmer Audiobooks (3):**
  1. `book:book-angkor-wat` — *Angkor Wat* (`7:34`, 5 chapters)
  2. `book:book-prehistoric-cambodia` — *Prehistoric Cambodia* (`7:21`, 3 chapters)
  3. `book:book-khmer-writing-epigraphy` — *Khmer Language, Writing History & Ancient Inscriptions* (`1:56`, 1 chapter)

- **Remaining Khmer Audiobooks to Generate Later (13):**
  1. `book:book-funan-early-kingdoms` (Book II — Funan & Early Kingdoms)
  2. `book:book-chenla-pre-angkor` (Book III — Chenla & Pre-Angkor)
  3. `book:book-khmer-empire` (Book IV — The Khmer Empire)
  4. `book:book-post-angkor-cambodia` (Book V — Post-Angkor Cambodia)
  5. `book:book-french-protectorate` (Book VI — French Protectorate)
  6. `book:book-modern-cambodia` (Book VII — Independence & Modern Cambodia)
  7. `book:book-great-temples` (Great Temples Beyond Angkor Wat)
  8. `book:book-everyday-life-angkor` (Everyday Life in Angkor — Zhou Daguan)
  9. `book:book-khmer-engineering` (Ancient Khmer Engineering)
  10. `book:book-provincial-histories` (The 25 Provinces & Capital of Cambodia)
  11. `book:book-cambodian-culture-arts` (Cambodian Culture, Arts & Literature)
  12. `book:book-cambodia-geography-nature` (Physical Geography, Ecology & Communities)
  13. `book:book-mythology-legends` (Cambodian Mythology & Traditional Legends)

### How to Run Later (Resumable & Incremental)

Microsoft's `km-KH-SreymomNeural` Edge TTS endpoint intermittently rate-limits long Khmer batches (`close code 1006`). The generator automatically splits Khmer text into `260`-character chunks, retries failed chunks, and saves `public/audio/manifest.json` after every completed book, so you can stop and resume anytime without redoing finished books:

```bash
# 1. Preview pending Khmer audiobooks (no network calls)
.venv-tts/bin/python scripts/generate-audio/generate_edge_tts.py --lang km --category books --dry-run

# 2a. Generate ALL remaining 13 Khmer audiobooks sequentially (recommended)
.venv-tts/bin/python -u scripts/generate-audio/generate_edge_tts.py \
  --lang km --category books --chapters --retries 5 --concurrency 1

# 2b. Or generate a few at a time (e.g., 2 books per run)
.venv-tts/bin/python -u scripts/generate-audio/generate_edge_tts.py \
  --lang km --category books --chapters --retries 5 --concurrency 1 --limit 2

# 2c. Or generate one specific book
.venv-tts/bin/python -u scripts/generate-audio/generate_edge_tts.py \
  --lang km --article book:book-khmer-empire --chapters --retries 5 --concurrency 1

# 3. Optional: also generate Khmer narration for the 5 newly added Phase 2 historical figures
.venv-tts/bin/python -u scripts/generate-audio/generate_edge_tts.py \
  --lang km --category historical-figures --retries 5 --concurrency 1

# 4. Verify manifest integrity, durations, and SHA-256 checksums
.venv-tts/bin/python scripts/generate-audio/generate_edge_tts.py --verify-manifest

# 5. Refresh coverage reports
pnpm validate:data
```

See [AUDIO_PIPELINE.md](AUDIO_PIPELINE.md) for Python venv setup (`requirements-tts.txt`), voice options (`km-KH-SreymomNeural` / `km-KH-PisethNeural`), and redistribution licensing notes.

---

## 2. Native Khmer Editorial & Pronunciation Review

All 16 newly authored Khmer Digital Books, 39 Historical Events, 12 Ancient Inscriptions, and generated Khmer neural audio tracks are explicitly marked `translationReviewStatus: "native-khmer-review-needed"` and `pronunciationReviewStatus: "pending-native-review"`. Before scholarly or institutional release:

- Have a native Khmer historian/linguist review royal names, Sanskrit/Pali transliterations, and idioms in `src/data/library/books/`.
- Update `translationReviewStatus` / `pronunciationReviewStatus` only after actual human review.
- Before large-scale public redistribution of generated MP3s, review Microsoft Edge TTS usage terms or switch `scripts/generate-audio/generate_edge_tts.py` to an authorized commercial speech API (e.g., Azure AI Speech).

---

## 3. Future Cloudinary / CDN Media Migration (Optional)

All audio, photography, 3D models, and panoramas resolve through `src/services/mediaResolver.ts` (`resolveAudioUrl` / `resolveMediaUrl`). Every record in `public/audio/manifest.json` already contains both `localPath` and `remoteUrl: null`. When ready to host large audio/media externally, upload `public/audio/` to Cloudinary or another CDN, populate `remoteUrl` in `public/audio/manifest.json`, and keep local files as fallback.

---

## 4. Adding Additional Licensed 3D Temple Laser Scans (Optional)

High-resolution architectural laser scans of Angkorian monuments (e.g., **Angkor Wat Western Causeway** and **Banteay Kdei** on [OpenHeritage3D](https://openheritage3d.org/) by CyArk under CC BY-NC-SA, and downloadable CC-BY models on [Sketchfab](https://sketchfab.com/)) require a free user account login to download, so they could not be fetched automatically without authentication.

To add a downloaded `.glb` scan with zero code changes:
1. Convert/compress to `.glb` (ideally < 5 MB using `gltf-transform` or Blender) and place in `public/models/<model-id>.glb`.
2. Add its entry (provenance, license, camera `viewpoints`, and `annotations`) to `public/models/manifest.json`.
3. Set `modelId: '<model-id>'` on the matching landmark in `src/data/landmarks-temples.ts` and re-run `pnpm validate:data`.

---

## 5. Adding Verified Photography for Remaining Regional Landmarks (Optional)

All 25 provinces (`25/25`) and the majority of landmarks have verified open-licensed Wikimedia Commons photography (`public/images/`). Any regional landmark without a verified open-licensed Wikimedia Commons match displays an honest empty-photo notice. You can contribute CC-licensed photos to Wikimedia Commons and re-run `node scripts/optimize-images/fetch-photos.mjs`.

---

## 6. Commercial / High-Traffic Map Tile Upgrades (Optional)

OpenFreeMap, CARTO, Esri World Imagery, and AWS Terrarium are free for portfolio and educational usage with attribution. For high-traffic commercial deployments, register for a custom vector/satellite provider key (e.g., MapTiler or Stadia Maps) and configure `.env.local` using `.env.example`.

---

## 7. Optional Gemini AI Cultural Guide (Future Phase)

Not enabled in the core build to avoid exposing API keys or introducing unnecessary backend infrastructure. If desired later, deploy a thin Vercel Serverless Function using `@google/genai` grounded strictly on `src/data/` JSON exports while keeping all authoritative historical records immutable.
