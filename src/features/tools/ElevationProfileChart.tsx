import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { ElevationProfileResult } from '@/services/elevation';
import { formatDecimal } from '@/utils/format';

interface ElevationProfileChartProps {
  profile: ElevationProfileResult;
  onHoverCoord: (coord: [number, number] | null) => void;
}

export default function ElevationProfileChart({
  profile,
  onHoverCoord,
}: ElevationProfileChartProps) {
  return (
    <div className="space-y-3">
      <dl className="grid grid-cols-4 divide-x divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] py-2 text-center">
        <div className="px-1">
          <dt className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Min</dt>
          <dd className="mt-0.5 text-xs font-semibold text-[var(--text-primary)] tabular-nums">
            {profile.minMeters}m
          </dd>
        </div>
        <div className="px-1">
          <dt className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Max</dt>
          <dd className="mt-0.5 text-xs font-semibold text-[var(--text-primary)] tabular-nums">
            {profile.maxMeters}m
          </dd>
        </div>
        <div className="px-1">
          <dt className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Ascent</dt>
          <dd className="mt-0.5 text-xs font-semibold text-[var(--accent-forest)] tabular-nums">
            +{profile.ascentMeters}m
          </dd>
        </div>
        <div className="px-1">
          <dt className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Descent</dt>
          <dd className="mt-0.5 text-xs font-semibold text-[var(--accent-bronze)] tabular-nums">
            -{profile.descentMeters}m
          </dd>
        </div>
      </dl>

      <div className="h-44 w-full" onMouseLeave={() => onHoverCoord(null)}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={profile.samples}
            margin={{ top: 6, right: 8, left: -18, bottom: 0 }}
            onMouseMove={(state) => {
              const idx =
                typeof state?.activeTooltipIndex === 'number' ? state.activeTooltipIndex : -1;
              if (idx >= 0 && profile.samples[idx]) {
                onHoverCoord(profile.samples[idx].coordinates);
              }
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
            <XAxis
              dataKey="distanceKm"
              tick={{ fontSize: 10, fill: 'var(--text-muted)' }}
              tickFormatter={(v: number) => `${formatDecimal(v, 0)}km`}
            />
            <YAxis
              tick={{ fontSize: 10, fill: 'var(--text-muted)' }}
              tickFormatter={(v: number) => `${v}m`}
              width={48}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                borderRadius: '8px',
                fontSize: '11px',
                color: 'var(--text-primary)',
              }}
              formatter={(value) => [`${String(value)} m`, 'Elevation']}
              labelFormatter={(label) => `${formatDecimal(Number(label), 2)} km`}
            />
            <Area
              type="monotone"
              dataKey="elevationMeters"
              stroke="var(--accent-forest)"
              strokeWidth={2}
              fill="var(--accent-mekong)"
              fillOpacity={0.22}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
