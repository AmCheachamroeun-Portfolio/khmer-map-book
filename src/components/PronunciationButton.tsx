import { useEffect } from 'react';
import { Volume2 } from 'lucide-react';
import { useAudioGuideStore } from '@/stores/useAudioGuideStore';
import { cn } from '@/utils/cn';

interface PronunciationButtonProps {
  /** Stable pronunciation ID in manifest, e.g. "pronunciation:province:siem-reap" */
  pronunciationId: string;
  /** Khmer text used for accessible label & fallback when OS Khmer voice exists */
  khmerText: string;
  /** English name for accessible tooltip */
  englishLabel?: string;
  className?: string;
}

/**
 * Unobtrusive inline Khmer pronunciation trigger rendered beside province, temple,
 * river, mountain, capital, and historical figure names.
 * Only renders when either a prerecorded Khmer pronunciation MP3 or an OS km-KH voice exists.
 */
export function PronunciationButton({
  pronunciationId,
  khmerText,
  englishLabel,
  className,
}: PronunciationButtonProps) {
  const init = useAudioGuideStore((s) => s.init);
  const manifestLoaded = useAudioGuideStore((s) => s.manifestLoaded);
  const hasKhmerVoice = useAudioGuideStore((s) => s.hasKhmerVoice);
  const hasPrerecordedFor = useAudioGuideStore((s) => s.hasPrerecordedFor);
  const activePronunciationId = useAudioGuideStore((s) => s.activePronunciationId);
  const playPronunciation = useAudioGuideStore((s) => s.playPronunciation);

  useEffect(() => {
    init();
  }, [init]);

  const hasAudio = Boolean(hasPrerecordedFor(pronunciationId, 'km')) || hasKhmerVoice;
  if (!manifestLoaded && !hasKhmerVoice) return null;
  if (!hasAudio) return null;

  const isPlaying = activePronunciationId === pronunciationId;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        playPronunciation(pronunciationId, khmerText);
      }}
      title={
        englishLabel
          ? `Listen to Khmer pronunciation of ${englishLabel} (${khmerText})`
          : `Listen to Khmer pronunciation (${khmerText})`
      }
      aria-label={`Play Khmer pronunciation for ${englishLabel ?? khmerText}`}
      className={cn(
        'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--accent-bronze)] transition hover:border-[var(--accent-bronze)] hover:bg-[var(--bg-subtle)]',
        isPlaying && 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]',
        className,
      )}
    >
      <Volume2 className="h-3 w-3" />
    </button>
  );
}
