import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  BookMarked,
  Clock,
  Landmark,
  Loader2,
  Map as MapIcon,
  MapPin,
  Mountain,
  ScrollText,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import type { SearchItem } from '@/services/search';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';

type SearchEngine = typeof import('@/services/search');

const EMPTY_RESULTS: SearchItem[] = [];
const resultIcons = {
  province: MapIcon, landmark: Landmark, geography: Mountain, history: ScrollText,
  district: MapPin, story: BookMarked, artifact: Sparkles,
};

let searchEngineModule: SearchEngine | null = null;
let searchEnginePromise: Promise<SearchEngine> | null = null;

function loadSearchEngine(): Promise<SearchEngine> {
  if (searchEngineModule) return Promise.resolve(searchEngineModule);
  if (!searchEnginePromise) {
    searchEnginePromise = import('@/services/search')
      .then((mod) => {
        searchEngineModule = mod;
        return mod;
      })
      .catch((err) => {
        searchEnginePromise = null;
        throw err;
      });
  }
  return searchEnginePromise;
}

export function GlobalSearch() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [engineReady, setEngineReady] = useState(() => Boolean(searchEngineModule));
  const [engineLoading, setEngineLoading] = useState(false);
  const [engineError, setEngineError] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const listId = useId();
  const optionRefs = useRef(new Map<number, HTMLButtonElement>());
  const inputRef = useRef<HTMLInputElement | null>(null);

  const ensureSearchLoaded = useCallback(() => {
    if (searchEngineModule) {
      setEngineReady(true);
      setEngineError(false);
      return;
    }
    setEngineLoading(true);
    setEngineError(false);
    void loadSearchEngine()
      .then(() => {
        setEngineReady(true);
        setEngineLoading(false);
      })
      .catch(() => {
        setEngineError(true);
        setEngineLoading(false);
      });
  }, []);

  const language = useAtlasStore((s) => s.language);
  const recentSearches = useAtlasStore((s) => s.recentSearches);
  const addRecentSearch = useAtlasStore((s) => s.addRecentSearch);
  const clearRecentSearches = useAtlasStore((s) => s.clearRecentSearches);
  const requestCamera = useAtlasStore((s) => s.requestCamera);
  const selectDistrict = useAtlasStore((s) => s.selectDistrict);

  const flatItems = useMemo(
    () => (engineReady && searchEngineModule ? searchEngineModule.searchAtlas(query).ranked : EMPTY_RESULTS),
    [query, engineReady],
  );
  const resultsOpen = open && flatItems.length > 0;
  const optionId = (index: number) => `${listId}-option-${index}`;

  useEffect(() => {
    if (resultsOpen && activeIndex >= 0) {
      optionRefs.current.get(activeIndex)?.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, resultsOpen]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        ensureSearchLoaded();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [ensureSearchLoaded]);

  const handleSelect = (item: SearchItem) => {
    addRecentSearch(language === 'km' ? item.titleKm : item.titleEn);
    setOpen(false);
    setQuery('');
    setActiveIndex(-1);

    if (item.type === 'province') {
      navigate(`/province/${item.id}`);
    } else if (item.type === 'landmark') {
      navigate(`/landmark/${item.id}`);
      if (item.coordinates) requestCamera({ center: item.coordinates, zoom: 12.2 });
    } else if (item.type === 'district') {
      selectDistrict(item.id, item.provinceId);
      navigate(`/province/${item.provinceId}?district=${encodeURIComponent(item.id)}`);
      if (item.coordinates) requestCamera({ center: item.coordinates, zoom: 10.6 });
    } else if (item.type === 'story') {
      navigate(item.routePath ?? `/stories/${item.id}`);
    } else if (item.type === 'artifact') {
      navigate(`/museum/${item.id}`);
    } else if (item.type === 'geography') {
      navigate(item.routePath ?? '/geography');
      if (item.coordinates) requestCamera({ center: item.coordinates, zoom: 9.8 });
    } else if (item.type === 'history') {
      navigate(item.routePath ?? '/history');
      if (item.coordinates && !item.routePath?.startsWith('/library')) {
        requestCamera({ center: item.coordinates, zoom: 10.6 });
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'Escape' && open) {
      e.preventDefault();
      setOpen(false);
      setActiveIndex(-1);
    } else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && flatItems.length > 0) {
      e.preventDefault();
      setOpen(true);
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setActiveIndex((i) => i < 0
        ? (step === 1 ? 0 : flatItems.length - 1)
        : (i + step + flatItems.length) % flatItems.length);
    } else if (e.key === 'Enter' && resultsOpen && flatItems[activeIndex]) {
      e.preventDefault();
      handleSelect(flatItems[activeIndex]);
    }
  };

  return (
    <div
      ref={containerRef}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setOpen(false);
          setActiveIndex(-1);
        }
      }}
      className="relative w-full max-w-md"
    >
      <div className="relative flex items-center">
        <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[var(--text-muted)]" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onFocus={() => {
            ensureSearchLoaded();
            setOpen(true);
          }}
          onChange={(e) => {
            ensureSearchLoaded();
            setQuery(e.target.value);
            setActiveIndex(-1);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={t('search.placeholder')}
          aria-label={t('search.placeholder')}
          aria-expanded={resultsOpen}
          aria-controls={resultsOpen ? listId : undefined}
          aria-activedescendant={resultsOpen && activeIndex >= 0 ? optionId(activeIndex) : undefined}
          role="combobox"
          aria-autocomplete="list"
          className="h-9 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] pr-8 pl-9 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-[var(--accent-bronze)] focus:bg-[var(--bg-surface)] focus:outline-none sm:text-[13px]"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveIndex(-1);
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="absolute right-2 rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {open && (
        <div
          className="fixed inset-x-3 top-14 z-40 sm:absolute sm:inset-x-0 sm:top-11 max-h-[72vh] overflow-y-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-[var(--shadow-panel)]"
        >
          {!query.trim() ? (
            <div className="p-2">
              {recentSearches.length > 0 ? (
                <div>
                  <div className="mb-1.5 flex items-center justify-between px-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                      {t('search.recent')}
                    </span>
                    <button
                      type="button"
                      onClick={clearRecentSearches}
                      className="text-[11px] text-[var(--accent-bronze)] hover:underline"
                    >
                      {t('search.clearHistory')}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => {
                          setQuery(term);
                          setActiveIndex(-1);
                          inputRef.current?.focus();
                        }}
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                      >
                        <Clock className="h-3 w-3 text-[var(--text-muted)]" />
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="px-1 py-2 text-xs text-[var(--text-muted)]">{t('search.tryHint')}</p>
              )}
            </div>
          ) : engineError ? (
            <div className="px-3 py-4 text-center">
              <p className="text-xs font-medium text-[var(--text-primary)]">
                {language === 'km'
                  ? 'មិនអាចផ្ទុកសន្ទស្សន៍ស្វែងរកបានទេ។'
                  : 'Unable to load search index.'}
              </p>
              <button
                type="button"
                onClick={ensureSearchLoaded}
                className="mt-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[11px] font-medium text-[var(--accent-forest)] hover:bg-[var(--bg-subtle)]"
              >
                {language === 'km' ? 'ព្យាយាមម្តងទៀត' : 'Try again'}
              </button>
            </div>
          ) : engineLoading || !engineReady ? (
            <div
              role="status"
              aria-live="polite"
              className="flex items-center justify-center gap-2 px-3 py-5 text-xs text-[var(--text-muted)]"
            >
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>
                {language === 'km' ? 'កំពុងផ្ទុកសន្ទស្សន៍ស្វែងរក…' : 'Loading search index…'}
              </span>
            </div>
          ) : flatItems.length === 0 ? (
            <div className="px-3 py-5 text-center">
              <p className="text-xs font-medium text-[var(--text-primary)]">
                {t('search.noResults')}
              </p>
              <p className="mt-1 text-[11px] text-[var(--text-muted)]">{t('search.tryHint')}</p>
            </div>
          ) : (
            <div id={listId} role="listbox" aria-label={t('search.placeholder')} className="space-y-0.5">
              {flatItems.map((item, index) => {
                const Icon = resultIcons[item.type];
                const isActive = index === activeIndex;
                return (
                  <button
                    key={`${item.type}-${item.id}`}
                    type="button"
                      role="option"
                    id={optionId(index)}
                    tabIndex={-1}
                    ref={(node) => {
                      if (node) optionRefs.current.set(index, node);
                      else optionRefs.current.delete(index);
                    }}
                    onMouseDown={(event) => event.preventDefault()}
                      aria-selected={isActive}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      'flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition',
                      isActive
                        ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                        : 'hover:bg-[var(--bg-subtle)]',
                    )}
                  >
                    {item.thumbSrc ? (
                      <ResponsiveImage
                        src={item.thumbSrc}
                        alt=""
                        preset="thumbnail"
                        sizes="40px"
                        compactFallback
                        className="h-8 w-10 shrink-0 rounded object-cover"
                      />
                    ) : (
                      <div className="flex h-8 w-10 shrink-0 items-center justify-center rounded bg-[var(--bg-canvas)]">
                        <Icon
                          className={cn(
                            'h-3.5 w-3.5',
                            isActive
                              ? 'text-[var(--accent-forest)]'
                              : 'text-[var(--accent-bronze)]',
                          )}
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-medium">
                        {language === 'km' ? item.titleKm : item.titleEn}
                        {item.titleKm !== item.titleEn && (
                          <span className="ml-1.5 opacity-70">
                            {language === 'km' ? item.titleEn : item.titleKm}
                          </span>
                        )}
                      </div>
                      <div className="truncate text-[11px] opacity-75">
                        {language === 'km' ? item.subtitleKm : item.subtitleEn}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
