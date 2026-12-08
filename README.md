# Khmer Map Book — សៀវភៅផែនទីខ្មែរ

**Every Place. Every Story.**

Khmer Map Book is a frontend-first, bilingual (English & Khmer) Cambodian digital atlas, historical encyclopedia, Khmer Digital Library, chaptered Audiobook Library, digital heritage museum, and interactive educational platform for the Kingdom of Cambodia.

---

## Five Major Experiences

1. **Interactive Atlas (`/`, `/geography`, `/layers`, `/compare`, `/journeys`):**
   - **MapLibre GL JS 3D Atlas & Custom Cartographic Icons:** 13 original architectural silhouettes (Angkor Wat, Bayon, Ta Prohm, Banteay Srei, Preah Vihear, Koh Ker, Sambor Prei Kuk, Banteay Chhmar, Royal Palace, Independence Monument, National Museum, Oudong, Wat Phnom), cohesive geographic icons, collision-safe Canvas2D cluster badges (tier-1 signature monuments separated from clustered POIs so badges never double-count or cover province labels), Landmark Display Modes (`All`, `Essential`, `Heritage`, `Nature`, `Historical`), Cartographic Legend, Heritage Map styling, and synchronized Split-Screen Map Comparison.
   - **Browser-Shaped Khmer Labels:** HarfBuzz/Canvas 2D sprite renderer (`Noto Sans Khmer` + `Inter` at `2×` pixelRatio) supporting live `EN` / `ខ្មែរ` / `EN+ខ្មែរ` switching without broken Khmer subscripts, including unobstructed display of all 25 provinces (`ត្បូងឃ្មុំ` visible at default zoom).
   - **Complete Geographic & Environmental Coverage:** **25 provincial-level divisions**, **209 official ADM2 units**, **29 ADM3 communes**, **14 ADM4 villages**, **117 landmarks (59 temples)**, **24 physical geography features** (with Tonle Sap Wet/Dry seasonal reversal visualizer), **10 IUCN wildlife species**, FAO/MoE forest benchmarks, climate seasons, agriculture, and transport corridors.

2. **Khmer Digital Library & Historical Research (`/library`, `/library/:bookId/:chapterId`, `/timeline`):**
   - **16 Original Bilingual Digital Books (37 chapters; 14,136 EN words & 66,091 KM chars):** History Books I–VII (Prehistoric Cambodia, Funan, Chenla, Khmer Empire, Post-Angkor, French Protectorate, Modern Cambodia), Flagship Angkor Wat Monograph, Everyday Life in Angkor (Zhou Daguan), Ancient Khmer Engineering, Great Temples Beyond Angkor Wat, Mythology & Legends, Khmer Writing & Epigraphy, Cambodian Culture/Arts/Literature, Physical Geography & Communities, and 25 Provincial Histories.
   - **Premium Book Reader:** Font size (`A-` to `A++`), reading width, **Auto / Light / Sepia / Dark** themes, full-screen reading, search-in-book, evidence classification badges (`Established Evidence`, `Archaeological Interpretation`, `Scholarly Debate`, `Traditional Legend`), inline citations to **36 verified authoritative sources**, expandable glossary terms, map focus deep-links, read-while-listening audio sync, and local bookmarks, highlights, personal notes, and reading progress.
   - **Advanced Historical Exploration:** **Historical Time Machine** (`/timeline` with scrubber slider, Play/Pause, camera fly-to, and **39 Historical Events** from 71,000 BP to 2025), **Interactive Historical Relationship Graph** (29 nodes, 21 evidence-backed edges), **Ancient Khmer Inscriptions Explorer** (12 CIK/EFEO & IMA steles including `K.557/600`, `K.235`, `IMA 38`), **Research Source Explorer** (36 filterable sources), and **8 Interactive Temple Complex Explorers** (Angkor Wat, Bayon, Preah Vihear, Koh Ker, Ta Prohm, Banteay Srei, Sambor Prei Kuk, Preah Khan).

3. **Khmer Audiobook Library & Neural Audio Guide (`/listen`):**
   - **236 Verified Local Neural MP3s (173.8 minutes, 59.72 MB):** **162 narrations** (`171.11 min` — including **all 16 English chaptered audiobooks** `94.82 min` + **3 Khmer chaptered audiobooks** `16.86 min` including flagship Angkor Wat `7:34`, Prehistoric Cambodia `7:21`, and Khmer Writing `1:56` + 143 regional/temple/history/figure narrations) and **74 Khmer pronunciation clips** (`2.69 min`).
   - Built-in **Sleep Timer** (`Off`, `15m`, `30m`, `45m`, `60m`), chapter navigation, speed control (`0.75×–1.5×`), Read-While-Listening sync, Media Session API controls, offline Cache API downloads, and centralized URL resolution (`src/services/mediaResolver.ts`).

4. **Digital Heritage Museum & Glossary (`/museum`, `/glossary`):**
   - Curated artifact gallery (9 artifacts) featuring an interactive Three.js CC0 3D Khmer bronze Garuda scan, 360° Central Market panorama, 6 zoomable archival plates, 6 architectural evolution styles, UNESCO World Heritage & Intangible Cultural Heritage explorers, and a **44-term bilingual Glossary**.

5. **Interactive Learning Center & Personal Exploration (`/learn`, `/quiz`, `/collections`):**
   - **8 Guided Learning Paths** with local step completion tracking, **60 Discovery Quiz questions**, **25-Province Verified GeoJSON Boundary Puzzle**, **Historical Timeline Challenge**, **Bilingual Flashcards**, **4 Narrated 3D Virtual Journeys**, **9 Story Maps**, **8 Guided Tours**, Visited Places (`X / 25`), Travel Journal, Personal Map Markers, and portable JSON backup/import.

---

## Quick Start

```bash
# 1. Install Node dependencies
pnpm install

# 2. Start local development server
pnpm dev

# 3. Validate schemas, Khmer Unicode NFC, GeoJSON, digital books, graph & update coverage reports
pnpm validate:data

# 4. Run unit and component tests (25 tests across 4 suites)
pnpm test

# 5. Typecheck, lint, and build for production
pnpm typecheck
pnpm lint
pnpm build
```

### Regenerating or Expanding Local Khmer/English Neural Audio (Optional)

```bash
python3 -m venv .venv-tts
.venv-tts/bin/pip install -r scripts/generate-audio/requirements-tts.txt
npx tsx --tsconfig tsconfig.app.json scripts/generate-audio/export-narration-catalog.ts
.venv-tts/bin/python -u scripts/generate-audio/generate_edge_tts.py --lang km --category books --chapters --retries 5 --concurrency 1
.venv-tts/bin/python scripts/generate-audio/generate_edge_tts.py --verify-manifest
```

No backend server, hosted database, authentication, or paid API keys are required.

---

## Documentation

- [Content Quality Audit & Research Inventory](docs/CONTENT_QUALITY_AUDIT.md)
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
