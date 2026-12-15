import { useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2, ExternalLink, HelpCircle, MapPin, RotateCcw, XCircle } from 'lucide-react';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { QUIZ_QUESTIONS } from '@/data/discover-glossary-quiz';
import { getLandmarkPhotos } from '@/data/media';
import { PROVINCES, PROVINCES_BY_ID } from '@/data/provinces';
import { DATA_SOURCES } from '@/data/sources';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

export function CambodiaQuizPanel() {
  const language = useAtlasStore((s) => s.language);
  const quizPickedProvinceId = useAtlasStore((s) => s.quizPickedProvinceId);
  const quizHistory = useAtlasStore((s) => s.quizHistory);
  const setQuizMapPickActive = useAtlasStore((s) => s.setQuizMapPickActive);
  const setQuizPickedProvinceId = useAtlasStore((s) => s.setQuizPickedProvinceId);
  const recordQuizAttempt = useAtlasStore((s) => s.recordQuizAttempt);
  const selectNational = useAtlasStore((s) => s.selectNational);

  const [category, setCategory] = useState<'all' | 'geography' | 'temples' | 'history' | 'nature'>('all');
  const [difficulty, setDifficulty] = useState<'all' | 'standard' | 'scholar'>('all');
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [missedIds, setMissedIds] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);

  const deck = useMemo(
    () =>
      QUIZ_QUESTIONS.filter((q) => {
        if (category !== 'all' && q.category !== category) return false;
        if (difficulty !== 'all' && q.difficulty !== difficulty) return false;
        return true;
      }),
    [category, difficulty],
  );

  const current = started && !finished ? deck[idx] : undefined;

  // Enable/disable interactive map click-to-answer mode when on a map-province question
  useEffect(() => {
    const active = Boolean(current && current.mode === 'map-province' && !selectedAnswer);
    setQuizMapPickActive(active);
    if (active) selectNational();
    return () => setQuizMapPickActive(false);
  }, [current, selectedAnswer, setQuizMapPickActive, selectNational]);

  // Receive province click directly from CambodiaMap
  useEffect(() => {
    if (!current || current.mode !== 'map-province' || selectedAnswer || !quizPickedProvinceId) return;
    handleAnswer(quizPickedProvinceId);
    setQuizPickedProvinceId(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quizPickedProvinceId]);

  const handleStart = () => {
    if (deck.length === 0) return;
    setStarted(true);
    setFinished(false);
    setIdx(0);
    setScore(0);
    setMissedIds([]);
    setSelectedAnswer(null);
  };

  const handleAnswer = (answerId: string) => {
    if (!current || selectedAnswer) return;
    setSelectedAnswer(answerId);
    if (answerId === current.correctId) {
      setScore((s) => s + 1);
    } else {
      setMissedIds((m) => [...m, current.id]);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= deck.length) {
      setFinished(true);
      recordQuizAttempt({ score, total: deck.length, category, difficulty });
    } else {
      setIdx((i) => i + 1);
      setSelectedAnswer(null);
    }
  };

  const bestPct =
    quizHistory.length > 0
      ? Math.max(...quizHistory.map((h) => Math.round((h.score / h.total) * 100)))
      : null;

  if (!started) {
    return (
      <div className="space-y-4 pb-8">
        <header className="space-y-1 border-b border-[var(--border-subtle)] pb-3.5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-bronze)]">
            {language === 'km' ? 'ល្បងចំណេះដឹងភូមិសាស្ត្រ និងប្រវត្តិសាស្ត្រ' : 'Educational Geography & Heritage Quiz'}
          </div>
          <h2 className="font-editorial text-2xl font-semibold text-[var(--text-primary)]">
            {language === 'km' ? 'កម្រងសំណួរស្វែងយល់កម្ពុជា' : 'Cambodia Discovery Quiz'}
          </h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {language === 'km'
              ? 'សាកល្បងចំណេះដឹងអំពីខេត្តទាំង ២៥ ប្រាសាទបុរាណ រូបភាព និងសម័យប្រវត្តិសាស្ត្រខ្មែរ ដោយចុចឆ្លើយផ្ទាល់លើផែនទី ឬជ្រើសរើសចម្លើយ។'
              : 'Test your knowledge of Cambodia’s 25 provinces, ancient temples, natural landscapes, and eras through map-click challenges, photograph identification, and historical questions.'}
          </p>
        </header>

        <div className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {language === 'km' ? 'ប្រធានបទ' : 'Category'}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {(['all', 'geography', 'temples', 'history', 'nature'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={cn(
                    'rounded-md border px-2.5 py-1 text-xs font-medium capitalize transition',
                    category === c
                      ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]',
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {language === 'km' ? 'កម្រិតលំបាក' : 'Difficulty'}
            </label>
            <div className="flex gap-1.5">
              {(['all', 'standard', 'scholar'] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDifficulty(d)}
                  className={cn(
                    'rounded-md border px-2.5 py-1 text-xs font-medium capitalize transition',
                    difficulty === d
                      ? 'border-[var(--accent-bronze)] bg-[var(--accent-bronze)]/15 text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]',
                  )}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleStart}
            disabled={deck.length === 0}
            className="w-full rounded-lg bg-[var(--accent-forest)] py-2.5 text-xs font-semibold text-[var(--accent-on-primary)] transition hover:bg-[var(--accent-forest-hover)] disabled:opacity-40"
          >
            {language === 'km'
              ? `ចាប់ផ្តើមសំណួរ (${deck.length} សំណួរ)`
              : `Begin Quiz (${deck.length} questions)`}
          </button>
        </div>

        {bestPct !== null && (
          <div className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
              <Award className="h-4 w-4 text-[var(--accent-bronze)]" />
              {language === 'km' ? 'ពិន្ទុខ្ពស់បំផុត' : 'Personal Best'}
            </span>
            <span className="font-semibold text-[var(--accent-forest)] tabular-nums">
              {bestPct}% ({quizHistory.length} {language === 'km' ? 'ដង' : 'sessions'})
            </span>
          </div>
        )}
      </div>
    );
  }

  if (finished) {
    const pct = Math.round((score / Math.max(1, deck.length)) * 100);
    const missedQuestions = deck.filter((q) => missedIds.includes(q.id));
    return (
      <div className="space-y-4 pb-8">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-center">
          <Award className="mx-auto mb-2 h-8 w-8 text-[var(--accent-bronze)]" />
          <div className="font-editorial text-3xl font-semibold tabular-nums">
            {score} / {deck.length} ({pct}%)
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {language === 'km'
              ? 'លទ្ធផលត្រូវបានរក្សាទុកក្នុងកម្មវិធីរុករករបស់អ្នក។'
              : 'Your session result has been saved locally.'}
          </p>
          <button
            type="button"
            onClick={() => setStarted(false)}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-forest)] px-4 py-2 text-xs font-medium text-[var(--accent-on-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {language === 'km' ? 'លេងម្តងទៀត' : 'New Quiz Session'}
          </button>
        </div>

        {missedQuestions.length > 0 && (
          <section className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {language === 'km' ? 'ពិនិត្យចម្លើយដែលខុស' : 'Review Missed Questions'}
            </h3>
            {missedQuestions.map((q) => (
              <div
                key={q.id}
                className="space-y-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-xs"
              >
                <div className="font-semibold text-[var(--text-primary)]">{tText(q.prompt, language)}</div>
                <p className="text-[var(--text-secondary)]">{tText(q.explanation, language)}</p>
              </div>
            ))}
          </section>
        )}
      </div>
    );
  }

  if (!current) return null;

  const isCorrect = selectedAnswer === current.correctId;
  const photo = current.photoLandmarkId ? getLandmarkPhotos(current.photoLandmarkId)[0] : undefined;
  const source = DATA_SOURCES[current.sourceId];

  return (
    <div className="space-y-4 pb-8">
      <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span className="font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
          {language === 'km' ? `សំណួរទី ${idx + 1} / ${deck.length}` : `Question ${idx + 1} of ${deck.length}`}
        </span>
        <span className="tabular-nums">
          {language === 'km' ? 'ពិន្ទុ' : 'Score'}: {score}
        </span>
      </div>

      <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
        <div
          className="h-full bg-[var(--accent-forest)] transition-all"
          style={{ width: `${((idx + 1) / deck.length) * 100}%` }}
        />
      </div>

      <h3 className="font-editorial text-lg font-semibold leading-snug text-[var(--text-primary)]">
        {tText(current.prompt, language)}
      </h3>

      {photo && (
        <ResponsiveImage
          src={photo.thumbSrc}
          alt="Quiz landmark photograph"
          preset="province-card"
          className="aspect-[16/10] w-full rounded-xl border border-[var(--border-subtle)] object-cover"
        />
      )}

      {current.mode === 'map-province' ? (
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 rounded-lg border border-[var(--accent-bronze)]/40 bg-[var(--accent-bronze)]/10 p-3 text-xs text-[var(--text-primary)]">
            <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-bronze)]" />
            <span>
              {language === 'km'
                ? 'សូមចុចជ្រើសរើសខេត្តផ្ទាល់លើផែនទីកម្ពុជា ឬជ្រើសពីបញ្ជីខាងក្រោម។'
                : 'Click a province directly on the Cambodia map, or select from the accessible list below.'}
            </span>
          </div>
          {!selectedAnswer && (
            <select
              value=""
              onChange={(e) => {
                if (e.target.value) handleAnswer(e.target.value);
              }}
              aria-label="Select province answer"
              className="h-9 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs text-[var(--text-primary)]"
            >
              <option value="">
                {language === 'km' ? 'ជ្រើសរើសខេត្ត…' : 'Keyboard-accessible province picker…'}
              </option>
              {PROVINCES.map((p) => (
                <option key={p.id} value={p.id}>
                  {tText(p.name, language)}
                </option>
              ))}
            </select>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          {(current.options ?? []).map((opt) => {
            const chosen = selectedAnswer === opt.id;
            const correctOpt = opt.id === current.correctId;
            return (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(selectedAnswer)}
                onClick={() => handleAnswer(opt.id)}
                className={cn(
                  'flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left text-xs font-medium transition',
                  !selectedAnswer
                    ? 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-bronze)] hover:bg-[var(--bg-subtle)]'
                    : correctOpt
                      ? 'border-emerald-600 bg-emerald-600/10 text-[var(--text-primary)]'
                      : chosen
                        ? 'border-red-600 bg-red-600/10 text-[var(--text-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] opacity-60',
                )}
              >
                <span>{tText(opt.label, language)}</span>
                {selectedAnswer && correctOpt && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                {selectedAnswer && chosen && !correctOpt && <XCircle className="h-4 w-4 text-red-600" />}
              </button>
            );
          })}
        </div>
      )}

      {selectedAnswer && (
        <div className="space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-xs">
          <div className={cn('font-semibold', isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400')}>
            {isCorrect
              ? language === 'km'
                ? 'ត្រឹមត្រូវ!'
                : 'Correct!'
              : current.mode === 'map-province'
                ? `${language === 'km' ? 'ចម្លើយត្រឹមត្រូវ៖' : 'Correct province:'} ${tText(PROVINCES_BY_ID[current.correctId].name, language)}`
                : language === 'km'
                  ? 'មិនត្រឹមត្រូវទេ'
                  : 'Not quite'}
          </div>
          <p className="leading-relaxed text-[var(--text-secondary)]">
            {tText(current.explanation, language)}
          </p>
          {source && (
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] text-[var(--accent-bronze)] hover:underline"
            >
              <HelpCircle className="h-3 w-3" /> {source.organization} <ExternalLink className="h-2.5 w-2.5" />
            </a>
          )}
          <button
            type="button"
            onClick={handleNext}
            className="mt-1 w-full rounded-lg bg-[var(--accent-forest)] py-2 text-xs font-semibold text-[var(--accent-on-primary)]"
          >
            {idx + 1 >= deck.length
              ? language === 'km'
                ? 'មើលលទ្ធផលសរុប'
                : 'Finish & See Score'
              : language === 'km'
                ? 'សំណួរបន្ទាប់'
                : 'Next Question'}
          </button>
        </div>
      )}
    </div>
  );
}
