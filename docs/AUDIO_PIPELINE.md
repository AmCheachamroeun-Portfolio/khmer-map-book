# Khmer Map Book — Neural Audio Generation & Media Resolution Guide

Last updated: **2026-12-08**

## 1. Overview

Khmer Map Book prioritizes **prerecorded local neural MP3 narration and chaptered audiobooks** stored under `public/audio/` and indexed in `public/audio/manifest.json`, with Browser Web Speech Synthesis serving only as an honest fallback when a prerecorded file is unavailable (and never silently substituting English for Khmer).

## 2. Verified Audio Inventory (Measured from Disk)

Verified via `.venv-tts/bin/python scripts/generate-audio/generate_edge_tts.py --verify-manifest`:

| Segment | Files | Real Duration | Disk Size |
| --- | ---: | ---: | ---: |
| **Narration — Khmer (`km`)** (national, 25 provinces, temples, landmarks, geography, history, figures, culture, stories, **3 Digital Books** incl. Angkor Wat 7:34, Prehistoric Cambodia 7:21, Khmer Writing 1:56) | **135** | **69.28 min** | — |
| **Narration — English (`en`)** (**16/16 Digital Books** = 94.82 min + 11 flagship atlas articles) | **27** | **101.82 min** | — |
| **Subtotal: Narration (excluding pronunciation)** | **162** | **171.11 min** | **58.78 MB** |
| **Khmer Pronunciation Clips (`pronunciation`)** | **74** | **2.69 min** | **0.94 MB** |
| **GRAND TOTAL (Verified Manifest)** | **236** | **173.79 min (173.8 min)** | **59.72 MB** |

### Digital Library Audiobooks Breakdown

- **English Chaptered Audiobooks (`public/audio/en/books/`):** **16 / 16 books complete** (`94.82 min`, `32.56 MB`), including *Angkor Wat* (`10:07`, 5 chapters), *The Khmer Empire* (`10:34`, 4 chapters), *Prehistoric Cambodia* (`8:28`, 3 chapters), *Great Temples Beyond Angkor Wat* (`7:04`, 3 chapters), *Independence and Modern Cambodia* (`7:00`, 3 chapters), and *25 Provinces & Capital* (`6:56`, 3 chapters).
- **Khmer Chaptered Audiobooks (`public/audio/km/books/`):** **3 / 16 books complete** (`16.86 min`, `5.79 MB`):
  1. *Angkor Wat: Cosmology, Engineering, Bas-Reliefs & Living Heritage* (`7:34`, 5 chapters, `2,662 KB`)
  2. *Prehistoric Cambodia: From Laang Spean to the Iron Age* (`7:21`, 3 chapters, `2,584 KB`)
  3. *Khmer Language, Writing History & Ancient Inscriptions* (`1:56`, 1 chapter, `678 KB`)
- **Remaining 13 Khmer Audiobooks:** Cataloged and ready in `scripts/generate-audio/narration-catalog.json`; can be synthesized incrementally on demand using the resumable command below.

## 3. Verified Voices (Microsoft Edge TTS)

Verified live via `.venv-tts/bin/edge-tts --list-voices`:

| Language | Role | Voice ID | Default |
| --- | --- | --- | --- |
| Khmer (`km-KH`) | Female narrator | `km-KH-SreymomNeural` | **Yes (default KM)** |
| Khmer (`km-KH`) | Male narrator | `km-KH-PisethNeural` | Alternate KM |
| English (`en-US`) | Female narrator | `en-US-AriaNeural` | **Yes (default EN)** |
| English (`en-US`) | Male narrator | `en-US-AndrewNeural` | Alternate EN |

## 4. Isolated Python Setup & Chunked Audiobook Synthesis

```bash
python3 -m venv .venv-tts
.venv-tts/bin/pip install -r scripts/generate-audio/requirements-tts.txt
```

Requires `ffmpeg` to:
1. Concatenate long chapter segments cleanly after language-aware sentence chunking (`260` characters per chunk for Khmer `km-KH-*` voices and `550` characters for English `en-US-*` voices, preventing Edge TTS WebSocket `close code 1006` drops on long chapters).
2. Compress narration to clean mono 24 kHz 48 kbps MP3s and record exact chapter `startSec` / `endSec` timestamps in `public/audio/manifest.json`.
3. Persist manifest updates progressively after every completed asset so interrupted batches resume cleanly via SHA-256 content checksums.

