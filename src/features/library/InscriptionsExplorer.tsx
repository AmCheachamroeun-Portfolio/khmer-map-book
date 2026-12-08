import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, MapPin, ScrollText, Search } from 'lucide-react';
import { KHMER_INSCRIPTIONS } from '@/data/khmer-inscriptions';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

export function InscriptionsExplorer() {
  const language = useAtlasStore((s) => s.language);
  const [langFilter, setLangFilter] = useState<'all' | 'Old Khmer' | 'Sanskrit' | 'Middle Khmer'>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KHMER_INSCRIPTIONS.filter((ins) => {
      if (langFilter !== 'all' && !ins.languages.includes(langFilter)) return false;
      if (!q) return true;
      return (
        ins.kNumber.toLowerCase().includes(q) ||
        ins.title.en.toLowerCase().includes(q) ||
        ins.title.km.toLowerCase().includes(q) ||
        ins.siteName.en.toLowerCase().includes(q) ||
        ins.summary.en.toLowerCase().includes(q)
      );
    });
  }, [langFilter, query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-editorial text-xl font-semibold text-[var(--text-primary)]">
            {language === 'km' ? 'សិលាចារឹកខ្មែរបុរាណ (CIK / EFEO)' : 'Ancient Khmer Inscriptions Explorer (CIK / EFEO)'}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
            {language === 'km'
              ? 'សិក្សាសិលាចារឹកប្រវត្តិសាស្ត្រចាប់ពីសតវត្សទី ៥ ដល់សតវត្សទី ១៨ ជាភាសាខ្មែរបុរាណ សំស្ក្រឹត និងខ្មែរកណ្តាល។'
              : 'Documented K-number and IMA epigraphic records spanning 5th-century Funan through 18th-century Angkor Wat—honestly distinguishing established readings from scholarly debate.'}
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-[var(--text-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={language === 'km' ? 'ស្វែងរក K.600, K.235, IMA…' : 'Search K.600, K.235, site…'}
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-1.5 pr-3 pl-8 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-forest)] focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(['all', 'Old Khmer', 'Sanskrit', 'Middle Khmer'] as const).map((lf) => (
          <button
            key={lf}
            type="button"
            onClick={() => setLangFilter(lf)}
            className={cn(
              'rounded-full border px-3 py-1 text-xs font-medium transition',
              langFilter === lf
                ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
            )}
          >
            {lf === 'all' ? (language === 'km' ? 'គ្រប់ភាសា' : 'All Languages') : lf}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((ins) => (
          <article
            key={ins.id}
            className="flex flex-col justify-between space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-forest)]/10 px-2 py-0.5 font-mono text-xs font-semibold text-[var(--accent-forest)]">
                  <ScrollText className="h-3.5 w-3.5" />
                  {ins.kNumber}
                </span>
                <span className="text-[11px] font-medium text-[var(--accent-bronze)]">
                  {tText(ins.dateLabel, language)}
                </span>
              </div>

              <h3 className="font-editorial text-base font-semibold text-[var(--text-primary)]">
                {tText(ins.title, language)}
              </h3>

              <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--text-muted)]">
                <span>{tText(ins.siteName, language)}</span>
                <span>·</span>
                <span>{ins.languages.join(' / ')}</span>
              </div>

              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {tText(ins.summary, language)}
              </p>

              <p className="border-l-2 border-[var(--accent-forest)]/40 pl-2.5 text-xs leading-relaxed text-[var(--text-primary)]">
                <strong className="font-semibold">
                  {language === 'km' ? 'សារៈសំខាន់ប្រវត្តិសាស្ត្រ៖ ' : 'Historical significance: '}
                </strong>
                {tText(ins.historicalSignificance, language)}
              </p>

              {ins.uncertaintyNote && (
                <p className="rounded-md bg-[var(--bg-canvas)] px-2.5 py-1.5 text-[11px] italic text-[var(--text-muted)]">
                  {tText(ins.uncertaintyNote, language)}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5 text-[11px]">
              <div className="flex items-center gap-2">
                {ins.relatedLandmarkId && (
                  <Link
                    to={`/landmark/${ins.relatedLandmarkId}`}
                    className="inline-flex items-center gap-1 font-medium text-[var(--accent-forest)] hover:underline"
                  >
                    <MapPin className="h-3 w-3" />
                    <span>{language === 'km' ? 'មើលលើផែនទី' : 'View Site on Map'}</span>
                  </Link>
                )}
              </div>
              <a
                href={ins.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <span>CIK / Source</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
