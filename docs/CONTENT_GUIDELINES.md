# Content Guidelines — Khmer Map Book

## Editorial & Historical Standards

1. **Authoritative Grounding:** Every province demographic record, historical milestone, temple attribution, and geographic fact must trace back to an official or scholarly source listed in `src/data/sources.ts` (NIS Cambodia, UNESCO, APSARA National Authority, geoBoundaries, Ministry of Environment, Open Development Cambodia).
2. **Distinguish Survey vs. Census Figures:** Always label 2024 provincial population totals as *Cambodia Inter-Censal Population Survey (CIPS) 2024* and retain the official *2019 General Population Census* baseline alongside them. Never invent district-level demographics.
3. **Transparent Uncertainty:** Where historical dating, royal patronage, or iconographic interpretation is debated (e.g., Bayon face towers, Beng Mealea royal patronage, Funan territorial scope, Memot circular earthwork function), include an explicit `uncertaintyNote` rather than presenting conjecture as established fact.
4. **Category-Appropriate Metadata:**
   - Temple and archaeological profiles (`templeMeta`) display construction period, associated ruler, architectural style, original dedication, conservation, and heritage recognition.
   - Natural landscapes (`natureMeta`) display elevation, ecosystem, biodiversity, best season, and conservation status—never temple-specific fields.
5. **Bilingual Parity (English & Khmer):** Write natural, grammatically accurate Khmer (`Noto Sans Khmer`) using official Cambodian administrative place names (e.g., `ភ្នំពេញ`, `សៀមរាប`, `ត្បូងឃ្មុំ`, `ព្រះវិហារ`).
6. **Photography & 3D Authenticity:** Only real, location-accurate, open-licensed photographs and genuine 3D scans are permitted. Never substitute AI-generated imagery or synthetic temple meshes as authentic documentation.