## 5. Generating & Verifying Audio

```bash
# 1. Export latest TypeScript narration catalog (752 bilingual, book & pronunciation entries)
npx tsx --tsconfig tsconfig.app.json scripts/generate-audio/export-narration-catalog.ts

# 2. Dry-run preview (no network requests)
.venv-tts/bin/python scripts/generate-audio/generate_edge_tts.py --lang km --category books --dry-run

# 3. Generate remaining Khmer chaptered audiobooks (resumable, polite sequential rate)
.venv-tts/bin/python -u scripts/generate-audio/generate_edge_tts.py \
  --lang km --category books --chapters --retries 5 --concurrency 1

# 4. Generate all English chaptered audiobooks
.venv-tts/bin/python -u scripts/generate-audio/generate_edge_tts.py \
  --lang en --category books --chapters --concurrency 2

# 5. Generate a single book or article with chapter timestamps
.venv-tts/bin/python -u scripts/generate-audio/generate_edge_tts.py \
  --article book:book-angkor-wat --lang km --chapters --retries 5

# 6. Verify manifest integrity, disk files, formats, and checksums
.venv-tts/bin/python scripts/generate-audio/generate_edge_tts.py --verify-manifest
```

## 6. Folder Layout & Git Policy

```text
public/audio/
  km/
    books/
    national/
    provinces/
    temples/
    landmarks/
    geography/
    history/
    historical-figures/
    culture/
    story-maps/
    pronunciation/
  en/
    books/
    national/
    provinces/
    temples/
    ...
  manifest.json
```

Large generated `.mp3` binaries are ignored in `.gitignore` (`public/audio/**/*.mp3`) while `public/audio/manifest.json`, `scripts/generate-audio/export-narration-catalog.ts`, `scripts/generate-audio/generate_edge_tts.py`, and `scripts/generate-audio/requirements-tts.txt` remain tracked in Git for full reproducibility.

## 7. Usage, Redistribution & Native Review Limitations

- **Provider Terms:** Python `edge-tts` is an unofficial client for Microsoft Edge's online read-aloud service. Every generated record is tagged `distributionRightsStatus: "dev-evaluation-only-review-before-redistribution"`. Review applicable Microsoft usage and redistribution terms — or switch the interchangeable provider layer to an authorized commercial speech API (e.g., Azure AI Speech) — before large-scale public redistribution.
- **Rate-Limiting Behavior:** Microsoft's `km-KH-SreymomNeural` endpoint can intermittently close connections (`close code 1006`) during long Khmer sessions; `generate_edge_tts.py` mitigates this with `260`-char Khmer chunking, automatic retries with backoff, and progressive per-asset manifest saving.
- **Native Khmer Pronunciation Review:** All Khmer neural MP3s and pronunciation clips are marked `pronunciationReviewStatus: "pending-native-review"` until reviewed by a native Khmer linguist/editor (especially Sanskrit/Pali-derived temple names and historical royal titles).

## 8. Future Cloudinary / CDN Migration Path

All media URLs (audio, photos, models, panoramas) resolve through `src/services/mediaResolver.ts` (`resolveAudioUrl` / `resolveMediaUrl`). Every manifest entry carries both `localPath` and `remoteUrl: null`. Migrating media to Cloudinary or another CDN later requires only populating `remoteUrl` in the manifest and toggling the resolver mode — zero component or article rewrites required.

## Production playback

The production build contains the audio manifest. Local Edge TTS evaluation MP3s are excluded from the build. A recording is offered in production when the manifest provides an HTTPS remote URL and the recording is outside the development-only restriction. When a file is missing or unplayable, narration can use a browser voice for the selected language. Khmer narration requires a Khmer system voice. Audiobook cards can speak the book summary, and the reader can speak the chapter text. Eligible recordings can be saved for offline playback when the host supports a readable CORS response with an audio content type.
