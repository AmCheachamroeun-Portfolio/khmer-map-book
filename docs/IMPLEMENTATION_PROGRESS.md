# Khmer Map Book — Persistent Implementation Progress

Last updated: **2026-12-08**  
Baseline commit: `ed1412e` (`main`)

## Stage Summary

| Stage | Scope | Status | Verified Output |
| --- | --- | --- | --- |
| **Stage 1** | Khmer Neural Audio (Edge TTS, local MP3s, manifest v2, global player, chapters, pronunciation, `/listen`) | **Completed** | **217 verified MP3s** (`206` KM incl. `74` pronunciation clips + `3` Piseth male samples, `11` EN; `62.1 min`, `21.38 MB`), 0 manifest errors, `mediaResolver.ts`, `PronunciationButton.tsx`, `AudioEncyclopediaPage.tsx` |
| **Stage 2** | Custom Cartographic Icon System, LOD, Heritage Map, Split Map Comparison | **Completed** | 13 signature architectural silhouettes (`angkor-wat`, `bayon`, `ta-prohm`, `banteay-srei`, `preah-vihear-temple`, `koh-ker`, `sambor-prei-kuk`, `banteay-chhmar`, `royal-palace`, `independence-monument`, `national-museum-of-cambodia`, `oudong`, `wat-phnom`) + full category icon family + Canvas2D numbered cluster badges + Heritage styling + `MapCompareView.tsx` |
| **Stage 3** | Geographic Completeness, Hydrology Reversal, Wildlife, Forest, Climate, Agriculture, Transport + Tboung Khmum photo fix | **Completed** | `environment-wildlife-atlas.ts` (10 IUCN wildlife species, 5 FAO/MoE forest benchmarks, 3 climate seasons, 6 crops, 7 transport corridors), Tonle Sap Wet/Dry educational visualizer, replaced Tboung Khmum cover with verified Wikimedia Kizuna Bridge/Tonle Bet landscape |
| **Stage 4** | Temple Complex Explorer, Architecture Evolution, Historical Archive, Festivals, Cuisine | **Completed** | `temple-complexes.ts` & `TempleComplexExplorer.tsx` (Angkor Wat, Bayon, Preah Vihear, Koh Ker), `heritage-expansion.ts` (6 architectural styles, 6 archival/epigraphic docs with zoom viewer, 5 solar/lunar festivals, 6 culinary profiles) |
| **Stage 5** | Virtual Cambodia Journeys & Digital Heritage Museum UX fixes | **Completed** | `virtual-journeys.ts` & `VirtualJourneyPanel.tsx` (4 journeys / 17 chapters at `/journeys`), Museum lang/theme/narration/3D-scan-plate & non-cropped framing fixes |
| **Stage 6** | 25-Province GeoJSON Puzzle, Timeline Challenge, Bilingual Flashcards, Learning Progress, Daily Discovery, Print Fact Sheets | **Completed** | `CambodiaProvincePuzzle.tsx`, `TimelineChallenge.tsx`, `BilingualFlashcards.tsx`, `LearnHubPanel.tsx` (`/quiz`, `/learn`), `DailyDiscoveryCard.tsx`, `@media print` fact-sheet layout |
| **Stage 7** | Personal Exploration: Visited Places, Exploration Progress, Travel Journal, Personal Map Markers, Enhanced Backup | **Completed** | `PersonalExplorationTabs.tsx` wired in `CollectionsPanel.tsx`, one-click Visited toggles in Province/Landmark panels, distinct `personal-markers` map layer in `CambodiaMap.tsx`, backward-compatible storage & JSON backup |
| **Stage 8** | Bilingual Search Expansion, UI/Khmer/Mobile Polish, Live Browser Inspection, Full Build/Tests/Lint/Docs | **Completed** | `pnpm validate:data`, `pnpm test` (19/19), `pnpm typecheck`, `pnpm lint` (0 errors, 0 warnings), `pnpm build`, live browser audit (0 errors) |
