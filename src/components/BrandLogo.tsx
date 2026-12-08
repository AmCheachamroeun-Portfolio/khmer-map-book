import { CAMBODIA_LOGO_PATH } from '@/data/generated/brand-geometry';
import { cn } from '@/utils/cn';

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className }: BrandLogoProps) {
  return (
    <div className={cn('flex items-center gap-2.5 select-none', className)}>
      <svg
        viewBox="0 0 64 64"
        className="h-8 w-8 shrink-0"
        role="img"
        aria-label="Khmer Map Book symbol"
      >
        {/* Outer open-book cover ledge */}
        <path
          d="M 7 50.5 C 16 47.5, 25 47.5, 32 51.5 C 39 47.5, 48 47.5, 57 50.5"
          fill="none"
          stroke="var(--accent-bronze)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Left page */}
        <path
          d="M 9 16 C 17 13.5, 25.5 14.5, 32 19 L 32 48.5 C 25.5 44.5, 17 44, 9 46.5 Z"
          fill="var(--bg-surface)"
          stroke="var(--accent-forest)"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Right page */}
        <path
          d="M 55 16 C 47 13.5, 38.5 14.5, 32 19 L 32 48.5 C 38.5 44.5, 47 44, 55 46.5 Z"
          fill="var(--bg-surface)"
          stroke="var(--accent-forest)"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Subtle topographic contour lines */}
        <path
          d="M 13 24 C 19 22, 24 23, 29 25.5 M 35 25.5 C 40 23, 45 22, 51 24"
          fill="none"
          stroke="var(--accent-bronze)"
          strokeWidth="0.95"
          opacity="0.5"
        />
        {/* Book spine */}
        <line
          x1="32"
          y1="19"
          x2="32"
          y2="48.5"
          stroke="var(--accent-bronze)"
          strokeWidth="1.3"
          opacity="0.6"
        />
        {/* Accurate GeoJSON-derived Cambodia silhouette */}
        <path
          d={CAMBODIA_LOGO_PATH}
          fill="var(--accent-forest)"
          stroke="var(--bg-surface)"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <circle cx="30.6" cy="30.8" r="1.4" fill="var(--accent-sandstone)" />
      </svg>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-editorial text-[15px] font-semibold tracking-tight text-[var(--text-primary)]">
            Khmer Map Book
          </span>
          <span className="mt-0.5 font-khmer text-[11px] font-medium text-[var(--text-muted)]">
            សៀវភៅផែនទីខ្មែរ
          </span>
        </div>
      )}
    </div>
  );
}
