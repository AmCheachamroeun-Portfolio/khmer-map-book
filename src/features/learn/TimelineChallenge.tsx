import { useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, RotateCcw } from 'lucide-react';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

interface ChronologyMilestone {
  id: string;
  order: number; // Strictly non-overlapping verified chronological order
  yearLabel: string;
  title: { en: string; km: string };
  explanation: { en: string; km: string };
}

const VERIFIED_MILESTONES: ChronologyMilestone[] = [
  {
    id: 'm-k600',
    order: 1,
    yearLabel: '611 CE',
    title: { en: 'Oldest Dated Old Khmer Inscription (K.600, Angkor Borei)', km: 'សិលាចារឹកខ្មែរបុរាណចាស់ជាងគេ K.600 (អង្គរបុរី)' },
    explanation: {
      en: 'Inscribed in 533 Śaka (611 CE) at Angkor Borei, marking the earliest securely dated epigraphic record in Old Khmer.',
      km: 'ចារក្នុងមហាសករាជ ៥៣៣ (គ.ស. ៦១១) នៅអង្គរបុរី។',
    },
  },
  {
    id: 'm-kulen',
    order: 2,
    yearLabel: '802 CE',
    title: { en: 'Jayavarman II Consecration on Phnom Kulen (Start of Angkor Era)', km: 'ព្រះបាទជ័យវរ្ម័នទី២ ប្រកាសឯករាជ្យលើភ្នំគូលែន' },
    explanation: {
      en: 'Documented by the Sdok Kak Thom inscription (K.235) as the founding ritual of the Angkorian Khmer Empire.',
      km: 'កត់ត្រាក្នុងសិលាចារឹកស្តុកកក់ធំ ជាការចាប់ផ្ដើមសម័យអង្គរ។',
    },
  },
  {
    id: 'm-koh-ker',
    order: 3,
    yearLabel: '928–944 CE',
    title: { en: 'Koh Ker Imperial Capital & 7-Tier Pyramid', km: 'រាជធានីកោះកេរ និងប្រាសាទប្រាង្គ ៧ ជាន់' },
    explanation: {
      en: 'King Jayavarman IV briefly moved the imperial capital northeast to Chok Gargyar (Koh Ker).',
      km: 'ព្រះបាទជ័យវរ្ម័នទី៤ លើករាជធានីទៅកោះកេរក្នុងខេត្តព្រះវិហារ។',
    },
  },
  {
    id: 'm-angkor-wat',
    order: 4,
    yearLabel: 'Early–Mid 12th c.',
    title: { en: 'Construction of Angkor Wat (Suryavarman II)', km: 'ការកសាងប្រាសាទអង្គរវត្ត (ព្រះបាទសូរ្យវរ្ម័នទី២)' },
    explanation: {
      en: 'Built during the reign of Suryavarman II (r. 1113–c. 1150 CE) as a state temple dedicated to Vishnu.',
      km: 'សាងសង់ក្នុងរាជ្យព្រះបាទសូរ្យវរ្ម័នទី២ (គ.ស. ១១១៣–១១៥០)។',
    },
  },
  {
    id: 'm-bayon',
    order: 5,
    yearLabel: 'Late 12th–Early 13th c.',
    title: { en: 'Angkor Thom & Bayon (Jayavarman VII)', km: 'ក្រុងអង្គរធំ និងប្រាសាទបាយ័ន (ព្រះបាទជ័យវរ្ម័នទី៧)' },
    explanation: {
      en: 'Constructed after 1181 CE alongside Ta Prohm, Preah Khan, and a nationwide network of 102 hospitals.',
      km: 'សាងសង់ក្រោយឆ្នាំ ១១៨១ រួមជាមួយតាព្រហ្ម ព្រះខ័ន និងមន្ទីរពេទ្យបុរាណ ១០២។',
    },
  },
  {
    id: 'm-oudong',
    order: 6,
    yearLabel: '1618–1866 CE',
    title: { en: 'Oudong Royal Capital Era', km: 'សម័យរាជធានីឧត្ដុង្គ' },
    explanation: {
      en: 'Served as Cambodia’s post-Angkorian royal seat for over two centuries until King Norodom relocated the court to Phnom Penh in 1866.',
      km: 'ជារាជធានីកម្ពុជាអស់រយៈពេលជាងពីរសតវត្ស មុនពេលផ្លាស់មកភ្នំពេញក្នុងឆ្នាំ ១៨៦៦។',
    },
  },
  {
    id: 'm-independence',
    order: 7,
    yearLabel: '9 Nov 1953',
    title: { en: 'Independence of the Kingdom of Cambodia', km: 'ឯករាជ្យជាតិព្រះរាជាណាចក្រកម្ពុជា' },
    explanation: {
      en: 'Cambodia achieved full independence from the French Protectorate on 9 November 1953, commemorated by the Independence Monument.',
      km: 'កម្ពុជាទទួលបានឯករាជ្យពេញលេញនៅថ្ងៃទី ៩ ខែវិច្ឆិកា ឆ្នាំ ១៩៥៣។',
    },
  },
];

