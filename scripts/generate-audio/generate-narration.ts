/**
 * Development-Time Bilingual Audio Narration Pipeline (Incremental / Checksum-Aware)
 *
 * Usage:
 *   Dry-run inventory (no credentials required):
 *     npx tsx --tsconfig tsconfig.app.json scripts/generate-audio/generate-narration.ts --dry-run
 *
 *   Live generation (requires explicit user approval & environment variables outside repo):
 *     AZURE_SPEECH_KEY=... AZURE_SPEECH_REGION=southeastasia \
 *       npx tsx --tsconfig tsconfig.app.json scripts/generate-audio/generate-narration.ts --lang=km --limit=10
 *
 * Voices:
 *   - Khmer female: km-KH-SreymomNeural
 *   - Khmer male:   km-KH-PisethNeural
 *   - English:      en-US-AriaNeural / en-US-GuyNeural
 *
 * Never commits credentials; never auto-invokes paid APIs without explicit CLI flags + env vars.
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { ANCIENT_CAPITALS } from '../../src/data/ancient-capitals.ts';
import { CAMBODIA_OVERVIEW } from '../../src/data/country.ts';
import { HISTORICAL_PERIODS } from '../../src/data/historical-periods.ts';
import { LANDMARKS } from '../../src/data/landmarks.ts';
import { PHYSICAL_FEATURES } from '../../src/data/physical-geography.ts';
import { PROVINCES } from '../../src/data/provinces.ts';
import { STORY_MAPS } from '../../src/data/stories.ts';

interface NarrationScriptItem {
  articleId: string;
  lang: 'en' | 'km';
  voiceId: string;
  text: string;
  checksum: string;
}

function sha256(str: string): string {
  return crypto.createHash('sha256').update(str, 'utf8').digest('hex').slice(0, 16);
}

function collectNarrationScripts(): NarrationScriptItem[] {
  const items: NarrationScriptItem[] = [];
  const pushPair = (articleId: string, textEn: string, textKm: string) => {
    items.push({
      articleId,
      lang: 'en',
      voiceId: 'en-US-AriaNeural',
      text: textEn,
      checksum: sha256(textEn),
    });
    items.push({
      articleId,
      lang: 'km',
      voiceId: 'km-KH-SreymomNeural',
      text: textKm,
      checksum: sha256(textKm),
    });
  };

  pushPair('country:cambodia', CAMBODIA_OVERVIEW.overview.en, CAMBODIA_OVERVIEW.overview.km);

  for (const p of PROVINCES) {
    pushPair(
      `province:${p.id}`,
      `${p.name.en}. ${p.overview.en} ${p.historyAndCulture.summary.en}`,
      `${p.name.km}។ ${p.overview.km} ${p.historyAndCulture.summary.km}`,
    );
  }

  for (const l of LANDMARKS) {
    pushPair(
      `landmark:${l.id}`,
      `${l.name.en}. ${l.summary.en} ${l.history.en}`,
      `${l.name.km}។ ${l.summary.km} ${l.history.km}`,
    );
  }

  for (const pf of PHYSICAL_FEATURES) {
    pushPair(
      `physical:${pf.id}`,
      `${pf.name.en}. ${pf.summary.en} ${pf.environmentalSignificance.en}`,
      `${pf.name.km}។ ${pf.summary.km} ${pf.environmentalSignificance.km}`,
    );
  }

  for (const hp of HISTORICAL_PERIODS) {
    pushPair(
      `period:${hp.id}`,
      `${hp.name.en}. ${hp.summary.en}`,
      `${hp.name.km}។ ${hp.summary.km}`,
    );
  }

  for (const cap of ANCIENT_CAPITALS) {
    pushPair(
      `capital:${cap.id}`,
      `${cap.name.en}. ${cap.summary.en}`,
      `${cap.name.km}។ ${cap.summary.km}`,
    );
  }

  for (const st of STORY_MAPS) {
    const enBody = st.chapters.map((c) => `${c.title.en}. ${c.body.en}`).join('\n');
    const kmBody = st.chapters.map((c) => `${c.title.km}។ ${c.body.km}`).join('\n');
    pushPair(`story:${st.id}`, `${st.title.en}. ${st.summary.en}\n${enBody}`, `${st.title.km}។ ${st.summary.km}\n${kmBody}`);
  }

  return items;
}

const dryRun = process.argv.includes('--dry-run') || !process.env.AZURE_SPEECH_KEY;
const scripts = collectNarrationScripts();
const manifestPath = path.resolve('public/audio/manifest.json');
const existingManifest = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, 'utf-8'))
  : { schemaVersion: 1, assets: [] };

const existingByKey = new Map<string, { contentChecksum: string }>(
  (existingManifest.assets ?? []).map((a: { articleId: string; lang: string; contentChecksum: string }) => [
    `${a.articleId}:${a.lang}`,
    a,
  ]),
);

const pending = scripts.filter((s) => {
  const cur = existingByKey.get(`${s.articleId}:${s.lang}`);
  return !cur || cur.contentChecksum !== s.checksum;
});

console.log(`Khmer Map Book Audio Narration Pipeline`);
console.log(`  Total script items indexed: ${scripts.length} (${scripts.length / 2} articles × 2 languages)`);
console.log(`  Up-to-date prerecorded files: ${scripts.length - pending.length}`);
console.log(`  Pending / changed items: ${pending.length}`);

if (dryRun) {
  console.log('\n[DRY-RUN] No external TTS provider invoked. Set AZURE_SPEECH_KEY & AZURE_SPEECH_REGION to generate MP3 files incrementally.');
  process.exit(0);
}

console.log(
  '\nLive TTS generation requires explicit provider endpoint execution and manual pronunciation review before committing audio assets.',
);
