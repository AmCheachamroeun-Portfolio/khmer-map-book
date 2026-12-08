import { useMemo, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Eye, RotateCw, Shuffle } from 'lucide-react';
import { PronunciationButton } from '@/components/PronunciationButton';
import { GLOSSARY_TERMS } from '@/data/discover-glossary-quiz';
import { CAMBODIA_WILDLIFE } from '@/data/environment-wildlife-atlas';
import { HISTORICAL_FIGURES } from '@/data/historical-figures';
import { PROVINCES } from '@/data/provinces';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';

type CardDeck = 'all' | 'provinces' | 'figures' | 'glossary' | 'wildlife';

interface Flashcard {
  id: string;
  deck: Exclude<CardDeck, 'all'>;
  frontEn: string;
  frontKm: string;
  backEn: string;
  backKm: string;
  pronunciationId?: string;
}

const KNOWN_CARDS_KEY = 'khmer-map-book:flashcards-known:v1';

function buildFlashcards(): Flashcard[] {
  const cards: Flashcard[] = [];
  for (const p of PROVINCES) {
    cards.push({
      id: `fc-prov-${p.id}`,
      deck: 'provinces',
      frontEn: `Capital & Region of ${p.name.en}`,
      frontKm: `ទីរួមខេត្ត និងភូមិភាគនៃ ${p.name.km}`,
      backEn: `Capital: ${p.capital.en} · Area: ${p.areaKm2.toLocaleString()} km² · ${p.districtCount} districts/khans`,
      backKm: `ទីរួមខេត្ត៖ ${p.capital.km} · ផ្ទៃដី៖ ${p.areaKm2.toLocaleString()} គ.ម² · ${p.districtCount} ស្រុក/ខណ្ឌ`,
      pronunciationId: `pronunciation:province:${p.id}`,
    });
  }
  for (const f of HISTORICAL_FIGURES) {
    cards.push({
      id: `fc-fig-${f.id}`,
      deck: 'figures',
      frontEn: f.name.en,
      frontKm: f.name.km,
      backEn: `${f.title.en} (${f.activePeriod.en}). ${f.biography.en}`,
      backKm: `${f.title.km} (${f.activePeriod.km})។ ${f.biography.km}`,
      pronunciationId: `pronunciation:figure:${f.id}`,
    });
  }
  for (const g of GLOSSARY_TERMS.slice(0, 20)) {
    cards.push({
      id: `fc-gl-${g.id}`,
      deck: 'glossary',
      frontEn: g.term.en,
      frontKm: g.term.km,
      backEn: g.definition.en,
      backKm: g.definition.km,
    });
  }
  for (const w of CAMBODIA_WILDLIFE) {
    cards.push({
      id: `fc-wl-${w.id}`,
      deck: 'wildlife',
      frontEn: `${w.commonName.en} (${w.scientificName})`,
      frontKm: `${w.commonName.km} (${w.scientificName})`,
      backEn: `IUCN ${w.iucnStatus} · ${w.habitat.en}`,
      backKm: `IUCN ${w.iucnStatus} · ${w.habitat.km}`,
    });
  }
  return cards;
}

const ALL_CARDS = buildFlashcards();

