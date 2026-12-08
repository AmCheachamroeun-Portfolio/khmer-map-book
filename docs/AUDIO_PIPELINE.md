# Khmer Map Book — Neural Audio Generation & Media Resolution Guide

## 1. Overview

Khmer Map Book prioritizes **prerecorded local neural MP3 narration** stored under `public/audio/` and indexed in `public/audio/manifest.json`, with Browser Web Speech Synthesis serving only as an honest fallback when a prerecorded file is unavailable (and never silently substituting English for Khmer).

## 2. Verified Voices (Microsoft Edge TTS)

Verified live via `.venv-tts/bin/edge-tts --list-voices`:

| Language | Role | Voice ID | Default |
| --- | --- | --- | --- |
| Khmer (`km-KH`) | Female narrator | `km-KH-SreymomNeural` | **Yes (default KM)** |
| Khmer (`km-KH`) | Male narrator | `km-KH-PisethNeural` | Alternate KM |
| English (`en-US`) | Female narrator | `en-US-AriaNeural` | **Yes (default EN)** |
| English (`en-US`) | Male narrator | `en-US-AndrewNeural` | Alternate EN |

## 3. Isolated Python Setup

```bash
python3 -m venv .venv-tts
.venv-tts/bin/pip install -r scripts/generate-audio/requirements-tts.txt
```

Requires `ffmpeg` (optional but recommended) to compress narration to clean mono 24 kHz 48 kbps MP3s and concatenate multi-chapter audio with exact chapter `startSec`/`endSec` timestamps.

## 4. Generating & Verifying Audio

```bash
# 1. Export latest TypeScript narration catalog (680 bilingual & pronunciation entries)
npx tsx --tsconfig tsconfig.app.json scripts/generate-audio/export-narration-catalog.ts

# 2. Dry-run preview (no network requests)
.venv-tts/bin/python scripts/generate-audio/generate_edge_tts.py --lang km --dry-run

# 3. Generate a single article with chapter timestamps
.venv-tts/bin/python scripts/generate-audio/generate_edge_tts.py \
  --article landmark:angkor-wat --lang km --chapters

# 4. Generate by category (incremental & resumable via SHA-256 checksums)
.venv-tts/bin/python scripts/generate-audio/generate_edge_tts.py \
  --lang km --category national,provinces,pronunciation,geography,history,story-maps --chapters

# 5. Generate with alternate male Khmer voice (Piseth)
.venv-tts/bin/python scripts/generate-audio/generate_edge_tts.py \
  --article country:cambodia,province:siem-reap,landmark:angkor-wat \
  --lang km --voice km-KH-PisethNeural --chapters

# 6. Verify manifest integrity, disk files, formats, and checksums
.venv-tts/bin/python scripts/generate-audio/generate_edge_tts.py --verify-manifest
```

## 5. Folder Layout & Git Policy

```text
public/audio/
  km/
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
    ...
  manifest.json
```

Large generated `.mp3` binaries are ignored in `.gitignore` (`public/audio/**/*.mp3`) while `public/audio/manifest.json`, `scripts/generate-audio/export-narration-catalog.ts`, `scripts/generate-audio/generate_edge_tts.py`, and `scripts/generate-audio/requirements-tts.txt` remain tracked in Git for full reproducibility.

## 6. Usage, Redistribution & Native Review Limitations

- **Provider Terms:** Python `edge-tts` is an unofficial client for Microsoft Edge's online read-aloud service. Every generated record is tagged `distributionRightsStatus: "dev-evaluation-only-review-before-redistribution"`. Review applicable Microsoft usage and redistribution terms — or switch the interchangeable provider layer to an authorized commercial speech API (e.g., Azure AI Speech) — before large-scale public redistribution.
- **Native Khmer Pronunciation Review:** All Khmer neural MP3s and pronunciation clips are marked `pronunciationReviewStatus: "pending-native-review"` until reviewed by a native Khmer linguist/editor (especially Sanskrit/Pali-derived temple names and historical royal titles).

## 7. Future Cloudinary / CDN Migration Path

All media URLs (audio, photos, models, panoramas) resolve through `src/services/mediaResolver.ts` (`resolveAudioUrl` / `resolveMediaUrl`). Every manifest entry already carries both `localPath` and `remoteUrl: null`. Migrating media to Cloudinary or another CDN later requires only populating `remoteUrl` in the manifest and toggling the resolver mode — zero component or article rewrites required.
