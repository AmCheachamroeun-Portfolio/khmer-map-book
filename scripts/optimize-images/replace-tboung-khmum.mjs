#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const UA = 'KhmerMapBook/1.2 (https://github.com/AmCheachamroeun-Portfolio/khmer-map-book; educational atlas)';
const ALLOWED_LICENSES = [
  'cc0', 'public domain', 'pd', 'cc by 2.0', 'cc by 3.0', 'cc by 4.0',
  'cc-by-2.0', 'cc-by-3.0', 'cc-by-4.0',
  'cc by-sa 2.0', 'cc by-sa 3.0', 'cc by-sa 4.0',
  'cc-by-sa-2.0', 'cc-by-sa-3.0', 'cc-by-sa-4.0',
];
const stripHtml = (s = '') => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

async function searchCommons(query) {
  const p = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: `${query} filetype:bitmap`,
    gsrnamespace: '6',
    gsrlimit: '15',
    prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata',
    iiurlwidth: '1400',
    format: 'json',
  });
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${p}`, {
    headers: { 'User-Agent': UA },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const candidates = [];
  for (const pg of Object.values(data.query?.pages ?? {})) {
    const ii = pg.imageinfo?.[0];
    if (!ii || !ii.url) continue;
    if (ii.width < 900 || ii.width <= ii.height) continue; // landscape only
    const title = pg.title || '';
    if (/poster|election|voting|map|flag|seal|logo|sign|banner/i.test(title)) continue;
    const meta = ii.extmetadata ?? {};
    const desc = stripHtml(meta.ImageDescription?.value || '');
    if (/poster|election|voting|ballot|campaign/i.test(desc)) continue;
    const lic = stripHtml(meta.LicenseShortName?.value || '');
    if (!ALLOWED_LICENSES.some((a) => lic.toLowerCase().includes(a))) continue;
    candidates.push({
      title,
      downloadUrl: ii.thumburl || ii.url,
      descriptionUrl: ii.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(title)}`,
      originalWidth: ii.width,
      originalHeight: ii.height,
      photographer: stripHtml(meta.Artist?.value || meta.Credit?.value || 'Wikimedia Commons Contributor').slice(0, 120),
      license: lic,
      licenseUrl: meta.LicenseUrl?.value || 'https://creativecommons.org/licenses/by-sa/4.0/',
      desc: desc || 'Landscape of Tboung Khmum Province, Cambodia',
    });
  }
  return candidates;
}

const queries = [
  '"Tboung Khmum" Cambodia',
  '"Suong" Cambodia',
  '"Preah Theat" Cambodia',
  '"Chup" rubber Cambodia',
];

let chosen = null;
for (const q of queries) {
  const cands = await searchCommons(q);
  console.log(`Query ${q} -> ${cands.length} landscape candidates`);
  for (const c of cands) {
    console.log(`  - ${c.title} (${c.originalWidth}x${c.originalHeight}, ${c.license}): ${c.desc.slice(0, 90)}`);
  }
  if (cands.length > 0 && !chosen) chosen = cands[0];
}

if (!chosen) {
  console.error('No suitable landscape photograph found.');
  process.exit(1);
}

console.log('\nSelected:', chosen.title);
const imgRes = await fetch(chosen.downloadUrl, { headers: { 'User-Agent': UA } });
if (!imgRes.ok) throw new Error(`Download HTTP ${imgRes.status}`);
const rawBuf = Buffer.from(await imgRes.arrayBuffer());

const outDir = path.resolve('public/images/provinces/tboung-khmum');
await fs.mkdir(outDir, { recursive: true });
const fullPath = path.join(outDir, 'tboung-khmum-1.webp');
const thumbPath = path.join(outDir, 'tboung-khmum-1-thumb.webp');

const fullInfo = await sharp(rawBuf).resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 82 }).toFile(fullPath);
const thumbInfo = await sharp(rawBuf).resize({ width: 640, withoutEnlargement: true }).webp({ quality: 78 }).toFile(thumbPath);
const sha256 = crypto.createHash('sha256').update(await fs.readFile(fullPath)).digest('hex');

const newEntry = {
  id: 'provinces-tboung-khmum-1',
  scope: 'provinces',
  entityId: 'tboung-khmum',
  src: '/images/provinces/tboung-khmum/tboung-khmum-1.webp',
  thumbSrc: '/images/provinces/tboung-khmum/tboung-khmum-1-thumb.webp',
  width: fullInfo.width,
  height: fullInfo.height,
  thumbWidth: thumbInfo.width,
  thumbHeight: thumbInfo.height,
  fileSizeBytes: fullInfo.size,
  originalWidth: chosen.originalWidth,
  originalHeight: chosen.originalHeight,
  captionEn: chosen.desc.slice(0, 220),
  captionKm: 'ទេសភាពខេត្តត្បូងឃ្មុំ ប្រទេសកម្ពុជា',
  altEn: 'Landscape photograph of Tboung Khmum Province, Cambodia',
  altKm: 'រូបភាពទេសភាពខេត្តត្បូងឃ្មុំ ប្រទេសកម្ពុជា',
  photographer: chosen.photographer,
  license: chosen.license,
  licenseUrl: chosen.licenseUrl,
  sourceOrganization: 'Wikimedia Commons',
  sourceUrl: chosen.descriptionUrl,
  wikimediaFile: chosen.title,
  modifications: 'Resized and transcoded to responsive WebP variants with Sharp; original aspect ratio and colors preserved.',
  sha256,
  retrievedAt: new Date().toISOString().slice(0, 10),
};

for (const mp of ['src/data/generated/photo-manifest.json', 'public/images/manifest.json']) {
  const abs = path.resolve(mp);
  const json = JSON.parse(await fs.readFile(abs, 'utf-8'));
  const idx = json.photos.findIndex((p) => p.id === 'provinces-tboung-khmum-1');
  if (idx >= 0) json.photos[idx] = newEntry;
  await fs.writeFile(abs, JSON.stringify(json, null, 2) + '\n', 'utf-8');
}
console.log('Updated Tboung Khmum photo cleanly:', newEntry.wikimediaFile);