export function BilingualFlashcards() {
  const language = useAtlasStore((s) => s.language);
  const [deck, setDeck] = useState<CardDeck>('provinces');
  const [onlyReview, setOnlyReview] = useState(false);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [knownIds, setKnownIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(KNOWN_CARDS_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const filteredCards = useMemo(() => {
    let list = deck === 'all' ? ALL_CARDS : ALL_CARDS.filter((c) => c.deck === deck);
    if (onlyReview) list = list.filter((c) => !knownIds.includes(c.id));
    if (shuffleSeed > 0) {
      const copy = [...list];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = (i * 17 + shuffleSeed * 31) % (i + 1);
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }
    return list;
  }, [deck, onlyReview, knownIds, shuffleSeed]);

  const safeIdx = filteredCards.length > 0 ? index % filteredCards.length : 0;
  const activeCard = filteredCards[safeIdx];

  const toggleKnown = (id: string) => {
    setKnownIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(KNOWN_CARDS_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  return (
    <div className="space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex flex-wrap gap-1">
          {(
            [
              ['provinces', 'Provinces', 'ខេត្ត'],
              ['figures', 'History', 'ប្រវត្តិសាស្ត្រ'],
              ['glossary', 'Terms', 'វាក្យស័ព្ទ'],
              ['wildlife', 'Wildlife', 'សត្វព្រៃ'],
              ['all', 'All', 'ទាំងអស់'],
            ] as [CardDeck, string, string][]
          ).map(([id, enL, kmL]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setDeck(id);
                setIndex(0);
                setRevealed(false);
              }}
              className={cn(
                'rounded-md border px-2 py-1 text-[11px] font-medium',
                deck === id
                  ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]',
              )}
            >
              {language === 'km' ? kmL : enL}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setShuffleSeed((s) => s + 1);
            setIndex(0);
            setRevealed(false);
          }}
          title="Shuffle deck"
          className="inline-flex h-7 items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-[11px]"
        >
          <Shuffle className="h-3 w-3" />
        </button>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
        <span className="tabular-nums">
          {language === 'km' ? 'ចេះហើយ៖' : 'Known:'} {knownIds.length} / {ALL_CARDS.length}
        </span>
        <label className="flex cursor-pointer items-center gap-1.5">
          <input
            type="checkbox"
            checked={onlyReview}
            onChange={(e) => {
              setOnlyReview(e.target.checked);
              setIndex(0);
              setRevealed(false);
            }}
            className="accent-[var(--accent-forest)]"
          />
          {language === 'km' ? 'រំឭកកាតមិនទាន់ចេះ' : 'Review unmastered only'}
        </label>
      </div>

      {activeCard ? (
        <div className="space-y-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-4">
          <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)] tabular-nums">
            <span className="uppercase">{activeCard.deck}</span>
            <span>
              {safeIdx + 1} / {filteredCards.length}
            </span>
          </div>

          <div className="min-h-[96px] space-y-2 py-2">
            <div className="flex items-start justify-between gap-2">
              <div className="font-editorial text-lg font-semibold leading-snug text-[var(--text-primary)]">
                {language === 'km' ? activeCard.frontKm : activeCard.frontEn}
              </div>
              {activeCard.pronunciationId && (
                <PronunciationButton
                  pronunciationId={activeCard.pronunciationId}
                  khmerText={activeCard.frontKm}
                  englishLabel={activeCard.frontEn}
                />
              )}
            </div>
            <div className="text-xs text-[var(--text-muted)]">
              {language === 'km' ? activeCard.frontEn : activeCard.frontKm}
            </div>

            {revealed ? (
              <div className="mt-3 border-t border-[var(--border-subtle)] pt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                {language === 'km' ? activeCard.backKm : activeCard.backEn}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium hover:bg-[var(--bg-subtle)]"
              >
                <Eye className="h-3.5 w-3.5" />
                {language === 'km' ? 'បង្ហាញចម្លើយ' : 'Reveal Answer'}
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
            <button
              type="button"
              onClick={() => {
                setIndex((safeIdx - 1 + filteredCards.length) % filteredCards.length);
                setRevealed(false);
              }}
              className="inline-flex h-8 items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              {language === 'km' ? 'មុន' : 'Prev'}
            </button>

            <button
              type="button"
              onClick={() => toggleKnown(activeCard.id)}
              className={cn(
                'inline-flex h-8 items-center gap-1 rounded-md border px-3 text-xs font-medium transition',
                knownIds.includes(activeCard.id)
                  ? 'border-emerald-600 bg-emerald-600/15 text-emerald-700 dark:text-emerald-300'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]',
              )}
            >
              {knownIds.includes(activeCard.id) ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  {language === 'km' ? 'ចេះហើយ' : 'Known'}
                </>
              ) : (
                <>
                  <RotateCw className="h-3.5 w-3.5" />
                  {language === 'km' ? 'សម្គាល់ថាចេះ' : 'Mark Known'}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setIndex((safeIdx + 1) % filteredCards.length);
                setRevealed(false);
              }}
              className="inline-flex h-8 items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs"
            >
              {language === 'km' ? 'បន្ទាប់' : 'Next'}
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 text-center text-xs text-[var(--text-muted)]">
          {language === 'km'
            ? 'អ្នកបានសម្គាល់កាតទាំងអស់ក្នុងក្រុមនេះថាចេះហើយ!'
            : 'All flashcards in this deck are marked known!'}
        </div>
      )}
    </div>
  );
}
