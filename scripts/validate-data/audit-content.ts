/**
 * Comprehensive Content Quality Audit Script for Khmer Map Book.
 * Measures English word counts, Khmer character counts, estimated reading time,
 * sections, sources, image coverage, audio coverage, and flags superficial records.
 *
 * Run:
 *   npx tsx --tsconfig tsconfig.app.json scripts/validate-data/audit-content.ts
 */

import fs from 'node:fs';
import path from 'node:path';
import { ANCIENT_CAPITALS } from '../../src/data/ancient-capitals.ts';
import { CAMBODIA_OVERVIEW } from '../../src/data/country.ts';
import { CULTURAL_ARTICLES, UNESCO_HERITAGE_ENTRIES } from '../../src/data/culture-and-unesco.ts';
import { GLOSSARY_TERMS } from '../../src/data/discover-glossary-quiz.ts';
import { CAMBODIA_WILDLIFE } from '../../src/data/environment-wildlife-atlas.ts';
import {
  CAMBODIAN_CUISINE,
  CAMBODIAN_FESTIVALS,
  HISTORICAL_DOCUMENTS,
  KHMER_ARCHITECTURAL_STYLES,
} from '../../src/data/heritage-expansion.ts';
import { HISTORICAL_EVENTS } from '../../src/data/historical-events.ts';
import { HISTORICAL_FIGURES } from '../../src/data/historical-figures.ts';
import { HISTORICAL_PERIODS } from '../../src/data/historical-periods.ts';
import { KHMER_INSCRIPTIONS } from '../../src/data/khmer-inscriptions.ts';
import { LANDMARKS } from '../../src/data/landmarks.ts';
import { loadAllDigitalBooks } from '../../src/data/library/catalog.ts';
import { PHOTO_MANIFEST } from '../../src/data/media.ts';
import { MUSEUM_ARTIFACTS } from '../../src/data/museum-artifacts.ts';
import { PHYSICAL_FEATURES } from '../../src/data/physical-geography.ts';
import { PROVINCES } from '../../src/data/provinces.ts';
import { STORY_MAPS } from '../../src/data/stories.ts';
import { GUIDED_TOURS } from '../../src/data/tours.ts';

function countWordsEn(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

function countCharsKm(text: string): number {
  return text.replace(/\s+/g, '').length;
}

function loadAudioManifestIds(): { km: Set<string>; en: Set<string> } {
  const manifestPath = path.resolve('public/audio/manifest.json');
  const km = new Set<string>();
  const en = new Set<string>();
  if (fs.existsSync(manifestPath)) {
    const data = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) as {
      assets?: { articleId: string; lang: 'km' | 'en'; category?: string }[];
    };
    for (const a of data.assets ?? []) {
      if (a.category === 'pronunciation') continue;
      if (a.lang === 'km') km.add(a.articleId);
      else if (a.lang === 'en') en.add(a.articleId);
    }
  }
  return { km, en };
}

interface AuditRow {
  category: string;
  id: string;
  titleEn: string;
  enWords: number;
  kmChars: number;
  sourcesCount: number;
  hasPhoto: boolean;
  hasAudioKm: boolean;
  hasAudioEn: boolean;
  tier: 'stub(<80w)' | 'overview(80-249w)' | 'article(250-999w)' | 'deep(1000+w)';
}

function classifyTier(enWords: number): AuditRow['tier'] {
  if (enWords < 80) return 'stub(<80w)';
  if (enWords < 250) return 'overview(80-249w)';
  if (enWords < 1000) return 'article(250-999w)';
  return 'deep(1000+w)';
}

const audio = loadAudioManifestIds();
const photoEntities = new Set(PHOTO_MANIFEST.photos.map((p) => `${p.scope}:${p.entityId}`));

const rows: AuditRow[] = [];

// National
{
  const en = CAMBODIA_OVERVIEW.overview.en;
  const km = CAMBODIA_OVERVIEW.overview.km;
  const w = countWordsEn(en);
  rows.push({
    category: 'national',
    id: 'country:cambodia',
    titleEn: CAMBODIA_OVERVIEW.name.en,
    enWords: w,
    kmChars: countCharsKm(km),
    sourcesCount: 1,
    hasPhoto: true,
    hasAudioKm: audio.km.has('country:cambodia'),
    hasAudioEn: audio.en.has('country:cambodia'),
    tier: classifyTier(w),
  });
}

