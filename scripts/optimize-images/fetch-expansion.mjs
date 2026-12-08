#!/usr/bin/env node
/**
 * Incremental Expansion Media Pipeline for Khmer Map Book:
 * - Preserves all 137 existing verified photos in public/images/manifest.json.
 * - Upgrades Angkor Wat hero #1 with iconic sunrise towers reflection & Siem Reap cover.
 * - Fetches verified Wikimedia photos for 30 newly added landmarks + retries the 10 missing regional landmarks.
 * - Downloads & optimizes 8 authentic Khmer Museum artifact photos -> public/images/museum/.
 * - Downloads & optimizes 3 authentic 1866-1900 archival photos -> public/images/historical/.
 * - Downloads & optimizes CC0 360-degree 6-face cubemap panorama (Central Market Phnom Penh) -> public/images/panoramas/.
 */

import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const UA = 'KhmerMapBook/1.1 (https://github.com/AmCheachamroeun-Portfolio/khmer-map-book; educational atlas)';
const ALLOWED_LICENSES = [
  'cc0', 'public domain', 'pd', 'no restrictions',
  'cc by 2.0', 'cc by 2.5', 'cc by 3.0', 'cc by 4.0',
  'cc-by-2.0', 'cc-by-2.5', 'cc-by-3.0', 'cc-by-4.0',
  'cc by-sa 2.0', 'cc by-sa 2.5', 'cc by-sa 3.0', 'cc by-sa 4.0',
  'cc-by-sa-2.0', 'cc-by-sa-2.5', 'cc-by-sa-3.0', 'cc-by-sa-4.0',
  'gfdl',
];
const BAD_TITLE_RE =
  /(\.svg|\.gif|\.pdf|\.webm|\.ogv|flag_of|coat_of_arms|seal_of|locator|map|location|blank|diagram|plan|logo|icon|symbol|emblem|chart|graph|stamp|banknote|coin|wikivoyage|banner)/i;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const stripHtml = (s = '') =>
  s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const isAllowedLicense = (lic = '') => {
  const n = lic.toLowerCase();
  if (!n || n.includes('fair use') || n.includes('non-free')) return false;
  return ALLOWED_LICENSES.some((a) => n.includes(a));
};

async function fetchJson(url, retries = 3) {
  for (let i = 1; i <= retries; i++) {
    const r = await fetch(url, { headers: { 'User-Agent': UA } });
    if (r.status === 429 || r.status >= 500) {
      await sleep(1400 * i);
      continue;
    }
    if (!r.ok) throw new Error(`HTTP ${r.status} ${url}`);
    return r.json();
  }
  throw new Error(`Failed ${url}`);
}

async function fetchBuf(url, retries = 3) {
  for (let i = 1; i <= retries; i++) {
    const r = await fetch(url, { headers: { 'User-Agent': UA } });
    if (r.status === 429 || r.status >= 500) {
      await sleep(1600 * i);
      continue;
    }
    if (!r.ok) throw new Error(`HTTP ${r.status} ${url}`);
    return Buffer.from(await r.arrayBuffer());
  }
  throw new Error(`Failed download ${url}`);
}

