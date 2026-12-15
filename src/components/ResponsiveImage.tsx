import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';
import { ImageOff } from 'lucide-react';
import {
  resolveImageResponsiveProps,
  type ImageUsagePreset,
} from '@/services/mediaResolver';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';

export interface ResponsiveImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'sizes' | 'loading'> {
  /** Local manifest path (canonical or legacy `-thumb.webp`) or remote URL */
  src: string;
  alt: string;
  /** Controlled Cloudinary responsive width preset */
  preset?: ImageUsagePreset;
  /** Custom `sizes` attribute overriding the preset default */
  sizes?: string;
  /** Set true for critical above-the-fold hero images (uses eager loading + high priority) */
  priority?: boolean;
  /** Optional class for the fallback placeholder container */
  fallbackClassName?: string;
  /** Compact fallback mode for small thumbnails (e.g. search results, 48px cards) */
  compactFallback?: boolean;
}

/**
 * Centralized responsive image component backed by `mediaResolver.ts`.
 *
 * - Delivers `f_auto,q_auto,c_limit` Cloudinary URLs with controlled `srcSet` & `sizes`
 * - Preserves natural dimensions (`width`/`height`) and layout aspect ratio
 * - Shows a restrained theme-aware placeholder while loading
 * - Fails gracefully with a bounded error state (zero infinite retries, zero dependency on deleted local files)
 */
export function ResponsiveImage({
  src,
  alt,
  preset,
  sizes,
  priority = false,
  className,
  fallbackClassName,
  compactFallback = false,
  width: explicitWidth,
  height: explicitHeight,
  onLoad,
  onError,
  ...rest
}: ResponsiveImageProps) {
  const language = useAtlasStore((s) => s.language);
  const resolved = resolveImageResponsiveProps(src, preset, sizes);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const prevSrcRef = useRef(resolved.src);

  // Reset state cleanly ONLY when the resolved image URL actually changes (not on initial mount,
  // where a fast network failure during lazy mount could otherwise be wiped back to false).
  useEffect(() => {
    if (prevSrcRef.current !== resolved.src) {
      prevSrcRef.current = resolved.src;
      setLoaded(false);
      setFailed(false);
    }
  }, [resolved.src]);

  if (failed || !resolved.src) {
    return (
      <div
        role="img"
        aria-label={
          alt ||
          (language === 'km' ? 'មិនអាចផ្ទុករូបភាពបានទេ' : 'Image unavailable')
        }
        data-image-fallback="true"
        className={cn(
          'flex flex-col items-center justify-center gap-1.5 bg-[var(--bg-subtle)] text-[var(--text-muted)]',
          compactFallback ? 'p-1' : 'p-4 text-center',
          className,
          fallbackClassName,
        )}
      >
        <ImageOff
          className={cn(
            'shrink-0 text-[var(--accent-bronze)]/80',
            compactFallback ? 'h-4 w-4' : 'h-6 w-6',
          )}
          aria-hidden="true"
        />
        {!compactFallback && (
          <span className="max-w-[220px] text-[11px] leading-snug">
            {language === 'km'
              ? 'រូបភាពមិនអាចផ្ទុកបានទេ (ក្រៅបណ្តាញ ឬបញ្ហាបណ្តាញ)'
              : 'Image temporarily unavailable'}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      {...rest}
      src={resolved.src}
      srcSet={resolved.srcSet}
      sizes={resolved.sizes}
      alt={alt}
      width={explicitWidth ?? resolved.width}
      height={explicitHeight ?? resolved.height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        // Bounded single-shot error state — never mutate src in a loop
        setFailed(true);
        onError?.(e);
      }}
      className={cn(
        'bg-[var(--bg-subtle)] transition-opacity duration-300',
        loaded ? 'opacity-100' : 'opacity-95',
        className,
      )}
    />
  );
}
