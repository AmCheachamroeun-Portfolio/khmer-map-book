import { useEffect } from 'react';
import { Headphones, ListPlus, Pause, Play, Square, Volume2 } from 'lucide-react';
import { useAtlasStore } from '@/stores/useAtlasStore';
import {
  useAudioGuideStore,
  type AudioTrackSection,
} from '@/stores/useAudioGuideStore';

interface AudioNarrationBarProps {
  text?: string;
  label?: string;
  articleId?: string;
  titleEn?: string;
  titleKm?: string;
  textEn?: string;
  textKm?: string;
  sectionsEn?: AudioTrackSection[];
  sectionsKm?: AudioTrackSection[];
  routePath?: string;
}

function formatDurationShort(sec?: number): string {
  if (!sec || !Number.isFinite(sec) || sec <= 0) return '';
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function AudioNarrationBar({
  text,
  label,
  articleId,
  titleEn,
  titleKm,
  textEn,
  textKm,
  sectionsEn,
  sectionsKm,
  routePath,
}: AudioNarrationBarProps) {
  const language = useAtlasStore((s) => s.language);
  const init = useAudioGuideStore((s) => s.init);
  const supported = useAudioGuideStore((s) => s.supported);
  const hasKhmerVoice = useAudioGuideStore((s) => s.hasKhmerVoice);
  const currentTrack = useAudioGuideStore((s) => s.currentTrack);
  const status = useAudioGuideStore((s) => s.status);
  const audioLang = useAudioGuideStore((s) => s.audioLang);
  const rate = useAudioGuideStore((s) => s.rate);
  const activeSectionIndex = useAudioGuideStore((s) => s.activeSectionIndex);
  const totalSections = useAudioGuideStore((s) => s.totalSections);
  const playTrack = useAudioGuideStore((s) => s.playTrack);
  const enqueueTrack = useAudioGuideStore((s) => s.enqueueTrack);
  const pause = useAudioGuideStore((s) => s.pause);
  const resume = useAudioGuideStore((s) => s.resume);
  const stop = useAudioGuideStore((s) => s.stop);
  const setRate = useAudioGuideStore((s) => s.setRate);
  const hasPrerecordedFor = useAudioGuideStore((s) => s.hasPrerecordedFor);

  useEffect(() => {
    init();
  }, [init]);

  if (!supported) return null;

  const resolvedId = articleId ?? `inline:${(titleEn ?? label ?? text ?? '').slice(0, 48)}`;
  const resolvedTextEn = textEn ?? text ?? '';
  const resolvedTextKm = textKm ?? text ?? '';
  const resolvedTitleEn = titleEn ?? label ?? 'Audio Guide';
  const resolvedTitleKm = titleKm ?? label ?? 'ស្តាប់ការអធិប្បាយ';

  const isThisTrack = currentTrack?.articleId === resolvedId;
  const isPlaying = isThisTrack && status === 'playing';
  const isPaused = isThisTrack && status === 'paused';

  const targetLang = isThisTrack ? audioLang : language;
  const prerecordedKm = hasPrerecordedFor(resolvedId, 'km');
  const prerecordedEn = hasPrerecordedFor(resolvedId, 'en');
  const activeAsset = targetLang === 'km' ? prerecordedKm : prerecordedEn;
  const khmerUnavailable = targetLang === 'km' && !hasKhmerVoice && !prerecordedKm;

  const trackPayload = {
    articleId: resolvedId,
    titleEn: resolvedTitleEn,
    titleKm: resolvedTitleKm,
    textEn: resolvedTextEn,
    textKm: resolvedTextKm,
    sectionsEn,
    sectionsKm,
    routePath,
  };

  const handleToggle = () => {
    if (!isThisTrack || status === 'idle' || status === 'error') {
      playTrack(trackPayload, language, 0);
    } else if (isPaused) {
      resume();
    } else if (isPlaying) {
      pause();
    }
  };

  return (
    <div className="space-y-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          {activeAsset ? (
            <Headphones className="h-3.5 w-3.5 shrink-0 text-[var(--accent-bronze)]" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 shrink-0 text-[var(--accent-bronze)]" />
          )}
          <span className="truncate font-medium text-[var(--text-primary)]">
            {label ?? (language === 'km' ? 'ស្តាប់ការអធិប្បាយ' : 'Bilingual Audio Guide')}
          </span>
          {activeAsset?.durationSec && (
            <span className="shrink-0 rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)] tabular-nums">
              {formatDurationShort(activeAsset.durationSec)}
            </span>
          )}
          {isThisTrack && totalSections > 1 && (
            <span className="shrink-0 text-[10px] text-[var(--text-secondary)] tabular-nums">
              {activeSectionIndex + 1}/{totalSections}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleToggle}
            disabled={khmerUnavailable && !resolvedTextEn}
            className="inline-flex h-7 items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 text-[11px] font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3 w-3" /> {language === 'km' ? 'ផ្អាក' : 'Pause'}
              </>
            ) : (
              <>
                <Play className="h-3 w-3" />{' '}
                {isPaused
                  ? language === 'km'
                    ? 'បន្ត'
                    : 'Resume'
                  : language === 'km'
                    ? 'ស្តាប់'
                    : 'Listen'}
              </>
            )}
          </button>

          {/* Direct quick Khmer audio button when reading in English and Khmer MP3 exists */}
          {language === 'en' && prerecordedKm && !isPlaying && (
            <button
              type="button"
              onClick={() => playTrack(trackPayload, 'km', 0)}
              title="Listen in Khmer neural voice"
              className="inline-flex h-7 items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 font-khmer text-[11px] font-medium text-[var(--accent-bronze)] transition hover:bg-[var(--bg-subtle)]"
            >
              ខ្មែរ
            </button>
          )}

          {!isThisTrack && (
            <button
              type="button"
              onClick={() => enqueueTrack(trackPayload)}
              title={language === 'km' ? 'បន្ថែមទៅបញ្ជីស្តាប់' : 'Add to audio queue'}
              aria-label={language === 'km' ? 'បន្ថែមទៅបញ្ជីស្តាប់' : 'Add to audio queue'}
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
            >
              <ListPlus className="h-3.5 w-3.5" />
            </button>
          )}

          {isThisTrack && (isPlaying || isPaused) && (
            <button
              type="button"
              onClick={stop}
              aria-label="Stop narration"
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
            >
              <Square className="h-3 w-3" />
            </button>
          )}

          <select
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            aria-label="Narration speed"
            className="h-7 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 text-[11px] text-[var(--text-secondary)]"
          >
            <option value={0.85}>0.85×</option>
            <option value={1}>1.0×</option>
            <option value={1.15}>1.15×</option>
            <option value={1.25}>1.25×</option>
          </select>
        </div>
      </div>

      {khmerUnavailable && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-secondary)]">
          <span>
            អត្ថបទនេះមិនទាន់មានឯកសារសំឡេងខ្មែរថតទុក និងកម្មវិធីរុករកមិនមានសំឡេងប្រព័ន្ធ (km-KH) ទេ។
          </span>
          {resolvedTextEn && (
            <button
              type="button"
              onClick={() => playTrack(trackPayload, 'en', 0)}
              className="shrink-0 font-medium text-[var(--accent-forest)] underline hover:text-[var(--accent-bronze)]"
            >
              ស្តាប់ជាភាសាអង់គ្លេស (EN)
            </button>
          )}
        </div>
      )}
    </div>
  );
}