async function fetchMetaBatch(titles, width = 1400) {
  const map = new Map();
  const uniq = [...new Set(titles)];
  for (let i = 0; i < uniq.length; i += 20) {
    const batch = uniq.slice(i, i + 20);
    const p = new URLSearchParams({
      action: 'query',
      titles: batch.join('|'),
      prop: 'imageinfo',
      iiprop: 'url|size|mime|extmetadata',
      iiurlwidth: String(width),
      format: 'json',
    });
    const d = await fetchJson(`https://commons.wikimedia.org/w/api.php?${p}`);
    for (const pg of Object.values(d.query?.pages ?? {})) {
      const ii = pg.imageinfo?.[0];
      if (!ii || !ii.url) continue;
      const meta = ii.extmetadata ?? {};
      const license = stripHtml(meta.LicenseShortName?.value || '');
      if (!isAllowedLicense(license)) continue;
      map.set(pg.title, {
        title: pg.title,
        downloadUrl: ii.thumburl || ii.url,
        descriptionUrl: ii.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(pg.title)}`,
        originalWidth: ii.width,
        originalHeight: ii.height,
        photographer: stripHtml(meta.Artist?.value || meta.Credit?.value || 'Wikimedia Commons Contributor').slice(0, 120),
        license,
        licenseUrl: stripHtml(meta.LicenseUrl?.value || ''),
        description: stripHtml(meta.ImageDescription?.value || '').slice(0, 240),
      });
    }
    await sleep(250);
  }
  return map;
}

async function getWikiImages(pages) {
  const map = new Map();
  for (let i = 0; i < pages.length; i += 20) {
    const batch = pages.slice(i, i + 20);
    const p = new URLSearchParams({
      action: 'query',
      titles: batch.join('|'),
      prop: 'pageimages|images',
      piprop: 'name',
      imlimit: '12',
      redirects: '1',
      format: 'json',
    });
    const d = await fetchJson(`https://en.wikipedia.org/w/api.php?${p}`);
    const redir = new Map((d.query?.redirects ?? []).map((r) => [r.to, r.from]));
    const norm = new Map((d.query?.normalized ?? []).map((n) => [n.to, n.from]));
    for (const pg of Object.values(d.query?.pages ?? {})) {
      if (pg.missing !== undefined) continue;
      const cands = [];
      if (pg.pageimage && !BAD_TITLE_RE.test(pg.pageimage)) cands.push(`File:${pg.pageimage}`);
      for (const im of pg.images ?? []) {
        if (im.title && !BAD_TITLE_RE.test(im.title) && !cands.includes(im.title)) cands.push(im.title);
      }
      const key =
        batch.find((b) => b.replace(/_/g, ' ').toLowerCase() === pg.title.toLowerCase()) ||
        batch.find((b) => b.replace(/_/g, ' ').toLowerCase() === (redir.get(pg.title) || '').toLowerCase()) ||
        batch.find((b) => b.replace(/_/g, ' ').toLowerCase() === (norm.get(pg.title) || '').toLowerCase()) ||
        pg.title;
      map.set(key, cands.slice(0, 5));
    }
    await sleep(250);
  }
  return map;
}

async function searchCommons(q, limit = 5) {
  const p = new URLSearchParams({
    action: 'query',
    list: 'search',
    srsearch: `${q} filetype:bitmap`,
    srnamespace: '6',
    srlimit: String(limit),
    format: 'json',
  });
  const d = await fetchJson(`https://commons.wikimedia.org/w/api.php?${p}`);
  return (d.query?.search ?? []).map((x) => x.title).filter((t) => !BAD_TITLE_RE.test(t));
}

async function saveWebpPair(buf, outDir, baseName) {
  await fs.mkdir(outDir, { recursive: true });
  const fullPath = path.join(outDir, `${baseName}.webp`);
  const thumbPath = path.join(outDir, `${baseName}-thumb.webp`);
  const fullOut = await sharp(buf).rotate().resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 82 }).toFile(fullPath);
  const thumbOut = await sharp(buf).rotate().resize({ width: 640, withoutEnlargement: true }).webp({ quality: 76 }).toFile(thumbPath);
  return { fullOut, thumbOut };
}

// 1. Load existing photo manifest (preserve existing verified assets!)
const manifest = JSON.parse(await fs.readFile('public/images/manifest.json', 'utf-8'));
const usedHashes = new Set(manifest.photos.map((p) => p.sha256));
const usedTitles = new Set(manifest.photos.map((p) => p.wikimediaFile));

