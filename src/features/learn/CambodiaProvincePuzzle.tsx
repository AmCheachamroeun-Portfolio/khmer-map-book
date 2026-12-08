import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, Trophy } from 'lucide-react';
import { PROVINCES, PROVINCES_BY_ID } from '@/data/provinces';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { useAudioGuideStore } from '@/stores/useAudioGuideStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

interface ProjectedProvince {
  id: string;
  pathD: string;
  cx: number;
  cy: number;
}

const PUZZLE_BEST_KEY = 'khmer-map-book:puzzle-best-sec:v1';

// Simple equirectangular projection calibrated specifically for Cambodia's bounding box
const MIN_LNG = 102.2;
const MAX_LNG = 107.7;
const MIN_LAT = 10.3;
const MAX_LAT = 14.75;
const SVG_W = 440;
const SVG_H = 360;

function projectPoint(lng: number, lat: number): [number, number] {
  const x = ((lng - MIN_LNG) / (MAX_LNG - MIN_LNG)) * (SVG_W - 24) + 12;
  const y = (1 - (lat - MIN_LAT) / (MAX_LAT - MIN_LAT)) * (SVG_H - 24) + 12;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function ringToPath(ring: number[][]): string {
  if (ring.length === 0) return '';
  return (
    ring
      .map((pt, i) => {
        const [x, y] = projectPoint(pt[0], pt[1]);
        return `${i === 0 ? 'M' : 'L'}${x} ${y}`;
      })
      .join(' ') + ' Z'
  );
}

function geoToSvgPath(geom: GeoJSON.Geometry): string {
  if (geom.type === 'Polygon') {
    return geom.coordinates.map(ringToPath).join(' ');
  }
  if (geom.type === 'MultiPolygon') {
    return geom.coordinates.map((poly) => poly.map(ringToPath).join(' ')).join(' ');
  }
  return '';
}

function shuffleIds(ids: string[]): string[] {
  const arr = [...ids];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Interactive 25-Province Boundary Puzzle built directly from Cambodia's verified
 * geoBoundaries ADM1 GeoJSON polygons (never distorted). Supports drag-and-drop,
 * touch tap-to-place, keyboard accessibility, hints, Khmer/English modes, and local personal best.
 */
export function CambodiaProvincePuzzle() {
  const language = useAtlasStore((s) => s.language);
  const playPronunciation = useAudioGuideStore((s) => s.playPronunciation);

  const [shapes, setShapes] = useState<ProjectedProvince[]>([]);
  const [loading, setLoading] = useState(true);
  const [difficulty, setDifficulty] = useState<'guided' | 'explorer'>('guided');
  const [trayOrder, setTrayOrder] = useState<string[]>(() => shuffleIds(PROVINCES.map((p) => p.id)));
  const [placedIds, setPlacedIds] = useState<string[]>([]);
  const [selectedTrayId, setSelectedTrayId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'miss'; text: string } | null>(null);
  const [hintTargetId, setHintTargetId] = useState<string | null>(null);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [bestSec, setBestSec] = useState<number | null>(() => {
    try {
      const v = Number(window.localStorage.getItem(PUZZLE_BEST_KEY));
      return Number.isFinite(v) && v > 0 ? v : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    let active = true;
    fetch('/geo/provinces/cambodia-adm1.geojson')
      .then((r) => r.json())
      .then((fc: GeoJSON.FeatureCollection) => {
        if (!active) return;
        const list: ProjectedProvince[] = [];
        for (const f of fc.features) {
          const pid = String(f.properties?.provinceId ?? '');
          const prof = PROVINCES_BY_ID[pid];
          if (!pid || !prof || !f.geometry) continue;
          const [cx, cy] = projectPoint(prof.coordinates[0], prof.coordinates[1]);
          list.push({
            id: pid,
            pathD: geoToSvgPath(f.geometry),
            cx,
            cy,
          });
        }
        setShapes(list);
        setLoading(false);
      })
      .catch(() => setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const completed = placedIds.length === PROVINCES.length;

  useEffect(() => {
    if (loading || completed) return;
    const t = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [loading, completed]);

  useEffect(() => {
    if (!completed || elapsedSec <= 0) return;
    if (bestSec === null || elapsedSec < bestSec) {
      setBestSec(elapsedSec);
      try {
        window.localStorage.setItem(PUZZLE_BEST_KEY, String(elapsedSec));
      } catch {
        // Ignore
      }
    }
  }, [completed, elapsedSec, bestSec]);

  const remainingIds = useMemo(
    () => trayOrder.filter((id) => !placedIds.includes(id)),
    [trayOrder, placedIds],
  );

  const attemptPlace = (candidateId: string, targetSlotId: string) => {
    if (placedIds.includes(targetSlotId)) return;
    const cand = PROVINCES_BY_ID[candidateId];
    if (!cand) return;

    if (candidateId === targetSlotId) {
      setPlacedIds((prev) => [...prev, targetSlotId]);
      setSelectedTrayId(null);
      setHintTargetId(null);
      setFeedback({
        kind: 'ok',
        text:
          language === 'km'
            ? `ត្រឹមត្រូវ! ${cand.name.km}`
            : `Correct! ${cand.name.en} (${cand.name.km})`,
      });
      playPronunciation(`pronunciation:province:${cand.id}`, cand.name.km);
    } else {
      const target = PROVINCES_BY_ID[targetSlotId];
      setFeedback({
        kind: 'miss',
        text:
          language === 'km'
            ? `មិនទាន់ត្រូវទេ — សាកល្បងម្ដងទៀត (${cand.name.km})`
            : `Not quite — that slot is in ${target?.region ?? 'another'} region. Try again!`,
      });
    }
  };

  const resetPuzzle = () => {
    setPlacedIds([]);
    setSelectedTrayId(null);
    setHintTargetId(null);
    setFeedback(null);
    setElapsedSec(0);
    setTrayOrder(shuffleIds(PROVINCES.map((p) => p.id)));
  };

  const formatTimer = (s: number) =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  return (
    <div className="space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-semibold tabular-nums">
            {placedIds.length} / {PROVINCES.length}
          </span>
          <span className="text-[var(--text-muted)] tabular-nums">⏱ {formatTimer(elapsedSec)}</span>
          {bestSec !== null && (
            <span className="inline-flex items-center gap-1 text-[11px] text-[var(--accent-bronze)] tabular-nums">
              <Trophy className="h-3 w-3" /> {formatTimer(bestSec)}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as 'guided' | 'explorer')}
            aria-label="Puzzle difficulty"
            className="h-7 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-[11px]"
          >
            <option value="guided">{language === 'km' ? 'មានជំនួយ' : 'Guided'}</option>
            <option value="explorer">{language === 'km' ? 'ស្មុគស្មាញ' : 'Explorer'}</option>
          </select>
          <button
            type="button"
            onClick={() => {
              const target = selectedTrayId ?? remainingIds[0] ?? null;
              if (target) {
                setSelectedTrayId(target);
                setHintTargetId(target);
              }
            }}
            disabled={completed}
            className="inline-flex h-7 items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-[11px] hover:bg-[var(--bg-subtle)] disabled:opacity-40"
          >
            <HelpCircle className="h-3 w-3" />
            {language === 'km' ? 'ជំនួយ' : 'Hint'}
          </button>
          <button
            type="button"
            onClick={resetPuzzle}
            aria-label="Reset puzzle"
            className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Verified ADM1 GeoJSON Map Board */}
      <div className="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#eef2ee] dark:bg-[#131d1a]">
        {loading ? (
          <div className="flex h-64 items-center justify-center text-[var(--text-muted)]">
            Loading verified provincial geometries…
          </div>
        ) : (
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            className="h-auto w-full"
            role="group"
            aria-label={language === 'km' ? 'ផ្ទាំងផ្គុំផែនទីខេត្តកម្ពុជា' : 'Cambodia 25-province boundary puzzle board'}
          >
            {shapes.map((sh) => {
              const isPlaced = placedIds.includes(sh.id);
              const isHint = hintTargetId === sh.id;
              const prov = PROVINCES_BY_ID[sh.id];
              return (
                <g
                  key={sh.id}
                  tabIndex={isPlaced ? -1 : 0}
                  role="button"
                  aria-label={
                    isPlaced
                      ? `${prov?.name.en ?? sh.id} placed`
                      : `Province boundary slot (${difficulty === 'guided' ? prov?.region : 'unplaced'})`
                  }
                  onClick={() => {
                    if (selectedTrayId && !isPlaced) {
                      attemptPlace(selectedTrayId, sh.id);
                    }
                  }}
                  onKeyDown={(e) => {
                    if ((e.key === 'Enter' || e.key === ' ') && selectedTrayId && !isPlaced) {
                      e.preventDefault();
                      attemptPlace(selectedTrayId, sh.id);
                    }
                  }}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const draggedId = e.dataTransfer.getData('text/plain');
                    if (draggedId) attemptPlace(draggedId, sh.id);
                  }}
                  className="cursor-pointer outline-none"
                >
                  <path
                    d={sh.pathD}
                    fill={
                      isPlaced
                        ? '#2b6b57'
                        : isHint
                          ? '#d2ae75'
                          : 'rgba(133, 108, 74, 0.14)'
                    }
                    stroke={isPlaced ? '#f7f5ef' : isHint ? '#7f5529' : '#5c6b66'}
                    strokeWidth={isHint ? 2 : 0.9}
                  />
                  {isPlaced && prov && (
                    <text
                      x={sh.cx}
                      y={sh.cy}
                      textAnchor="middle"
                      fontSize="7"
                      fontWeight="600"
                      fill="#f7f5ef"
                      className="pointer-events-none select-none"
                    >
                      {language === 'km' ? prov.name.km : prov.name.en}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        )}
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          role="status"
          className={cn(
            'rounded-lg border px-2.5 py-1.5 text-[11px] font-medium',
            feedback.kind === 'ok'
              ? 'border-emerald-600/40 bg-emerald-600/10 text-emerald-700 dark:text-emerald-300'
              : 'border-amber-600/40 bg-amber-600/10 text-amber-800 dark:text-amber-300',
          )}
        >
          {feedback.text}
        </div>
      )}

      {completed ? (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-600/40 bg-emerald-600/10 p-3 text-xs font-medium text-emerald-800 dark:text-emerald-200">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <div>
            {language === 'km'
              ? `អបអរសាទរ! អ្នកបានផ្គុំរាជធានី-ខេត្តទាំង ២៥ ក្នុងរយៈពេល ${formatTimer(elapsedSec)}។`
              : `Well done! You assembled all 25 provincial-level divisions of Cambodia in ${formatTimer(elapsedSec)}.`}
          </div>
        </div>
      ) : (
        <div className="space-y-1.5">
          <div className="text-[11px] text-[var(--text-secondary)]">
            {language === 'km'
              ? 'ជ្រើសរើស ឬអូសឈ្មោះខេត្តខាងក្រោម រួចចុចដាក់លើទីតាំងព្រំដែនលើផែនទី៖'
              : 'Select or drag a province below, then click or drop it onto its verified boundary on the map:'}
          </div>
          <div className="flex max-h-36 flex-wrap gap-1.5 overflow-y-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2">
            {remainingIds.map((pid) => {
              const prov = PROVINCES_BY_ID[pid];
              if (!prov) return null;
              const isSelected = selectedTrayId === pid;
              return (
                <button
                  key={pid}
                  type="button"
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', pid);
                    setSelectedTrayId(pid);
                  }}
                  onClick={() => setSelectedTrayId(isSelected ? null : pid)}
                  className={cn(
                    'rounded-md border px-2 py-1 text-[11px] font-medium transition',
                    isSelected
                      ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-bronze)]',
                  )}
                >
                  {tText(prov.name, language)}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
