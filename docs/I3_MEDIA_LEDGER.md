# Stage I3 media change ledger

Recorded 2026-12-15 by Claude Code while resuming Codex's unfinished Stage I3 work. Every entry below was staged locally (WebP, max 1,920 px, sharp quality 85) by `tmp/i3-media/prepare.mjs` from an original downloaded by Codex from Wikimedia Commons. **All 17 entries were uploaded to Cloudinary and verified on 2026-12-15** once this session resumed directly on the owner's Mac (the prior Linux sandbox could not reach `api.cloudinary.com`). `pnpm cloudinary:upload` reported 17 uploaded / 0 failures; `pnpm cloudinary:verify -- --check-http` reported 208/208 canonical assets verified, 0 mismatches, 0 HTTP HEAD failures. Previous assets are retained on Cloudinary for rollback and were not deleted.

**Local cleanup (2026-12-15, user-approved):** the 17 local WebPs are no longer in the working tree. They were backed up externally first (`/Users/amcheachamroeun/Backups/khmer-map-book-stage-i3-cleanup-2026-12-15-1340`, SHA-256 verified against the per-entry hashes below and against the live Cloudinary copies) and then removed, following the Stage E precedent in `AGENTS.md` Section 7. All 17 images remain served from Cloudinary in production; restore the local backup only for `VITE_MEDIA_PROVIDER_MODE=local`.

See [CONTENT_AND_NARRATION_RESEARCH.md](CONTENT_AND_NARRATION_RESEARCH.md) for the screening notes and [IMPLEMENTATION_PROGRESS.md](IMPLEMENTATION_PROGRESS.md) for the resume point.

## chau-say-tevoda — Added

