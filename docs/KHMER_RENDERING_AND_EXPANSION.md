# Khmer Rendering Root-Cause Investigation & Platform Expansion Notes

## 1. Root Cause of Incorrect Khmer Map Labels

Browser-based visual inspection of the baseline application (`3ac263f`) confirmed two compounding causes behind corrupted Khmer map labels (such as `ត្បូងឃ្មុំ` rendering as `តបូងឃមុំ` and `ព្រៃវែង` rendering as `ពរៃវែង`):

1. **MapLibre GL JS SDF Glyph Rendering Lacks Complex-Script Shaping (HarfBuzz GSUB/GPOS):**
   - MapLibre GL JS renders `symbol` layer text by placing single-codepoint pre-baked signed distance field (SDF) glyphs from PBF font tiles (`https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf`) side-by-side.
   - While MapLibre supports Arabic/Hebrew BiDi via `mapbox-gl-rtl-text`, it does **not** perform OpenType Indic/Khmer complex-script shaping. Consequently, Khmer `coeng` (`U+17D2`) joiners were dropped and subscript consonants rendered as full-size inline base consonants on the baseline, while pre-base and circumfix vowels collided.
2. **OpenFreeMap Vector Basemap Unshaped Khmer & Duplicate Labels:**
   - OpenFreeMap basemap styles (`liberty`, `bright`, `positron`, `dark`, `fiord`) emitted raw OSM `name` / `name:nonlatin` symbol layers containing unshaped Khmer text AND duplicated our custom province/city labels.
3. **Additional Unicode & CSS Findings Fixed:**
   - Kandal Province used `កណ្តាល` (`U+178F`) instead of official `កណ្ដាល` (`U+178A`); updated centrally across GeoJSON, districts, and profiles.
   - Tailwind tracking classes on hero headings applied subtle letter-spacing that separated Khmer syllables in HTML DOM views; fixed with `letter-spacing: 0 !important` for `html[lang='km']` and `.font-khmer`.

## 2. Implemented Map Rendering Solution

- **Browser-Shaped Canvas 2D Sprite Engine (`src/features/map/khmerLabelRenderer.ts`):**
  - Renders all custom map labels (Country, Phnom Penh Capital, 24 Provinces, 209 ADM2 Districts/Municipalities/Khans, Rivers/Lakes/Mountains/Parks/Islands, Ancient Capitals, and Landmarks) through HTML5 Canvas 2D using the browser's native HarfBuzz / CoreText / DirectWrite shaping engine with `Noto Sans Khmer` + `Inter` at `2×` Retina pixel ratio.
  - Registers label textures lazily on demand via `map.on('styleimagemissing', ...)` as GPU-accelerated WebGL MapLibre symbol `icon-image` sprites — preserving native MapLibre collision detection, zoom thresholds, `symbol-sort-key` priority ordering, and smooth 60fps 2D/3D panning without DOM markers.
  - Generous Khmer line-height (`1.85×`) prevents clipping of deep subscript consonants (`្ប`, `្ម`, `្រ`, `្ដ`) and tall superscript vowels/diacritics (`ំ`, `៉`, `៊`, `៍`).
- **Basemap Label Sanitization (`sanitizeBasemapLabels`):**
  - Suppresses OpenFreeMap place/admin/water/mountain/POI symbol layers that duplicate authoritative labels or render unshaped Khmer, and restricts basemap road name fallbacks to Latin-only expressions (`name:en` / `name:latin`).
- **Three Independent Map Label Modes:**
  - `EN` (English), `ខ្មែរ` (Khmer), and `EN+ខ្មែរ` (Bilingual stacked), persisted independently from UI language and switching instantaneously without recreating the MapLibre instance.

## 3. Administrative Dataset Reconciliation (197 vs. 208 / 209 ADM2)

- **Boundary Geometry Dataset:** geoBoundaries KHM ADM0 (2017), ADM1 (2017, 25 polygons), ADM2 (2014 / ODC, **197 polygons**).
- **Administrative Naming Dataset:** MLMUPC / NCDD Gazetteer of Cambodia (October 2023: **208** ADM2 units, 1,652 communes/sangkats, 14,595 villages) plus Royal Government Sub-Decree No. 07 (11 January 2024: Krong Run Ta Aek Techo Sen → **209** ADM2 units).
- **Reconciliation Policy:** All 197 polygon-backed 2014 districts are enriched with verified Khmer names and corrected `municipality`/`khan`/`district` classifications. All 12 post-2014 newly established units (Boeng Keng Kang, Kamboul, Kaoh Rung, Ta Lou Senchey, Borei O'Svay Senchey, Taing Kouk, Bokor, Odongk Maecheay, Sampeou Poun, Akreiy Ksatr, Ou Krieng Saenchey, and Run Ta Aek Techo Sen) are documented with Sub-Decree metadata and `boundaryStatus: 'post-2014-no-polygon'` without fabricating polygon geometries.

## 4. Shared Bilingual Audio Guide Architecture

- Unified Zustand audio controller (`src/stores/useAudioGuideStore.ts`) + persistent mini/expanded player (`src/components/PersistentAudioPlayer.tsx`) + inline controls (`src/components/AudioNarrationBar.tsx`).
- Hybrid engine: prioritizes verified prerecorded static audio files listed in `public/audio/manifest.json` (with real seek/duration controls), falling back to paragraph-chunked browser Web Speech Synthesis (`window.speechSynthesis`).
- Honest Khmer voice handling: never silently substitutes an English voice when `km-KH` voice and prerecorded Khmer audio are unavailable; displays a clear Khmer notice with a one-click English narration option.
- Incremental dev-time audio generation scaffold (`scripts/generate-audio/generate-narration.ts`) with SHA-256 checksums for optional Azure Neural voices (`km-KH-SreymomNeural`, `km-KH-PisethNeural`, `en-US-AriaNeural`). No paid APIs are invoked automatically and no credentials are stored in the repository.

## 5. Remaining Manual / External Asset Dependencies

- **Native Khmer Linguistic Review:** All expanded historical, cultural, and ADM2/ADM3/ADM4 Khmer texts should undergo native Khmer editorial review before claiming full linguistic certification.
- **Post-2014 ADM2 & Complete ADM3/ADM4 GIS Geometries:** Acquiring updated official MLMUPC/NCDD bulk shapefiles/GeoJSON is needed to add true polygons for the 12 post-2014 ADM2 units and full 1,652 commune / 14,595 village datasets.
- **Tboung Khmum Provincial Cover Photo & Additional Photography/3D/Panorama Assets:** Offline sandbox constraints prevented downloading new Wikimedia Commons photography (e.g., replacing Tboung Khmum's voting-poster photo with a verified provincial landscape) or additional licensed 3D/360° assets.
- **Prerecorded Khmer Neural Narration:** Requires explicit provider approval & external `AZURE_SPEECH_KEY` credentials to generate static `.mp3` assets via `scripts/generate-audio/generate-narration.ts`.
