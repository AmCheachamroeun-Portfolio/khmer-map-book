import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search } from 'lucide-react';
import { EditorialNavHeader } from '@/components/EditorialNavHeader';
import { GLOSSARY_TERMS } from '@/data/discover-glossary-quiz';
import type { GlossaryTerm } from '@/schemas/experiences.schema';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

export function GlossaryPage() {
  useDocumentMeta();
  const language = useAtlasStore((s) => s.language);
  const [cat, setCat] = useState<GlossaryTerm['category'] | 'all'>('all');
  const [q, setQ] = useState('');

  const items = useMemo(() => {
    const query = q.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      if (cat !== 'all' && item.category !== cat) return false;
      if (!query) return true;
      return (
        item.term.en.toLowerCase().includes(query) ||
        item.term.km.toLowerCase().includes(query) ||
        item.definition.en.toLowerCase().includes(query)
      );
    });
  }, [cat, q]);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <EditorialNavHeader />

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
        <header className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-bronze)]">
              <BookOpen className="h-3.5 w-3.5" />
              {language === 'km' ? 'សព្វវចនាធិប្បាយពាក្យស្ថាបត្យកម្ម និងភូមិសាស្ត្រ' : 'Architectural & Geographic Terminology Encyclopedia'}
            </div>
            <Link
              to="/library/book-khmer-engineering"
              className="text-xs font-medium text-[var(--accent-forest)] hover:underline"
            >
              {language === 'km' ? 'អានសៀវភៅវិស្វកម្មខ្មែរបុរាណ →' : 'Read Engineering Monograph →'}
            </Link>
          </div>
          <h1 className="font-editorial text-3xl font-semibold tracking-tight sm:text-4xl">
            {language === 'km' ? 'វចនានុក្រមស្ថាបត្យកម្ម និងភូមិសាស្ត្រខ្មែរ' : 'Khmer Architectural & Atlas Encyclopedia'}
          </h1>
          <p className="text-xs text-[var(--text-muted)]">
            {items.length} {language === 'km' ? 'ពាក្យបច្ចេកទេសផ្ទៀងផ្ទាត់' : 'verified bilingual architectural, geographic & epigraphic entries'}
          </p>
        </header>

        <div className="flex flex-col gap-3 border-y border-[var(--border-subtle)] py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {(['all', 'geography', 'architecture', 'history'] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={cn(
                  'rounded-md border px-2.5 py-1 text-xs font-medium capitalize transition',
                  cat === c
                    ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]',
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-60">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={language === 'km' ? 'ស្វែងរកពាក្យ…' : 'Search terms…'}
              className="h-8 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] pr-3 pl-8 text-xs"
            />
          </div>
        </div>

        <dl className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          {items.map((item) => (
            <div key={item.id} id={item.id} className="space-y-1.5 p-5 scroll-mt-20">
              <dt className="flex flex-wrap items-center justify-between gap-2 font-editorial text-lg font-semibold text-[var(--text-primary)]">
                <span>{tText(item.term, language)}</span>
                <span className="rounded bg-[var(--bg-canvas)] px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
                  {item.category}
                </span>
              </dt>
              <dd className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {tText(item.definition, language)}
              </dd>
            </div>
          ))}
        </dl>
      </main>
    </div>
  );
}