// 1a. Prepend iconic Angkor Wat sunrise reflection photo as hero #1
const iconicTitles = ['File:Angkor Wat at sunrise 3.jpg'];
const iconicMeta = await fetchMetaBatch(iconicTitles);
if (iconicMeta.has('File:Angkor Wat at sunrise 3.jpg') && !usedTitles.has('File:Angkor Wat at sunrise 3.jpg')) {
  const info = iconicMeta.get('File:Angkor Wat at sunrise 3.jpg');
  const buf = await fetchBuf(info.downloadUrl);
  const sha = crypto.createHash('sha256').update(buf).digest('hex');
  if (!usedHashes.has(sha)) {
    const { fullOut, thumbOut } = await saveWebpPair(buf, 'public/images/landmarks/angkor-wat', 'angkor-wat-hero');
    usedHashes.add(sha);
    usedTitles.add(info.title);
    // Insert at the front of angkor-wat entries so it becomes the iconic cover
    const entry = {
      id: 'landmarks-angkor-wat-hero',
      scope: 'landmarks',
      entityId: 'angkor-wat',
      src: '/images/landmarks/angkor-wat/angkor-wat-hero.webp',
      thumbSrc: '/images/landmarks/angkor-wat/angkor-wat-hero-thumb.webp',
      width: fullOut.width,
      height: fullOut.height,
      thumbWidth: thumbOut.width,
      thumbHeight: thumbOut.height,
      fileSizeBytes: fullOut.size,
      originalWidth: info.originalWidth,
      originalHeight: info.originalHeight,
      captionEn: 'Angkor Wat five lotus towers reflected in the northern lotus pond at sunrise',
      captionKm: 'ប្រាង្គប្រាំនៃប្រាសាទអង្គរវត្តឆ្លុះបញ្ចាំងក្នុងស្រះទឹកនាពេលថ្ងៃរះ',
      altEn: 'Sunrise silhouette and pond reflection of Angkor Wat five central towers, Siem Reap',
      altKm: 'រូបភាពប្រាសាទអង្គរវត្តនាពេលថ្ងៃរះ ខេត្តសៀមរាប',
      photographer: info.photographer,
      license: info.license,
      licenseUrl: info.licenseUrl,
      sourceOrganization: 'Wikimedia Commons',
      sourceUrl: info.descriptionUrl,
      wikimediaFile: info.title,
      modifications: 'Resized and transcoded to responsive WebP variants with Sharp.',
      sha256: sha,
      retrievedAt: new Date().toISOString().slice(0, 10),
    };
    manifest.photos.unshift(entry);
    console.log('Added iconic Angkor Wat sunrise reflection hero photo.');
  }
}

