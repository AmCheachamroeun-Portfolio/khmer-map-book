import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { GitCompareArrows, Info, X } from 'lucide-react';
import { getLandmarksByProvince } from '@/data/landmarks';
import { PROVINCES, PROVINCES_BY_ID } from '@/data/provinces';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { formatDecimal, formatNumber, tText } from '@/utils/format';

export function ProvinceComparisonPanel() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const comparedProvinceIds = useAtlasStore((s) => s.comparedProvinceIds);
  const toggleCompareProvince = useAtlasStore((s) => s.toggleCompareProvince);

  const [metric, setMetric] = useState<'population' | 'density' | 'area'>('population');

  const compared = useMemo(
    () =>
      comparedProvinceIds
        .map((id) => PROVINCES_BY_ID[id])
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [comparedProvinceIds],
  );

  const chartData = useMemo(
    () =>
      compared.map((p) => ({
        name: language === 'km' ? p.name.km : p.name.en,
        population: p.population.total,
        density: p.populationDensity,
        area: p.areaKm2,
      })),
    [compared, language],
  );

  const availableToAdd = PROVINCES.filter((p) => !comparedProvinceIds.includes(p.id));

  return (
    <div className="space-y-4 pb-8">
      <header className="space-y-1">
        <h2 className="flex items-center gap-2 font-editorial text-xl font-semibold text-[var(--text-primary)]">
          <GitCompareArrows className="h-4 w-4 text-[var(--accent-bronze)]" />
          {t('compare.title')}
        </h2>
        <p className="text-xs text-[var(--text-muted)]">{t('compare.subtitle')}</p>
      </header>

      {/* Province Chips + Add Selector */}
      <div className="space-y-2">
        <div className="flex flex-wrap gap-1.5">
          {compared.map((p) => (
            <span
              key={p.id}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-forest)]/30 bg-[var(--accent-forest)]/10 px-2 py-1 text-xs font-medium text-[var(--text-primary)]"
            >
              <button
                type="button"
                onClick={() => navigate(`/province/${p.id}`)}
                className="hover:underline"
              >
                {tText(p.name, language)}
              </button>
              <button
                type="button"
                onClick={() => toggleCompareProvince(p.id)}
                aria-label={`Remove ${p.name.en} from comparison`}
                className="rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>

        {compared.length < 5 && (
          <select
            value=""
            onChange={(e) => {
              if (e.target.value) toggleCompareProvince(e.target.value);
            }}
            aria-label={t('compare.addProvince')}
            className="h-8 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs text-[var(--text-primary)]"
          >
            <option value="">{t('compare.addProvince')}</option>
            {availableToAdd.map((p) => (
              <option key={p.id} value={p.id}>
                {tText(p.name, language)} ({p.isoCode})
              </option>
            ))}
          </select>
        )}
      </div>

      {compared.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-5 text-center text-xs text-[var(--text-muted)]">
          {t('compare.selectHint')}
        </div>
      ) : (
        <>
          {/* Metric Switcher */}
          <div className="flex gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5 text-[11px]">
            {(
              [
                ['population', t('compare.chartPop')],
                ['density', t('compare.chartDensity')],
                ['area', t('compare.chartArea')],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setMetric(m)}
                className={`flex-1 rounded-md px-2 py-1 font-medium transition ${
                  metric === m
                    ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {label.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Recharts Bar Chart */}
          <div
            className="h-52 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"
            role="img"
            aria-label={`Comparison chart of ${metric} across ${compared.map((c) => c.name.en).join(', ')}`}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 12 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10, fill: 'var(--text-muted)' }}
                  interval={0}
                  angle={-12}
                  textAnchor="end"
                />
                <YAxis
                  tick={{ fontSize: 10, fill: 'var(--text-muted)' }}
                  width={48}
                  tickFormatter={(v: number) =>
                    v >= 1_000_000
                      ? `${(v / 1_000_000).toFixed(1)}M`
                      : v >= 1_000
                        ? `${(v / 1_000).toFixed(0)}k`
                        : String(v)
                  }
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Bar
                  dataKey={metric}
                  fill={metric === 'density' ? '#608B9D' : metric === 'area' ? '#A5824E' : '#193C34'}
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Structured Side-by-Side Table */}
          <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                <tr>
                  <th className="px-2.5 py-2">Province</th>
                  <th className="px-2 py-2 text-right">Pop. (2024)</th>
                  <th className="px-2 py-2 text-right">Area km²</th>
                  <th className="px-2 py-2 text-right">/km²</th>
                  <th className="px-2 py-2 text-right">ADM2</th>
                  <th className="px-2 py-2 text-right">Atlas Sites</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] tabular-nums">
                {compared.map((p) => (
                  <tr key={p.id} className="hover:bg-[var(--bg-subtle)]/50">
                    <td className="px-2.5 py-2 font-medium text-[var(--text-primary)]">
                      {tText(p.name, language)}
                    </td>
                    <td className="px-2 py-2 text-right">{formatNumber(p.population.total, language)}</td>
                    <td className="px-2 py-2 text-right">{formatNumber(p.areaKm2, language)}</td>
                    <td className="px-2 py-2 text-right">{formatDecimal(p.populationDensity, 1)}</td>
                    <td className="px-2 py-2 text-right">{p.districtCount}</td>
                    <td className="px-2 py-2 text-right">{getLandmarksByProvince(p.id).length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-[11px] text-[var(--text-muted)]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-bronze)]" />
            <span>{t('compare.landmarkCaveat')}</span>
          </div>
        </>
      )}
    </div>
  );
}
