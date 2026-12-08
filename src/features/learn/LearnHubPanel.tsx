import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Compass,
  GraduationCap,
  Headphones,
  Layers,
  Puzzle,
  Route,
} from 'lucide-react';
import { GUIDED_LEARNING_PATHS } from '@/data/learning-paths';
import { DIGITAL_LIBRARY_CATALOG } from '@/data/library/catalog';
import { PROVINCES } from '@/data/provinces';
import { BilingualFlashcards } from '@/features/learn/BilingualFlashcards';
import { CambodiaProvincePuzzle } from '@/features/learn/CambodiaProvincePuzzle';
import { TimelineChallenge } from '@/features/learn/TimelineChallenge';
import { CambodiaQuizPanel } from '@/features/quiz/CambodiaQuizPanel';
import { loadLibraryState, toggleLearningStepCompleted } from '@/services/libraryStorage';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { useAudioGuideStore } from '@/stores/useAudioGuideStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

type LearnTab = 'paths' | 'quiz' | 'puzzle' | 'timeline' | 'flashcards' | 'progress';

/**
 * Unified Interactive Learning Center:
 * Guided Learning Paths (8), Verified Quizzes (64 questions), 25-Province GeoJSON Puzzle,
 * Historical Timeline Challenge, Bilingual Flashcards, and Local Learning Progress.
 */
