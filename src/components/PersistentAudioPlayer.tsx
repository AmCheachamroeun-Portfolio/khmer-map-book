import { useEffect } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Headphones,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Square,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import { useAudioGuideStore } from '@/stores/useAudioGuideStore';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function PersistentAudioPlayer() {
  const language = useAtlasStore((s) => s.language);
  const init = useAudioGuideStore((s) => s.init);
  const currentTrack = useAudioGuideStore((s) => s.currentTrack);
  const queue = useAudioGuideStore((s) => s.queue);
  const status = useAudioGuideStore((s) => s.status);
  const audioLang = useAudioGuideStore((s) => s.audioLang);
  const playbackSource = useAudioGuideStore((s) => s.playbackSource);
  const errorMessage = useAudioGuideStore((s) => s.errorMessage);
  const rate = useAudioGuideStore((s) => s.rate);
  const volume = useAudioGuideStore((s) => s.volume);
  const voices = useAudioGuideStore((s) => s.voices);
  const selectedVoiceURI = useAudioGuideStore((s) => s.selectedVoiceURI);
  const activeSectionIndex = useAudioGuideStore((s) => s.activeSectionIndex);
  const totalSections = useAudioGuideStore((s) => s.totalSections);
  const currentTimeSec = useAudioGuideStore((s) => s.currentTimeSec);
  const durationSec = useAudioGuideStore((s) => s.durationSec);
  const expanded = useAudioGuideStore((s) => s.expanded);
  const recentlyListened = useAudioGuideStore((s) => s.recentlyListened);

  const playTrack = useAudioGuideStore((s) => s.playTrack);
  const pause = useAudioGuideStore((s) => s.pause);
  const resume = useAudioGuideStore((s) => s.resume);
  const stop = useAudioGuideStore((s) => s.stop);
  const nextSection = useAudioGuideStore((s) => s.nextSection);
  const prevSection = useAudioGuideStore((s) => s.prevSection);
  const seekTo = useAudioGuideStore((s) => s.seekTo);
  const setAudioLang = useAudioGuideStore((s) => s.setAudioLang);
  const setRate = useAudioGuideStore((s) => s.setRate);
  const setVolume = useAudioGuideStore((s) => s.setVolume);
  const setSelectedVoiceURI = useAudioGuideStore((s) => s.setSelectedVoiceURI);
  const setExpanded = useAudioGuideStore((s) => s.setExpanded);
  const removeFromQueue = useAudioGuideStore((s) => s.removeFromQueue);

  useEffect(() => {
    init();
  }, [init]);

  if (!currentTrack && queue.length === 0) return null;

  const title = currentTrack
    ? audioLang === 'km'
      ? currentTrack.titleKm
      : currentTrack.titleEn
    : '';
  const subtitle = currentTrack
    ? audioLang === 'km'
      ? currentTrack.titleEn
      : currentTrack.titleKm
    : '';

  const filteredVoices = voices.filter((v) =>
    v.lang.toLowerCase().startsWith(audioLang === 'km' ? 'km' : 'en'),
  );

  const progressPct =
    playbackSource === 'prerecorded' && durationSec > 0
      ? Math.min(100, (currentTimeSec / durationSec) * 100)
      : totalSections > 0
        ? Math.min(100, ((activeSectionIndex + (status === 'playing' ? 1 : 0)) / totalSections) * 100)
        : 0;

  return (
    <aside
      aria-label={language === 'km' ? 'ឧបករណ៍ចាក់សំឡេងមគ្គុទ្ទេសក៍' : 'Persistent Audio Guide Player'}
      className={cn(
        'fixed right-3 bottom-40 z-40 w-[min(370px,calc(100vw-24px))] overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-panel)] md:bottom-14',
      )}
    >
      {/* Thin Progress Accent Bar */}
      <div className="h-1 w-full bg-[var(--bg-subtle)]">
        <div
          className="h-full bg-[var(--accent-bronze)] transition-[width] duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Compact Mini-Player Header */}
      <div className="flex items-center gap-2.5 px-3 py-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-forest)] text-[var(--accent-on-primary)]">
          <Headphones className="h-4 w-4" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="truncate text-xs font-semibold text-[var(--text-primary)]">{title}</div>
          <div className="flex items-center gap-1.5 truncate text-[10px] text-[var(--text-muted)]">
            <span className="truncate">{subtitle}</span>
            {totalSections > 1 && playbackSource === 'speech-synthesis' && (
              <span className="shrink-0 tabular-nums">
                · {activeSectionIndex + 1}/{totalSections}
              </span>
            )}
            {playbackSource === 'prerecorded' && durationSec > 0 && (
              <span className="shrink-0 tabular-nums">
                · {formatTime(currentTimeSec)} / {formatTime(durationSec)}
              </span>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={prevSection}
            aria-label="Previous section"
            className="flex h-7 w-7 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
          >
            <SkipBack className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (status === 'playing') pause();
              else if (status === 'paused') resume();
              else if (currentTrack) playTrack(currentTrack, audioLang, activeSectionIndex);
            }}
            aria-label={status === 'playing' ? 'Pause' : 'Play'}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-forest)] text-[var(--accent-on-primary)] transition hover:bg-[var(--accent-forest-hover)]"
          >
            {status === 'playing' ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={nextSection}
            aria-label="Next section"
            className="flex h-7 w-7 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
          >
            <SkipForward className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-label={expanded ? 'Collapse audio player' : 'Expand audio player'}
            className="flex h-7 w-7 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
          >
            {expanded ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => {
              stop();
              useAudioGuideStore.setState({ currentTrack: null, expanded: false });
            }}
            aria-label="Close audio player"
            className="flex h-7 w-7 items-center justify-center rounded-md text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Honest Error / Khmer Voice Availability Notice */}
      {errorMessage && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-[11px] text-[var(--text-secondary)]">
          <div>{errorMessage}</div>
          {audioLang === 'km' && (
            <button
              type="button"
              onClick={() => setAudioLang('en')}
              className="mt-1 font-semibold text-[var(--accent-forest)] underline"
            >
              {language === 'km'
                ? 'ប្តូរសំឡេងអានទៅភាសាអង់គ្លេស (EN)'
                : 'Switch narration to English (EN)'}
            </button>
          )}
        </div>
      )}

      {/* Expanded Player Controls, Queue & Voice Settings */}
      {expanded && (
        <div className="space-y-3 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-3 text-xs">
          {/* Seek Bar for prerecorded static audio only (never fake seek on Web Speech) */}
          {playbackSource === 'prerecorded' && durationSec > 0 && (
            <div className="space-y-1">
              <input
                type="range"
                min={0}
                max={durationSec}
                step={0.5}
                value={currentTimeSec}
                onChange={(e) => seekTo(Number(e.target.value))}
                aria-label="Seek audio position"
                className="h-1.5 w-full cursor-pointer accent-[var(--accent-bronze)]"
              />
              <div className="flex justify-between text-[10px] text-[var(--text-muted)] tabular-nums">
                <span>{formatTime(currentTimeSec)}</span>
                <span>{formatTime(durationSec)}</span>
              </div>
            </div>
          )}

          {/* Audio Language, Speed & Volume */}
          <div className="grid grid-cols-3 gap-2">
            <div>
              <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {language === 'km' ? 'ភាសាអាន' : 'Audio Lang'}
              </div>
              <div className="flex overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-[10px] font-semibold">
                <button
                  type="button"
                  onClick={() => setAudioLang('en')}
                  className={cn(
                    'flex-1 rounded py-1',
                    audioLang === 'en'
                      ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                      : 'text-[var(--text-secondary)]',
                  )}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setAudioLang('km')}
                  className={cn(
                    'flex-1 rounded py-1 font-khmer',
                    audioLang === 'km'
                      ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                      : 'text-[var(--text-secondary)]',
                  )}
                >
                  ខ្មែរ
                </button>
              </div>
            </div>

            <div>
              <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {language === 'km' ? 'ល្បឿន' : 'Speed'}
              </div>
              <select
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                aria-label="Playback speed"
                className="h-7 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 text-[11px]"
              >
                <option value={0.75}>0.75×</option>
                <option value={0.85}>0.85×</option>
                <option value={1}>1.0×</option>
                <option value={1.15}>1.15×</option>
                <option value={1.25}>1.25×</option>
                <option value={1.5}>1.5×</option>
              </select>
            </div>

            <div>
              <div className="mb-1 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <Volume2 className="h-3 w-3" />
                <span>{Math.round(volume * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                aria-label="Volume"
                className="mt-1.5 h-1.5 w-full cursor-pointer accent-[var(--accent-forest)]"
              />
            </div>
          </div>

          {/* Browser Voice Selector (when using Web Speech Synthesis) */}
          {filteredVoices.length > 0 && (
            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {language === 'km' ? 'សំឡេងប្រព័ន្ធ' : 'System Voice'}
              </label>
              <select
                value={selectedVoiceURI}
                onChange={(e) => setSelectedVoiceURI(e.target.value)}
                className="h-7 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-[11px]"
              >
                <option value="">Default ({audioLang === 'km' ? 'km-KH' : 'en-US'})</option>
                {filteredVoices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Playback Queue */}
          {queue.length > 0 && (
            <div className="space-y-1">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {language === 'km' ? `បញ្ជីរង់ចាំ (${queue.length})` : `Up Next (${queue.length})`}
              </div>
              <ul className="max-h-24 divide-y divide-[var(--border-subtle)] overflow-y-auto rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                {queue.map((item) => (
                  <li key={item.articleId} className="flex items-center justify-between gap-2 px-2 py-1.5 text-[11px]">
                    <button
                      type="button"
                      onClick={() => {
                        removeFromQueue(item.articleId);
                        playTrack(item, audioLang, 0);
                      }}
                      className="truncate text-left font-medium hover:text-[var(--accent-forest)]"
                    >
                      {audioLang === 'km' ? item.titleKm : item.titleEn}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFromQueue(item.articleId)}
                      aria-label="Remove from queue"
                      className="text-[var(--text-muted)] hover:text-red-600"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Recently Listened */}
          {recentlyListened.length > 1 && (
            <div className="text-[10px] text-[var(--text-muted)]">
              <span className="font-semibold">
                {language === 'km' ? 'ថ្មីៗ៖ ' : 'Recent: '}
              </span>
              {recentlyListened
                .slice(0, 3)
                .map((r) => (language === 'km' ? r.titleKm : r.titleEn))
                .join(' · ')}
            </div>
          )}

          <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-2 text-[10px] text-[var(--text-muted)]">
            <span>
              {playbackSource === 'prerecorded'
                ? 'Source: Verified Audio File'
                : 'Source: Browser Speech Synthesis'}
            </span>
            <button
              type="button"
              onClick={stop}
              className="inline-flex items-center gap-1 font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <Square className="h-2.5 w-2.5" />
              {language === 'km' ? 'បញ្ឈប់' : 'Stop'}
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
