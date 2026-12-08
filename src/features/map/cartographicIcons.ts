/**
 * Custom Cartographic Icon System for Khmer Map Book
 *
 * Original geometric/architectural Canvas2D & SVG-derived silhouettes rendered at 2× pixelRatio
 * directly into MapLibre GL JS symbol layers via `styleimagemissing`.
 *
 * Design principles:
 * - Recognizable Cambodian architectural silhouettes for flagship national landmarks
 *   (Angkor Wat quincunx, Bayon face-towers, Koh Ker stepped pyramid, Royal Palace spires,
 *   Independence Monument lotus form, Preah Vihear cliff sanctuary, Sambor Prei Kuk brick tower,
 *   Ta Prohm tree-rooted portal, Banteay Srei pediment, Banteay Chhmar gallery, National Museum,
 *   Oudong twin stupas, Wat Phnom stupa).
 * - Cohesive secondary icon family for geographic & heritage categories with restrained
 *   cartographic colors (sandstone bronze, deep forest, Mekong slate, terracotta).
 * - Canvas-rendered cluster count badges that never depend on remote vector font glyphs.
 */

import type { LandmarkCategory } from '@/schemas/atlas.schema';
import {
  getLandmarkIconKey,
  getLandmarkZoomTier,
  SIGNATURE_LANDMARK_ICONS,
} from '@/features/map/cartographicIconMeta';

export { getLandmarkIconKey, getLandmarkZoomTier, SIGNATURE_LANDMARK_ICONS };

export const CARTOGRAPHIC_ICON_PIXEL_RATIO = 2;

interface PaletteColors {
  fill: string;
  stroke: string;
  glyph: string;
  halo: string;
}

function resolvePalette(
  iconKey: string,
  isDark: boolean,
  isHeritageStyle: boolean,
  isSelected: boolean,
): PaletteColors {
  if (isSelected) {
    return {
      fill: '#a5824e',
      stroke: isDark ? '#f7f5ef' : '#192321',
      glyph: '#fdfcf9',
      halo: 'rgba(165, 130, 78, 0.35)',
    };
  }

  // Signature architectural icons
  if (iconKey.startsWith('sig:')) {
    const id = iconKey.slice(4);
    const pal = SIGNATURE_LANDMARK_ICONS[id]?.palette ?? 'heritage';
    if (pal === 'royal') {
      return {
        fill: isDark ? '#b58d4c' : '#8a6227',
        stroke: isDark ? '#141e1b' : '#fdfcf9',
        glyph: '#fdfcf9',
        halo: 'rgba(181, 141, 76, 0.25)',
      };
    }
    if (pal === 'museum') {
      return {
        fill: isDark ? '#a85a47' : '#8d3f2e',
        stroke: isDark ? '#141e1b' : '#fdfcf9',
        glyph: '#fdfcf9',
        halo: 'rgba(141, 63, 46, 0.22)',
      };
    }
    if (pal === 'monument') {
      return {
        fill: isDark ? '#9e7c52' : '#7a5933',
        stroke: isDark ? '#141e1b' : '#fdfcf9',
        glyph: '#fdfcf9',
        halo: 'rgba(122, 89, 51, 0.22)',
      };
    }
    return {
      fill: isHeritageStyle ? '#7c4c24' : isDark ? '#c69959' : '#7f5529',
      stroke: isDark ? '#121b18' : '#fdfcf9',
      glyph: isDark ? '#121b18' : '#fdfcf9',
      halo: 'rgba(198, 153, 89, 0.28)',
    };
  }

  // Geographic category semantics — restrained natural cartographic palette
  const cat = iconKey.slice(4) as LandmarkCategory;
  switch (cat) {
    case 'ancient-temple':
    case 'archaeological-site':
      return {
        fill: isDark ? '#b89058' : '#85582e',
        stroke: isDark ? '#141e1b' : '#fdfcf9',
        glyph: isDark ? '#141e1b' : '#fdfcf9',
        halo: 'rgba(133, 88, 46, 0.18)',
      };
    case 'historical-monument':
    case 'religious-site':
    case 'cultural-landmark':
    case 'museum':
      return {
        fill: isDark ? '#a46c52' : '#8a4a35',
        stroke: isDark ? '#141e1b' : '#fdfcf9',
        glyph: '#fdfcf9',
        halo: 'rgba(138, 74, 53, 0.18)',
      };
    case 'mountain':
    case 'national-park':
    case 'wildlife':
    case 'natural-landscape':
      return {
        fill: isDark ? '#4d876f' : '#265c4b',
        stroke: isDark ? '#141e1b' : '#fdfcf9',
        glyph: '#fdfcf9',
        halo: 'rgba(38, 92, 75, 0.18)',
      };
    case 'lake':
    case 'river':
    case 'waterfall':
    case 'island':
    case 'beach':
      return {
        fill: isDark ? '#5d9cb5' : '#2f6880',
        stroke: isDark ? '#141e1b' : '#fdfcf9',
        glyph: '#fdfcf9',
        halo: 'rgba(47, 104, 128, 0.18)',
      };
    default:
      return {
        fill: isDark ? '#c6ad8b' : '#193c34',
        stroke: isDark ? '#141e1b' : '#fdfcf9',
        glyph: isDark ? '#141e1b' : '#fdfcf9',
        halo: 'rgba(25, 60, 52, 0.18)',
      };
  }
}

