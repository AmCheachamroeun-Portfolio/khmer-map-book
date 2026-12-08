import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ExternalLink, Search, ShieldCheck } from 'lucide-react';
import { HISTORICAL_EVENTS } from '@/data/historical-events';
import { KHMER_INSCRIPTIONS } from '@/data/khmer-inscriptions';
import { DIGITAL_LIBRARY_CATALOG } from '@/data/library/catalog';
import { DATA_SOURCES_LIST } from '@/data/sources';
import type { SourceCategory } from '@/schemas/atlas.schema';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

const CATEGORY_LABELS: Record<SourceCategory | 'all', { en: string; km: string }> = {
  all: { en: 'All Sources', km: 'ប្រភពទាំងអស់' },
  'cambodian-institution': { en: 'Cambodian Institutions', km: 'ស្ថាប័នកម្ពុជា' },
  'unesco-heritage': { en: 'UNESCO Heritage', km: 'បេតិកភណ្ឌ UNESCO' },
  'academic-archaeology': { en: 'Academic & Archaeology', km: 'ស្រាវជ្រាវ និងបុរាណវិទ្យា' },
  'epigraphy-archive': { en: 'Epigraphy & Archives', km: 'សិលាចារឹក និងបណ្ណសារ' },
  'geographic-environmental': { en: 'Geography & Environment', km: 'ភូមិសាស្ត្រ និងបរិស្ថាន' },
  'museum-media': { en: 'Museums & Open Media', km: 'សារមន្ទីរ និងរូបភាព' },
};

export function ResearchSourceExplorer() {
  const language = useAtlasStore((s) => s.language);
  const [category, setCategory] = useState<SourceCategory | 'all'>('all');
  const [query, setQuery] = useState('');

  const filteredSources = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DATA_SOURCES_LIST.filter((src) => {
      if (category !== 'all' && src.category !== category) return false;
      if (!q) return true;
      return (
        src.title.toLowerCase().includes(q) ||
        src.organization.toLowerCase().includes(q) ||
        (src.author?.toLowerCase().includes(q) ?? false) ||
        (src.notes?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [category, query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-editorial text-xl font-semibold text-[var(--text-primary)]">
            {language === 'km' ? 'បណ្ណាល័យប្រភពស្រាវជ្រាវប្រវត្តិសាស្ត្រ' : 'Historical Research & Source Explorer'}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
            {language === 'km'
              ? 'ផ្ទៀងផ្ទាត់ស្ថាប័នកម្ពុជា ឯកសារ UNESCO បុរាណវិទ្យា និងសិលាចារឹកដែលទ្រទ្រង់អត្ថបទទាំងអស់ក្នុងសៀវភៅផែនទីខ្មែរ។'
              : 'Trace every educational book, inscription, and historical event back to verified Cambodian institutions, UNESCO dossiers, and peer-reviewed archaeology.'}
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-[var(--text-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={language === 'km' ? 'ស្វែងរកប្រភព ឬស្ថាប័ន…' : 'Search source, author, institution…'}
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-1.5 pr-3 pl-8 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-forest)] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(CATEGORY_LABELS) as (SourceCategory | 'all')[]).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={cn(
              'rounded-full border px-3 py-1 text-xs font-medium transition',
              category === cat
                ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
            )}
          >
            {language === 'km' ? CATEGORY_LABELS[cat].km : CATEGORY_LABELS[cat].en}
          </button>
        ))}
      </div>

      {/* Source Records */}
      <div className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        {filteredSources.map((src) => {
          const citingBooks = DIGITAL_LIBRARY_CATALOG.filter((b) => b.sourceIds.includes(src.id));
          const citingEvents = HISTORICAL_EVENTS.filter((e) => e.sourceIds.includes(src.id));
          const citingInscriptions = KHMER_INSCRIPTIONS.filter((i) => i.sourceIds.includes(src.id));

          return (
            <article key={src.id} className="space-y-2 p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
                    <span>{src.organization}</span>
                    <span>·</span>
                    <span>{src.referenceYear}</span>
                    {src.verificationStatus && (
                      <span className="inline-flex items-center gap-1 rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[var(--accent-forest)]">
                        <ShieldCheck className="h-3 w-3" />
                        {src.verificationStatus === 'verified-accessible' ? 'Verified URL' : 'Published Reference'}
                      </span>
                    )}
                  </div>
                  <h3 className="font-editorial text-sm font-semibold text-[var(--text-primary)]">
                    {src.title}
                  </h3>
                  {src.author && (
                    <div className="text-xs text-[var(--text-muted)]">{src.author}</div>
                  )}
                </div>

                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--accent-forest)] transition hover:bg-[var(--bg-subtle)]"
                >
                  <span>{language === 'km' ? 'បើកប្រភព' : 'Open Source'}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              {src.notes && (
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{src.notes}</p>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-[var(--text-muted)]">
                <span className="rounded bg-[var(--bg-canvas)] px-2 py-0.5">{src.license}</span>
                {citingBooks.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-medium text-[var(--text-secondary)]">
                      {language === 'km' ? 'ប្រើក្នុងសៀវភៅ៖' : 'Cited in books:'}
                    </span>
                    {citingBooks.map((b) => (
                      <Link
                        key={b.id}
                        to={`/library/${b.id}`}
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] px-2 py-0.5 text-[var(--accent-forest)] hover:bg-[var(--bg-subtle)]"
                      >
                        <BookOpen className="h-3 w-3" />
                        <span>{tText(b.title, language).split(':')[0]}</span>
                      </Link>
                    ))}
                  </div>
                )}
                {citingEvents.length > 0 && (
                  <span>
                    · {citingEvents.length} {language === 'km' ? 'ព្រឹត្តិការណ៍' : 'events'}
                  </span>
                )}
                {citingInscriptions.length > 0 && (
                  <span>
                    · {citingInscriptions.length} {language === 'km' ? 'សិលាចារឹក' : 'inscriptions'}
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
