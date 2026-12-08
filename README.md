# Khmer Map Book — សៀវភៅផែនទីខ្មែរ

**Every Place. Every Story.**

Khmer Map Book is a frontend-first interactive 3D digital atlas, geographic encyclopedia, Cambodian historical & cultural archive, digital heritage museum, bilingual neural audio guide, and interactive educational platform for the Kingdom of Cambodia.

---

## Key Capabilities

- **Map-First Interactive Atlas, Custom Architectural Icons & Heritage Map (MapLibre GL JS):**
  - **Custom Cartographic Icon System:** Original architectural silhouettes for 13 flagship Cambodian monuments (Angkor Wat 5-tower quincunx, Bayon face-towers, Koh Ker 7-tier pyramid, Royal Palace spires, Independence Monument lotus form, Preah Vihear cliff sanctuary, Ta Prohm, Banteay Srei, Sambor Prei Kuk, Banteay Chhmar, National Museum, Oudong, Wat Phnom), cohesive geographic category icons, zoom-dependent level-of-detail hierarchy, photo-rich hover previews, and Canvas2D numbered cluster badges.
  - **Browser-Shaped Khmer Labels:** HarfBuzz/Canvas 2D sprite renderer (`Noto Sans Khmer` + `Inter` at `2×` pixelRatio) supporting live `EN` / `ខ្មែរ` / `EN+ខ្មែរ` switching without broken subscripts.
  - **Dedicated Heritage Map & Split-Screen Map Comparison:** Warm sandstone-parchment Cultural Heritage style plus synchronized side-by-side draggable split comparison (e.g., Satellite vs Heritage Atlas, Terrain vs Administrative).
- **Real Khmer & English Neural Audio Guide (`/listen`):**
  - Development-time Microsoft Edge TTS pipeline (`scripts/generate-audio/generate_edge_tts.py`) generating local 48 kbps mono MP3s via `km-KH-SreymomNeural` (default Khmer female), `km-KH-PisethNeural` (Khmer male), and `en-US-AriaNeural` (English).
  - Currently ships with **217 verified local MP3 files** (**62.1 minutes**, **21.38 MB**: 132 Khmer article narrations, 74 Khmer geographic/historical pronunciation clips, and 11 English flagship narrations) indexed in `public/audio/manifest.json` with chapter timestamps, SHA-256 checksums, centralized URL resolution (`src/services/mediaResolver.ts`), Media Session API controls, resume positions, offline audio caching, and inline `<PronunciationButton />` triggers.
- **Administrative, Physical, Wildlife & Thematic Geography (`/geography`, `/layers`):**
  - Complete ADM0–ADM4 naming registry: **25 provincial-level divisions**, **209 official ADM2 units** (197 geoBoundaries 2014 polygons + 12 documented post-2014 additions without fabricated polygons), **29 curated ADM3 communes/sangkats**, and **14 ADM4 village points**.
  - **24 Physical Geography features** with an interactive Tonle Sap Wet/Dry seasonal reversal educational visualizer, real AWS Terrarium 3D terrain & elevation profiling, **10 IUCN-verified Cambodian Wildlife species** (conservation-safe broad regional distribution), **FAO/MoE Forest Cover benchmarks (1990–2020)**, **3 Monsoon/Dry Climate seasons**, **6 Agricultural GI/crop profiles**, and **7 Transportation corridors**.
- **Cambodian History, Temple Complex Explorers, Archive, Culture & Museum (`/history`, `/museum`):**
  - **7 Historical Periods**, **18 Historical Figures**, **10 Ancient Capitals**, **4 Interactive Temple Complex Plan Explorers** (Angkor Wat, Bayon, Preah Vihear, Koh Ker), **6 Khmer Architectural Evolution styles**, **6 Zoomable Historical Archive plates & epigraphic records (1866–1900 & Old Khmer steles)**, **5 Solar/Lunar Cultural Festivals**, **6 Cambodian Culinary Heritage profiles**, **10 Cultural Articles**, verified **UNESCO Heritage Explorer** (5 World Heritage + 7 Intangible + 6 Tentative), and the **Digital Heritage Museum** (9 artifacts + Three.js CC0 3D bronze Garuda scan + 360° Central Market panorama).
- **Virtual Cambodia Journeys, Interactive Education & Personal Exploration (`/journeys`, `/quiz`, `/collections`):**
  - **4 Narrated 3D Virtual Cambodia Journeys (17 chapters)**, **9 Story Maps (36 chapters)**, **8 Guided Tours (37 stops)**, and a deterministic **Daily Discovery** card.
  - **Learn Hub (`/quiz`, `/learn`):** **48 Discovery Quiz questions**, **25-Province Verified GeoJSON Boundary Puzzle**, **Historical Timeline Chronology Challenge**, **Bilingual Flashcards**, local **Learning Progress**, and **Print-Friendly Fact Sheets** (`@media print`).
  - **Personal Exploration (`/collections`):** Local-first Favorites, Custom Collections, **Visited Places** (`X / 25` distinct from digitally explored), **Personal Travel Journal**, **Personal Map Markers** rendered distinctly on the map, Exploration Route Planner, offline Cache API storage, and portable JSON backup export/import.

---

## Quick Start

```bash
# 1. Install Node dependencies
pnpm install

# 2. Start local development server
pnpm dev

# 3. Validate schemas, Khmer Unicode NFC, GeoJSON, audio manifest & update coverage reports
pnpm validate:data

# 4. Run unit and component tests
pnpm test

# 5. Typecheck, lint, and build for production
pnpm typecheck
pnpm lint
pnpm build
```

### Regenerating Local Khmer/English Neural Audio (Optional)

```bash
python3 -m venv .venv-tts
.venv-tts/bin/pip install -r scripts/generate-audio/requirements-tts.txt
npx tsx --tsconfig tsconfig.app.json scripts/generate-audio/export-narration-catalog.ts
.venv-tts/bin/python scripts/generate-audio/generate_edge_tts.py --lang km --category national,provinces,pronunciation --chapters
.venv-tts/bin/python scripts/generate-audio/generate_edge_tts.py --verify-manifest
```

No backend server, hosted database, authentication, or paid API keys are required.

---

## Documentation

- [Neural Audio Pipeline & Media Resolution Guide](docs/AUDIO_PIPELINE.md)
- [Persistent Implementation Progress](docs/IMPLEMENTATION_PROGRESS.md)
- [Content Coverage & Geographic Validation Report](docs/CONTENT_COVERAGE_REPORT.md) ([JSON](docs/CONTENT_COVERAGE_REPORT.json))
- [Khmer Rendering Investigation & Expansion Notes](docs/KHMER_RENDERING_AND_EXPANSION.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Data Sources](docs/DATA_SOURCES.md)
- [Asset Licenses](docs/ASSET_LICENSES.md)
- [Map Providers](docs/MAP_PROVIDERS.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Performance](docs/PERFORMANCE.md)
- [Manual Tasks](docs/MANUAL_TASKS.md)