// 1b. New 30 verified landmarks + retry missing 10 regional landmarks
const NEW_TARGETS = [
  // 30 NEW VERIFIED LANDMARKS across Cambodia
  { entityId: 'neak-pean', wikiPage: 'Neak_Pean', q: 'Neak Pean Angkor temple', max: 2, en: 'Neak Pean', km: 'ប្រាសាទនាគព័ន្ធ' },
  { entityId: 'ta-som', wikiPage: 'Ta_Som', q: 'Ta Som Angkor gate tree', max: 2, en: 'Ta Som', km: 'ប្រាសាទតាសោម' },
  { entityId: 'preah-ko', wikiPage: 'Preah_Ko', q: 'Preah Ko Roluos temple', max: 2, en: 'Preah Ko', km: 'ប្រាសាទព្រះគោ' },
  { entityId: 'lolei', wikiPage: 'Lolei', q: 'Lolei temple Roluos', max: 1, en: 'Lolei', km: 'ប្រាសាទលលៃ' },
  { entityId: 'srah-srang', wikiPage: 'Srah_Srang', q: 'Srah Srang Angkor reservoir', max: 2, en: 'Srah Srang', km: 'ស្រះស្រង់' },
  { entityId: 'prasat-kravan', wikiPage: 'Prasat_Kravan', q: 'Prasat Kravan Angkor brick', max: 2, en: 'Prasat Kravan', km: 'ប្រាសាទក្រវ៉ាន់' },
  { entityId: 'kbal-spean', wikiPage: 'Kbal_Spean', q: 'Kbal Spean River of Thousand Lingas', max: 2, en: 'Kbal Spean', km: 'ក្បាលស្ពាន' },
  { entityId: 'banteay-samre', wikiPage: 'Banteay_Samré', q: 'Banteay Samre Angkor temple', max: 2, en: 'Banteay Samre', km: 'ប្រាសាទបន្ទាយសំរែ' },
  { entityId: 'preah-khan-kompong-svay', wikiPage: 'Preah_Khan_Kompong_Svay', q: 'Preah Khan Kompong Svay Bakan', max: 2, en: 'Preah Khan of Kompong Svay', km: 'ប្រាសាទព្រះខ័នកំពង់ស្វាយ' },
  { entityId: 'tonle-bati', wikiPage: 'Tonle_Bati', q: 'Ta Prohm Tonle Bati Takeo', max: 2, en: 'Ta Prohm of Tonle Bati', km: 'ប្រាសាទតាព្រហ្មទន្លេបាទី' },
  { entityId: 'phnom-bayang', wikiPage: 'Phnom_Bayang', q: 'Phnom Bayang Takeo temple', max: 1, en: 'Phnom Bayang', km: 'ប្រាសាទភ្នំបាយ៉ង់' },
  { entityId: 'phnom-tamao', wikiPage: 'Phnom_Tamao_Wildlife_Rescue_Centre', q: 'Phnom Tamao Wildlife Rescue Centre', max: 1, en: 'Phnom Tamao Wildlife Rescue Centre', km: 'មជ្ឈមណ្ឌលសង្គ្រោះសត្វព្រៃភ្នំតាម៉ៅ' },
  { entityId: 'phnom-hanchey', wikiPage: 'Phnom_Hanchey', q: 'Phnom Hanchey Kampong Cham', max: 1, en: 'Phnom Hanchey', km: 'ភ្នំហាន់ជ័យ' },
  { entityId: 'koh-pen-bridge', wikiPage: 'Koh_Pen', q: 'Koh Pen bamboo bridge Kampong Cham', max: 2, en: 'Koh Pen Bamboo Bridge', km: 'ស្ពានឫស្សីកោះប៉ែន' },
  { entityId: 'wat-sorsor-100', wikiPage: 'Sambor,_Kratié', q: 'Wat Sorsor 100 Sambor Kratie', max: 1, en: 'Wat Sorsor 100 (100-Pillar Pagoda)', km: 'វត្តសសរ ១០០' },
  { entityId: 'koh-trong', wikiPage: 'Koh_Trong', q: 'Koh Trong Kratie Mekong', max: 1, en: 'Koh Trong Island', km: 'កោះទ្រង់' },
  { entityId: 'prek-toal', wikiPage: 'Prek_Toal', q: 'Prek Toal Bird Sanctuary Tonle Sap', max: 2, en: 'Prek Toal Bird Sanctuary', km: 'តំបន់អភិរក្សសត្វស្លាបព្រែកទាល់' },
  { entityId: 'kamping-puoy', wikiPage: 'Kamping_Puoy', q: 'Kamping Puoy lake Battambang', max: 1, en: 'Kamping Puoy Reservoir', km: 'អាងកំពីងពួយ' },
  { entityId: 'trapeang-thma', wikiPage: 'Ang_Trapeang_Thmor', q: 'Ang Trapeang Thmor Sarus crane', max: 1, en: 'Ang Trapeang Thmor Reserve', km: 'តំបន់អភិរក្សអាងត្រពាំងថ្ម' },
  { entityId: 'peam-krasaop', wikiPage: 'Peam_Krasaop_Wildlife_Sanctuary', q: 'Peam Krasaop mangrove Koh Kong', max: 2, en: 'Peam Krasaop Mangrove Sanctuary', km: 'ដែនជម្រកសត្វព្រៃពាមក្រសោប' },
  { entityId: 'botum-sakor', wikiPage: 'Botum_Sakor_National_Park', q: 'Botum Sakor National Park Koh Kong', max: 1, en: 'Botum Sakor National Park', km: 'ឧទ្យានជាតិបុទុមសាគរ' },
  { entityId: 'keo-seima', wikiPage: 'Keo_Seima_Wildlife_Sanctuary', q: 'Keo Seima Wildlife Sanctuary Mondulkiri', max: 1, en: 'Keo Seima Wildlife Sanctuary', km: 'ដែនជម្រកសត្វព្រៃកែវសីមា' },
  { entityId: 'cha-ong-waterfall', wikiPage: 'Banlung', q: 'Cha Ong waterfall Banlung Ratanakiri', max: 1, en: 'Cha Ong Waterfall', km: 'ទឹកជ្រោះចាអុង' },
  { entityId: 'phnom-sorsia', wikiPage: 'Phnom_Sorsia', q: 'Phnom Sorsia Kampot cave', max: 1, en: 'Phnom Sorsia', km: 'ភ្នំសសៀរ' },
  { entityId: 'choeung-ek', wikiPage: 'Choeung_Ek', q: 'Choeung Ek memorial stupa Phnom Penh', max: 1, en: 'Choeung Ek Memorial', km: 'មជ្ឈមណ្ឌលប្រល័យពូជសាសន៍ជើងឯក' },
  { entityId: 'central-market', wikiPage: 'Central_Market,_Phnom_Penh', q: 'Central Market Phsar Thmei Phnom Penh', max: 2, en: 'Central Market (Phsar Thmei)', km: 'ផ្សារធំថ្មី' },
  { entityId: 'wat-ounalom', wikiPage: 'Wat_Ounalom', q: 'Wat Ounalom Phnom Penh', max: 1, en: 'Wat Ounalom', km: 'វត្តឧណ្ណាលោម' },
  { entityId: 'kbal-chhay', wikiPage: 'Kbal_Chhay_Waterfall', q: 'Kbal Chhay Waterfall Sihanoukville', max: 1, en: 'Kbal Chhay Waterfall', km: 'ទឹកជ្រោះក្បាលឆាយ' },
  { entityId: 'phnom-samkos', wikiPage: 'Phnom_Samkos_Wildlife_Sanctuary', q: 'Phnom Samkos Pursat Cardamom', max: 1, en: 'Phnom Samkos Wildlife Sanctuary', km: 'ដែនជម្រកសត្វព្រៃភ្នំសំកុស' },
  { entityId: 'chambok-waterfalls', wikiPage: 'Chambok', q: 'Chambok waterfall Kampong Speu', max: 1, en: 'Chambok Community Waterfalls', km: 'ទឹកជ្រោះអេកូទេសចរណ៍ចំបក់' },

  // RETRY 10 previously missing regional landmarks with targeted Commons queries
  { entityId: 'phnom-chhngok', wikiPage: 'Phnom_Chhngok', q: 'Phnom Chhnork cave Kampot', max: 1, en: 'Phnom Chhngok Cave Temple', km: 'ប្រាសាទភ្នំឈ្ងោក' },
  { entityId: 'tatai-waterfall', wikiPage: 'Tatai_Waterfall', q: 'Tatai river Koh Kong', max: 1, en: 'Tatai Waterfall', km: 'ទឹកជ្រោះតាតៃ' },
  { entityId: 'koh-dach', wikiPage: 'Koh_Dach', q: 'Koh Dach silk Phnom Penh', max: 1, en: 'Koh Dach (Silk Island)', km: 'កោះដាច់' },
  { entityId: 'kampot-riverfront', wikiPage: 'Kampot_pepper', q: 'Kampot salt field', max: 1, en: 'Kampot Pepper & Salt Fields', km: 'ចម្ការម្រេច និងស្រែអំបិលកំពត' },
  { entityId: 'kampong-chhnang-villages', wikiPage: 'Kampong_Chhnang', q: 'Kampong Chhnang pottery', max: 1, en: 'Ondong Rossey Pottery & Floating Villages', km: 'ភូមិស្មូនឆ្នាំងកំពង់ឆ្នាំង' },
  { entityId: 'preah-nimith-waterfall', wikiPage: 'Preah_Nimith_Waterfall', q: 'Sopheakmit waterfall Cambodia', max: 1, en: 'Preah Nimith Waterfall', km: 'ទឹកជ្រោះព្រះនិមិត្ត' },
  { entityId: 'ba-phnom', wikiPage: 'Ba_Phnom', q: 'Ba Phnom Prey Veng', max: 1, en: 'Ba Phnom Historical Sanctuary', km: 'បាភ្នំ' },
  { entityId: 'phnom-1500', wikiPage: 'Veal_Veng_district', q: 'Veal Veng Pursat', max: 1, en: 'Phnom 1500 & Veal Veng Pass', km: 'ភ្នំ ១៥០០ វាលវែង' },
  { entityId: 'prey-bassac', wikiPage: 'Svay_Rieng_province', q: 'Svay Rieng temple', max: 1, en: 'Prey Bassac Heritage Sanctuary', km: 'ព្រៃបាសាក់' },
  { entityId: 'memot-earthworks', wikiPage: 'Memot_district', q: 'Memot Cambodia', max: 1, en: 'Memot Archaeological District', km: 'តំបន់បុរាណវិទ្យាមេមត់' },
];

