import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Archive,
  Award,
  BookOpen,
  Calendar,
  Crown,
  ExternalLink,
  Landmark as LandmarkIcon,
  MapPin,
  ScrollText,
  Sparkles,
  Utensils,
  ZoomIn,
  X,
} from 'lucide-react';
import { AudioNarrationBar } from '@/components/AudioNarrationBar';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { ANCIENT_CAPITALS } from '@/data/ancient-capitals';
import {
  CULTURAL_ARTICLES,
  UNESCO_HERITAGE_ENTRIES,
} from '@/data/culture-and-unesco';
import {
  CAMBODIAN_CUISINE,
  CAMBODIAN_FESTIVALS,
  HISTORICAL_DOCUMENTS,
  KHMER_ARCHITECTURAL_STYLES,
} from '@/data/heritage-expansion';
import { HISTORICAL_FIGURES } from '@/data/historical-figures';
import { HISTORICAL_PERIODS } from '@/data/historical-periods';
import { getLandmarkById } from '@/data/landmarks';
import { PROVINCES_BY_ID } from '@/data/provinces';
import { TEMPLE_COMPLEX_PLANS } from '@/data/temple-complexes';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

type HistorySubTab =
  | 'periods'
  | 'figures'
  | 'capitals'
  | 'architecture'
  | 'archive'
  | 'festivals'
  | 'cuisine'
  | 'culture'
  | 'unesco';