function shuffleList<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function TimelineChallenge() {
  const language = useAtlasStore((s) => s.language);
  const [items, setItems] = useState<ChronologyMilestone[]>(() => shuffleList(VERIFIED_MILESTONES));
  const [checked, setChecked] = useState(false);

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    setChecked(false);
    setItems((prev) => {
      const next = [...prev];
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const correctCount = items.filter((item, idx) => item.order === idx + 1).length;
  const allCorrect = checked && correctCount === items.length;

  return (
    <div className="space-y-3 text-xs">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] text-[var(--text-secondary)]">
          {language === 'km'
            ? 'រៀបព្រឹត្តិការណ៍ប្រវត្តិសាស្ត្រខ្មែរពីចាស់បំផុត (លើ) ទៅថ្មីបំផុត (ក្រោម)៖'
            : 'Arrange these verified Cambodian historical milestones from earliest (top) to most recent (bottom):'}
        </p>
        <button
          type="button"
          onClick={() => {
            setItems(shuffleList(VERIFIED_MILESTONES));
            setChecked(false);
          }}
          aria-label="Shuffle timeline challenge"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      <ol className="space-y-1.5">
        {items.map((m, idx) => {
          const isRight = checked && m.order === idx + 1;
          const isWrong = checked && m.order !== idx + 1;
          return (
            <li
              key={m.id}
              className={cn(
                'rounded-lg border p-2.5 transition',
                isRight
                  ? 'border-emerald-600/50 bg-emerald-600/10'
                  : isWrong
                    ? 'border-amber-600/50 bg-amber-600/10'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]',
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-[var(--text-primary)]">
                    {idx + 1}. {tText(m.title, language)}
                  </div>
                  {checked && (
                    <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--accent-bronze)]">{m.yearLabel}</span> —{' '}
                      {tText(m.explanation, language)}
                    </div>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => move(idx, -1)}
                    aria-label="Move earlier"
                    className="flex h-7 w-7 items-center justify-center rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === items.length - 1}
                    onClick={() => move(idx, 1)}
                    aria-label="Move later"
                    className="flex h-7 w-7 items-center justify-center rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setChecked(true)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-forest)] px-3 py-2 text-xs font-medium text-[var(--accent-on-primary)] hover:bg-[var(--accent-forest-hover)]"
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          {language === 'km' ? 'ពិនិត្យលំដាប់ពេលវេលា' : 'Check Chronology'}
        </button>
        {checked && (
          <span className="text-xs font-semibold tabular-nums">
            {allCorrect
              ? language === 'km'
                ? 'ត្រឹមត្រូវទាំងអស់!'
                : 'Perfect 7/7!'
              : `${correctCount}/${items.length}`}
          </span>
        )}
      </div>
    </div>
  );
}
