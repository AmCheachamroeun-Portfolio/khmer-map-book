import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Compass,
  Droplets,
  ExternalLink,
  Mountain,
  Trees,
  Waves,
} from 'lucide-react';
import { AudioNarrationBar } from '@/components/AudioNarrationBar';
import {
  PHYSICAL_CATEGORY_META,
  PHYSICAL_FEATURES,
  type PhysicalFeature,
} from '@/data/physical-geography';
import { PROVINCES_BY_ID } from '@/data/provinces';
import { DATA_SOURCES } from '@/data/sources';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { formatDecimal, formatNumber, tText } from '@/utils/format';

type PhysicalTab = 'water' | 'mountains' | 'parks' | 'coast';

export function PhysicalGeographyPanel() {
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const requestCamera = useAtlasStore((s) => s.requestCamera);
  const setIs3D = useAtlasStore((s) => s.setIs3D);
  const layers = useAtlasStore((s) => s.layers);
  const toggleLayer = useAtlasStore((s) => s.toggleLayer);

  const [tab, setTab] = useState<PhysicalTab>('water');
  const [selectedId, setSelectedId] = useState<string>('phys-tonle-sap-lake');

  const items = useMemo(() => {
    return PHYSICAL_FEATURES.filter((f) => {
      if (tab === 'water') {
        return ['river', 'lake', 'waterfall', 'wetland'].includes(f.category);
      }
      if (tab === 'mountains') {
        return ['mountain-range', 'peak', 'plateau'].includes(f.category);
      }
      if (tab === 'parks') {
        return ['national-park', 'wildlife-sanctuary', 'biosphere-reserve'].includes(f.category);
      }
      return ['island', 'coast'].includes(f.category);
    });
  }, [tab]);

  const activeFeature: PhysicalFeature | undefined =
    items.find((f) => f.id === selectedId) ?? items[0];

  const handleInspectOnMap = (f: PhysicalFeature) => {
    setSelectedId(f.id);
    if (['river', 'lake', 'wetland'].includes(f.category) && !layers.waterways) {
      toggleLayer('waterways');
    }
    if (['mountain-range', 'peak', 'plateau'].includes(f.category)) {
      setIs3D(true);
      requestCamera({ center: f.coordinates, zoom: 9.4, pitch: 60, bearing: 22 });
    } else {
      requestCamera({ center: f.coordinates, zoom: f.category === 'river' ? 8.2 : 9.6, pitch: 35 });
    }
  };

  return (
    <div className="space-y-4 pb-8">
      <header className="space-y-1">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-bronze)]">
          {language === 'km' ? 'ភូមិសាស្ត្ររូបវន្ត និងធនធានធម្មជាតិ' : 'Physical Geography & Ecosystems'}
        </div>
        <h1 className="font-editorial text-xl font-semibold text-[var(--text-primary)]">
          {language === 'km' ? 'ទន្លេ ភ្នំ កោះ និងតំបន់ការពារ' : 'Rivers, Mountains, Islands & Parks'}
        </h1>
        <p className="text-xs leading-relaxed text-[var(--text-muted)]">
          {language === 'km'
            ? 'ស្វែងយល់ពីប្រព័ន្ធទន្លេមេគង្គ បឹងទន្លេសាប ជួរភ្នំក្រវាញ ឆ្នេរសមុទ្រ និងឧទ្យានជាតិកម្ពុជាដោយផ្ទាល់លើផែនទី 3D។'
            : 'Explore Cambodia’s Mekong–Tonle Sap hydrology, highland ranges, Gulf islands, and protected ecosystems synchronized with the 3D terrain map.'}
        </p>
      </header>

      {/* Editorial Underline Category Tabs */}
      <div className="flex border-b border-[var(--border-subtle)] text-xs font-medium" role="tablist">
        {(
          [
            ['water', language === 'km' ? 'ទន្លេ-បឹង' : 'Hydrology', Droplets],
            ['mountains', language === 'km' ? 'ភ្នំ' : 'Mountains', Mountain],
            ['parks', language === 'km' ? 'ឧទ្យានជាតិ' : 'Parks', Trees],
            ['coast', language === 'km' ? 'ឆ្នេរ-កោះ' : 'Coast', Waves],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              '-mb-px flex flex-1 items-center justify-center gap-1 border-b-2 pb-2 transition',
              tab === id
                ? 'border-[var(--accent-forest)] font-semibold text-[var(--text-primary)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]',
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* Special Verified Educational Note on Tonle Sap Reversal inside Hydrology Tab */}
      {tab === 'water' && (
        <div className="rounded-lg border border-[var(--accent-mekong)]/35 bg-[var(--accent-mekong)]/10 p-3 text-xs">
          <div className="font-semibold text-[var(--text-primary)]">
            {language === 'km'
              ? 'បាតុភូតទឹកហូរច្រាសនៃទន្លេសាប (MRC)'
              : 'Seasonal Flow Reversal of the Tonle Sap River (MRC)'}
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]">
            {language === 'km'
              ? 'ក្នុងរដូវវស្សា (ឧសភា–តុលា) ទឹកទន្លេមេគង្គឡើងខ្ពស់រុញទឹកឱ្យហូរច្រាសឡើងទៅបឹងទន្លេសាប ធ្វើឱ្យផ្ទៃបឹងរីកពី ~២,៧០០ គ.ម² ដល់ ~១២,០០០–១៦,០០០ គ.ម²។ ដល់រដូវប្រាំង (វិច្ឆិកា–មេសា) ទឹកហូរត្រឡប់មកទន្លេមេគង្គវិញ។'
              : 'Each monsoon (May–Oct), rising Mekong floodwaters push north up the Tonle Sap River, expanding Tonle Sap Lake from ~2,700 km² to ~12,000–16,000 km². In November–April, the river reverses southward back into the Mekong — celebrated at Bon Om Touk.'}
          </p>
        </div>
      )}

      {/* Feature List */}
      <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
        {items.map((item) => {
          const meta = PHYSICAL_CATEGORY_META[item.category];
          const isSelected = activeFeature?.id === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => handleInspectOnMap(item)}
                className={cn(
                  'flex w-full items-center justify-between gap-2 px-2 py-2.5 text-left transition',
                  isSelected ? 'bg-[var(--bg-subtle)]' : 'hover:bg-[var(--bg-subtle)]/50',
                )}
              >
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] font-semibold text-[var(--text-primary)]">
                    {tText(item.name, language)}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: meta.color }}
                    />
                    <span>{language === 'km' ? meta.km : meta.en}</span>
                    {item.elevationMeters && (
                      <span className="tabular-nums">· {formatNumber(item.elevationMeters, language)} m</span>
                    )}
                    {item.lengthKm && (
                      <span className="tabular-nums">· ~{formatNumber(item.lengthKm, language)} km</span>
                    )}
                    {item.areaKm2 !== undefined && (
                      <span className="tabular-nums">
                        ·{' '}
                        {item.areaKm2 < 10
                          ? formatDecimal(item.areaKm2, 2)
                          : formatNumber(item.areaKm2, language)}{' '}
                        km²
                      </span>
                    )}
                  </div>
                </div>
                <Compass className="h-3.5 w-3.5 shrink-0 text-[var(--accent-bronze)]" />
              </button>
            </li>
          );
        })}
      </ul>

      {/* Active Feature Editorial Detail */}
      {activeFeature && (
        <article className="space-y-3 pt-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-editorial text-lg font-semibold text-[var(--text-primary)]">
                {tText(activeFeature.name, language)}
              </h3>
              <div className="text-xs text-[var(--text-muted)]">
                {language === 'km' ? activeFeature.name.en : activeFeature.name.km}
                {activeFeature.establishedYear ? ` · Est. ${activeFeature.establishedYear}` : ''}
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleInspectOnMap(activeFeature)}
              className="shrink-0 rounded-md bg-[var(--accent-forest)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--accent-on-primary)] hover:bg-[var(--accent-forest-hover)]"
            >
              {language === 'km' ? 'ហោះមើលលើផែនទី' : 'Fly to on Map'}
            </button>
          </div>

          <AudioNarrationBar
            articleId={`physical:${activeFeature.id}`}
            titleEn={activeFeature.name.en}
            titleKm={activeFeature.name.km}
            textEn={`${activeFeature.name.en}. ${activeFeature.summary.en} ${activeFeature.environmentalSignificance.en}`}
            textKm={`${activeFeature.name.km}។ ${activeFeature.summary.km} ${activeFeature.environmentalSignificance.km}`}
          />

          {activeFeature.measurementNote && (
            <div className="rounded-md bg-[var(--bg-canvas)] px-2.5 py-1.5 text-[11px] text-[var(--text-secondary)]">
              {activeFeature.measurementNote}
            </div>
          )}

          <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
            {tText(activeFeature.summary, language)}
          </p>

          <div className="border-y border-[var(--border-subtle)] py-2.5 text-xs">
            <div className="font-semibold text-[var(--text-primary)]">
              {language === 'km' ? 'សារៈសំខាន់បរិស្ថាន និងប្រព័ន្ធអេកូឡូស៊ី' : 'Environmental Significance'}
            </div>
            <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
              {tText(activeFeature.environmentalSignificance, language)}
            </p>
            {activeFeature.seasonalNote && (
              <p className="mt-2 leading-relaxed text-[var(--text-muted)]">
                {tText(activeFeature.seasonalNote, language)}
              </p>
            )}
          </div>

          {/* Associated Provinces */}
          <div>
            <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {language === 'km' ? 'ខេត្តដែលពាក់ព័ន្ធ' : 'Associated Provinces'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activeFeature.provinceIds.map((pid) => {
                const prov = PROVINCES_BY_ID[pid];
                if (!prov) return null;
                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => navigate(`/province/${pid}`)}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-bronze)]"
                  >
                    {tText(prov.name, language)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Source References */}
          <div className="space-y-1 text-[11px] text-[var(--text-muted)]">
            {activeFeature.sourceIds.map((sid) => {
              const src = DATA_SOURCES[sid];
              if (!src) return null;
              return (
                <div key={sid}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[var(--accent-bronze)] hover:underline"
                  >
                    {src.organization} ({src.referenceYear})
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              );
            })}
          </div>
        </article>
      )}
    </div>
  );
}
