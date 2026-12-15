import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Compass,
  GraduationCap,
  Headphones,
  Landmark,
  Menu,
  Monitor,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { GlobalSearch } from '@/features/search/GlobalSearch';
import { BrandLogo } from '@/components/BrandLogo';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';

/**
 * Shared top editorial navigation bar for standalone experiences
 * (/library, /listen, /museum, /glossary) organizing Khmer Map Book around
 * its five major pillars: Atlas, Library, Audiobooks, Museum, and Learn.
 */
export function EditorialNavHeader() {
  const location = useLocation();
  const language = useAtlasStore((s) => s.language);
  const theme = useAtlasStore((s) => s.theme);
  const setLanguage = useAtlasStore((s) => s.setLanguage);
  const setTheme = useAtlasStore((s) => s.setTheme);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cycleTheme = () => {
    const order: ('light' | 'dark' | 'system')[] = ['light', 'dark', 'system'];
    setTheme(order[(order.indexOf(theme) + 1) % order.length]);
  };

  const navItems = [
    {
      to: '/',
      labelEn: 'Atlas',
      labelKm: 'ផែនទី',
      Icon: Compass,
      active: location.pathname === '/' || location.pathname.startsWith('/province') || location.pathname.startsWith('/landmark'),
    },
    {
      to: '/library',
      labelEn: 'Library',
      labelKm: 'បណ្ណាល័យ',
      Icon: BookOpen,
      active: location.pathname.startsWith('/library'),
    },
    {
      to: '/listen',
      labelEn: 'Audiobooks',
      labelKm: 'សៀវភៅសំឡេង',
      Icon: Headphones,
      active: location.pathname.startsWith('/listen'),
    },
    {
      to: '/museum',
      labelEn: 'Museum',
      labelKm: 'សារមន្ទីរ',
      Icon: Landmark,
      active: location.pathname.startsWith('/museum'),
    },
    {
      to: '/learn',
      labelEn: 'Learn',
      labelKm: 'សិក្សា',
      Icon: GraduationCap,
      active: location.pathname.startsWith('/learn') || location.pathname.startsWith('/quiz'),
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:px-5">
        <div className="flex items-center gap-4">
          <Link to="/" className="shrink-0 focus-visible:rounded-md">
            <BrandLogo compact className="sm:hidden lg:flex xl:hidden" />
            <BrandLogo className="hidden sm:flex lg:hidden xl:flex" />
          </Link>

          <nav
            aria-label="Primary experiences"
            className="hidden items-center gap-1 border-l border-[var(--border-subtle)] pl-4 lg:flex"
          >
            {navItems.map(({ to, labelEn, labelKm, Icon, active }) => (
              <Link
                key={to}
                to={to}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition',
                  active
                    ? 'bg-[var(--accent-forest)] font-semibold text-[var(--accent-on-primary)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]',
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{language === 'km' ? labelKm : labelEn}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex min-w-0 max-w-md flex-1">
          <GlobalSearch />
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {/* Language Switch */}
          <div
            role="group"
            aria-label="Language"
            className="flex items-center overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5 text-[11px] font-semibold"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={cn(
                'rounded-md px-2 py-1 transition',
                language === 'en'
                  ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              )}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('km')}
              aria-pressed={language === 'km'}
              className={cn(
                'rounded-md px-2 py-1 font-khmer transition',
                language === 'km'
                  ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              )}
            >
              ខ្មែរ
            </button>
          </div>

          {/* Theme Switch */}
          <button
            type="button"
            onClick={cycleTheme}
            aria-label={`Theme: ${theme}`}
            title={`Theme: ${theme}`}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)]"
          >
            {theme === 'light' ? (
              <Sun className="h-4 w-4 text-[var(--accent-bronze)]" />
            ) : theme === 'dark' ? (
              <Moon className="h-4 w-4 text-[var(--accent-sandstone)]" />
            ) : (
              <Monitor className="h-4 w-4 text-[var(--accent-mekong)]" />
            )}
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="editorial-navigation-menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="editorial-navigation-menu"
          aria-label="Mobile navigation drawer"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-1.5">
            {navItems.map(({ to, labelEn, labelKm, Icon, active }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium',
                  active
                    ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)]',
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{language === 'km' ? labelKm : labelEn}</span>
              </Link>
            ))}
            <Link
              to="/glossary"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-lg bg-[var(--bg-canvas)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)]"
            >
              <BookOpen className="h-4 w-4 shrink-0" />
              <span>{language === 'km' ? 'សទ្ទានុក្រម' : 'Glossary'}</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