// Provinces
for (const p of PROVINCES) {
  const en = [
    p.overview.en,
    p.geography.terrain.en,
    p.geography.climate.en,
    p.geography.naturalResources.en,
    p.historyAndCulture.summary.en,
    p.historyAndCulture.culturalIdentity.en,
    ...p.historyAndCulture.milestones.map((m) => m.event.en),
    p.economy.summary.en,
    p.economy.transport.en,
  ].join(' ');
  const km = [
    p.overview.km,
    p.geography.terrain.km,
    p.geography.climate.km,
    p.geography.naturalResources.km,
    p.historyAndCulture.summary.km,
    p.historyAndCulture.culturalIdentity.km,
    ...p.historyAndCulture.milestones.map((m) => m.event.km),
    p.economy.summary.km,
    p.economy.transport.km,
  ].join(' ');
  const w = countWordsEn(en);
  rows.push({
    category: 'provinces',
    id: `province:${p.id}`,
    titleEn: p.name.en,
    enWords: w,
    kmChars: countCharsKm(km),
    sourcesCount: p.sourceIds.length,
    hasPhoto: photoEntities.has(`provinces:${p.id}`),
    hasAudioKm: audio.km.has(`province:${p.id}`),
    hasAudioEn: audio.en.has(`province:${p.id}`),
    tier: classifyTier(w),
  });
}

// Landmarks
for (const l of LANDMARKS) {
  const partsEn = [l.summary.en, l.history.en, l.culturalSignificance.en];
  const partsKm = [l.summary.km, l.history.km, l.culturalSignificance.km];
  if (l.templeMeta) {
    partsEn.push(
      l.templeMeta.architecturalFeatures.en,
      l.templeMeta.archaeologicalSignificance.en,
      l.templeMeta.conservation.en,
      l.templeMeta.laterSignificance.en,
    );
    partsKm.push(
      l.templeMeta.architecturalFeatures.km,
      l.templeMeta.archaeologicalSignificance.km,
      l.templeMeta.conservation.km,
      l.templeMeta.laterSignificance.km,
    );
  }
  const w = countWordsEn(partsEn.join(' '));
  rows.push({
    category: l.templeMeta ? 'temples' : 'landmarks',
    id: `landmark:${l.id}`,
    titleEn: l.name.en,
    enWords: w,
    kmChars: countCharsKm(partsKm.join(' ')),
    sourcesCount: l.sourceIds.length,
    hasPhoto: photoEntities.has(`landmarks:${l.id}`),
    hasAudioKm: audio.km.has(`landmark:${l.id}`),
    hasAudioEn: audio.en.has(`landmark:${l.id}`),
    tier: classifyTier(w),
  });
}

// Historical Periods
for (const hp of HISTORICAL_PERIODS) {
  const en = [hp.summary.en, ...hp.culturalMilestones.map((m) => m.en)].join(' ');
  const km = [hp.summary.km, ...hp.culturalMilestones.map((m) => m.km)].join(' ');
  const w = countWordsEn(en);
  rows.push({
    category: 'historical-periods',
    id: `period:${hp.id}`,
    titleEn: hp.name.en,
    enWords: w,
    kmChars: countCharsKm(km),
    sourcesCount: hp.sourceIds.length,
    hasPhoto: false,
    hasAudioKm: audio.km.has(`period:${hp.id}`),
    hasAudioEn: audio.en.has(`period:${hp.id}`),
    tier: classifyTier(w),
  });
}

// Historical Figures
for (const fig of HISTORICAL_FIGURES) {
  const en = [fig.biography.en, ...fig.achievements.map((a) => a.en)].join(' ');
  const km = [fig.biography.km, ...fig.achievements.map((a) => a.km)].join(' ');
  const w = countWordsEn(en);
  rows.push({
    category: 'historical-figures',
    id: `figure:${fig.id}`,
    titleEn: fig.name.en,
    enWords: w,
    kmChars: countCharsKm(km),
    sourcesCount: fig.sourceIds.length,
    hasPhoto: false,
    hasAudioKm: audio.km.has(`figure:${fig.id}`),
    hasAudioEn: audio.en.has(`figure:${fig.id}`),
    tier: classifyTier(w),
  });
}

// Ancient Capitals
for (const cap of ANCIENT_CAPITALS) {
  const w = countWordsEn(cap.summary.en);
  rows.push({
    category: 'ancient-capitals',
    id: `capital:${cap.id}`,
    titleEn: cap.name.en,
    enWords: w,
    kmChars: countCharsKm(cap.summary.km),
    sourcesCount: cap.sourceIds.length,
    hasPhoto: false,
    hasAudioKm: audio.km.has(`capital:${cap.id}`),
    hasAudioEn: audio.en.has(`capital:${cap.id}`),
    tier: classifyTier(w),
  });
}

