import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Camera, ChevronLeft, ChevronRight, ExternalLink, Maximize2, X } from 'lucide-react';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import type { PhotoEntry } from '@/schemas/atlas.schema';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';

interface PhotoGalleryProps {
  photos: PhotoEntry[];
  variant?: 'panel' | 'editorial';
  className?: string;
}

export function PhotoGallery({ photos, variant = 'panel', className }: PhotoGalleryProps) {
  const { t } = useTranslation();
  const language = useAtlasStore((s) => s.language);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const close = useCallback(() => setLightboxIdx(null), []);
  const prev = useCallback(
    () => setLightboxIdx((i) => (i === null ? null : (i - 1 + photos.length) % photos.length)),
    [photos.length],
  );
  const next = useCallback(
    () => setLightboxIdx((i) => (i === null ? null : (i + 1) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, close, prev, next]);

  if (photos.length === 0) {
    return (
      <div
        className={cn(
          'flex items-center gap-3 rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)]/60 px-4 py-4 text-xs text-[var(--text-muted)]',
          className,
        )}
      >
        <Camera className="h-4 w-4 shrink-0 text-[var(--accent-bronze)]" />
        <span>{t('detail.noPhotosNotice')}</span>
      </div>
    );
  }

  const activePhoto = lightboxIdx !== null ? photos[lightboxIdx] : null;

  return (
    <div className={cn('space-y-2.5', className)}>
      <div
        className={cn(
          'grid gap-2.5',
          variant === 'editorial'
            ? photos.length === 1
              ? 'grid-cols-1'
              : 'grid-cols-1 sm:grid-cols-2'
            : photos.length === 1
              ? 'grid-cols-1'
              : photos.length === 4
                ? 'grid-cols-3'
                : 'grid-cols-2',
        )}
      >
        {photos.map((photo, idx) => (
          <figure
            key={photo.id}
            className={cn(
              'group relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)]',
              idx === 0 && variant === 'panel'
                ? photos.length === 4
                  ? 'col-span-3'
                  : photos.length >= 3
                    ? 'col-span-2'
                    : ''
                : '',
            )}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="relative block w-full overflow-hidden text-left"
              aria-label={`Open full photograph: ${language === 'km' ? photo.altKm : photo.altEn}`}
            >
              <ResponsiveImage
                src={variant === 'editorial' ? photo.src : photo.thumbSrc}
                alt={language === 'km' ? photo.altKm : photo.altEn}
                preset={
                  variant === 'editorial'
                    ? 'detail'
                    : idx === 0
                      ? 'province-card'
                      : 'landmark-card'
                }
                width={photo.thumbWidth}
                height={photo.thumbHeight}
                className={cn(
                  'w-full transition duration-500',
                  photo.width / photo.height < 1 || photo.width / photo.height > 2
                    ? 'object-contain'
                    : 'object-cover group-hover:scale-[1.03]',
                  variant === 'editorial'
                    ? 'aspect-[16/10]'
                    : idx === 0
                      ? 'aspect-[16/10]'
                      : 'aspect-[4/3]',
                )}
              />
              <span className="absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center rounded-md bg-black/55 text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </button>
            <figcaption className="flex items-center justify-between gap-2 px-2.5 py-1.5 text-[11px] text-[var(--text-muted)]">
              {photo.photographerUrl ? (
                <a className="min-w-0 truncate underline" href={photo.photographerUrl} target="_blank" rel="noopener noreferrer">
                  {photo.photographer}
                </a>
              ) : <span className="truncate">{photo.photographer}</span>}
              <a
                href={photo.licenseUrl || photo.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 font-medium text-[var(--text-secondary)] underline decoration-dotted hover:text-[var(--accent-bronze)]"
              >
                {photo.license}
              </a>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Fullscreen Lightbox Dialog */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={language === 'km' ? activePhoto.altKm : activePhoto.altEn}
          className="fixed inset-0 z-50 flex flex-col bg-black/92 text-[#f3f0e8] backdrop-blur-sm"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(dx) > 45) {
              if (dx > 0) prev();
              else next();
            }
          }}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="text-xs text-white/75 tabular-nums">
              {lightboxIdx + 1} / {photos.length} · {activePhoto.originalWidth}×
              {activePhoto.originalHeight}
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close photo viewer"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4">
            {photos.length > 1 && (
              <button
                type="button"
                onClick={prev}
                aria-label="Previous photograph"
                className="absolute left-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <ResponsiveImage
              src={activePhoto.src}
              alt={language === 'km' ? activePhoto.altKm : activePhoto.altEn}
              preset="detail"
              priority
              sizes="92vw"
              className="max-h-[75vh] max-w-[92vw] rounded-md object-contain shadow-2xl"
            />

            {photos.length > 1 && (
              <button
                type="button"
                onClick={next}
                aria-label="Next photograph"
                className="absolute right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          <div className="border-t border-white/10 bg-black/70 px-5 py-3.5 text-xs">
            <div className="mx-auto flex max-w-4xl flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-white/95">
                {language === 'km' ? activePhoto.captionKm : activePhoto.captionEn}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-white/70">
                {activePhoto.photographerUrl ? (
                  <a href={activePhoto.photographerUrl} target="_blank" rel="noopener noreferrer" className="underline">
                    {activePhoto.photographer}
                  </a>
                ) : <span>{activePhoto.photographer}</span>}
                <a href={activePhoto.licenseUrl || activePhoto.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">
                  {activePhoto.license}
                </a>
                {activePhoto.modifications && (
                  <span>{language === 'km' ? activePhoto.modificationsKm ?? activePhoto.modifications : activePhoto.modifications}</span>
                )}
                <a
                  href={activePhoto.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#c6ad8b] hover:underline"
                >
                  {activePhoto.sourceOrganization} <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