export function HistoryHeritagePanel() {
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const requestCamera = useAtlasStore((s) => s.requestCamera);
  const layers = useAtlasStore((s) => s.layers);
  const toggleLayer = useAtlasStore((s) => s.toggleLayer);
  const setTimelinePeriod = useAtlasStore((s) => s.setTimelinePeriod);

  const [tab, setTab] = useState<HistorySubTab>('periods');
  const [selectedFigureId, setSelectedFigureId] = useState<string>(HISTORICAL_FIGURES[0].id);
  const [selectedCapitalId, setSelectedCapitalId] = useState<string>(ANCIENT_CAPITALS[0].id);
  const [selectedCultureId, setSelectedCultureId] = useState<string>(CULTURAL_ARTICLES[0].id);
  const [zoomedDocId, setZoomedDocId] = useState<string | null>(null);
  const zoomedDoc = HISTORICAL_DOCUMENTS.find((d) => d.id === zoomedDocId) ?? null;

  const activeFigure =
    HISTORICAL_FIGURES.find((f) => f.id === selectedFigureId) ?? HISTORICAL_FIGURES[0];
  const activeCapital =
    ANCIENT_CAPITALS.find((c) => c.id === selectedCapitalId) ?? ANCIENT_CAPITALS[0];
  const activeCulture =
    CULTURAL_ARTICLES.find((c) => c.id === selectedCultureId) ?? CULTURAL_ARTICLES[0];

  const handleSelectCapital = (capId: string) => {
    setSelectedCapitalId(capId);
    const cap = ANCIENT_CAPITALS.find((c) => c.id === capId);
    if (!cap) return;
    if (!layers.ancientCapitals) toggleLayer('ancientCapitals');
    requestCamera({ center: cap.coordinates, zoom: 10.6, pitch: 45 });
  };

  return (
    <div className="space-y-4 pb-8">
      <header className="space-y-1">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-bronze)]">
          {language === 'km' ? 'សព្វវចនាធិប្បាយប្រវត្តិសាស្ត្រ និងវប្បធម៌' : 'Historical & Cultural Encyclopedia'}
        </div>
        <h1 className="font-editorial text-xl font-semibold text-[var(--text-primary)]">
          {language === 'km' ? 'ប្រវត្តិសាស្ត្រ និងបេតិកភណ្ឌកម្ពុជា' : 'History & Heritage of Cambodia'}
        </h1>
        <p className="text-xs leading-relaxed text-[var(--text-muted)]">
          {language === 'km'
            ? 'សិក្សាពីសម័យកាលប្រវត្តិសាស្ត្រ ព្រះមហាក្សត្រ និងអ្នកប្រាជ្ញខ្មែរ រាជធានីបុរាណ វប្បធម៌រស់រវើក និងបេតិកភណ្ឌ UNESCO។'
            : 'Explore verified historical eras, monarchs and cultural pioneers, ancient capitals, living traditions, and UNESCO recognitions.'}
        </p>
      </header>

      {/* Compact Multi-Topic Editorial Sub-Tabs */}
      <div
        className="grid grid-cols-3 gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1 text-[11px] font-medium"
        role="tablist"
      >
        {(
          [
            ['periods', language === 'km' ? 'សម័យកាល' : 'Eras', ScrollText],
            ['figures', language === 'km' ? 'បុគ្គល' : 'Figures', Crown],
            ['capitals', language === 'km' ? 'រាជធានី' : 'Capitals', MapPin],
            ['architecture', language === 'km' ? 'ស្ថាបត្យកម្ម' : 'Architecture', LandmarkIcon],
            ['archive', language === 'km' ? 'បណ្ណសារ' : 'Archive', Archive],
            ['festivals', language === 'km' ? 'ពិធីបុណ្យ' : 'Festivals', Calendar],
            ['cuisine', language === 'km' ? 'ម្ហូបខ្មែរ' : 'Cuisine', Utensils],
            ['culture', language === 'km' ? 'វប្បធម៌' : 'Culture', Sparkles],
            ['unesco', 'UNESCO', Award],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              'flex items-center justify-center gap-1 rounded-md px-1.5 py-1.5 transition',
              tab === id
                ? 'bg-[var(--accent-forest)] font-semibold text-[var(--accent-on-primary)]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]',
            )}
          >
            <Icon className="h-3 w-3 shrink-0" />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </div>

      {/* 1. HISTORICAL PERIODS */}
      {tab === 'periods' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
            <span>
              {language === 'km'
                ? `${HISTORICAL_PERIODS.length} សម័យកាលសំខាន់ៗ`
                : `${HISTORICAL_PERIODS.length} researched historical eras`}
            </span>
            <button
              type="button"
              onClick={() => navigate('/timeline')}
              className="font-medium text-[var(--accent-forest)] hover:underline"
            >
              {language === 'km' ? 'បើកបន្ទាត់ពេលវេលា →' : 'Interactive Timeline →'}
            </button>
          </div>

          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {HISTORICAL_PERIODS.map((hp) => (
              <article key={hp.id} className="space-y-2 py-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: hp.color }}>
                      {tText(hp.dateRange, language)}
                    </div>
                    <h3 className="font-editorial text-base font-semibold text-[var(--text-primary)]">
                      {tText(hp.name, language)}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setTimelinePeriod(hp.id);
                      navigate('/timeline');
                    }}
                    className="shrink-0 rounded-md border border-[var(--border-subtle)] px-2 py-1 text-[10px] font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                  >
                    {language === 'km' ? 'មើលលើផែនទី' : 'Filter Map'}
                  </button>
                </div>

                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {tText(hp.summary, language)}
                </p>

                <AudioNarrationBar
                  articleId={`period:${hp.id}`}
                  titleEn={hp.name.en}
                  titleKm={hp.name.km}
                  textEn={`${hp.name.en}, ${hp.dateRange.en}. ${hp.summary.en}`}
                  textKm={`${hp.name.km} (${hp.dateRange.km})។ ${hp.summary.km}`}
                />

                {hp.uncertaintyNote && (
                  <p className="border-l-2 border-[var(--accent-bronze)]/50 pl-2.5 text-[11px] italic text-[var(--text-muted)]">
                    {tText(hp.uncertaintyNote, language)}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      )}

      {/* 2. KHMER KINGS & HISTORICAL FIGURES */}
      {tab === 'figures' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {HISTORICAL_FIGURES.map((fig) => (
              <button
                key={fig.id}
                type="button"
                onClick={() => setSelectedFigureId(fig.id)}
                className={cn(
                  'rounded-md border px-2 py-1 text-[11px] font-medium transition',
                  activeFigure.id === fig.id
                    ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
                )}
              >
                {tText(fig.name, language)}
              </button>
            ))}
          </div>

          <article className="space-y-3 border-t border-[var(--border-subtle)] pt-3">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
                {tText(activeFigure.activePeriod, language)}
              </div>
              <h3 className="font-editorial text-lg font-semibold text-[var(--text-primary)]">
                {tText(activeFigure.name, language)}
              </h3>
              <div className="text-xs text-[var(--text-muted)]">
                {language === 'km' ? activeFigure.name.en : activeFigure.name.km} ·{' '}
                {tText(activeFigure.title, language)}
              </div>
            </div>

            <AudioNarrationBar
              articleId={`figure:${activeFigure.id}`}
              titleEn={activeFigure.name.en}
              titleKm={activeFigure.name.km}
              textEn={`${activeFigure.name.en}, ${activeFigure.title.en}. ${activeFigure.biography.en}`}
              textKm={`${activeFigure.name.km} (${activeFigure.title.km})។ ${activeFigure.biography.km}`}
            />

            <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
              {tText(activeFigure.biography, language)}
            </p>

            <div className="space-y-1.5 border-y border-[var(--border-subtle)] py-2.5 text-xs">
              <div className="font-semibold text-[var(--text-primary)]">
                {language === 'km' ? 'សមិទ្ធផលប្រវត្តិសាស្ត្រសំខាន់ៗ' : 'Documented Achievements'}
              </div>
              <ul className="list-disc space-y-1 pl-4 text-[var(--text-secondary)]">
                {activeFigure.achievements.map((a, idx) => (
                  <li key={idx}>{tText(a, language)}</li>
                ))}
              </ul>
            </div>

            {activeFigure.associatedLandmarkIds.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {language === 'km' ? 'ប្រាសាទ និងទីតាំងពាក់ព័ន្ធ' : 'Associated Temples & Sites'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeFigure.associatedLandmarkIds.map((lid) => {
                    const lm = getLandmarkById(lid);
                    if (!lm) return null;
                    return (
                      <button
                        key={lid}
                        type="button"
                        onClick={() => navigate(`/landmark/${lid}`)}
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-bronze)]"
                      >
                        <LandmarkIcon className="h-3 w-3 text-[var(--accent-bronze)]" />
                        {tText(lm.name, language)}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-1.5">
              {activeFigure.associatedProvinceIds.map((pid) => {
                const prov = PROVINCES_BY_ID[pid];
                if (!prov) return null;
                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => navigate(`/province/${pid}`)}
                    className="rounded-md bg-[var(--bg-canvas)] px-2 py-1 text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--accent-forest)]"
                  >
                    {tText(prov.name, language)} →
                  </button>
                );
              })}
            </div>
          </article>
        </div>
      )}

      {/* 3. ANCIENT CAPITALS CHRONOLOGY */}
      {tab === 'capitals' && (
        <div className="space-y-4">
          <ol className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {ANCIENT_CAPITALS.map((cap) => {
              const selected = activeCapital.id === cap.id;
              return (
                <li key={cap.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectCapital(cap.id)}
                    className={cn(
                      'flex w-full items-center gap-3 px-2 py-2.5 text-left transition',
                      selected ? 'bg-[var(--bg-subtle)]' : 'hover:bg-[var(--bg-subtle)]/50',
                    )}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-forest)] text-[11px] font-bold text-[var(--accent-on-primary)] tabular-nums">
                      {cap.order}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[13px] font-semibold text-[var(--text-primary)]">
                        {tText(cap.name, language)}
                      </div>
                      <div className="truncate text-[11px] text-[var(--text-muted)]">
                        {tText(cap.periodRange, language)}
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          <article className="space-y-3">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
                {tText(activeCapital.historicalTitle, language)} · {tText(activeCapital.periodRange, language)}
              </div>
              <h3 className="font-editorial text-lg font-semibold text-[var(--text-primary)]">
                {tText(activeCapital.name, language)}
              </h3>
            </div>

            <AudioNarrationBar
              articleId={`capital:${activeCapital.id}`}
              titleEn={activeCapital.name.en}
              titleKm={activeCapital.name.km}
              textEn={`${activeCapital.name.en}, ${activeCapital.periodRange.en}. ${activeCapital.summary.en} ${activeCapital.archaeologicalNotes.en}`}
              textKm={`${activeCapital.name.km} (${activeCapital.periodRange.km})។ ${activeCapital.summary.km} ${activeCapital.archaeologicalNotes.km}`}
            />

            <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
              {tText(activeCapital.summary, language)}
            </p>
            <p className="border-l-2 border-[var(--accent-bronze)]/50 pl-3 text-xs leading-relaxed text-[var(--text-muted)]">
              {tText(activeCapital.archaeologicalNotes, language)}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {activeCapital.relatedLandmarkIds.map((lid) => {
                const lm = getLandmarkById(lid);
                if (!lm) return null;
                return (
                  <button
                    key={lid}
                    type="button"
                    onClick={() => navigate(`/landmark/${lid}`)}
                    className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-bronze)]"
                  >
                    <BookOpen className="h-3 w-3 text-[var(--accent-bronze)]" />
                    {tText(lm.name, language)}
                  </button>
                );
              })}
            </div>
          </article>
        </div>
      )}

      {/* 4. CAMBODIAN CULTURE ENCYCLOPEDIA */}
      {tab === 'culture' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {CULTURAL_ARTICLES.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => setSelectedCultureId(art.id)}
                className={cn(
                  'rounded-md border px-2 py-1 text-[11px] font-medium transition',
                  activeCulture.id === art.id
                    ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
                )}
              >
                {tText(art.title, language)}
              </button>
            ))}
          </div>

          <article className="space-y-3 border-t border-[var(--border-subtle)] pt-3">
            <div>
              {activeCulture.unescoInscribedYear && (
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
                  UNESCO Intangible Cultural Heritage · {activeCulture.unescoInscribedYear}
                </div>
              )}
              <h3 className="font-editorial text-lg font-semibold text-[var(--text-primary)]">
                {tText(activeCulture.title, language)}
              </h3>
              <div className="text-xs text-[var(--text-muted)]">
                {language === 'km' ? activeCulture.title.en : activeCulture.title.km}
              </div>
            </div>

            <AudioNarrationBar
              articleId={`culture:${activeCulture.id}`}
              titleEn={activeCulture.title.en}
              titleKm={activeCulture.title.km}
              textEn={`${activeCulture.title.en}. ${activeCulture.summary.en} ${activeCulture.details.en}`}
              textKm={`${activeCulture.title.km}។ ${activeCulture.summary.km} ${activeCulture.details.km}`}
            />

            <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
              {tText(activeCulture.summary, language)}
            </p>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {tText(activeCulture.details, language)}
            </p>
          </article>
        </div>
      )}

      {/* 5. UNESCO HERITAGE EXPLORER (Strictly Distinguishing Inscribed vs Intangible vs Tentative) */}
      {tab === 'unesco' && (
        <div className="space-y-5">
          {(
            [
              [
                'world-heritage',
                language === 'km' ? 'បេតិកភណ្ឌពិភពលោក (ចុះបញ្ជីផ្លូវការ · ៥)' : 'Inscribed World Heritage Sites (5)',
              ],
              [
                'intangible-heritage',
                language === 'km' ? 'បេតិកភណ្ឌវប្បធម៌អរូបី (ចុះបញ្ជីផ្លូវការ · ៧)' : 'Inscribed Intangible Cultural Heritage (7)',
              ],
              [
                'tentative-list',
                language === 'km' ? 'បញ្ជីបម្រុង UNESCO (មិនទាន់ចុះបញ្ជីផ្លូវការ)' : 'UNESCO Tentative List Nominations (Not Yet Inscribed)',
              ],
            ] as const
          ).map(([type, heading]) => {
            const list = UNESCO_HERITAGE_ENTRIES.filter((e) => e.recognitionType === type);
            return (
              <section key={type} className="space-y-2">
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
                  {heading}
                </h3>
                <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                  {list.map((entry) => (
                    <li key={entry.id} className="space-y-1 py-2.5 text-xs">
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-semibold text-[var(--text-primary)]">
                          {tText(entry.name, language)}
                        </div>
                        <span className="shrink-0 text-[10px] font-medium text-[var(--text-muted)]">
                          {entry.yearLabel}
                        </span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                        {tText(entry.significance, language)}
                      </p>
                      <div className="flex items-center gap-3 pt-0.5 text-[11px]">
                        {entry.landmarkId && (
                          <button
                            type="button"
                            onClick={() => navigate(`/landmark/${entry.landmarkId}`)}
                            className="font-medium text-[var(--accent-forest)] hover:underline"
                          >
                            {language === 'km' ? 'មើលទីតាំងលើផែនទី' : 'Explore Site →'}
                          </button>
                        )}
                        <a
                          href={entry.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--accent-bronze)]"
                        >
                          UNESCO
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}

      {/* 6. KHMER ARCHITECTURAL EVOLUTION & COMPLEX EXPLORERS */}
      {tab === 'architecture' && (
        <div className="space-y-4">
          <div className="space-y-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-xs">
            <div className="font-semibold text-[var(--text-primary)]">
              {language === 'km' ? 'ប្លង់ស្ថាបត្យកម្មប្រាសាទលម្អិត' : 'Interactive Temple Complex Plans'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {Object.values(TEMPLE_COMPLEX_PLANS).map((plan) => (
                <button
                  key={plan.landmarkId}
                  type="button"
                  onClick={() => navigate(`/landmark/${plan.landmarkId}`)}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium hover:border-[var(--accent-bronze)]"
                >
                  {tText(plan.name, language)} →
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {KHMER_ARCHITECTURAL_STYLES.map((st) => (
              <article key={st.id} className="space-y-1.5 py-3 text-xs">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
                  {tText(st.periodLabel, language)}
                </div>
                <h3 className="font-editorial text-sm font-semibold text-[var(--text-primary)]">
                  {tText(st.name, language)}
                </h3>
                <div className="text-[11px] text-[var(--text-muted)]">
                  <strong>{language === 'km' ? 'សម្ភារៈសំណង់៖ ' : 'Materials: '}</strong>
                  {tText(st.primaryMaterials, language)}
                </div>
                <p className="leading-relaxed text-[var(--text-secondary)]">
                  {tText(st.keyCharacteristics, language)}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {st.representativeLandmarkIds.map((lid) => {
                    const lm = getLandmarkById(lid);
                    if (!lm) return null;
                    return (
                      <button
                        key={lid}
                        type="button"
                        onClick={() => navigate(`/landmark/${lid}`)}
                        className="rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[10px] font-medium hover:border-[var(--accent-bronze)]"
                      >
                        {tText(lm.name, language)}
                      </button>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* 7. HISTORICAL DOCUMENT & ARCHIVAL PHOTOGRAPH ARCHIVE */}
      {tab === 'archive' && (
        <div className="space-y-3">
          <p className="text-[11px] text-[var(--text-secondary)]">
            {language === 'km'
              ? 'ឯកសារប្រវត្តិសាស្ត្រ រូបថតបុរាណសតវត្សទី១៩–២០ និងសិលាចារឹកខ្មែរបុរាណដែលមានសិទ្ធិប្រើប្រាស់បើកចំហ។'
              : 'Verified open-access 1866–1900 archival photographs and documented Old Khmer epigraphic records with rights provenance.'}
          </p>

          <div className="space-y-3">
            {HISTORICAL_DOCUMENTS.map((doc) => (
              <article
                key={doc.id}
                className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs"
              >
                {doc.thumbSrc && (
                  <button
                    type="button"
                    onClick={() => setZoomedDocId(doc.id)}
                    className="group relative block w-full overflow-hidden bg-[#141d1a]"
                  >
                    <ResponsiveImage
                      src={doc.thumbSrc}
                      alt={tText(doc.title, language)}
                      preset="landmark-card"
                      className="aspect-[16/10] w-full bg-transparent object-contain p-1 transition duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white">
                      <ZoomIn className="h-3 w-3" />
                      {language === 'km' ? 'ពង្រីកមើល' : 'Zoom Inspect'}
                    </span>
                  </button>
                )}
                <div className="space-y-1.5 p-3">
                  <div className="flex items-center justify-between gap-2 text-[10px] text-[var(--accent-bronze)]">
                    <span className="font-semibold uppercase">{doc.documentType}</span>
                    <span>{tText(doc.dateLabel, language)}</span>
                  </div>
                  <h3 className="font-editorial text-sm font-semibold text-[var(--text-primary)]">
                    {tText(doc.title, language)}
                  </h3>
                  <p className="leading-relaxed text-[var(--text-secondary)]">
                    {tText(doc.description, language)}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2 text-[10px] text-[var(--text-muted)]">
                    <span>
                      {doc.sourceOrganization} · {doc.rightsStatus}
                    </span>
                    {doc.relatedLandmarkId && (
                      <button
                        type="button"
                        onClick={() => navigate(`/landmark/${doc.relatedLandmarkId}`)}
                        className="font-medium text-[var(--accent-forest)] hover:underline"
                      >
                        {language === 'km' ? 'មើលទីតាំង →' : 'View Site →'}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {zoomedDoc && zoomedDoc.imageSrc && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={tText(zoomedDoc.title, language)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
              onClick={() => setZoomedDocId(null)}
            >
              <div
                className="max-h-[92vh] max-w-4xl overflow-auto rounded-xl bg-[var(--bg-surface)] p-4 text-xs shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-editorial text-base font-semibold">
                      {tText(zoomedDoc.title, language)}
                    </div>
                    <div className="text-[11px] text-[var(--text-secondary)]">
                      {tText(zoomedDoc.dateLabel, language)} · {zoomedDoc.sourceOrganization} · {zoomedDoc.rightsStatus}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setZoomedDocId(null)}
                    aria-label="Close document viewer"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <ResponsiveImage
                  src={zoomedDoc.imageSrc}
                  alt={tText(zoomedDoc.title, language)}
                  preset="detail"
                  priority
                  sizes="90vw"
                  className="max-h-[72vh] w-full rounded-lg bg-[#141d1a] object-contain"
                />
                <p className="mt-2.5 text-xs text-[var(--text-secondary)]">
                  {tText(zoomedDoc.description, language)}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 8. CULTURAL FESTIVAL CALENDAR */}
      {tab === 'festivals' && (
        <div className="space-y-3 text-xs">
          <p className="text-[11px] text-[var(--text-secondary)]">
            {language === 'km'
              ? 'ប្រតិទិនពិធីបុណ្យប្រពៃណីជាតិកម្ពុជា បែងចែកច្បាស់រវាងបុណ្យតាមសុរិយគតិ និងបុណ្យតាមចន្ទគតិ (កាលបរិច្ឆេទប្រែប្រួលតាមឆ្នាំ)។'
              : 'Cambodia’s traditional calendar clearly distinguishes fixed solar dates from variable Khmer lunar-calendar observances.'}
          </p>
          {CAMBODIAN_FESTIVALS.map((fest) => (
            <article
              key={fest.id}
              className="space-y-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <h3 className="font-editorial text-sm font-semibold text-[var(--text-primary)]">
                  {tText(fest.name, language)}
                </h3>
                <span className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent-bronze)]">
                  {fest.calendarType === 'solar-fixed'
                    ? language === 'km'
                      ? 'សុរិយគតិ'
                      : 'Solar Fixed'
                    : language === 'km'
                      ? 'ចន្ទគតិ'
                      : 'Lunar Calendar'}
                </span>
              </div>
              <div className="text-[11px] font-medium text-[var(--accent-forest)]">
                {tText(fest.timingLabel, language)}
              </div>
              <p className="leading-relaxed text-[var(--text-secondary)]">
                {tText(fest.historicalBackground, language)}
              </p>
              <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
                <strong>{language === 'km' ? 'សកម្មភាពប្រពៃណី៖ ' : 'Traditions: '}</strong>
                {tText(fest.traditionalActivities, language)}
              </p>
            </article>
          ))}
        </div>
      )}

      {/* 9. CAMBODIAN CUISINE CULTURAL ATLAS */}
      {tab === 'cuisine' && (
        <div className="space-y-3 text-xs">
          <p className="text-[11px] text-[var(--text-secondary)]">
            {language === 'km'
              ? 'សព្វវចនាធិប្បាយអប់រំអំពីមរតកម្ហូបអាហារខ្មែរ គ្រឿងផ្សំធម្មជាតិ និងទំនាក់ទំនងភូមិសាស្ត្រ។'
              : 'Educational encyclopedia of traditional Khmer culinary heritage, native ingredients, and documented regional associations.'}
          </p>
          {CAMBODIAN_CUISINE.map((dish) => (
            <article
              key={dish.id}
              className="space-y-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3"
            >
              <h3 className="font-editorial text-sm font-semibold text-[var(--text-primary)]">
                {tText(dish.name, language)}
              </h3>
              <p className="leading-relaxed text-[var(--text-secondary)]">
                {tText(dish.culturalBackground, language)}
              </p>
              <div className="text-[11px] text-[var(--text-muted)]">
                <strong>{language === 'km' ? 'គ្រឿងផ្សំសំខាន់ៗ៖ ' : 'Ingredients: '}</strong>
                {tText(dish.keyIngredients, language)}
              </div>
              <div className="text-[11px] text-[var(--accent-forest)]">
                {tText(dish.regionalAssociation, language)}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