export function LearnHubPanel() {
  const language = useAtlasStore((s) => s.language);
  const quizHistory = useAtlasStore((s) => s.quizHistory);
  const recentlyViewed = useAtlasStore((s) => s.recentlyViewed);
  const recentlyListened = useAudioGuideStore((s) => s.recentlyListened);

  const [tab, setTab] = useState<LearnTab>('paths');
  const [libState, setLibState] = useState(() => loadLibraryState());

  const exploredProvinces = new Set(
    recentlyViewed.filter((r) => r.type === 'province').map((r) => r.id),
  ).size;
  const exploredLandmarks = new Set(
    recentlyViewed.filter((r) => r.type === 'landmark').map((r) => r.id),
  ).size;
  const knownFlashcardsCount = (() => {
    try {
      const raw = window.localStorage.getItem('khmer-map-book:flashcards-known:v1');
      return raw ? (JSON.parse(raw) as string[]).length : 0;
    } catch {
      return 0;
    }
  })();
  const bestQuiz = quizHistory.reduce(
    (best, q) => Math.max(best, Math.round((q.score / q.total) * 100)),
    0,
  );
  const booksStarted = Object.keys(libState.progress).length;

  return (
    <div className="space-y-4 pb-8">
      <header className="space-y-1">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-bronze)]">
          {language === 'km' ? 'មជ្ឈមណ្ឌលសិក្សាអន្តរកម្មខ្មែរ' : 'Khmer Learning Center'}
        </div>
        <h1 className="font-editorial text-xl font-semibold text-[var(--text-primary)]">
          {language === 'km'
            ? 'ផ្លូវសិក្សា កម្រងសំណួរ ល្បែងផែនទី និងកាតរំឭក'
            : 'Learning Paths, Quizzes, Puzzle & Flashcards'}
        </h1>
      </header>

      <div
        role="tablist"
        className="grid grid-cols-3 gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1 text-[10px] font-medium"
      >
        {(
          [
            ['paths', language === 'km' ? 'ផ្លូវសិក្សា (៨)' : 'Paths (8)', Route],
            ['quiz', language === 'km' ? 'កម្រងសំណួរ' : 'Quizzes', GraduationCap],
            ['puzzle', language === 'km' ? 'ផ្គុំ ២៥ ខេត្ត' : 'Map Puzzle', Puzzle],
            ['timeline', language === 'km' ? 'ពេលវេលា' : 'Timeline', Clock],
            ['flashcards', language === 'km' ? 'កាតរំឭក' : 'Flashcards', Layers],
            ['progress', language === 'km' ? 'វឌ្ឍនភាព' : 'Progress', BarChart3],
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
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
            )}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </div>

      {/* GUIDED LEARNING PATHS */}
      {tab === 'paths' && (
        <div className="space-y-3">
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {language === 'km'
              ? 'ជ្រើសរើសកម្មវិធីសិក្សាមានរចនាសម្ព័ន្ធ ដែលរួមបញ្ចូលសៀវភៅអាន សៀវភៅសំឡេង ផែនទីអន្តរកម្ម និងកម្រងសំណួរ។'
              : 'Structured study journeys combining Digital Library books, Khmer audiobooks, interactive maps, and quizzes. Progress saves privately in your browser.'}
          </p>

          {GUIDED_LEARNING_PATHS.map((path) => {
            const doneCount = path.steps.filter((st) =>
              libState.completedLearningStepIds.includes(`${path.id}:${st.id}`),
            ).length;
            const pct = Math.round((doneCount / path.steps.length) * 100);

            return (
              <article
                key={path.id}
                className="space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
                      <span>{path.level.replace('-', ' ')}</span>
                      <span>·</span>
                      <span>~{path.estimatedMinutes} min</span>
                    </div>
                    <h2 className="mt-0.5 font-editorial text-sm font-semibold text-[var(--text-primary)]">
                      {tText(path.title, language)}
                    </h2>
                    <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                      {tText(path.subtitle, language)}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[var(--bg-canvas)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-forest)] tabular-nums">
                    {pct}%
                  </span>
                </div>

                <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--bg-canvas)]">
                  <div
                    className="h-full rounded-full bg-[var(--accent-forest)] transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <ul className="space-y-1.5">
                  {path.steps.map((step) => {
                    const stepKey = `${path.id}:${step.id}`;
                    const done = libState.completedLearningStepIds.includes(stepKey);
                    const StepIcon =
                      step.kind === 'read'
                        ? BookOpen
                        : step.kind === 'listen'
                          ? Headphones
                          : step.kind === 'explore-map'
                            ? Compass
                            : GraduationCap;

                    return (
                      <li
                        key={step.id}
                        className="flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2 text-xs"
                      >
                        <button
                          type="button"
                          onClick={() => setLibState(toggleLearningStepCompleted(stepKey))}
                          aria-label={done ? 'Mark step incomplete' : 'Mark step complete'}
                          className="mt-0.5 shrink-0 text-[var(--accent-forest)]"
                        >
                          {done ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          ) : (
                            <Circle className="h-4 w-4 text-[var(--text-muted)]" />
                          )}
                        </button>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1 font-medium text-[var(--text-primary)]">
                            <StepIcon className="h-3 w-3 shrink-0 text-[var(--accent-bronze)]" />
                            <span className={cn(done && 'line-through opacity-70')}>
                              {language === 'km' ? step.titleKm : step.titleEn}
                            </span>
                          </div>
                          <p className="text-[11px] text-[var(--text-muted)]">
                            {language === 'km' ? step.descriptionKm : step.descriptionEn}
                          </p>
                        </div>
                        {step.kind === 'quiz' ? (
                          <button
                            type="button"
                            onClick={() => setTab(step.id === 'p3' ? 'puzzle' : step.id === 's4' ? 'timeline' : 'quiz')}
                            className="shrink-0 rounded bg-[var(--accent-forest)] px-2 py-1 text-[10px] font-medium text-[var(--accent-on-primary)]"
                          >
                            {language === 'km' ? 'ចាប់ផ្តើម' : 'Start'}
                          </button>
                        ) : (
                          <Link
                            to={step.targetRoute}
                            className="shrink-0 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 text-[10px] font-medium text-[var(--accent-forest)] hover:bg-[var(--bg-subtle)]"
                          >
                            {language === 'km' ? 'បើក' : 'Open'}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      )}

      {tab === 'quiz' && <CambodiaQuizPanel />}
      {tab === 'puzzle' && <CambodiaProvincePuzzle />}
      {tab === 'timeline' && <TimelineChallenge />}
      {tab === 'flashcards' && <BilingualFlashcards />}
      {tab === 'progress' && (
        <div className="space-y-4 text-xs">
          <p className="text-[11px] text-[var(--text-secondary)]">
            {language === 'km'
              ? 'វឌ្ឍនភាពសិក្សារបស់អ្នកត្រូវបានរក្សាទុកក្នុងឧបករណ៍ផ្ទាល់ (មិនចាំបាច់បង្កើតគណនីទេ)។'
              : 'Your study activity is stored privately in this browser with no account required.'}
          </p>

          <dl className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
              <dt className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {language === 'km' ? 'សៀវភៅបានអាន' : 'Library Books Started'}
              </dt>
              <dd className="mt-1 text-lg font-semibold tabular-nums">
                {booksStarted} / {DIGITAL_LIBRARY_CATALOG.length}
              </dd>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
              <dt className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {language === 'km' ? 'ខេត្តបានរុករកឌីជីថល' : 'Provinces Read'}
              </dt>
              <dd className="mt-1 text-lg font-semibold tabular-nums">
                {exploredProvinces} / {PROVINCES.length}
              </dd>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
              <dt className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {language === 'km' ? 'កម្រងសំណួរបានធ្វើ' : 'Quizzes Completed'}
              </dt>
              <dd className="mt-1 text-lg font-semibold tabular-nums">
                {quizHistory.length}
                {bestQuiz > 0 ? ` (Best ${bestQuiz}%)` : ''}
              </dd>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
              <dt className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {language === 'km' ? 'ទីតាំង / កាតរំឭក / សំឡេង' : 'Sites / Cards / Audio'}
              </dt>
              <dd className="mt-1 text-lg font-semibold tabular-nums">
                {exploredLandmarks} · {knownFlashcardsCount} · {recentlyListened.length}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-2 pt-2">
            <Link
              to="/library"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-forest)] px-3 py-2 text-xs font-medium text-[var(--accent-on-primary)]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              {language === 'km' ? 'បើកបណ្ណាល័យសៀវភៅ' : 'Open Digital Library'}
            </Link>
            <Link
              to="/listen"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)]"
            >
              <Headphones className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
              {language === 'km' ? 'ស្តាប់សៀវភៅសំឡេង' : 'Open Audiobooks'}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