// Physical Geography
for (const pf of PHYSICAL_FEATURES) {
  const en = `${pf.summary.en} ${pf.environmentalSignificance.en}`;
  const km = `${pf.summary.km} ${pf.environmentalSignificance.km}`;
  const w = countWordsEn(en);
  rows.push({
    category: 'physical-geography',
    id: `physical:${pf.id}`,
    titleEn: pf.name.en,
    enWords: w,
    kmChars: countCharsKm(km),
    sourcesCount: pf.sourceIds.length,
    hasPhoto: false,
    hasAudioKm: audio.km.has(`physical:${pf.id}`),
    hasAudioEn: audio.en.has(`physical:${pf.id}`),
    tier: classifyTier(w),
  });
}

// Culture, UNESCO, Wildlife, Museum, Stories, Tours, Docs, Architecture, Festivals, Cuisine, Glossary
for (const c of CULTURAL_ARTICLES) {
  const en = `${c.summary.en} ${c.details.en}`;
  const km = `${c.summary.km} ${c.details.km}`;
  const w = countWordsEn(en);
  rows.push({
    category: 'culture',
    id: `culture:${c.id}`,
    titleEn: c.title.en,
    enWords: w,
    kmChars: countCharsKm(km),
    sourcesCount: c.sourceIds.length,
    hasPhoto: false,
    hasAudioKm: audio.km.has(`culture:${c.id}`),
    hasAudioEn: audio.en.has(`culture:${c.id}`),
    tier: classifyTier(w),
  });
}

for (const u of UNESCO_HERITAGE_ENTRIES) {
  const w = countWordsEn(u.significance.en);
  rows.push({
    category: 'unesco',
    id: `unesco:${u.id}`,
    titleEn: u.name.en,
    enWords: w,
    kmChars: countCharsKm(u.significance.km),
    sourcesCount: 1,
    hasPhoto: false,
    hasAudioKm: audio.km.has(`unesco:${u.id}`),
    hasAudioEn: audio.en.has(`unesco:${u.id}`),
    tier: classifyTier(w),
  });
}

for (const wItem of CAMBODIA_WILDLIFE) {
  const en = `${wItem.habitat.en} ${wItem.environmentalSignificance.en} ${wItem.iucnAssessmentNote.en}`;
  const km = `${wItem.habitat.km} ${wItem.environmentalSignificance.km} ${wItem.iucnAssessmentNote.km}`;
  const w = countWordsEn(en);
  rows.push({
    category: 'wildlife',
    id: `wildlife:${wItem.id}`,
    titleEn: wItem.commonName.en,
    enWords: w,
    kmChars: countCharsKm(km),
    sourcesCount: wItem.sourceIds.length,
    hasPhoto: false,
    hasAudioKm: false,
    hasAudioEn: false,
    tier: classifyTier(w),
  });
}

for (const m of MUSEUM_ARTIFACTS) {
  const en = `${m.summary.en} ${m.culturalSignificance.en}`;
  const km = `${m.summary.km} ${m.culturalSignificance.km}`;
  const w = countWordsEn(en);
  rows.push({
    category: 'museum',
    id: `museum:${m.id}`,
    titleEn: m.title.en,
    enWords: w,
    kmChars: countCharsKm(km),
    sourcesCount: (m as { sourceIds?: string[] }).sourceIds?.length ?? 1,
    hasPhoto: true,
    hasAudioKm: audio.km.has(`museum:${m.id}`),
    hasAudioEn: audio.en.has(`museum:${m.id}`),
    tier: classifyTier(w),
  });
}

for (const s of STORY_MAPS) {
  const en = [s.summary.en, ...s.chapters.map((c) => c.body.en)].join(' ');
  const km = [s.summary.km, ...s.chapters.map((c) => c.body.km)].join(' ');
  const w = countWordsEn(en);
  rows.push({
    category: 'story-maps',
    id: `story:${s.id}`,
    titleEn: s.title.en,
    enWords: w,
    kmChars: countCharsKm(km),
    sourcesCount: (s as { sourceIds?: string[] }).sourceIds?.length ?? 1,
    hasPhoto: true,
    hasAudioKm: audio.km.has(`story:${s.id}`),
    hasAudioEn: audio.en.has(`story:${s.id}`),
    tier: classifyTier(w),
  });
}

