# Data Sources & Provenance — Khmer Map Book

Every geographic boundary, demographic figure, historical summary, photograph, and 3D heritage scan in Khmer Map Book is traceable to an authoritative, publicly verifiable source. Machine-readable provenance manifests are maintained at:

- `public/geo/manifest.json` (Geographic boundaries)
- `public/images/manifest.json` (137 authentic photographs)
- `public/models/manifest.json` (Licensed 3D heritage scans)
- `public/sources-manifest.json` (Content & statistical references)

## Geographic Boundaries

| Dataset | Scope | Feature Count | Organization | License | File |
| --- | --- | --- | --- | --- | --- |
| Cambodia ADM0 | National border | 1 | geoBoundaries (William & Mary geoLab) | ODbL 1.0 | `public/geo/country/cambodia-adm0.geojson` |
| Cambodia ADM1 | 24 Provinces + Phnom Penh | 25 | geoBoundaries (William & Mary geoLab) | ODbL 1.0 | `public/geo/provinces/cambodia-adm1.geojson` |
| Cambodia ADM2 | Districts, Municipalities & Khans | 197 | geoBoundaries (William & Mary geoLab) | CC BY 4.0 | `public/geo/districts/cambodia-adm2.geojson` |

The 197 ADM2 geometries were spatially assigned to their exact parent ADM1 province via point-in-polygon validation (`scripts/collect-data/process-geojson.py`, zero fallback mismatches).

The live national register lists 210 ADM2 units. The atlas records 13 additions, including Kampong Soam Municipality (NCDD code 1806), alongside the earlier polygon set. Kampong Soam uses the mapped Ream National Park location as a navigation anchor. The 2014 Prey Nob geometry represents its earlier extent. [National NCDD list](https://db.ncdd.gov.kh/gazetteer/view/index.castle), [Kampong Soam record](https://db.ncdd.gov.kh/gazetteer/view/district.castle?ds=1806), [Sub-Decree No. 201](https://data.opendevelopmentcambodia.net/laws_record/sub-decree-no-201-on-the-establishment-of-kampong-som-city-in-preah-sihanouk-province)

## Demographic & Statistical Sources

1. **Cambodia Inter-Censal Population Survey (CIPS) 2024 Final Report** — National Institute of Statistics (NIS), Ministry of Planning, Kingdom of Cambodia (published March 2025 via UNFPA Cambodia). Used for 2024 provincial population totals and population density calculations.
2. **General Population Census of the Kingdom of Cambodia 2019 (Final Report)** — National Institute of Statistics (NIS), Ministry of Planning (October 2020; national de facto total: `15,552,211`). Recorded alongside 2024 survey figures so users can distinguish official census counts from inter-censal survey figures.
3. **District-level demographics:** Intentionally omitted where uniformly verified 2024 district statistics were not available; never fabricated.

4. **Tourism Statistics Report 2025** records 5,569,752 international tourist arrivals. The national overview uses the rounded 5.57 million figure. [Ministry of Tourism report](https://data.mef.gov.kh/datasets/pd_6a8280c3911be0000713a250)

## Historical, Temple & Cultural Sources

- **UNESCO World Heritage Centre:** Angkor (Ref. 668), Temple of Preah Vihear (Ref. 1224), Temple Zone of Sambor Prei Kuk (Ref. 1532), Koh Ker (Ref. 1667), and Cambodia Tentative Lists (Banteay Chhmar, Phnom Kulen, Beng Mealea, Angkor Borei & Phnom Da, Oudong, Phnom Chisor).
- **APSARA National Authority:** Conservation, architecture, and temple management records across the Angkor Archaeological Park.
- **Ministry of Environment (Cambodia) & Open Development Cambodia (ODC):** Protected areas, national parks, wildlife sanctuaries, Ramsar wetlands, and provincial geographic profiles.

## Verified image metadata updates

- Added capture dates for the 2018 Angkor Wat hero, 2016 Phnom Penh courthouse, 2007 Kbal Spean photo and 2003 Tuol Sleng sign. Publication dates use the first verified Commons upload where recorded. Credited Prerit for Kbal Spean and Lokiloki as the self-identified photographer for the Tuol Sleng sign. Devilslord is recorded as the Commons uploader. [Angkor Wat](https://commons.wikimedia.org/wiki/File:Angkor_Wat_at_sunrise_3.jpg), [Phnom Penh courthouse](https://commons.wikimedia.org/wiki/File:2016_Phnom_Penh,_Budynek_s%C4%85du_(04).jpg), [Kbal Spean](https://commons.wikimedia.org/wiki/File:KbalSpean.jpg), [Tuol Sleng sign](https://commons.wikimedia.org/wiki/File:Concentration_camp_rules.jpg)
- Updated display credits for the Cleveland Museum of Art plate and two John Thomson / Wellcome Collection archive entries. The archive displays the image-level CC BY 4.0 terms. The Cloudinary upload and inventory records document migration-time metadata. Media bytes and delivery paths were preserved. [Cleveland Museum of Art](https://www.clevelandart.org/art/1963.263), [Wellcome elephant plate](https://commons.wikimedia.org/wiki/File:Elephant_sculpture,_Nakhon_Thom_Wellcome_L0056561.jpg), [John Thomson archive](https://angkordatabase.asia/photos/visions-of-angkor-by-john-thomson)
- See the [content and narration research](CONTENT_AND_NARRATION_RESEARCH.md) for candidate replacements, open provenance questions and the ADM2 source review.
