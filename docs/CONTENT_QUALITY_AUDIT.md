# Khmer Map Book — Content Quality Audit & Research Inventory

Audit date: **2026-12-08**  
Baseline commit: `9391382` (`main`)

---

## 1. Before vs. After Expansion Summary

Measured programmatically via `scripts/validate-data/audit-content.ts` and `scripts/generate-audio/generate_edge_tts.py --verify-manifest`:

| Metric | Before (Baseline `9391382`) | After (Current Working Tree) | Delta |
| --- | ---: | ---: | ---: |
| Total Educational Articles / Entries | 322 | **406** | **+84 (+26.1%)** |
| Total English Words | 23,120 (~116 min) | **40,499 (~202 min)** | **+17,379 (+75.2%)** |
| Total Khmer Characters | 94,874 | **176,843** | **+81,969 (+86.4%)** |
| Multi-Chapter Bilingual Digital Books | 0 | **16 books (37 chapters)** | **+16 books** |
| Full Articles (250–999 EN words) | 0 | **13** | **+13** |
| Deep Monographs (1,000+ EN words) | 0 | **3** (max 1,532w) | **+3** |
| Historical Events Encyclopedia | 0 | **39 events** (71,000 BP–2025) | **+39** |
| Ancient Khmer Inscriptions (CIK/IMA) | 0 | **12 steles** | **+12** |
| Historical Knowledge Graph | 0 | **29 nodes · 21 evidence edges** | **+50** |
| Interactive Temple Complex Explorers | 4 | **8** | **+4** |
| Historical Figures Biographies | 18 | **24** | **+6** |
| Bilingual Glossary Terms | 33 | **44** | **+11** |
| Quiz Questions | 48 | **60** | **+12** |
| Guided Learning Paths | 0 | **8 structured paths** | **+8** |
| Verified Authoritative Sources | 19 | **36** | **+17** |
| Verified Local MP3 Audio Files | 217 (62.1 min, 21.38 MB) | **236 (173.8 min, 59.72 MB)** | **+19 audiobooks (+111.7 min)** |

---

## 2. Detailed Category Breakdown (After Expansion)

| Category | Articles | Avg EN Words | Min EN | Max EN | Total EN Words | Total KM Chars | KM Audio |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Digital Books (NEW)** | **16** | **884** | **330** | **1,532** | **14,136** | **66,091** | **3 KM + 16 EN** |
| **Historical Events (NEW)** | **39** | **52** | **37** | **67** | **2,044** | **10,314** | 0 |
| **Ancient Inscriptions (NEW)** | **12** | **49** | **41** | **61** | **590** | **3,075** | 0 |
| National overview | 1 | 62 | 62 | 62 | 62 | 306 | 1 |
| Provinces | 25 | 172 | 135 | 232 | 4,294 | 17,839 | 25 |
| Temples | 59 | 115 | 71 | 187 | 6,781 | 27,721 | 10 |
| Non-temple landmarks | 58 | 67 | 49 | 90 | 3,859 | 15,722 | 15 |
| Historical periods | 7 | 75 | 68 | 89 | 522 | 2,435 | 7 |
| Historical figures | 24 | 59 | 50 | 75 | 1,407 | 5,404 | 19 |
| Ancient capitals | 10 | 34 | 29 | 46 | 340 | 1,320 | 10 |
| Physical geography | 24 | 43 | 24 | 65 | 1,026 | 4,533 | 24 |
| Cultural articles | 10 | 65 | 47 | 72 | 646 | 2,337 | 10 |
| UNESCO entries | 18 | 15 | 10 | 34 | 278 | 1,368 | 0 |
| Wildlife species | 10 | 41 | 34 | 49 | 410 | 2,130 | 0 |
| Museum artifacts | 9 | 42 | 27 | 55 | 379 | 1,560 | 0 |
| Story maps | 9 | 142 | 92 | 231 | 1,282 | 4,695 | 9 |
| Guided tours | 8 | 77 | 59 | 103 | 618 | 2,756 | 0 |
| Historical archive | 6 | 22 | 17 | 27 | 134 | 497 | 0 |
| Architectural styles | 6 | 28 | 24 | 29 | 165 | 771 | 0 |
| Cultural festivals | 5 | 43 | 29 | 52 | 213 | 777 | 0 |
| Culinary dishes | 6 | 43 | 38 | 50 | 260 | 921 | 0 |
| Glossary terms | 44 | 24 | 17 | 37 | 1,053 | 4,271 | 0 |
| **TOTAL (After Expansion)** | **406** | **100** | **10** | **1,532** | **40,499** | **176,843** | **236 MP3s total*** |

*\*Total verified audio manifest across all categories: 162 article/book narrations (135 KM = 69.28 min, 27 EN = 101.82 min; 171.11 min narration total) + 74 Khmer pronunciation clips (2.69 min, 0.94 MB) = 236 MP3s (173.8 min, 59.72 MB).*