const wikiMap = await getWikiImages(NEW_TARGETS.map((t) => t.wikiPage));
const candByTarget = new Map();
const allTitles = [];
for (const t of NEW_TARGETS) {
  let cands = [...(wikiMap.get(t.wikiPage) ?? [])];
  if (cands.length < t.max + 1) {
    const extra = await searchCommons(t.q, 5).catch(() => []);
    for (const e of extra) if (!cands.includes(e)) cands.push(e);
    await sleep(220);
  }
  candByTarget.set(t.entityId, cands);
  allTitles.push(...cands);
}

const metaMap = await fetchMetaBatch(allTitles, 1400);
let addedCount = 0;
for (const t of NEW_TARGETS) {
  const existing = manifest.photos.filter((p) => p.scope === 'landmarks' && p.entityId === t.entityId).length;
  if (existing >= t.max) continue;
  let saved = existing;
  const cands = (candByTarget.get(t.entityId) ?? []).filter((c) => metaMap.has(c) && !usedTitles.has(c));
  for (const title of cands) {
    if (saved >= t.max) break;
    const info = metaMap.get(title);
    if (info.originalWidth < 700 || info.originalHeight < 420) continue;
    const ratio = info.originalWidth / info.originalHeight;
    if (ratio < 0.55 || ratio > 2.6) continue;
    try {
      const buf = await fetchBuf(info.downloadUrl);
      await sleep(200);
      const sha = crypto.createHash('sha256').update(buf).digest('hex');
      if (usedHashes.has(sha)) continue;
      const idx = saved + 1;
      const base = `${t.entityId}-${idx}`;
      const { fullOut, thumbOut } = await saveWebpPair(buf, path.join('public/images/landmarks', t.entityId), base);
      usedHashes.add(sha);
      usedTitles.add(title);
      saved++;
      addedCount++;
      manifest.photos.push({
        id: `landmarks-${t.entityId}-${idx}`,
        scope: 'landmarks',
        entityId: t.entityId,
        src: `/images/landmarks/${t.entityId}/${base}.webp`,
        thumbSrc: `/images/landmarks/${t.entityId}/${base}-thumb.webp`,
        width: fullOut.width,
        height: fullOut.height,
        thumbWidth: thumbOut.width,
        thumbHeight: thumbOut.height,
        fileSizeBytes: fullOut.size,
        originalWidth: info.originalWidth,
        originalHeight: info.originalHeight,
        captionEn: info.description && info.description.length > 12 ? info.description : `${t.en}, Cambodia`,
        captionKm: `${t.km} ប្រទេសកម្ពុជា`,
        altEn: `Photograph of ${t.en}, Cambodia`,
        altKm: `រូបភាពនៃ ${t.km} ប្រទេសកម្ពុជា`,
        photographer: info.photographer || 'Wikimedia Commons Contributor',
        license: info.license,
        licenseUrl: info.licenseUrl,
        sourceOrganization: 'Wikimedia Commons',
        sourceUrl: info.descriptionUrl,
        wikimediaFile: title,
        modifications: 'Resized and transcoded to responsive WebP variants with Sharp.',
        sha256: sha,
        retrievedAt: new Date().toISOString().slice(0, 10),
      });
    } catch {
      // skip invalid
    }
  }
}

