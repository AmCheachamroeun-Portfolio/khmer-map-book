/**
 * Exports all substantive narration texts and pronunciation items from the repository's
 * TypeScript datasets into `scripts/generate-audio/narration-catalog.json` so the
 * Python Edge TTS generator (`scripts/generate-audio/generate_edge_tts.py`) can
 * incrementally generate real MP3 files and populate `public/audio/manifest.json`.
 *
 * Run:
 *   npx tsx --tsconfig tsconfig.app.json scripts/generate-audio/export-narration-catalog.ts
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { ANCIENT_CAPITALS } from '../../src/data/ancient-capitals.ts';
import { CAMBODIA_OVERVIEW } from '../../src/data/country.ts';
import { CULTURAL_ARTICLES, UNESCO_HERITAGE_ENTRIES } from '../../src/data/culture-and-unesco.ts';
import { GLOSSARY_TERMS } from '../../src/data/discover-glossary-quiz.ts';
import { HISTORICAL_FIGURES } from '../../src/data/historical-figures.ts';
import { HISTORICAL_PERIODS } from '../../src/data/historical-periods.ts';
import { LANDMARKS } from '../../src/data/landmarks.ts';
import { loadAllDigitalBooks } from '../../src/data/library/catalog.ts';
import { MUSEUM_ARTIFACTS } from '../../src/data/museum-artifacts.ts';
import { PHYSICAL_FEATURES } from '../../src/data/physical-geography.ts';
import { PROVINCES } from '../../src/data/provinces.ts';
import { STORY_MAPS } from '../../src/data/stories.ts';
import { GUIDED_TOURS } from '../../src/data/tours.ts';

export interface CatalogChapter {
  id: string;
  title: string;
  text: string;
}

export interface NarrationCatalogEntry {
  articleId: string;
  category:
    | 'national'
    | 'provinces'
    | 'temples'
    | 'landmarks'
    | 'geography'
    | 'history'
    | 'historical-figures'
    | 'ancient-capitals'
    | 'culture'
    | 'museum'
    | 'story-maps'
    | 'guided-tours'
    | 'glossary'
    | 'pronunciation'
    | 'books';
  slug: string;
  lang: 'km' | 'en';
  defaultVoiceId: string;
  titleEn: string;
  titleKm: string;
  text: string;
  chapters?: CatalogChapter[];
  contentChecksum: string;
  contentVersion: string;
  translationReviewStatus: 'verified' | 'editorial-review-pending';
  routePath?: string;
  priority: number; // 1 = flagship/essential, 2 = core, 3 = extended
}

function sha256(str: string): string {
  return crypto.createHash('sha256').update(str.normalize('NFC'), 'utf8').digest('hex').slice(0, 16);
}

function cleanSlug(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const DEFAULT_VOICES = {
  km: 'km-KH-SreymomNeural',
  en: 'en-US-AriaNeural',
} as const;

export async function buildNarrationCatalog(): Promise<NarrationCatalogEntry[]> {
  const entries: NarrationCatalogEntry[] = [];

  const pushBilingual = (opts: {
    articleId: string;
    category: NarrationCatalogEntry['category'];
    slug: string;
    titleEn: string;
    titleKm: string;
    textEn: string;
    textKm: string;
    chaptersEn?: CatalogChapter[];
    chaptersKm?: CatalogChapter[];
    routePath?: string;
    priority?: number;
    translationReviewStatus?: 'verified' | 'editorial-review-pending';
  }) => {
    const cleanKm = opts.textKm.trim().normalize('NFC');
    const cleanEn = opts.textEn.trim().normalize('NFC');
    const priority = opts.priority ?? 2;
    const status = opts.translationReviewStatus ?? 'editorial-review-pending';

    if (cleanKm.length > 0) {
      entries.push({
        articleId: opts.articleId,
        category: opts.category,
        slug: `${cleanSlug(opts.slug)}-km`,
        lang: 'km',
        defaultVoiceId: DEFAULT_VOICES.km,
        titleEn: opts.titleEn,
        titleKm: opts.titleKm,
        text: cleanKm,
        chapters: opts.chaptersKm,
        contentChecksum: sha256(cleanKm),
        contentVersion: '2.0',
        translationReviewStatus: status,
        routePath: opts.routePath,
        priority,
      });
    }
    if (cleanEn.length > 0) {
      entries.push({
        articleId: opts.articleId,
        category: opts.category,
        slug: `${cleanSlug(opts.slug)}-en`,
        lang: 'en',
        defaultVoiceId: DEFAULT_VOICES.en,
        titleEn: opts.titleEn,
        titleKm: opts.titleKm,
        text: cleanEn,
        chapters: opts.chaptersEn,
        contentChecksum: sha256(cleanEn),
        contentVersion: '2.0',
        translationReviewStatus: 'verified',
        routePath: opts.routePath,
        priority,
      });
    }
  };

  // 1. National overview
  pushBilingual({
    articleId: 'country:cambodia',
    category: 'national',
    slug: 'cambodia-national-overview',
    titleEn: CAMBODIA_OVERVIEW.name.en,
    titleKm: CAMBODIA_OVERVIEW.name.km,
    textEn: `${CAMBODIA_OVERVIEW.name.en}. ${CAMBODIA_OVERVIEW.overview.en}`,
    textKm: `${CAMBODIA_OVERVIEW.name.km}។ ${CAMBODIA_OVERVIEW.overview.km}`,
    routePath: '/',
    priority: 1,
    translationReviewStatus: 'verified',
  });

  // 2. All 25 provinces & Phnom Penh Capital
  for (const p of PROVINCES) {
    const chaptersEn: CatalogChapter[] = [
      { id: 'overview', title: 'Overview', text: `${p.name.en}. ${p.overview.en}` },
      { id: 'geography', title: 'Geography', text: `${p.geography.terrain.en} ${p.geography.climate.en}` },
      { id: 'history', title: 'History & Culture', text: p.historyAndCulture.summary.en },
    ];
    const chaptersKm: CatalogChapter[] = [
      { id: 'overview', title: 'ទិដ្ឋភាពទូទៅ', text: `${p.name.km}។ ${p.overview.km}` },
      { id: 'geography', title: 'ភូមិសាស្ត្រ', text: `${p.geography.terrain.km} ${p.geography.climate.km}` },
      { id: 'history', title: 'ប្រវត្តិសាស្ត្រ និងវប្បធម៌', text: p.historyAndCulture.summary.km },
    ];
    pushBilingual({
      articleId: `province:${p.id}`,
      category: 'provinces',
      slug: `${p.id}-overview`,
      titleEn: p.name.en,
      titleKm: p.name.km,
      textEn: chaptersEn.map((c) => c.text).join('\n\n'),
      textKm: chaptersKm.map((c) => c.text).join('\n\n'),
      chaptersEn,
      chaptersKm,
      routePath: `/province/${p.id}`,
      priority: 1,
      translationReviewStatus: 'verified',
    });

    // Pronunciation entry for every province
    const pronText = `${p.name.km}`;
    entries.push({
      articleId: `pronunciation:province:${p.id}`,
      category: 'pronunciation',
      slug: `pron-province-${cleanSlug(p.id)}-km`,
      lang: 'km',
      defaultVoiceId: DEFAULT_VOICES.km,
      titleEn: `Pronunciation: ${p.name.en}`,
      titleKm: `ការបញ្ចេញសំឡេង៖ ${p.name.km}`,
      text: pronText.normalize('NFC'),
      contentChecksum: sha256(pronText),
      contentVersion: '2.0',
      translationReviewStatus: 'verified',
      routePath: `/province/${p.id}`,
      priority: 1,
    });
  }

  // 3. Landmarks & Temples
  const flagshipLandmarkIds = new Set([
    'angkor-wat',
    'bayon',
    'ta-prohm',
    'banteay-srei',
    'preah-vihear-temple',
    'koh-ker',
    'sambor-prei-kuk',
    'banteay-chhmar',
    'royal-palace',
    'independence-monument',
    'national-museum-of-cambodia',
    'oudong',
    'wat-phnom',
    'tonle-sap',
    'phnom-aural',
    'phnom-kulen',
    'beng-mealea',
    'preah-khan',
    'tuol-sleng-museum',
    'silver-pagoda',
    'bokor-mountain',
    'koh-rong',
    'yeak-laom-lake',
    'bou-sra-waterfall',
    'kampi-mekong-dolphins',
  ]);

  for (const l of LANDMARKS) {
    const isTemple = l.category === 'ancient-temple' || l.category === 'archaeological-site';
    const isFlagship = flagshipLandmarkIds.has(l.id);
    const chaptersEn: CatalogChapter[] = [
      { id: 'overview', title: 'Introduction', text: `${l.name.en}. ${l.summary.en}` },
      { id: 'history', title: 'Historical Context', text: l.history.en },
    ];
    const chaptersKm: CatalogChapter[] = [
      { id: 'overview', title: 'សេចក្តីផ្តើម', text: `${l.name.km}។ ${l.summary.km}` },
      { id: 'history', title: 'ប្រវត្តិសាស្ត្រ', text: l.history.km },
    ];
    pushBilingual({
      articleId: `landmark:${l.id}`,
      category: isTemple ? 'temples' : 'landmarks',
      slug: `${l.id}-guide`,
      titleEn: l.name.en,
      titleKm: l.name.km,
      textEn: chaptersEn.map((c) => c.text).join('\n\n'),
      textKm: chaptersKm.map((c) => c.text).join('\n\n'),
      chaptersEn,
      chaptersKm,
      routePath: `/landmark/${l.id}`,
      priority: isFlagship ? 1 : isTemple ? 2 : 3,
    });

    if (isFlagship) {
      entries.push({
        articleId: `pronunciation:landmark:${l.id}`,
        category: 'pronunciation',
        slug: `pron-landmark-${cleanSlug(l.id)}-km`,
        lang: 'km',
        defaultVoiceId: DEFAULT_VOICES.km,
        titleEn: `Pronunciation: ${l.name.en}`,
        titleKm: `ការបញ្ចេញសំឡេង៖ ${l.name.km}`,
        text: l.name.km.normalize('NFC'),
        contentChecksum: sha256(l.name.km),
        contentVersion: '2.0',
        translationReviewStatus: 'verified',
        routePath: `/landmark/${l.id}`,
        priority: 1,
      });
    }
  }

  // 4. Physical Geography Features
  for (const pf of PHYSICAL_FEATURES) {
    pushBilingual({
      articleId: `physical:${pf.id}`,
      category: 'geography',
      slug: `${pf.id}-geography`,
      titleEn: pf.name.en,
      titleKm: pf.name.km,
      textEn: `${pf.name.en}. ${pf.summary.en} ${pf.environmentalSignificance.en}`,
      textKm: `${pf.name.km}។ ${pf.summary.km} ${pf.environmentalSignificance.km}`,
      routePath: '/geography',
      priority: 1,
    });

    entries.push({
      articleId: `pronunciation:physical:${pf.id}`,
      category: 'pronunciation',
      slug: `pron-phys-${cleanSlug(pf.id)}-km`,
      lang: 'km',
      defaultVoiceId: DEFAULT_VOICES.km,
      titleEn: `Pronunciation: ${pf.name.en}`,
      titleKm: `ការបញ្ចេញសំឡេង៖ ${pf.name.km}`,
      text: pf.name.km.normalize('NFC'),
      contentChecksum: sha256(pf.name.km),
      contentVersion: '2.0',
      translationReviewStatus: 'verified',
      routePath: '/geography',
      priority: 1,
    });
  }

  // 5. Historical Periods
  for (const hp of HISTORICAL_PERIODS) {
    pushBilingual({
      articleId: `period:${hp.id}`,
      category: 'history',
      slug: `period-${hp.id}`,
      titleEn: hp.name.en,
      titleKm: hp.name.km,
      textEn: `${hp.name.en} (${hp.dateRange.en}). ${hp.summary.en}`,
      textKm: `${hp.name.km} (${hp.dateRange.km})។ ${hp.summary.km}`,
      routePath: '/history',
      priority: 1,
    });
  }

  // 6. Historical Figures
  for (const fig of HISTORICAL_FIGURES) {
    pushBilingual({
      articleId: `figure:${fig.id}`,
      category: 'historical-figures',
      slug: `${fig.id}-biography`,
      titleEn: fig.name.en,
      titleKm: fig.name.km,
      textEn: `${fig.name.en}, ${fig.title.en} (${fig.activePeriod.en}). ${fig.biography.en}`,
      textKm: `${fig.name.km} ${fig.title.km} (${fig.activePeriod.km})។ ${fig.biography.km}`,
      routePath: '/history',
      priority: 1,
    });

    entries.push({
      articleId: `pronunciation:figure:${fig.id}`,
      category: 'pronunciation',
      slug: `pron-fig-${cleanSlug(fig.id)}-km`,
      lang: 'km',
      defaultVoiceId: DEFAULT_VOICES.km,
      titleEn: `Pronunciation: ${fig.name.en}`,
      titleKm: `ការបញ្ចេញសំឡេង៖ ${fig.name.km}`,
      text: fig.name.km.normalize('NFC'),
      contentChecksum: sha256(fig.name.km),
      contentVersion: '2.0',
      translationReviewStatus: 'verified',
      routePath: '/history',
      priority: 2,
    });
  }

  // 7. Ancient Capitals
  for (const cap of ANCIENT_CAPITALS) {
    pushBilingual({
      articleId: `capital:${cap.id}`,
      category: 'ancient-capitals',
      slug: `capital-${cap.id}`,
      titleEn: cap.name.en,
      titleKm: cap.name.km,
      textEn: `${cap.name.en} (${cap.periodRange.en}). ${cap.summary.en}`,
      textKm: `${cap.name.km} (${cap.periodRange.km})។ ${cap.summary.km}`,
      routePath: '/history',
      priority: 1,
    });

    entries.push({
      articleId: `pronunciation:capital:${cap.id}`,
      category: 'pronunciation',
      slug: `pron-cap-${cleanSlug(cap.id)}-km`,
      lang: 'km',
      defaultVoiceId: DEFAULT_VOICES.km,
      titleEn: `Pronunciation: ${cap.name.en}`,
      titleKm: `ការបញ្ចេញសំឡេង៖ ${cap.name.km}`,
      text: cap.name.km.normalize('NFC'),
      contentChecksum: sha256(cap.name.km),
      contentVersion: '2.0',
      translationReviewStatus: 'verified',
      routePath: '/history',
      priority: 2,
    });
  }

  // 8. Cultural Articles & UNESCO
  for (const cul of CULTURAL_ARTICLES) {
    pushBilingual({
      articleId: `culture:${cul.id}`,
      category: 'culture',
      slug: `culture-${cul.id}`,
      titleEn: cul.title.en,
      titleKm: cul.title.km,
      textEn: `${cul.title.en}. ${cul.summary.en} ${cul.details.en}`,
      textKm: `${cul.title.km}។ ${cul.summary.km} ${cul.details.km}`,
      routePath: '/history',
      priority: 1,
    });
  }

  for (const unesco of UNESCO_HERITAGE_ENTRIES) {
    pushBilingual({
      articleId: `unesco:${unesco.id}`,
      category: 'culture',
      slug: `unesco-${unesco.id}`,
      titleEn: unesco.name.en,
      titleKm: unesco.name.km,
      textEn: `${unesco.name.en} (${unesco.yearLabel}). ${unesco.significance.en}`,
      textKm: `${unesco.name.km} (${unesco.yearLabel})។ ${unesco.significance.km}`,
      routePath: '/history',
      priority: 2,
    });
  }

  // 9. Museum Artifacts
  for (const art of MUSEUM_ARTIFACTS) {
    pushBilingual({
      articleId: `museum:${art.id}`,
      category: 'museum',
      slug: `museum-${art.id}`,
      titleEn: art.title.en,
      titleKm: art.title.km,
      textEn: `${art.title.en} (${art.dateLabel.en}). ${art.summary.en} ${art.culturalSignificance.en}`,
      textKm: `${art.title.km} (${art.dateLabel.km})។ ${art.summary.km} ${art.culturalSignificance.km}`,
      routePath: `/museum/${art.id}`,
      priority: 2,
    });
  }

  // 10. Story Maps (with chapters!)
  for (const st of STORY_MAPS) {
    const chaptersEn: CatalogChapter[] = st.chapters.map((c) => ({
      id: c.id,
      title: c.title.en,
      text: `${c.title.en}. ${c.body.en}`,
    }));
    const chaptersKm: CatalogChapter[] = st.chapters.map((c) => ({
      id: c.id,
      title: c.title.km,
      text: `${c.title.km}។ ${c.body.km}`,
    }));
    pushBilingual({
      articleId: `story:${st.id}`,
      category: 'story-maps',
      slug: `story-${st.id}`,
      titleEn: st.title.en,
      titleKm: st.title.km,
      textEn: `${st.title.en}. ${st.summary.en}\n\n${chaptersEn.map((c) => c.text).join('\n\n')}`,
      textKm: `${st.title.km}។ ${st.summary.km}\n\n${chaptersKm.map((c) => c.text).join('\n\n')}`,
      chaptersEn,
      chaptersKm,
      routePath: `/stories/${st.id}`,
      priority: 1,
    });
  }

  // 11. Guided Tours
  const landmarkNameById = new Map(LANDMARKS.map((l) => [l.id, l.name]));
  for (const tour of GUIDED_TOURS) {
    const chaptersEn: CatalogChapter[] = tour.stops.map((s, i) => {
      const lmName = landmarkNameById.get(s.landmarkId)?.en ?? s.landmarkId;
      return {
        id: `stop-${i + 1}`,
        title: lmName,
        text: `${lmName}. ${s.narration.en}`,
      };
    });
    const chaptersKm: CatalogChapter[] = tour.stops.map((s, i) => {
      const lmName = landmarkNameById.get(s.landmarkId)?.km ?? s.landmarkId;
      return {
        id: `stop-${i + 1}`,
        title: lmName,
        text: `${lmName}។ ${s.narration.km}`,
      };
    });
    pushBilingual({
      articleId: `tour:${tour.id}`,
      category: 'guided-tours',
      slug: `tour-${tour.id}`,
      titleEn: tour.title.en,
      titleKm: tour.title.km,
      textEn: `${tour.title.en}. ${tour.description.en}\n\n${chaptersEn.map((c) => c.text).join('\n\n')}`,
      textKm: `${tour.title.km}។ ${tour.description.km}\n\n${chaptersKm.map((c) => c.text).join('\n\n')}`,
      chaptersEn,
      chaptersKm,
      routePath: '/tours',
      priority: 2,
    });
  }

  // 12. Cultural & Geographic Glossary
  for (const term of GLOSSARY_TERMS) {
    pushBilingual({
      articleId: `glossary:${term.id}`,
      category: 'glossary',
      slug: `glossary-${term.id}`,
      titleEn: term.term.en,
      titleKm: term.term.km,
      textEn: `${term.term.en}. ${term.definition.en}`,
      textKm: `${term.term.km}។ ${term.definition.km}`,
      routePath: '/glossary',
      priority: 3,
    });
  }

  // 13. Digital Library Books (Chapter-based long-form audiobooks)
  const digitalBooks = await loadAllDigitalBooks();
  for (const book of digitalBooks) {
    const chaptersEn: CatalogChapter[] = book.chapters.map((ch) => ({
      id: ch.id,
      title: ch.title.en,
      text: `${ch.title.en}. ${ch.quickOverview.en} ${ch.sections
        .map((s) => `${s.heading.en}. ${s.paragraphs.map((p) => p.en).join(' ')}`)
        .join(' ')}`,
    }));
    const chaptersKm: CatalogChapter[] = book.chapters.map((ch) => ({
      id: ch.id,
      title: ch.title.km,
      text: `${ch.title.km}។ ${ch.quickOverview.km} ${ch.sections
        .map((s) => `${s.heading.km}។ ${s.paragraphs.map((p) => p.km).join(' ')}`)
        .join(' ')}`,
    }));

    pushBilingual({
      articleId: `book:${book.id}`,
      category: 'books',
      slug: `audiobook-${book.id}`,
      titleEn: book.title.en,
      titleKm: book.title.km,
      textEn: `${book.title.en}. ${book.introduction.en}\n\n${chaptersEn.map((c) => c.text).join('\n\n')}`,
      textKm: `${book.title.km}។ ${book.introduction.km}\n\n${chaptersKm.map((c) => c.text).join('\n\n')}`,
      chaptersEn,
      chaptersKm,
      routePath: `/library/${book.id}`,
      priority: 1,
      translationReviewStatus: 'editorial-review-pending',
    });
  }

  return entries;
}

const catalog = await buildNarrationCatalog();
const outPath = path.resolve('scripts/generate-audio/narration-catalog.json');
fs.writeFileSync(
  outPath,
  JSON.stringify(
    {
      schemaVersion: 2,
      exportedAt: new Date().toISOString(),
      totalEntries: catalog.length,
      khmerEntries: catalog.filter((e) => e.lang === 'km').length,
      englishEntries: catalog.filter((e) => e.lang === 'en').length,
      pronunciationEntries: catalog.filter((e) => e.category === 'pronunciation').length,
      entries: catalog,
    },
    null,
    2,
  ),
  'utf-8',
);

console.log(`Exported narration catalog to ${outPath}`);
console.log(`  Total entries:         ${catalog.length}`);
console.log(`  Khmer (km):            ${catalog.filter((e) => e.lang === 'km').length}`);
console.log(`  English (en):          ${catalog.filter((e) => e.lang === 'en').length}`);
console.log(`  Pronunciation clips:   ${catalog.filter((e) => e.category === 'pronunciation').length}`);