---

## 3. Baseline Deficiencies Resolved vs. Still Open

### Resolved in This Phase
1. **Substantial Long-Form Bilingual Reading Added:** Created 16 original, evidence-classified Digital Books (Books I–VII Cambodian History, Flagship Angkor Wat Monograph, Everyday Life in Angkor, Ancient Khmer Engineering, Great Temples Beyond Angkor Wat, Mythology & Legends, Khmer Writing & Epigraphy, Cambodian Culture/Arts/Literature, Physical Geography & Communities, and 25 Provincial Histories) with matching English and Khmer chapters.
2. **Evidence & Citation Architecture:** Every book section carries explicit `evidenceLevel` tags (`established-evidence`, `archaeological-interpretation`, `scholarly-debate`, `approximate-date`, `traditional-legend`, `religious-narrative`), inline citations linking to 36 verified sources, and transparent `translationReviewStatus: "native-khmer-review-needed"` badges.
3. **Dedicated Digital Library & Book Reader:** Built `/library` and `/library/:bookId/:chapterId` with Light/Sepia/Dark themes, font/width controls, full-screen reading, search-in-book, glossary popovers, map focus deep-links, read-while-listening audio sync, and local bookmarks/highlights/notes.
4. **Long-Form Chaptered Audiobooks:** Generated real 48 kbps mono chapter-indexed MP3s for all 16 English books (`94.82 min`) plus 3 Khmer books (`16.86 min`, including flagship Angkor Wat at `7:34`), nearly tripling total verified audio duration (`62.1 → 173.8 min`).
5. **Interactive Historical Tools:** Delivered Historical Time Machine (`/timeline`, 39 events), Interactive Historical Relationship Graph (29 nodes / 21 edges), Ancient Inscriptions Explorer (12 CIK/IMA steles), Research Source Explorer (36 filterable sources), 8 Temple Complex Explorers, and 8 Guided Learning Paths.
6. **Map Clustering & Label Readability:** Eliminated signature-landmark double-counting in cluster badges, enabled cluster/marker collision avoidance against province labels, ensured `ត្បូងឃ្មុំ` renders unobstructed at default zoom, and added Landmark Display Modes + Cartographic Legend.

### Remaining Editorial & Coverage Opportunities
- **Remaining 13 Khmer Book Audio Files:** Generate incrementally via `generate_edge_tts.py --lang km --category books --chapters --retries 5 --concurrency 1`.
- **Native Khmer Linguistic Review:** All newly authored Khmer chapters and neural audio are transparently flagged as pending native Cambodian historian/linguist review.
- **Map Preview Entries (`<80w`):** Small geographic records (e.g., individual UNESCO list items, glossary definitions, archival captions) intentionally remain concise Level 1 overviews; deeper essays live in the 16 Digital Library Books.

---

## 4. Authoritative Research Sources Verified (36 Total in `src/data/sources.ts`)

- **Cambodian Institutions:** APSARA National Authority (`apsaraauthority.gov.kh`), National Institute of Statistics (`nis.gov.kh`), NCDD Gazetteer (`db.ncdd.gov.kh`), Ministry of Environment (`moe.gov.kh`), National Museum of Cambodia (`cambodiamuseum.info`), Center for Khmer Studies (`khmerstudies.org`), Yosothor Foundation (`yosothor.org`), Bophana Audiovisual Resource Center (`bophana.org`), Documentation Center of Cambodia (`dccam.org`), Extraordinary Chambers in the Courts of Cambodia (`eccc.gov.kh`).
- **International & Academic:** UNESCO World Heritage Centre (`whc.unesco.org`), UNESCO Intangible Cultural Heritage (`ich.unesco.org`), École française d'Extrême-Orient (`efeo.fr`), Corpus of Khmer Inscriptions (`cik.efeo.fr`), Angkor Database (`angkordatabase.asia`), Persée (`persee.fr`), Franco-Cambodian Prehistoric Mission (Laang Spean: Mourer, Heng Sophady, Hubert Forestier), Lower Mekong Archaeological Project (Angkor Borei: Miriam Stark, Chuch Phoeurn), Greater Angkor Project & CALI LiDAR (Damian Evans, Roland Fletcher), Waseda University Sandstone Quarry & Canal Study (Etsuo Uchida, Ichita Shimoda), Zhou Daguan (*A Record of Cambodia*, tr. Peter Harris, 2007), David Chandler (*A History of Cambodia*), Michael Vickery (*Cambodia After Angkor*).
- **Geographic & Environmental:** Mekong River Commission (`mrcmekong.org`), Open Development Cambodia (`opendevelopmentcambodia.net`), geoBoundaries (`geoboundaries.org`), FAO (`fao.org`), IUCN Red List (`iucnredlist.org`), World Bank (`data.worldbank.org`).
