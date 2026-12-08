import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Compass, Network, Search, ZoomIn, ZoomOut } from 'lucide-react';
import { HISTORICAL_GRAPH_EDGES, HISTORICAL_GRAPH_NODES } from '@/data/historical-graph';
import { DATA_SOURCES } from '@/data/sources';
import type { GraphNodeType } from '@/schemas/library.schema';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';

const NODE_TYPE_COLORS: Record<GraphNodeType, string> = {
  king: '#8b4513',
  figure: '#6b4c7a',
  temple: '#1e5645',
  capital: '#2a5f7a',
  event: '#9a6b24',
  inscription: '#475569',
  period: '#334155',
  style: '#5b4b3a',
};

const NODE_TYPE_LABELS: Record<GraphNodeType | 'all', { en: string; km: string }> = {
  all: { en: 'All Nodes', km: 'ទាំងអស់' },
  king: { en: 'Kings', km: 'ព្រះមហាក្សត្រ' },
  figure: { en: 'Scholars & Pioneers', km: 'អ្នកប្រាជ្ញ និងស្ថាបត្យករ' },
  temple: { en: 'Temples & Monuments', km: 'ប្រាសាទ និងវិមាន' },
  capital: { en: 'Ancient Capitals', km: 'រាជធានីបុរាណ' },
  inscription: { en: 'Inscriptions', km: 'សិលាចារឹក' },
  event: { en: 'Events', km: 'ព្រឹត្តិការណ៍' },
  period: { en: 'Periods', km: 'សម័យកាល' },
  style: { en: 'Styles', km: 'រចនាបថ' },
};

/** Deterministic layered layout so nodes never overlap randomly */
function computeNodePositions(nodeIds: string[]) {
  const columns: Record<GraphNodeType, number> = {
    king: 165,
    figure: 165,
    capital: 475,
    temple: 475,
    inscription: 790,
    event: 790,
    period: 475,
    style: 790,
  };
  const colCounts: Record<number, number> = {};
  const map = new Map<string, { x: number; y: number }>();

  for (const id of nodeIds) {
    const node = HISTORICAL_GRAPH_NODES.find((n) => n.id === id);
    if (!node) continue;
    const x = columns[node.type] ?? 475;
    const idx = colCounts[x] ?? 0;
    colCounts[x] = idx + 1;
    const y = 62 + idx * 66;
    map.set(id, { x, y });
  }
  return map;
}