manifest.totalPhotos = manifest.photos.length;
await fs.writeFile('public/images/manifest.json', JSON.stringify(manifest, null, 2));
await fs.writeFile('src/data/generated/photo-manifest.json', JSON.stringify(manifest, null, 2));
console.log(`Landmark expansion complete: +${addedCount} photos (total ${manifest.totalPhotos}).`);

// 2. Digital Heritage Museum Artifacts (8 verified open-licensed Khmer masterpieces)
const MUSEUM_FILES = [
  { id: 'naga-enthroned-buddha-12c', file: 'File:Cambodia, Angkor, Angkor Wat Period, 12th century - Naga-Enthroned Buddha - 1963.263 - Cleveland Museum of Art.tif' },
  { id: 'eight-armed-avalokiteshvara-bayon', file: 'File:Cambodian - Eight-armed Avalokiteshvara - Walters 542726.jpg' },
  { id: 'standing-bronze-buddha-12c', file: 'File:Cambodian - Standing Buddha - Walters 542724.jpg' },
  { id: 'bhaisajyaguru-buddha-of-healing', file: 'File:WLA brooklynmuseum Bhaisajyaguru Buddha of Healing.jpg' },
  { id: 'trimurti-angkor-relief', file: 'File:Trimurti (from Angkor, Siem Reap).jpg' },
  { id: 'shiva-linga-pedestal', file: 'File:Shiva Ling.jpg' },
  { id: 'west-mebon-reclining-vishnu', file: 'File:Kolossalstatue Vishnu Anantashayi croped.jpg' },
  { id: 'palhal-old-khmer-stele-k449', file: 'File:Inscriptions du Cambodge II (1926) pl. LXVI - K. 449 Palhal A.jpg' },
];
const musMeta = await fetchMetaBatch(MUSEUM_FILES.map((m) => m.file), 1200);
const museumMedia = {};
for (const m of MUSEUM_FILES) {
  const info = musMeta.get(m.file);
  if (!info) {
    console.warn('Missing museum file:', m.file);
    continue;
  }
  try {
    const buf = await fetchBuf(info.downloadUrl);
    await sleep(200);
    const { fullOut, thumbOut } = await saveWebpPair(buf, 'public/images/museum', m.id);
    museumMedia[m.id] = {
      src: `/images/museum/${m.id}.webp`,
      thumbSrc: `/images/museum/${m.id}-thumb.webp`,
      width: fullOut.width,
      height: fullOut.height,
      photographer: info.photographer,
      license: info.license,
      sourceUrl: info.descriptionUrl,
      wikimediaFile: m.file,
    };
  } catch (e) {
    console.warn('Museum download error:', m.id, e.message);
  }
}
await fs.writeFile('src/data/generated/museum-media.json', JSON.stringify(museumMedia, null, 2));
console.log(`Museum artifacts optimized: ${Object.keys(museumMedia).length}/${MUSEUM_FILES.length}`);

