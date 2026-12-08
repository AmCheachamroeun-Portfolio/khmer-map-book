import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bird,
  CloudRain,
  Compass,
  Droplets,
  ExternalLink,
  Mountain,
  Route,
  Sprout,
  Trees,
  Waves,
} from 'lucide-react';
import { AudioNarrationBar } from '@/components/AudioNarrationBar';
import { PronunciationButton } from '@/components/PronunciationButton';
import {
  CAMBODIA_AGRICULTURE,
  CAMBODIA_CLIMATE_SEASONS,
  CAMBODIA_FOREST_BENCHMARKS,
  CAMBODIA_TRANSPORT_CORRIDORS,
  CAMBODIA_WILDLIFE,
  IUCN_STATUS_META,
  type WildlifeCategory,
} from '@/data/environment-wildlife-atlas';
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

type PhysicalTab = 'water' | 'mountains' | 'parks' | 'coast' | 'wildlife' | 'atlas';
type AtlasSubTab = 'forest' | 'climate' | 'agriculture' | 'transport';

export function PhysicalGeographyPanel() {
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const requestCamera = useAtlasStore((s) => s.requestCamera);
  const setIs3D = useAtlasStore((s) => s.setIs3D);
  const layers = useAtlasStore((s) => s.layers);
  const toggleLayer = useAtlasStore((s) => s.toggleLayer);

  const [tab, setTab] = useState<PhysicalTab>('water');
  const [selectedId, setSelectedId] = useState<string>('phys-tonle-sap-lake');
  const [tonleSeason, setTonleSeason] = useState<'wet' | 'dry'>('wet');
  const [wildlifeFilter, setWildlifeFilter] = useState<WildlifeCategory | 'all'>('all');
  const [selectedSpeciesId, setSelectedSpeciesId] = useState<string>(CAMBODIA_WILDLIFE[0].id);
  const [atlasSubTab, setAtlasSubTab] = useState<AtlasSubTab>('forest');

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
      if (tab === 'coast') {
        return ['island', 'coast'].includes(f.category);
      }
      return false;
    });
  }, [tab]);

  const activeFeature: PhysicalFeature | undefined =
    items.find((f) => f.id === selectedId) ?? items[0];

  const filteredSpecies = useMemo(
    () =>
      wildlifeFilter === 'all'
        ? CAMBODIA_WILDLIFE
        : CAMBODIA_WILDLIFE.filter((s) => s.category === wildlifeFilter),
    [wildlifeFilter],
  );
  const activeSpecies =
    filteredSpecies.find((s) => s.id === selectedSpeciesId) ?? filteredSpecies[0];

  const handleInspectOnMap = (f: PhysicalFeature) => {
    setSelectedId(f.id);
    if (['river', 'lake', 'wetland'].includes(f.category) && !layers.waterways) {
      toggleLayer('waterways');
    }
    if (['mountain-range', 'peak', 'plateau'].includes(f.category)) {
      setIs3D(true);
      requestCamera({ center: f.coordinates, zoom: 9.4, pitch: 60, bearing: 22 });
    } else {
      requestCamera({
        center: f.coordinates,
        zoom: f.category === 'river' ? 8.2 : 9.6,
        pitch: 35,
      });
    }
  };

  return (
    <div className="space-y-4 pb-8">
      <header className="space-y-1">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-bronze)]">
          {language === 'km'
            ? 'ភូមិសាស្ត្ររូបវន្ត ជីវចម្រុះ និងធនធានធម្មជាតិ'
            : 'Physical Geography, Wildlife & Thematic Atlas'}
        </div>
        <h1 className="font-editorial text-xl font-semibold text-[var(--text-primary)]">
          {language === 'km'
            ? 'ទន្លេ ភ្នំ សត្វព្រៃ អាកាសធាតុ និងកសិកម្ម'
            : 'Rivers, Mountains, Wildlife & Land'}
        </h1>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          {language === 'km'
            ? 'ស្វែងយល់ពីប្រព័ន្ធទន្លេមេគង្គ បឹងទន្លេសាប ជួរភ្នំក្រវាញ សត្វព្រៃកម្រ គម្របព្រៃឈើ កសិកម្ម និងផ្លូវគមនាគមន៍កម្ពុជា។'
            : 'Explore Cambodia’s Mekong–Tonle Sap hydrology, highland ranges, native wildlife, forest benchmarks, monsoon climate, agriculture, and transport corridors.'}
        </p>
      </header>

      {/* Scroll-safe 2-row Editorial Tab Strip */}
      <div
        className="grid grid-cols-3 gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1 text-[11px] font-medium"
        role="tablist"
      >
        {(
          [
            ['water', language === 'km' ? 'ទន្លេ-បឹង' : 'Hydrology', Droplets],
            ['mountains', language === 'km' ? 'ភ្នំ' : 'Mountains', Mountain],
            ['parks', language === 'km' ? 'ឧទ្យានជាតិ' : 'Parks', Trees],
            ['coast', language === 'km' ? 'ឆ្នេរ-កោះ' : 'Coast', Waves],
            ['wildlife', language === 'km' ? 'សត្វព្រៃ' : 'Wildlife', Bird],
            ['atlas', language === 'km' ? 'ព្រៃ-កសិកម្ម' : 'Land & Roads', Sprout],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              'flex items-center justify-center gap-1 rounded-md px-2 py-1.5 transition',
              tab === id
                ? 'bg-[var(--accent-forest)] font-semibold text-[var(--accent-on-primary)]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]',
            )}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </div>

      {/* HYDROLOGY / MOUNTAINS / PARKS / COAST */}
      {(tab === 'water' || tab === 'mountains' || tab === 'parks' || tab === 'coast') && (
        <>
          {/* Interactive Educational Illustration of Tonle Sap Seasonal Reversal */}
          {tab === 'water' && (
            <div className="space-y-2.5 rounded-xl border border-[var(--accent-mekong)]/35 bg-[var(--accent-mekong)]/10 p-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <div className="font-semibold text-[var(--text-primary)]">
                  {language === 'km'
                    ? 'បាតុភូតទឹកហូរច្រាសនៃទន្លេសាប (MRC)'
                    : 'Tonle Sap Seasonal Reversal (MRC)'}
                </div>
                <div className="flex overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-[10px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setTonleSeason('wet')}
                    className={cn(
                      'rounded px-2 py-0.5',
                      tonleSeason === 'wet'
                        ? 'bg-[var(--accent-mekong)] text-white'
                        : 'text-[var(--text-secondary)]',
                    )}
                  >
                    {language === 'km' ? 'រដូវវស្សា' : 'Wet'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTonleSeason('dry')}
                    className={cn(
                      'rounded px-2 py-0.5',
                      tonleSeason === 'dry'
                        ? 'bg-[var(--accent-bronze)] text-white'
                        : 'text-[var(--text-secondary)]',
                    )}
                  >
                    {language === 'km' ? 'រដូវប្រាំង' : 'Dry'}
                  </button>
                </div>
              </div>

              {/* Educational SVG schematic clearly labeled as illustration */}
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
                <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                  <div>
                    <div className="text-[10px] text-[var(--text-muted)]">
                      {language === 'km' ? 'ផ្ទៃបឹងប្រមាណ' : 'Lake Area'}
                    </div>
                    <div className="font-semibold tabular-nums">
                      {tonleSeason === 'wet' ? '~12,000–16,000 km²' : '~2,700 km²'}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[var(--text-muted)]">
                      {language === 'km' ? 'ជម្រៅមធ្យម' : 'Depth'}
                    </div>
                    <div className="font-semibold tabular-nums">
                      {tonleSeason === 'wet' ? '~8 – 10 m' : '~1 – 2 m'}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[var(--text-muted)]">
                      {language === 'km' ? 'ទិសដៅទឹកហូរ' : 'River Flow'}
                    </div>
                    <div className="font-semibold text-[var(--accent-mekong)]">
                      {tonleSeason === 'wet'
                        ? language === 'km'
                          ? '↑ ហូរចូលបឹង'
                          : '↑ North (Inflow)'
                        : language === 'km'
                          ? '↓ ហូរទៅមេគង្គ'
                          : '↓ South (Outflow)'}
                    </div>
                  </div>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                  <div
                    className="h-full rounded-full bg-[var(--accent-mekong)] transition-[width] duration-500"
                    style={{ width: tonleSeason === 'wet' ? '92%' : '22%' }}
                  />
                </div>
                <p className="mt-2 text-[10px] leading-relaxed text-[var(--text-muted)]">
                  {tonleSeason === 'wet'
                    ? language === 'km'
                      ? 'ឧសភា–តុលា៖ ទឹកមេគង្គឡើងខ្ពស់រុញទឹកហូរច្រាសឡើងទៅបឹងទន្លេសាប (គំនូសបង្ហាញអប់រំផ្អែកលើទិន្នន័យ MRC)។'
                      : 'May–Oct: Rising Mekong floodwaters push north up the Tonle Sap River. Educational benchmark illustration (Mekong River Commission).'
                    : language === 'km'
                      ? 'វិច្ឆិកា–មេសា៖ ទឹកហូរត្រឡប់មកទន្លេមេគង្គវិញនៅចតុមុខ ប្រារព្ធពិធីបុណ្យអុំទូក (គំនូសបង្ហាញអប់រំ MRC)។'
                      : 'Nov–Apr: Waters drain back south into the Mekong at Chaktomuk — celebrated during Bon Om Touk. Educational benchmark illustration (MRC).'}
                </p>
              </div>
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
                          <span className="tabular-nums">
                            · {formatNumber(item.elevationMeters, language)} m
                          </span>
                        )}
                        {item.lengthKm && (
                          <span className="tabular-nums">
                            · ~{formatNumber(item.lengthKm, language)} km
                          </span>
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
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-editorial text-lg font-semibold text-[var(--text-primary)]">
                      {tText(activeFeature.name, language)}
                    </h3>
                    <PronunciationButton
                      pronunciationId={`pronunciation:physical:${activeFeature.id}`}
                      khmerText={activeFeature.name.km}
                      englishLabel={activeFeature.name.en}
                    />
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {language === 'km' ? activeFeature.name.en : activeFeature.name.km}
                    {activeFeature.establishedYear
                      ? ` · Est. ${activeFeature.establishedYear}`
                      : ''}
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
                  {language === 'km'
                    ? 'សារៈសំខាន់បរិស្ថាន និងប្រព័ន្ធអេកូឡូស៊ី'
                    : 'Environmental Significance'}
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
        </>
      )}

      {/* WILDLIFE ENCYCLOPEDIA */}
      {tab === 'wildlife' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1">
            {(
              [
                ['all', 'All', 'ទាំងអស់'],
                ['mammal', 'Mammals', 'ថនិកសត្វ'],
                ['bird', 'Birds', 'បក្សី'],
                ['reptile', 'Reptiles', 'ល្មូន'],
                ['freshwater', 'Freshwater', 'ទឹកសាប'],
                ['marine', 'Marine', 'សមុទ្រ'],
              ] as [WildlifeCategory | 'all', string, string][]
            ).map(([cat, enL, kmL]) => (
              <button
                key={cat}
                type="button"
                onClick={() => setWildlifeFilter(cat)}
                className={cn(
                  'rounded-md border px-2 py-1 text-[11px] font-medium transition',
                  wildlifeFilter === cat
                    ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]',
                )}
              >
                {language === 'km' ? kmL : enL}
              </button>
            ))}
          </div>

          <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {filteredSpecies.map((sp) => {
              const iucn = IUCN_STATUS_META[sp.iucnStatus];
              return (
                <li key={sp.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedSpeciesId(sp.id)}
                    className={cn(
                      'flex w-full items-center justify-between gap-2 px-2 py-2.5 text-left transition',
                      activeSpecies?.id === sp.id
                        ? 'bg-[var(--bg-subtle)]'
                        : 'hover:bg-[var(--bg-subtle)]/50',
                    )}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[13px] font-semibold">
                        {tText(sp.commonName, language)}
                      </div>
                      <div className="truncate text-[11px] italic text-[var(--text-secondary)]">
                        {sp.scientificName}
                      </div>
                    </div>
                    <span
                      className="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold text-white"
                      style={{ backgroundColor: iucn.color }}
                    >
                      {sp.iucnStatus}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {activeSpecies && (
            <article className="space-y-3 pt-1">
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className="rounded px-2 py-0.5 text-[10px] font-semibold text-white"
                    style={{ backgroundColor: IUCN_STATUS_META[activeSpecies.iucnStatus].color }}
                  >
                    {language === 'km'
                      ? IUCN_STATUS_META[activeSpecies.iucnStatus].km
                      : IUCN_STATUS_META[activeSpecies.iucnStatus].en}
                  </span>
                  {activeSpecies.nationalSymbol && (
                    <span className="rounded border border-[var(--accent-bronze)]/40 bg-[var(--accent-bronze)]/10 px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-bronze)]">
                      {tText(activeSpecies.nationalSymbol, language)}
                    </span>
                  )}
                </div>
                <h3 className="mt-1.5 font-editorial text-lg font-semibold">
                  {tText(activeSpecies.commonName, language)}
                </h3>
                <div className="text-xs italic text-[var(--text-secondary)]">
                  {activeSpecies.scientificName} ·{' '}
                  {language === 'km' ? activeSpecies.commonName.en : activeSpecies.commonName.km}
                </div>
              </div>

              <AudioNarrationBar
                articleId={`wildlife:${activeSpecies.id}`}
                titleEn={activeSpecies.commonName.en}
                titleKm={activeSpecies.commonName.km}
                textEn={`${activeSpecies.commonName.en}, scientific name ${activeSpecies.scientificName}. ${activeSpecies.iucnAssessmentNote.en} Habitat: ${activeSpecies.habitat.en} ${activeSpecies.environmentalSignificance.en}`}
                textKm={`${activeSpecies.commonName.km}។ ${activeSpecies.iucnAssessmentNote.km} ទីជម្រក៖ ${activeSpecies.habitat.km} ${activeSpecies.environmentalSignificance.km}`}
              />

              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {tText(activeSpecies.iucnAssessmentNote, language)}
              </p>

              <dl className="space-y-2 border-y border-[var(--border-subtle)] py-2.5 text-xs">
                <div>
                  <dt className="font-semibold text-[var(--text-primary)]">
                    {language === 'km' ? 'ទីជម្រកធម្មជាតិ' : 'Habitat'}
                  </dt>
                  <dd className="mt-0.5 text-[var(--text-secondary)]">
                    {tText(activeSpecies.habitat, language)}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--text-primary)]">
                    {language === 'km' ? 'តំបន់របាយ (ទូទៅ)' : 'Regional Distribution (Conservation-Safe)'}
                  </dt>
                  <dd className="mt-0.5 text-[var(--text-secondary)]">
                    {tText(activeSpecies.distributionRegion, language)}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--text-primary)]">
                    {language === 'km' ? 'សារៈសំខាន់អេកូឡូស៊ី' : 'Ecological Role'}
                  </dt>
                  <dd className="mt-0.5 text-[var(--text-secondary)]">
                    {tText(activeSpecies.environmentalSignificance, language)}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-1.5">
                {activeSpecies.relatedProvinceIds.map((pid) => {
                  const prov = PROVINCES_BY_ID[pid];
                  if (!prov) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => navigate(`/province/${pid}`)}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 text-xs font-medium hover:border-[var(--accent-bronze)]"
                    >
                      {tText(prov.name, language)}
                    </button>
                  );
                })}
              </div>
            </article>
          )}
        </div>
      )}

      {/* ENVIRONMENT, CLIMATE, AGRICULTURE & TRANSPORT ATLAS */}
      {tab === 'atlas' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1">
            {(
              [
                ['forest', language === 'km' ? 'គម្របព្រៃឈើ' : 'Forests', Trees],
                ['climate', language === 'km' ? 'អាកាសធាតុ' : 'Climate', CloudRain],
                ['agriculture', language === 'km' ? 'កសិកម្ម' : 'Agriculture', Sprout],
                ['transport', language === 'km' ? 'គមនាគមន៍' : 'Transport', Route],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                onClick={() => setAtlasSubTab(id)}
                className={cn(
                  'inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium transition',
                  atlasSubTab === id
                    ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]',
                )}
              >
                <Icon className="h-3 w-3" />
                {label}
              </button>
            ))}
          </div>

          {atlasSubTab === 'forest' && (
            <div className="space-y-3 text-xs">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
                <div className="font-semibold text-[var(--text-primary)]">
                  {language === 'km'
                    ? 'ការប្រែប្រួលគម្របព្រៃឈើកម្ពុជា (១៩៩០–២០២០)'
                    : 'Documented Forest Cover Benchmarks (1990–2020)'}
                </div>
                <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                  {language === 'km'
                    ? 'ទិន្នន័យប្រវត្តិសាស្ត្រពី FAO FRA និងក្រសួងបរិស្ថាន (មិនមែនជាទិន្នន័យផ្សាយផ្ទាល់ទេ)។ កម្ពុជាបានកំណត់តំបន់ការពារធម្មជាតិគ្របដណ្ដប់ប្រមាណ ៤១% នៃផ្ទៃដីប្រទេស។'
                    : 'Historical reference benchmarks from FAO Global Forest Resources Assessments & Ministry of Environment (not live telemetry). Cambodia designates ~41% of land area under protected area management.'}
                </p>
                <div className="mt-3 space-y-2">
                  {CAMBODIA_FOREST_BENCHMARKS.map((row) => (
                    <div key={row.year} className="space-y-0.5">
                      <div className="flex justify-between text-[11px] tabular-nums">
                        <span className="font-semibold">{row.year}</span>
                        <span>{row.forestCoverPct.toFixed(1)}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                        <div
                          className="h-full rounded-full bg-[#2f6b55]"
                          style={{ width: `${row.forestCoverPct}%` }}
                        />
                      </div>
                      <div className="text-[10px] text-[var(--text-muted)]">{row.sourceNote}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {atlasSubTab === 'climate' && (
            <div className="space-y-2.5 text-xs">
              {CAMBODIA_CLIMATE_SEASONS.map((season) => (
                <div
                  key={season.id}
                  className="space-y-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-semibold text-[var(--text-primary)]">
                      {tText(season.name, language)}
                    </div>
                    <span className="shrink-0 rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] font-semibold">
                      {tText(season.months, language)}
                    </span>
                  </div>
                  <div className="text-[11px] text-[var(--accent-bronze)] tabular-nums">
                    {season.tempRangeC} · {tText(season.rainfallShare, language)}
                  </div>
                  <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                    {tText(season.hydrologyImpact, language)}
                  </p>
                  <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
                    {tText(season.agricultureImpact, language)}
                  </p>
                </div>
              ))}
            </div>
          )}

          {atlasSubTab === 'agriculture' && (
            <div className="space-y-2.5 text-xs">
              {CAMBODIA_AGRICULTURE.map((crop) => (
                <div
                  key={crop.id}
                  className="space-y-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3"
                >
                  <div className="font-semibold text-[var(--text-primary)]">
                    {tText(crop.name, language)}
                  </div>
                  <div className="text-[11px] italic text-[var(--text-muted)]">
                    {crop.scientificName}
                    {crop.giOrStatus ? ` · ${tText(crop.giOrStatus, language)}` : ''}
                  </div>
                  <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                    {tText(crop.summary, language)}
                  </p>
                  <div className="text-[10px] text-[var(--text-muted)]">
                    {language === 'km' ? 'រដូវប្រមូលផល៖ ' : 'Harvest: '}
                    {tText(crop.harvestSeason, language)}
                  </div>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {crop.keyProvinceIds.map((pid) => {
                      const prov = PROVINCES_BY_ID[pid];
                      if (!prov) return null;
                      return (
                        <button
                          key={pid}
                          type="button"
                          onClick={() => navigate(`/province/${pid}`)}
                          className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] font-medium hover:border-[var(--accent-bronze)]"
                        >
                          {tText(prov.name, language)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {atlasSubTab === 'transport' && (
            <div className="space-y-2.5 text-xs">
              <p className="text-[11px] text-[var(--text-muted)]">
                {language === 'km'
                  ? 'បង្ហាញភូមិសាស្ត្រហេដ្ឋារចនាសម្ព័ន្ធគមនាគមន៍សំខាន់ៗ (មិនមែនជាកាលវិភាគដឹកជញ្ជូនផ្ទាល់ទេ)។'
                  : 'Geographic overview of Cambodia’s major corridors and gateways (operational infrastructure reference; not live schedules or routing).'}
              </p>
              {CAMBODIA_TRANSPORT_CORRIDORS.map((tr) => (
                <div
                  key={tr.id}
                  className="space-y-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-semibold text-[var(--text-primary)]">
                      {tText(tr.name, language)}
                    </div>
                    <span className="shrink-0 rounded bg-[var(--accent-forest)]/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[var(--accent-forest)]">
                      {tr.status}
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                    {tText(tr.corridorSummary, language)}
                  </p>
                  <p className="text-[10px] text-[var(--text-muted)]">
                    {tText(tr.historicalContext, language)}
                  </p>
                  {tr.coordinates && (
                    <button
                      type="button"
                      onClick={() =>
                        requestCamera({ center: tr.coordinates, zoom: 10.5, pitch: 35 })
                      }
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--accent-bronze)] hover:underline"
                    >
                      <Compass className="h-3 w-3" />
                      {language === 'km' ? 'មើលលើផែនទី' : 'Inspect on Map'}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