for (const t of GUIDED_TOURS) {
  const en = [t.description.en, ...t.stops.map((st) => st.narration.en)].join(' ');
  const km = [t.description.km, ...t.stops.map((st) => st.narration.km)].join(' ');
  const w = countWordsEn(en);
  rows.push({
    category: 'guided-tours',
    id: `tour:${t.id}`,
    titleEn: t.title.en,
    enWords: w,
    kmChars: countCharsKm(km),
    sourcesCount: 1,
    hasPhoto: false,
    hasAudioKm: audio.km.has(`tour:${t.id}`),
    hasAudioEn: audio.en.has(`tour:${t.id}`),
    tier: classifyTier(w),
  });
}

for (const d of HISTORICAL_DOCUMENTS) {
  const w = countWordsEn(d.description.en);
  rows.push({
    category: 'archive',
    id: `doc:${d.id}`,
    titleEn: d.title.en,
    enWords: w,
    kmChars: countCharsKm(d.description.km),
    sourcesCount: 1,
    hasPhoto: Boolean(d.imageSrc),
    hasAudioKm: false,
    hasAudioEn: false,
    tier: classifyTier(w),
  });
}

for (const st of KHMER_ARCHITECTURAL_STYLES) {
  const w = countWordsEn(`${st.primaryMaterials.en} ${st.keyCharacteristics.en}`);
  rows.push({
    category: 'architecture-styles',
    id: `arch:${st.id}`,
    titleEn: st.name.en,
    enWords: w,
    kmChars: countCharsKm(`${st.primaryMaterials.km} ${st.keyCharacteristics.km}`),
    sourcesCount: st.sourceIds.length,
    hasPhoto: false,
    hasAudioKm: false,
    hasAudioEn: false,
    tier: classifyTier(w),
  });
}

for (const f of CAMBODIAN_FESTIVALS) {
  const w = countWordsEn(`${f.historicalBackground.en} ${f.traditionalActivities.en}`);
  rows.push({
    category: 'festivals',
    id: `fest:${f.id}`,
    titleEn: f.name.en,
    enWords: w,
    kmChars: countCharsKm(`${f.historicalBackground.km} ${f.traditionalActivities.km}`),
    sourcesCount: f.sourceIds.length,
    hasPhoto: false,
    hasAudioKm: false,
    hasAudioEn: false,
    tier: classifyTier(w),
  });
}

for (const cu of CAMBODIAN_CUISINE) {
  const w = countWordsEn(`${cu.culturalBackground.en} ${cu.preparationOverview.en}`);
  rows.push({
    category: 'cuisine',
    id: `cuisine:${cu.id}`,
    titleEn: cu.name.en,
    enWords: w,
    kmChars: countCharsKm(`${cu.culturalBackground.km} ${cu.preparationOverview.km}`),
    sourcesCount: cu.sourceIds.length,
    hasPhoto: false,
    hasAudioKm: false,
    hasAudioEn: false,
    tier: classifyTier(w),
  });
}

for (const g of GLOSSARY_TERMS) {
  const w = countWordsEn(g.definition.en);
  rows.push({
    category: 'glossary',
    id: `glossary:${g.id}`,
    titleEn: g.term.en,
    enWords: w,
    kmChars: countCharsKm(g.definition.km),
    sourcesCount: 1,
    hasPhoto: false,
    hasAudioKm: audio.km.has(`glossary:${g.id}`),
    hasAudioEn: audio.en.has(`glossary:${g.id}`),
    tier: classifyTier(w),
  });
}

// Digital Library Books
const digitalBooks = await loadAllDigitalBooks();
for (const book of digitalBooks) {
  const en = [
    book.title.en,
    book.subtitle.en,
    book.introduction.en,
    ...book.chapters.flatMap((ch) => [
      ch.title.en,
      ch.quickOverview.en,
      ...ch.sections.flatMap((s) => [s.heading.en, ...s.paragraphs.map((p) => p.en)]),
      ...ch.keyTakeaways.map((k) => k.en),
    ]),
  ].join(' ');
  const km = [
    book.title.km,
    book.subtitle.km,
    book.introduction.km,
    ...book.chapters.flatMap((ch) => [
      ch.title.km,
      ch.quickOverview.km,
      ...ch.sections.flatMap((s) => [s.heading.km, ...s.paragraphs.map((p) => p.km)]),
      ...ch.keyTakeaways.map((k) => k.km),
    ]),
  ].join(' ');
  const w = countWordsEn(en);
  rows.push({
    category: 'digital-books',
    id: `book:${book.id}`,
    titleEn: book.title.en,
    enWords: w,
    kmChars: countCharsKm(km),
    sourcesCount: book.sourceIds.length,
    hasPhoto: Boolean(book.coverPhotoEntity),
    hasAudioKm: audio.km.has(`book:${book.id}`),
    hasAudioEn: audio.en.has(`book:${book.id}`),
    tier: classifyTier(w),
  });
}