// 3. Historical Archival Photos for Then & Now (1866-1900 authentic Public Domain / CC0 / CC BY 4.0)
const HIST_FILES = [
  { id: 'angkor-wat-1866-gsell', file: 'File:Façade Ouest de la Grande Pagode MET DP151650.jpg' },
  { id: 'angkor-wat-1866-thomson', file: 'File:Nakhon Watt, Cambodia. Wellcome L0056647.jpg' },
  { id: 'terrace-elephants-1866-thomson', file: 'File:Elephant sculpture, Nakhon Thom Wellcome L0056561.jpg' },
  { id: 'royal-palace-1900-throne-hall', file: 'File:Palais royal de Phnom Penh (salle du trône, avant 1910).jpg' },
];
const histMeta = await fetchMetaBatch(HIST_FILES.map((h) => h.file), 1400);
const histMedia = {};
for (const h of HIST_FILES) {
  const info = histMeta.get(h.file);
  if (!info) continue;
  try {
    const buf = await fetchBuf(info.downloadUrl);
    await sleep(200);
    const { fullOut } = await saveWebpPair(buf, 'public/images/historical', h.id);
    histMedia[h.id] = {
      src: `/images/historical/${h.id}.webp`,
      thumbSrc: `/images/historical/${h.id}-thumb.webp`,
      width: fullOut.width,
      height: fullOut.height,
      photographer: info.photographer,
      license: info.license,
      sourceUrl: info.descriptionUrl,
      wikimediaFile: h.file,
    };
  } catch (e) {
    console.warn('Historical download error:', h.id, e.message);
  }
}
await fs.writeFile('src/data/generated/historical-media.json', JSON.stringify(histMedia, null, 2));
console.log(`Historical archival photos optimized: ${Object.keys(histMedia).length}/${HIST_FILES.length}`);