/**
 * Draw authentic architectural & geographic silhouettes inside a normalized 24×24 viewbox.
 */
function drawIconSilhouette(ctx: CanvasRenderingContext2D, iconKey: string, glyphColor: string) {
  ctx.fillStyle = glyphColor;
  ctx.strokeStyle = glyphColor;
  ctx.lineWidth = 1.45;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (iconKey === 'sig:angkor-wat') {
    // 5-tower lotus-bud quincunx (tall central prasat + 2 inner + 2 outer + gallery platform)
    ctx.fillRect(3, 18.2, 18, 2.2);
    ctx.fillRect(4.5, 15.8, 15, 2.2);
    // Central lotus tower
    ctx.beginPath();
    ctx.moveTo(12, 3.2);
    ctx.quadraticCurveTo(14.3, 6.8, 14.1, 15.8);
    ctx.lineTo(9.9, 15.8);
    ctx.quadraticCurveTo(9.7, 6.8, 12, 3.2);
    ctx.fill();
    // Inner pair towers
    for (const cx of [8.2, 15.8]) {
      ctx.beginPath();
      ctx.moveTo(cx, 6.5);
      ctx.quadraticCurveTo(cx + 1.6, 9.5, cx + 1.5, 15.8);
      ctx.lineTo(cx - 1.5, 15.8);
      ctx.quadraticCurveTo(cx - 1.6, 9.5, cx, 6.5);
      ctx.fill();
    }
    // Outer corner towers
    for (const cx of [5.2, 18.8]) {
      ctx.beginPath();
      ctx.moveTo(cx, 10.2);
      ctx.lineTo(cx + 1.1, 15.8);
      ctx.lineTo(cx - 1.1, 15.8);
      ctx.closePath();
      ctx.fill();
    }
    return;
  }

  if (iconKey === 'sig:bayon') {
    // Characteristic Bayon face-tower triad
    ctx.fillRect(4, 18, 16, 2.2);
    for (const [cx, topY, w] of [
      [12, 4, 3.2],
      [7, 8, 2.2],
      [17, 8, 2.2],
    ]) {
      ctx.beginPath();
      ctx.moveTo(cx, topY);
      ctx.lineTo(cx + w, topY + 3.2);
      ctx.lineTo(cx + w, 18);
      ctx.lineTo(cx - w, 18);
      ctx.lineTo(cx - w, topY + 3.2);
      ctx.closePath();
      ctx.fill();
    }
    // Serene brow & eyes accent cutout on central tower
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.moveTo(10.2, 11.2);
    ctx.lineTo(13.8, 11.2);
    ctx.moveTo(12, 11.4);
    ctx.lineTo(12, 13.8);
    ctx.moveTo(10.7, 15.2);
    ctx.quadraticCurveTo(12, 16.0, 13.3, 15.2);
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';
    return;
  }

  if (iconKey === 'sig:koh-ker') {
    // Distinctive 7-tier stepped pyramid of Prasat Thom
    const tiers = 6;
    for (let i = 0; i < tiers; i++) {
      const w = 17 - i * 2.2;
      const y = 18.4 - i * 2.15;
      ctx.fillRect(12 - w / 2, y, w, 1.9);
    }
    // Crown shrine
    ctx.fillRect(10.5, 4.4, 3, 2.4);
    return;
  }

  if (iconKey === 'sig:independence-monument') {
    // Vimean Ekareach multi-tiered lotus monument
    ctx.fillRect(5, 18.8, 14, 1.8);
    ctx.fillRect(7.5, 16.2, 9, 2.4);
    ctx.beginPath();
    ctx.moveTo(12, 3.4);
    ctx.lineTo(16.2, 16.2);
    ctx.lineTo(7.8, 16.2);
    ctx.closePath();
    ctx.fill();
    // Side Naga-flare projections
    for (const y of [8.5, 11.5, 14.2]) {
      const half = (y - 3) * 0.44 + 1.4;
      ctx.fillRect(12 - half, y, half * 2, 1.15);
    }
    return;
  }

  if (iconKey === 'sig:royal-palace') {
    // Tiered Khmer curved chofa roof & tall central golden spire
    ctx.fillRect(4.5, 14.5, 15, 5.5);
    // Central spire
    ctx.beginPath();
    ctx.moveTo(12, 2.8);
    ctx.lineTo(13.6, 10.5);
    ctx.lineTo(10.4, 10.5);
    ctx.closePath();
    ctx.fill();
    // Sweeping curved gable roofs
    ctx.beginPath();
    ctx.moveTo(3, 14.8);
    ctx.quadraticCurveTo(8, 12.2, 12, 9.2);
    ctx.quadraticCurveTo(16, 12.2, 21, 14.8);
    ctx.closePath();
    ctx.fill();
    return;
  }

  if (iconKey === 'sig:preah-vihear-temple') {
    // Cliff escarpment + stepped gopura sanctuaries
    ctx.beginPath();
    ctx.moveTo(3, 20);
    ctx.lineTo(6, 14);
    ctx.lineTo(18, 14);
    ctx.lineTo(21, 20);
    ctx.closePath();
    ctx.fill();
    // Upper pavilion gables
    ctx.beginPath();
    ctx.moveTo(7, 13.5);
    ctx.lineTo(12, 7.2);
    ctx.lineTo(17, 13.5);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(11.1, 4.2, 1.8, 3.6);
    return;
  }

  if (iconKey === 'sig:ta-prohm') {
    // Stone sanctuary portal framed by silk-cotton tree roots
    ctx.fillRect(5, 10, 14, 10);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillRect(9.5, 13.5, 5, 6.5);
    ctx.globalCompositeOperation = 'source-over';
    // Tree trunk & sweeping canopy roots above sanctuary
    ctx.beginPath();
    ctx.moveTo(12, 3.5);
    ctx.lineTo(12, 10.5);
    ctx.moveTo(12, 5.5);
    ctx.quadraticCurveTo(7.5, 6.5, 6.5, 14);
    ctx.moveTo(12, 6);
    ctx.quadraticCurveTo(16.5, 7, 17.5, 14);
    ctx.lineWidth = 1.65;
    ctx.stroke();
    return;
  }

  if (iconKey === 'sig:banteay-srei') {
    // Ornate triangular carved pediment & triple mini-prasat
    ctx.fillRect(4, 17.5, 16, 2.3);
    for (const [cx, h] of [
      [12, 11],
      [7, 7.5],
      [17, 7.5],
    ]) {
      ctx.beginPath();
      ctx.moveTo(cx, 17.5 - h);
      ctx.lineTo(cx + 2.4, 17.5);
      ctx.lineTo(cx - 2.4, 17.5);
      ctx.closePath();
      ctx.fill();
    }
    return;
  }

  if (iconKey === 'sig:sambor-prei-kuk') {
    // Octagonal pre-Angkorian brick prasat
    ctx.fillRect(6, 17.8, 12, 2.2);
    ctx.fillRect(7.5, 10.2, 9, 7.6);
    ctx.fillRect(8.8, 7.2, 6.4, 3);
    ctx.beginPath();
    ctx.moveTo(12, 3.8);
    ctx.lineTo(14.5, 7.2);
    ctx.lineTo(9.5, 7.2);
    ctx.closePath();
    ctx.fill();
    return;
  }

  if (iconKey === 'sig:banteay-chhmar') {
    // Fortified gallery wall & central tower
    ctx.fillRect(3.5, 15.5, 17, 4.2);
    ctx.fillRect(5, 11.5, 3, 4);
    ctx.fillRect(16, 11.5, 3, 4);
    ctx.beginPath();
    ctx.moveTo(12, 5);
    ctx.lineTo(15, 15.5);
    ctx.lineTo(9, 15.5);
    ctx.closePath();
    ctx.fill();
    return;
  }

  if (iconKey === 'sig:national-museum-of-cambodia') {
    // Traditional Khmer terracotta museum pavilion & courtyard colonnade
    ctx.beginPath();
    ctx.moveTo(3.5, 12.2);
    ctx.lineTo(12, 5.2);
    ctx.lineTo(20.5, 12.2);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(5, 12.6, 2.1, 6.6);
    ctx.fillRect(10.95, 12.6, 2.1, 6.6);
    ctx.fillRect(16.9, 12.6, 2.1, 6.6);
    ctx.fillRect(4, 18.6, 16, 1.8);
    return;
  }

  if (iconKey === 'sig:oudong' || iconKey === 'sig:wat-phnom') {
    // Hilltop royal chedei stupa(s)
    ctx.beginPath();
    ctx.moveTo(3, 20);
    ctx.quadraticCurveTo(12, 14.5, 21, 20);
    ctx.closePath();
    ctx.fill();
    if (iconKey === 'sig:oudong') {
      for (const cx of [9, 15]) {
        ctx.beginPath();
        ctx.moveTo(cx, 5.5);
        ctx.lineTo(cx + 2.5, 16);
        ctx.lineTo(cx - 2.5, 16);
        ctx.closePath();
        ctx.fill();
      }
    } else {
      ctx.beginPath();
      ctx.moveTo(12, 4.2);
      ctx.lineTo(15.2, 16);
      ctx.lineTo(8.8, 16);
      ctx.closePath();
      ctx.fill();
    }
    return;
  }

  // Secondary category icons
  const cat = iconKey.replace(/^cat:/, '') as LandmarkCategory;
  switch (cat) {
    case 'ancient-temple':
    case 'archaeological-site': {
      // Stepped Khmer prasat
      ctx.fillRect(5, 17.5, 14, 2.2);
      ctx.fillRect(7, 13.8, 10, 3.4);
      ctx.beginPath();
      ctx.moveTo(12, 4.5);
      ctx.lineTo(15.5, 13.8);
      ctx.lineTo(8.5, 13.8);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'historical-monument':
    case 'religious-site':
    case 'cultural-landmark': {
      // Tiered Khmer chedei / pavilion
      ctx.fillRect(6, 17.8, 12, 2);
      ctx.beginPath();
      ctx.moveTo(12, 4.4);
      ctx.lineTo(16.2, 17.8);
      ctx.lineTo(7.8, 17.8);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'museum': {
      ctx.beginPath();
      ctx.moveTo(4, 11);
      ctx.lineTo(12, 5.5);
      ctx.lineTo(20, 11);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(5.5, 12, 2, 6);
      ctx.fillRect(11, 12, 2, 6);
      ctx.fillRect(16.5, 12, 2, 6);
      ctx.fillRect(4.5, 18, 15, 1.8);
      break;
    }
    case 'mountain': {
      ctx.beginPath();
      ctx.moveTo(3.5, 18.5);
      ctx.lineTo(10.5, 6.5);
      ctx.lineTo(14.5, 13.5);
      ctx.lineTo(16.8, 10);
      ctx.lineTo(20.5, 18.5);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'national-park':
    case 'wildlife':
    case 'natural-landscape': {
      // Canopy tree silhouette
      ctx.beginPath();
      ctx.moveTo(12, 4.5);
      ctx.lineTo(18.5, 13.5);
      ctx.lineTo(14.5, 13.5);
      ctx.lineTo(19, 17.5);
      ctx.lineTo(5, 17.5);
      ctx.lineTo(9.5, 13.5);
      ctx.lineTo(5.5, 13.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(10.8, 17.5, 2.4, 2.5);
      break;
    }
    case 'waterfall': {
      ctx.beginPath();
      ctx.moveTo(7, 5.5);
      ctx.lineTo(7, 16);
      ctx.moveTo(12, 5.5);
      ctx.lineTo(12, 17);
      ctx.moveTo(17, 5.5);
      ctx.lineTo(17, 15.5);
      ctx.moveTo(5, 19);
      ctx.quadraticCurveTo(12, 16.8, 19, 19);
      ctx.lineWidth = 1.8;
      ctx.stroke();
      break;
    }
    case 'lake':
    case 'river': {
      ctx.beginPath();
      ctx.moveTo(4.5, 9.5);
      ctx.quadraticCurveTo(8.5, 6.5, 12, 9.5);
      ctx.quadraticCurveTo(15.5, 12.5, 19.5, 9.5);
      ctx.moveTo(4.5, 15);
      ctx.quadraticCurveTo(8.5, 12, 12, 15);
      ctx.quadraticCurveTo(15.5, 18, 19.5, 15);
      ctx.lineWidth = 2.0;
      ctx.stroke();
      break;
    }
    case 'island':
    case 'beach': {
      // Coastal island + horizon wave
      ctx.beginPath();
      ctx.arc(12, 14.5, 6, Math.PI, 0);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(4, 17.5);
      ctx.quadraticCurveTo(12, 15.5, 20, 17.5);
      ctx.lineWidth = 1.8;
      ctx.stroke();
      break;
    }
    default: {
      ctx.beginPath();
      ctx.arc(12, 12, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }
}

/**
 * Render a crisp 2× cartographic marker sprite for MapLibre `addImage`.
 */
export function renderCartographicIconImage(
  iconKey: string,
  isDark: boolean,
  isHeritageStyle: boolean,
  isSelected = false,
): { width: number; height: number; data: Uint8ClampedArray } | null {
  if (typeof document === 'undefined') return null;

  const isSignature = iconKey.startsWith('sig:');
  const baseSize = isSelected ? 38 : isSignature ? 34 : 26;
  const pr = CARTOGRAPHIC_ICON_PIXEL_RATIO;
  const w = baseSize * pr;
  const h = baseSize * pr;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.scale(pr, pr);
  const cx = baseSize / 2;
  const cy = baseSize / 2;
  const pal = resolvePalette(iconKey, isDark, isHeritageStyle, isSelected);

  // Subtle architectural halo ring for signature landmarks & selected state
  if (isSignature || isSelected) {
    ctx.beginPath();
    ctx.arc(cx, cy, baseSize / 2 - 1, 0, Math.PI * 2);
    ctx.fillStyle = pal.halo;
    ctx.fill();
  }

  // Primary cartographic medallion
  const radius = isSignature ? baseSize / 2 - 3.5 : baseSize / 2 - 2.2;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = pal.fill;
  ctx.fill();
  ctx.lineWidth = isSelected ? 2.2 : 1.7;
  ctx.strokeStyle = pal.stroke;
  ctx.stroke();

  // Draw normalized 24x24 silhouette centered inside medallion
  const iconBox = isSignature ? 19.5 : 15.5;
  const scale = iconBox / 24;
  ctx.save();
  ctx.translate(cx - iconBox / 2, cy - iconBox / 2);
  ctx.scale(scale, scale);
  drawIconSilhouette(ctx, iconKey, pal.glyph);
  ctx.restore();

  const imgData = ctx.getImageData(0, 0, w, h);
  return { width: w, height: h, data: imgData.data };
}

/**
 * Render a crisp Canvas2D numbered cluster badge sprite (zero vector-font dependency!).
 */
export function renderClusterBadgeImage(
  countLabel: string,
  isDark: boolean,
): { width: number; height: number; data: Uint8ClampedArray } | null {
  if (typeof document === 'undefined') return null;
  const countNum = parseInt(countLabel, 10) || 2;
  const baseSize = countNum >= 15 ? 36 : countNum >= 6 ? 32 : 28;
  const pr = CARTOGRAPHIC_ICON_PIXEL_RATIO;
  const w = baseSize * pr;
  const h = baseSize * pr;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.scale(pr, pr);
  const cx = baseSize / 2;
  const cy = baseSize / 2;

  // Outer translucent ring
  ctx.beginPath();
  ctx.arc(cx, cy, baseSize / 2 - 1, 0, Math.PI * 2);
  ctx.fillStyle = isDark ? 'rgba(198, 173, 139, 0.28)' : 'rgba(25, 60, 52, 0.22)';
  ctx.fill();

  // Inner solid medallion
  ctx.beginPath();
  ctx.arc(cx, cy, baseSize / 2 - 4, 0, Math.PI * 2);
  ctx.fillStyle = isDark ? '#c6ad8b' : '#193c34';
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = isDark ? '#141e1b' : '#fdfcf9';
  ctx.stroke();

  // Crisp centered count label
  ctx.font = `700 ${countNum >= 100 ? 10 : 11.5}px Inter, -apple-system, BlinkMacSystemFont, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isDark ? '#14221e' : '#f7f5ef';
  ctx.fillText(countLabel, cx, cy + 0.5);

  const imgData = ctx.getImageData(0, 0, w, h);
  return { width: w, height: h, data: imgData.data };
}

export function buildIconSpriteId(
  iconKey: string,
  isDark: boolean,
  isHeritageStyle: boolean,
  isSelected = false,
): string {
  return `kmb-ico:${isDark ? 'd' : 'l'}:${isHeritageStyle ? 'h' : 's'}:${isSelected ? '1' : '0'}:${iconKey}`;
}