// Historical Events
for (const ev of HISTORICAL_EVENTS) {
  const en = `${ev.title.en} ${ev.summary.en} ${ev.causes.en} ${ev.consequences.en}`;
  const km = `${ev.title.km} ${ev.summary.km} ${ev.causes.km} ${ev.consequences.km}`;
  const w = countWordsEn(en);
  rows.push({
    category: 'historical-events',
    id: `event:${ev.id}`,
    titleEn: ev.title.en,
    enWords: w,
    kmChars: countCharsKm(km),
    sourcesCount: ev.sourceIds.length,
    hasPhoto: false,
    hasAudioKm: false,
    hasAudioEn: false,
    tier: classifyTier(w),
  });
}

// Ancient Inscriptions
for (const ins of KHMER_INSCRIPTIONS) {
  const en = `${ins.title.en} ${ins.summary.en} ${ins.historicalSignificance.en}`;
  const km = `${ins.title.km} ${ins.summary.km} ${ins.historicalSignificance.km}`;
  const w = countWordsEn(en);
  rows.push({
    category: 'inscriptions',
    id: `inscription:${ins.id}`,
    titleEn: `${ins.kNumber} ${ins.title.en}`,
    enWords: w,
    kmChars: countCharsKm(km),
    sourcesCount: ins.sourceIds.length,
    hasPhoto: false,
    hasAudioKm: false,
    hasAudioEn: false,
    tier: classifyTier(w),
  });
}

// Aggregate by category
const byCat = new Map<string, AuditRow[]>();
for (const r of rows) {
  const arr = byCat.get(r.category) ?? [];
  arr.push(r);
  byCat.set(r.category, arr);
}

let totalEnWords = 0;
let totalKmChars = 0;
console.log('=== KHMER MAP BOOK CONTENT QUALITY AUDIT ===\n');
console.log(
  'Category'.padEnd(22) +
    'Count'.padStart(6) +
    'AvgEnW'.padStart(8) +
    'MinEnW'.padStart(8) +
    'MaxEnW'.padStart(8) +
    'TotEnW'.padStart(9) +
    'TotKmCh'.padStart(10) +
    'Stubs'.padStart(7) +
    'KmAud'.padStart(7),
);
console.log('-'.repeat(85));

for (const [cat, list] of byCat.entries()) {
  const sumW = list.reduce((s, r) => s + r.enWords, 0);
  const sumKm = list.reduce((s, r) => s + r.kmChars, 0);
  const minW = Math.min(...list.map((r) => r.enWords));
  const maxW = Math.max(...list.map((r) => r.enWords));
  const stubs = list.filter((r) => r.tier === 'stub(<80w)').length;
  const kmAud = list.filter((r) => r.hasAudioKm).length;
  totalEnWords += sumW;
  totalKmChars += sumKm;
  console.log(
    cat.padEnd(22) +
      String(list.length).padStart(6) +
      String(Math.round(sumW / list.length)).padStart(8) +
      String(minW).padStart(8) +
      String(maxW).padStart(8) +
      String(sumW).padStart(9) +
      String(sumKm).padStart(10) +
      String(stubs).padStart(7) +
      String(kmAud).padStart(7),
  );
}

console.log('-'.repeat(85));
console.log(
  `TOTAL ARTICLES: ${rows.length} | Total EN words: ${totalEnWords.toLocaleString()} (~${Math.round(totalEnWords / 200)} min) | Total KM chars: ${totalKmChars.toLocaleString()}`,
);
console.log(
  `Tiers: stub(<80w)=${rows.filter((r) => r.tier === 'stub(<80w)').length}, overview(80-249w)=${rows.filter((r) => r.tier === 'overview(80-249w)').length}, article(250-999w)=${rows.filter((r) => r.tier === 'article(250-999w)').length}, deep(1000+w)=${rows.filter((r) => r.tier === 'deep(1000+w)').length}`,
);