- **Subject:** Stone temple buildings at Chau Say Tevoda, Angkor
- **Previous image:** none
- **New image:** `landmarks-chau-say-tevoda-20250721` → `/images/landmarks/chau-say-tevoda/chau-say-tevoda-20250721.webp` (1920x1440, 918,516 bytes, sha256 `c6c3cde503aaea12…`)
- **Capture date:** 2025-07-21 (from the Commons file page; first Commons upload 2025-08-01)
- **Source URL:** https://commons.wikimedia.org/wiki/File:Chao_Say_Tevoda_-_Angkor_Archaeological_Park_2025.jpg
- **Photographer:** Radosław Botev (https://www.forumviatoris.org.pl/)
- **License:** CC BY 3.0 Poland — https://creativecommons.org/licenses/by/3.0/pl/
- **Reason:** New exact-site 2025 photograph; closes a missing-landmark gap (within the 2024–2026 window).
- **Cloudinary public ID:** `khmer-map-book/heritage/temples/kmb-temple-chau-say-tevoda-20250721`
- **Upload / verification:** uploaded and verified 2026-12-15 (`pnpm cloudinary:upload` + `pnpm cloudinary:verify -- --check-http`, 208/208 remote match, 0 mismatches)

## phnom-hanchey — Added

- **Subject:** Wat Hanchey temple complex, Kampong Cham
- **Previous image:** none
- **New image:** `landmarks-phnom-hanchey-20250328` → `/images/landmarks/phnom-hanchey/phnom-hanchey-20250328.webp` (1920x1362, 640,998 bytes, sha256 `47a7d09175f67b0c…`)
- **Capture date:** 2025-03-28 (from the Commons file page; first Commons upload 2025-03-28)
- **Source URL:** https://commons.wikimedia.org/wiki/File:Wat_Hanchey_Foto_1.jpg
- **Photographer:** Gerd Fahrenhorst
- **License:** CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/
- **Reason:** New exact-complex 2025 photograph; geotag 12.1629 N, 105.5282 E. Caption names the complex, not an individual structure.
- **Cloudinary public ID:** `khmer-map-book/heritage/temples/kmb-temple-phnom-hanchey-20250328`
- **Upload / verification:** uploaded and verified 2026-12-15 (`pnpm cloudinary:upload` + `pnpm cloudinary:verify -- --check-http`, 208/208 remote match, 0 mismatches)

## wat-phnom — Replaced

- **Subject:** Worshippers inside Wat Phnom, Phnom Penh
- **Previous image:** `landmarks-wat-phnom-2` (1400x1056, Marcin Konsek, CC BY-SA 4.0, capture undocumented; "Main temple. Wat Langka. Phnom Penh , Cambodia.")
- **New image:** `landmarks-wat-phnom-20250719` → `/images/landmarks/wat-phnom/wat-phnom-20250719.webp` (1920x1424, 601,204 bytes, sha256 `76986f169cbc8991…`)
- **Capture date:** 2025-07-19 (from the Commons file page; first Commons upload 2025-08-01)
- **Source URL:** https://commons.wikimedia.org/wiki/File:Wat_Phnom_(2).jpg
- **Photographer:** Radosław Botev (https://www.forumviatoris.org.pl/)
- **License:** CC BY 3.0 Poland — https://creativecommons.org/licenses/by/3.0/pl/
- **Reason:** Previous file is titled and captioned Wat Langka (a different temple) and dates from 2016; replaced with an exact Wat Phnom interior from 2025.
- **Cloudinary public ID:** `khmer-map-book/heritage/landmarks/kmb-landmark-wat-phnom-20250719`
- **Upload / verification:** uploaded and verified 2026-12-15 (`pnpm cloudinary:upload` + `pnpm cloudinary:verify -- --check-http`, 208/208 remote match, 0 mismatches)

## ta-prohm — Replaced

- **Subject:** Sandstone galleries and fallen stone blocks at Ta Prohm, Angkor
- **Previous image:** `landmarks-ta-prohm-2` (1400x928, GayleKaren, CC BY-SA 3.0, capture undocumented; "Angkor Wat Ta Prohm Temple doorway overgrown with tree roots")
- **New image:** `landmarks-ta-prohm-20240721` → `/images/landmarks/ta-prohm/ta-prohm-20240721.webp` (1920x1280, 815,626 bytes, sha256 `9d519ea0b9e28ed6…`)
- **Capture date:** 2024-07-21 (from the Commons file page; first Commons upload 2026-09-13)
- **Source URL:** https://commons.wikimedia.org/wiki/File:Ta_Prohm_2024.jpg
- **Photographer:** Gzzz
- **License:** CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0/
- **Reason:** Previous undated 1,400 px doorway view; replaced with a 5,568 x 3,712 exact-site 2024 photograph with a documented capture date. Composition checked on the contact sheet.
- **Cloudinary public ID:** `khmer-map-book/heritage/temples/kmb-temple-ta-prohm-20240721`
- **Upload / verification:** uploaded and verified 2026-12-15 (`pnpm cloudinary:upload` + `pnpm cloudinary:verify -- --check-http`, 208/208 remote match, 0 mismatches)

## siem-reap — Replaced

- **Subject:** Stalls inside the Old Market in Siem Reap
- **Previous image:** `provinces-siem-reap-1` (1400x933, Max Kramer, CC BY 3.0, capture undocumented; "500px provided description: Sunset Over The Lake [#trees ,#sunset ,#water ,#grass ,#green ")
- **New image:** `provinces-siem-reap-20250721` → `/images/provinces/siem-reap/siem-reap-20250721.webp` (1920x1440, 684,028 bytes, sha256 `797ef25cdba800d9…`)
- **Capture date:** 2025-07-21 (from the Commons file page; first Commons upload 2025-08-02)
- **Source URL:** https://commons.wikimedia.org/wiki/File:Siem_Reap_old_market_(5).jpg
- **Photographer:** Radosław Botev (https://www.forumviatoris.org.pl/)
- **License:** CC BY 3.0 Poland — https://creativecommons.org/licenses/by/3.0/pl/
- **Reason:** Previous file is an undated generic lake sunset whose caption is raw 500px hashtags; replaced with a documented 2025 urban scene (Old Market). Caption and alt text name the market.
- **Cloudinary public ID:** `khmer-map-book/geography/provinces/kmb-province-siem-reap-20250721`
- **Upload / verification:** uploaded and verified 2026-12-15 (`pnpm cloudinary:upload` + `pnpm cloudinary:verify -- --check-http`, 208/208 remote match, 0 mismatches)

## phimeanakas — Added

- **Subject:** Stepped stone pyramid of Phimeanakas at Angkor Thom
- **Previous image:** none
- **New image:** `landmarks-phimeanakas-20120928` → `/images/landmarks/phimeanakas/phimeanakas-20120928.webp` (1280x1920, 473,488 bytes, sha256 `4cc88b74a2b076b6…`)
- **Capture date:** 2012-09-28 (from the Commons file page; first Commons upload 2021-08-17)
- **Source URL:** https://commons.wikimedia.org/wiki/File:Phimeanakas%2C_Angkor_Thom_(9728902564).jpg
- **Photographer:** Gary Todd
- **License:** CC0 — https://creativecommons.org/publicdomain/zero/1.0/
- **Reason:** Exact historic-structure photograph (CC0). Older than the freshness window; kept as a fallback until a newer, openly licensed image exists (APSARA 2026 feature pending reuse permission).
- **Cloudinary public ID:** `khmer-map-book/heritage/temples/kmb-temple-phimeanakas-20120928`
- **Upload / verification:** uploaded and verified 2026-12-15 (`pnpm cloudinary:upload` + `pnpm cloudinary:verify -- --check-http`, 208/208 remote match, 0 mismatches)

## thommanon — Added

- **Subject:** Thommanon Temple viewed through trees, Angkor
- **Previous image:** none
- **New image:** `landmarks-thommanon-20120930` → `/images/landmarks/thommanon/thommanon-20120930.webp` (1920x1280, 440,712 bytes, sha256 `2a3a6e9fc1b13dc3…`)
- **Capture date:** 2012-09-30 (from the Commons file page; first Commons upload 2020-11-14)
- **Source URL:** https://commons.wikimedia.org/wiki/File:Thommanon%2C_Ancient_Khmer_Temple.jpg
- **Photographer:** Gary Todd
- **License:** CC0 — https://creativecommons.org/publicdomain/zero/1.0/
- **Reason:** Exact temple photograph (CC0), 5,184 x 3,456. Older than the window; fallback until newer open-licensed imagery exists.
- **Cloudinary public ID:** `khmer-map-book/heritage/temples/kmb-temple-thommanon-20120930`
- **Upload / verification:** uploaded and verified 2026-12-15 (`pnpm cloudinary:upload` + `pnpm cloudinary:verify -- --check-http`, 208/208 remote match, 0 mismatches)

## ta-nei — Added

- **Subject:** Ta Nei Temple surrounded by forest, Angkor
- **Previous image:** none
- **New image:** `landmarks-ta-nei-20230811` → `/images/landmarks/ta-nei/ta-nei-20230811.webp` (1200x675, 431,372 bytes, sha256 `cd90fc2d9c237bfe…`)
- **Capture date:** 2023-08-11 (from the Commons file page; first Commons upload 2025-11-23)
- **Source URL:** https://commons.wikimedia.org/wiki/File:Ta_Nei_Temple.jpg
- **Photographer:** Hardlinerr
- **License:** CC0 — https://creativecommons.org/publicdomain/zero/1.0/
- **Reason:** Exact front-view photograph from 2023 (CC0); closes a missing-landmark gap.
- **Cloudinary public ID:** `khmer-map-book/heritage/temples/kmb-temple-ta-nei-20230811`
- **Upload / verification:** uploaded and verified 2026-12-15 (`pnpm cloudinary:upload` + `pnpm cloudinary:verify -- --check-http`, 208/208 remote match, 0 mismatches)

## spean-praptos — Added

- **Subject:** Spean Praptos bridge spanning a waterway at Kampong Kdei
- **Previous image:** none
- **New image:** `landmarks-spean-praptos-20231109` → `/images/landmarks/spean-praptos/spean-praptos-20231109.webp` (1920x1440, 678,744 bytes, sha256 `9aa2394f29cd0a38…`)
- **Capture date:** 2023-11-09 (from the Commons file page; first Commons upload 2024-12-29)
- **Source URL:** https://commons.wikimedia.org/wiki/File:Spean_Praptos_ancient_bridge_in_Cambodia_Kampong_Kdei.jpg
- **Photographer:** Elmschrat
- **License:** CC0 — https://creativecommons.org/publicdomain/zero/1.0/
- **Reason:** Exact bridge photograph from 2023 (CC0); closes a missing-landmark gap.
- **Cloudinary public ID:** `khmer-map-book/heritage/landmarks/kmb-landmark-spean-praptos-20231109`
- **Upload / verification:** uploaded and verified 2026-12-15 (`pnpm cloudinary:upload` + `pnpm cloudinary:verify -- --check-http`, 208/208 remote match, 0 mismatches)

## prasat-ta-prohm-bati — Aliased

- **Subject:** Entrance and towers of Ta Prohm at Tonle Bati, Takeo
- **Previous image:** none
- **New image:** `landmarks-tonle-bati-1` → `/images/landmarks/tonle-bati/tonle-bati-1.webp` (1400x933, 237,020 bytes, sha256 `7a47f4a14a16ea87…`)
- **Capture date:** 2015-04-04 (from the Commons file page; first Commons upload 2019-11-24)
- **Source URL:** https://commons.wikimedia.org/wiki/File:Ta_Prohm_Tonle_Bati_-_0020.jpg
- **Photographer:** Stefan Fussan
- **License:** CC BY-SA 3.0 — https://creativecommons.org/licenses/by-sa/3.0
- **Reason:** The registry holds two records for Ta Prohm at Tonle Bati (tonle-bati, prasat-ta-prohm-bati). The same Stefan Fussan photograph already serves tonle-bati; the second record now shares it through LANDMARK_PHOTO_ALIASES. Capture 2015-04-04 and publication 2019-11-24 backfilled on the existing entry. No new upload.
- **Cloudinary public ID:** existing `khmer-map-book/heritage/temples/kmb-temple-tonle-bati-1` family asset (shared; see tonle-bati) — no new upload
- **Upload / verification:** already uploaded and verified in Stage B/D (shared asset)

## phnom-chhngok — Added

- **Subject:** Brick shrine inside Phnom Chhngok cave, Kampot
- **Previous image:** none
- **New image:** `landmarks-phnom-chhngok-20120104` → `/images/landmarks/phnom-chhngok/phnom-chhngok-20120104.webp` (640x480, 56,942 bytes, sha256 `df82ecf093ea1ae3…`)
- **Capture date:** 2012-01-04 (from the Commons file page; first Commons upload 2013-01-19)
- **Source URL:** https://commons.wikimedia.org/wiki/File:Phnom_Chhnork_temple_in_a_cave_(Kampot%2C_Cambodia_2012)_(6659923977).jpg
- **Photographer:** Paul Arps
- **License:** CC BY 2.0 — https://creativecommons.org/licenses/by/2.0/
- **Reason:** Exact cave-temple photograph (2012, 640 x 480). Low resolution and older than the window; inline use only until a better image is cleared.
- **Cloudinary public ID:** `khmer-map-book/heritage/temples/kmb-temple-phnom-chhngok-20120104`
- **Upload / verification:** uploaded and verified 2026-12-15 (`pnpm cloudinary:upload` + `pnpm cloudinary:verify -- --check-http`, 208/208 remote match, 0 mismatches)

## peam-krasaop — Added

- **Subject:** Mangroves along a river in Peam Krasaop Wildlife Sanctuary
- **Previous image:** none
- **New image:** `landmarks-peam-krasaop-20110327` → `/images/landmarks/peam-krasaop/peam-krasaop-20110327.webp` (1920x1440, 168,778 bytes, sha256 `f8be437b2233e9d1…`)
- **Capture date:** 2011-03-27 (from the Commons file page; first Commons upload 2011-06-19)
- **Source URL:** https://commons.wikimedia.org/wiki/File:Peam_Krasop_Wildlife_Sanctuary.jpg
- **Photographer:** Dtfman
- **License:** CC BY-SA 3.0 — https://creativecommons.org/licenses/by-sa/3.0/
- **Reason:** Exact river view (2011). Older than the window; fallback until recent mangrove or boardwalk imagery is cleared.
- **Cloudinary public ID:** `khmer-map-book/geography/landscapes/kmb-landscape-peam-krasaop-20110327`
- **Upload / verification:** uploaded and verified 2026-12-15 (`pnpm cloudinary:upload` + `pnpm cloudinary:verify -- --check-http`, 208/208 remote match, 0 mismatches)

## keo-seima — Added

- **Subject:** Mixed bamboo and semi-evergreen forest in Keo Seima Wildlife Sanctuary
- **Previous image:** none
- **New image:** `landmarks-keo-seima-20181128` → `/images/landmarks/keo-seima/keo-seima-20181128.webp` (1920x933, 474,216 bytes, sha256 `2b28aaa788d015ac…`)
- **Capture date:** 2018-11-28 (from the Commons file page; first Commons upload 2020-04-21)
- **Source URL:** https://commons.wikimedia.org/wiki/File:Mixed_bamboo_and_semi-evergreen_forest_in_Keo_Seima_Wildlife_Sanctuary.jpg
- **Photographer:** Pygathrix nigripes
- **License:** CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0/
- **Reason:** Exact forest view (2018). Fallback until WCS releases fresher imagery under an accepted license.
- **Cloudinary public ID:** `khmer-map-book/geography/landscapes/kmb-landscape-keo-seima-20181128`
- **Upload / verification:** uploaded and verified 2026-12-15 (`pnpm cloudinary:upload` + `pnpm cloudinary:verify -- --check-http`, 208/208 remote match, 0 mismatches)

## phnom-sorsia — Added

- **Subject:** Inside White Elephant Cave at Phnom Sorsia
- **Previous image:** none
- **New image:** `landmarks-phnom-sorsia-20191203` → `/images/landmarks/phnom-sorsia/phnom-sorsia-20191203.webp` (1920x1280, 732,432 bytes, sha256 `d084599112a54646…`)
- **Capture date:** 2019-12-03 (from the Commons file page; first Commons upload 2021-05-25)
- **Source URL:** https://commons.wikimedia.org/wiki/File:04-White_Elephant_Cave%2C_Phnom_Sorsia-nX-4.jpg
- **Photographer:** PsamatheM
- **License:** CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0/
- **Reason:** White Elephant Cave interior (2019), geotag identifies the cave inside Phnom Sorsia.
- **Cloudinary public ID:** `khmer-map-book/geography/landscapes/kmb-landscape-phnom-sorsia-20191203`
- **Upload / verification:** uploaded and verified 2026-12-15 (`pnpm cloudinary:upload` + `pnpm cloudinary:verify -- --check-http`, 208/208 remote match, 0 mismatches)

## preah-nimith-waterfall — Added

- **Subject:** Sopheat Mit (Lbak Khaon) falls on the Mekong
- **Previous image:** none
- **New image:** `landmarks-preah-nimith-waterfall-20140107` → `/images/landmarks/preah-nimith-waterfall/preah-nimith-waterfall-20140107.webp` (1920x1280, 387,116 bytes, sha256 `165e6cb189f12a29…`)
- **Capture date:** 2014-01-07 (from the Commons file page; first Commons upload 2017-03-25)
- **Source URL:** https://commons.wikimedia.org/wiki/File:Sopheat_Mit_(Lbak_Khaon)_Mekong_Cambodia_4196.jpg
- **Photographer:** Christian Pirkl
- **License:** CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0/
- **Reason:** Sopheat Mit (Lbak Khaon) Mekong falls in flood season (2014), Stung Treng, matching the registry location. Older than the window.
- **Cloudinary public ID:** `khmer-map-book/geography/landscapes/kmb-landscape-preah-nimith-waterfall-20140107`
- **Upload / verification:** uploaded and verified 2026-12-15 (`pnpm cloudinary:upload` + `pnpm cloudinary:verify -- --check-http`, 208/208 remote match, 0 mismatches)

## chambok-waterfalls — Added

- **Subject:** Waterfall in the Chambok ecotourism area
- **Previous image:** none
- **New image:** `landmarks-chambok-waterfalls-20101121` → `/images/landmarks/chambok-waterfalls/chambok-waterfalls-20101121.webp` (1920x1440, 862,916 bytes, sha256 `f39f92d96a12303d…`)
- **Capture date:** 2010-11-21 (from the Commons file page; first Commons upload 2016-11-19)
- **Source URL:** https://commons.wikimedia.org/wiki/File:1_Chambak_waterwall_21-11-2010_-_panoramio.jpg
- **Photographer:** Vanna 0885599228
- **License:** CC BY-SA 3.0 — https://creativecommons.org/licenses/by-sa/3.0/
- **Reason:** Waterfall at the Chambok ecotourism area, Kampong Speu (2010). Older than the window; fallback until an AKP/Mlup Baitong image with open reuse is available.
- **Cloudinary public ID:** `khmer-map-book/geography/landscapes/kmb-landscape-chambok-waterfalls-20101121`
- **Upload / verification:** uploaded and verified 2026-12-15 (`pnpm cloudinary:upload` + `pnpm cloudinary:verify -- --check-http`, 208/208 remote match, 0 mismatches)

## phnom-penh — Added

- **Subject:** Produce for sale at a market in Phnom Penh
- **Previous image:** none
- **New image:** `provinces-phnom-penh-20250719` → `/images/provinces/phnom-penh/phnom-penh-20250719.webp` (1920x1440, 848,756 bytes, sha256 `56826700ab749c54…`)
- **Capture date:** 2025-07-19 (from the Commons file page; first Commons upload 2025-08-01)
- **Source URL:** https://commons.wikimedia.org/wiki/File:Market_in_Phnom_Penh.jpg
- **Photographer:** Radosław Botev (https://www.forumviatoris.org.pl/)
- **License:** CC BY 3.0 Poland — https://creativecommons.org/licenses/by/3.0/pl/
- **Reason:** Contemporary 2025 market scene added as an extra Phnom Penh image; the 2016 courthouse hero is kept because the market view is a weaker province lead image. Replacement deferred until a stronger 2024–2026 cityscape is cleared.
- **Cloudinary public ID:** `khmer-map-book/geography/provinces/kmb-province-phnom-penh-20250719`
- **Upload / verification:** uploaded and verified 2026-12-15 (`pnpm cloudinary:upload` + `pnpm cloudinary:verify -- --check-http`, 208/208 remote match, 0 mismatches)

## battambang — Replaced

- **Subject:** Aerial view of Battambang city
- **Previous image:** `provinces-battambang-1` (960x720, Joe Bushnell, CC BY-SA 4.0, capture undocumented; "This is the first Local Baha'i House of Worship to be constructed. It was dedicated in Sep")
- **New image:** `provinces-battambang-20250418` → `/images/provinces/battambang/battambang-20250418.webp` (1290x1060, 254,548 bytes, sha256 `25106f428620f81a…`)
- **Capture date:** 2025-04-18 (from the Commons file page; first Commons upload 2025-04-18)
- **Source URL:** https://commons.wikimedia.org/wiki/File:Aerial_view_of_Battambang_city.jpg
- **Photographer:** Maharaja1994
- **License:** CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/
- **Reason:** Previous 2017 image shows one building (Baha'i House of Worship), undated in the manifest; replaced with a 2025 aerial view of Battambang city.
- **Cloudinary public ID:** `khmer-map-book/geography/provinces/kmb-province-battambang-20250418`
- **Upload / verification:** uploaded and verified 2026-12-15 (`pnpm cloudinary:upload` + `pnpm cloudinary:verify -- --check-http`, 208/208 remote match, 0 mismatches)