// 4. Verified CC0 360-degree Cubemap Panorama (Central Market / Phsar Thmei, Phnom Penh, 2022)
const CUBE_FACES = ['front', 'back', 'left', 'right', 'up', 'down'];
const cubeTitles = CUBE_FACES.map((f) => `File:360° Phnom Penh (Central Market 2022) (${f}).jpg`);
const cubeMeta = await fetchMetaBatch(cubeTitles, 1024);
const panoDir = 'public/images/panoramas/central-market-phnom-penh';
await fs.mkdir(panoDir, { recursive: true });
let cubeOk = 0;
const facePaths = {};
for (const face of CUBE_FACES) {
  const t = `File:360° Phnom Penh (Central Market 2022) (${face}).jpg`;
  const info = cubeMeta.get(t);
  if (!info) continue;
  try {
    const buf = await fetchBuf(info.downloadUrl);
    await sleep(180);
    await sharp(buf).resize(1024, 1024).webp({ quality: 82 }).toFile(path.join(panoDir, `${face}.webp`));
    facePaths[face] = `/images/panoramas/central-market-phnom-penh/${face}.webp`;
    cubeOk++;
  } catch (e) {
    console.warn('Cube face err:', face, e.message);
  }
}

const panoManifest = {
  generatedAt: new Date().toISOString().slice(0, 10),
  panoramas:
    cubeOk === 6
      ? [
          {
            id: 'central-market-phnom-penh-360',
            landmarkId: 'central-market',
            titleEn: 'Central Market (Phsar Thmei) Interior Dome — 360° Panorama',
            titleKm: 'ទិដ្ឋភាព 360° ខាងក្នុងផ្សារធំថ្មី រាជធានីភ្នំពេញ',
            projection: 'cubemap',
            faces: facePaths,
            captureYear: '2022',
            photographer: cubeMeta.get(cubeTitles[0])?.photographer || 'Wikimedia Commons Contributor',
            license: 'CC0 1.0 Universal (Public Domain)',
            sourceUrl: cubeMeta.get(cubeTitles[0])?.descriptionUrl || 'https://commons.wikimedia.org/',
            hotspots: [
              {
                id: 'dome',
                position: [0, 3.2, -2.5],
                titleEn: 'Art Deco Reinforced Concrete Dome',
                titleKm: 'ដំបូលកោងស្ថាបត្យកម្ម Art Deco',
                bodyEn: 'Completed in 1937 by French architects Jean Desbois and Louis Chauchon; one of the largest unobstructed reinforced-concrete domes in Asia at the time of construction.',
              },
              {
                id: 'wings',
                position: [3.5, 0.2, 0.5],
                titleEn: 'Four Radial Market Wings',
                titleKm: 'ស្លាបផ្សារទាំងបួនទិស',
                bodyEn: 'Four lofty sunlit wings extend along the cardinal axes to provide natural cross-ventilation in Phnom Penh’s tropical heat.',
              },
            ],
          },
        ]
      : [],
};
await fs.writeFile('public/images/panoramas/manifest.json', JSON.stringify(panoManifest, null, 2));
await fs.writeFile('src/data/generated/panorama-manifest.json', JSON.stringify(panoManifest, null, 2));
console.log(`360° Cubemap panorama faces optimized: ${cubeOk}/6`);
