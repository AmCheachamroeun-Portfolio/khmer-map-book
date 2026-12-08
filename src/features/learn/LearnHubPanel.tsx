import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  Clock,
  GraduationCap,
  Layers,
  Puzzle,
} from 'lucide-react';
import { BilingualFlashcards } from '@/features/learn/BilingualFlashcards';
import { CambodiaProvincePuzzle } from '@/features/learn/CambodiaProvincePuzzle';
import { TimelineChallenge } from '@/features/learn/TimelineChallenge';
import { CambodiaQuizPanel } from '@/features/quiz/CambodiaQuizPanel';
import { PROVINCES } from '@/data/provinces';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { useAudioGuideStore } from '@/stores/useAudioGuideStore';
import { cn } from '@/utils/cn';

type LearnTab = 'quiz' | 'puzzle' | 'timeline' | 'flashcards' | 'progress';

/**
 * Unified Interactive Education Hub (Quiz, 25-Province Boundary Puzzle,
 * Chronology Timeline Challenge, Bilingual Flashcards, and Local Learning Progress).
 */
export function LearnHubPanel() {
  const language = useAtlasStore((s) => s.language);
  const quizHistory = useAtlasStore((s) => s.quizHistory);
  const recentlyViewed = useAtlasStore((s) => s.recentlyViewed);
  const recentlyListened = useAudioGuideStore((s) => s.recentlyListened);

  const [tab, setTab] = useState<LearnTab>('quiz');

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

  return (
    <div className="space-y-4 pb-8">
      <header className="space-y-1">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-bronze)]">
          {language === 'km' ? 'មជ្ឈមណ្ឌលសិក្សាអន្តរកម្ម' : 'Interactive Learning Studio'}
        </div>
        <h1 className="font-editorial text-xl font-semibold text-[var(--text-primary)]">
          {language === 'km' ? 'ល្បែងផែនទី កម្រងសំណួរ និងកាតរំឭក' : 'Quizzes, Puzzle & Flashcards'}
        </h1>
      </header>

      <div
        role="tablist"
        className="grid grid-cols-5 gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1 text-[10px] font-medium"
      >
        {(
          [
            ['quiz', language === 'km' ? 'សំណួរ' : 'Quiz', GraduationCap],
            ['puzzle', language === 'km' ? 'ផ្គុំខេត្ត' : 'Puzzle', Puzzle],
            ['timeline', language === 'km' ? 'ពេលវេលា' : 'Timeline', Clock],
            ['flashcards', language === 'km' ? 'កាតរំឭក' : 'Cards', Layers],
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
              'flex flex-col items-center justify-center gap-0.5 rounded-md py-1.5 transition',
              tab === id
                ? 'bg-[var(--accent-forest)] font-semibold text-[var(--accent-on-primary)]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </div>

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
                {language === 'km' ? 'ខេត្តបានរុករកឌីជីថល' : 'Provinces Digitally Read'}
              </dt>
              <dd className="mt-1 text-lg font-semibold tabular-nums">
                {exploredProvinces} / {PROVINCES.length}
              </dd>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
              <dt className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {language === 'km' ? 'ទីតាំងបានអាន' : 'Landmarks Read'}
              </dt>
              <dd className="mt-1 text-lg font-semibold tabular-nums">{exploredLandmarks}</dd>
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
                {language === 'km' ? 'កាតរំឭកចេះ / សំឡេងស្តាប់' : 'Flashcards / Audio'}
              </dt>
              <dd className="mt-1 text-lg font-semibold tabular-nums">
                {knownFlashcardsCount} · {recentlyListened.length}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-3">
            <Link
              to="/glossary"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-medium hover:border-[var(--accent-bronze)]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
              {language === 'km' ? 'វចនានុក្រមភូមិសាស្ត្រ' : 'Open Bilingual Glossary'}
            </Link>
            <Link
              to="/listen"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-medium hover:border-[var(--accent-bronze)]"
            >
              {language === 'km' ? 'សព្វវចនាធិប្បាយសំឡេង →' : 'Audio Encyclopedia →'}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