export function HistoricalGraphExplorer() {
  const language = useAtlasStore((s) => s.language);
  const [selectedId, setSelectedId] = useState<string>('n:jayavarman-vii');
  const [typeFilter, setTypeFilter] = useState<GraphNodeType | 'all'>('all');
  const [query, setQuery] = useState('');
  const [zoom, setZoom] = useState(1);

  const visibleNodes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HISTORICAL_GRAPH_NODES.filter((n) => {
      if (typeFilter !== 'all' && n.type !== typeFilter) return false;
      if (!q) return true;
      return (
        n.labelEn.toLowerCase().includes(q) ||
        n.labelKm.toLowerCase().includes(q) ||
        n.subtitleEn.toLowerCase().includes(q)
      );
    });
  }, [typeFilter, query]);

  const visibleIds = useMemo(() => new Set(visibleNodes.map((n) => n.id)), [visibleNodes]);

  const visibleEdges = useMemo(
    () => HISTORICAL_GRAPH_EDGES.filter((e) => visibleIds.has(e.from) && visibleIds.has(e.to)),
    [visibleIds],
  );

  const positions = useMemo(
    () => computeNodePositions(visibleNodes.map((n) => n.id)),
    [visibleNodes],
  );

  const selectedNode =
    HISTORICAL_GRAPH_NODES.find((n) => n.id === selectedId) ?? visibleNodes[0] ?? null;

  const connectedEdges = useMemo(() => {
    if (!selectedNode) return [];
    return HISTORICAL_GRAPH_EDGES.filter(
      (e) => e.from === selectedNode.id || e.to === selectedNode.id,
    );
  }, [selectedNode]);

  const svgHeight = useMemo(() => {
    let maxY = 540;
    positions.forEach((p) => {
      if (p.y + 60 > maxY) maxY = p.y + 60;
    });
    return maxY;
  }, [positions]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-editorial text-xl font-semibold text-[var(--text-primary)]">
            {language === 'km'
              ? 'ក្រាហ្វិកទំនាក់ទំនងប្រវត្តិសាស្ត្រកម្ពុជា'
              : 'Interactive Historical Relationship Graph'}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
            {language === 'km'
              ? 'ចុចលើព្រះមហាក្សត្រ ប្រាសាទ រាជធានីបុរាណ ឬសិលាចារឹក ដើម្បីស្វែងយល់ពីទំនាក់ទំនងដែលមានភស្តុតាងប្រវត្តិសាស្ត្រ។'
              : 'Select any monarch, scholar, temple, ancient capital, or stele to inspect evidence-backed historical relationships and open supporting books or map locations.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-[var(--text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={language === 'km' ? 'ស្វែងរកស្តេច ប្រាសាទ…' : 'Search Jayavarman VII, Bayon…'}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-1.5 pr-3 pl-8 text-xs text-[var(--text-primary)] focus:border-[var(--accent-forest)] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
            aria-label="Zoom out graph"
            className="hidden h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] sm:flex"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))}
            aria-label="Zoom in graph"
            className="hidden h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] sm:flex"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-1.5">
        {(['all', 'king', 'figure', 'temple', 'capital', 'inscription'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTypeFilter(t)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition',
              typeFilter === t
                ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
            )}
          >
            {t !== 'all' && (
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: NODE_TYPE_COLORS[t] }}
              />
            )}
            <span>{language === 'km' ? NODE_TYPE_LABELS[t].km : NODE_TYPE_LABELS[t].en}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        {/* Interactive SVG Graph (Desktop/Tablet) + Mobile Accessible Pill List */}
        <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          {/* Desktop SVG Canvas */}
          <div className="hidden max-h-[600px] overflow-auto p-2 sm:block">
            <svg
              width={960 * zoom}
              height={svgHeight * zoom}
              viewBox={`0 0 960 ${svgHeight}`}
              role="img"
              aria-label="Historical relationship knowledge graph"
              className="block select-none"
            >
              {/* Column headers */}
              <text x="160" y="24" textAnchor="middle" className="fill-[var(--text-muted)] text-[11px] font-semibold uppercase">
                {language === 'km' ? 'ព្រះមហាក្សត្រ និងអ្នកប្រាជ្ញ' : 'Kings & Figures'}
              </text>
              <text x="480" y="24" textAnchor="middle" className="fill-[var(--text-muted)] text-[11px] font-semibold uppercase">
                {language === 'km' ? 'ប្រាសាទ និងរាជធានី' : 'Temples & Capitals'}
              </text>
              <text x="790" y="24" textAnchor="middle" className="fill-[var(--text-muted)] text-[11px] font-semibold uppercase">
                {language === 'km' ? 'សិលាចារឹក' : 'Inscriptions'}
              </text>

              {/* Edges */}
              {visibleEdges.map((edge) => {
                const a = positions.get(edge.from);
                const b = positions.get(edge.to);
                if (!a || !b) return null;
                const isActive =
                  selectedNode && (edge.from === selectedNode.id || edge.to === selectedNode.id);
                const midX = (a.x + b.x) / 2;
                return (
                  <path
                    key={edge.id}
                    d={`M ${a.x} ${a.y} C ${midX} ${a.y}, ${midX} ${b.y}, ${b.x} ${b.y}`}
                    fill="none"
                    stroke={isActive ? 'var(--accent-forest)' : 'var(--border-strong)'}
                    strokeWidth={isActive ? 2.4 : 1.1}
                    strokeOpacity={isActive ? 0.95 : 0.4}
                  />
                );
              })}

              {/* Nodes */}
              {visibleNodes.map((node) => {
                const pos = positions.get(node.id);
                if (!pos) return null;
                const isSelected = selectedNode?.id === node.id;
                const isNeighbor = connectedEdges.some(
                  (e) => e.from === node.id || e.to === node.id,
                );
                const fill = NODE_TYPE_COLORS[node.type];
                const label = language === 'km' ? node.labelKm : node.labelEn;

                return (
                  <g
                    key={node.id}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    onClick={() => setSelectedId(node.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(node.id);
                      }
                    }}
                  >
                    <rect
                      x={-112}
                      y={-20}
                      width={224}
                      height={40}
                      rx={8}
                      fill={isSelected ? fill : 'var(--bg-canvas)'}
                      stroke={isSelected || isNeighbor ? fill : 'var(--border-subtle)'}
                      strokeWidth={isSelected ? 2.5 : isNeighbor ? 1.8 : 1}
                      opacity={selectedNode && !isSelected && !isNeighbor ? 0.52 : 1}
                    />
                    <circle cx={-96} cy={0} r={5} fill={isSelected ? '#ffffff' : fill} />
                    <text
                      x={-84}
                      y={4}
                      className={cn(
                        'text-[11px] font-medium',
                        isSelected ? 'fill-white font-semibold' : 'fill-[var(--text-primary)]',
                      )}
                    >
                      {label.length > 26 ? `${label.slice(0, 25)}…` : label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile Accessible Node Selector */}
          <div className="space-y-2 p-3 sm:hidden">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {language === 'km' ? 'ជ្រើសរើសបុគ្គល ឬប្រាសាទ' : 'Select Historical Entity'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {visibleNodes.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={cn(
                    'rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium',
                    selectedNode?.id === node.id
                      ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)]',
                  )}
                >
                  {language === 'km' ? node.labelKm : node.labelEn}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Node Details & Documented Relationships */}
        {selectedNode && (
          <aside className="space-y-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 rounded-md bg-[var(--bg-canvas)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
                <Network className="h-3 w-3" />
                {language === 'km'
                  ? NODE_TYPE_LABELS[selectedNode.type].km
                  : NODE_TYPE_LABELS[selectedNode.type].en}
              </div>
              <h3 className="font-editorial text-lg font-semibold text-[var(--text-primary)]">
                {language === 'km' ? selectedNode.labelKm : selectedNode.labelEn}
              </h3>
              <div className="text-xs text-[var(--text-muted)]">
                {language === 'km' ? selectedNode.subtitleKm : selectedNode.subtitleEn}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {selectedNode.bookId && (
                <Link
                  to={`/library/${selectedNode.bookId}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-forest)] px-3 py-1.5 text-xs font-medium text-[var(--accent-on-primary)] hover:opacity-90"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{language === 'km' ? 'អានសៀវភៅ' : 'Read Book'}</span>
                </Link>
              )}
              {selectedNode.routePath && (
                <Link
                  to={selectedNode.routePath}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                >
                  <Compass className="h-3.5 w-3.5" />
                  <span>{language === 'km' ? 'មើលលើផែនទី' : 'Explore Site'}</span>
                </Link>
              )}
            </div>

            <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {language === 'km'
                  ? `ទំនាក់ទំនងមានភស្តុតាង (${connectedEdges.length})`
                  : `Documented Connections (${connectedEdges.length})`}
              </div>
              <div className="space-y-2">
                {connectedEdges.map((edge) => {
                  const otherId = edge.from === selectedNode.id ? edge.to : edge.from;
                  const other = HISTORICAL_GRAPH_NODES.find((n) => n.id === otherId);
                  if (!other) return null;
                  return (
                    <button
                      key={edge.id}
                      type="button"
                      onClick={() => setSelectedId(other.id)}
                      className="block w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-left transition hover:border-[var(--accent-forest)]"
                    >
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
                        {language === 'km' ? edge.relationKm : edge.relationEn}
                      </div>
                      <div className="text-xs font-semibold text-[var(--text-primary)]">
                        {language === 'km' ? other.labelKm : other.labelEn}
                      </div>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                        {language === 'km' ? edge.evidenceNoteKm : edge.evidenceNoteEn}
                      </p>
                      <div className="mt-1 text-[10px] text-[var(--text-muted)]">
                        {edge.sourceIds
                          .map((sid) => DATA_SOURCES[sid]?.organization ?? sid)
                          .join(' · ')}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
