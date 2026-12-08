import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { useSpeechNarration } from '@/hooks/useSpeechNarration';
import { useAtlasStore } from '@/stores/useAtlasStore';

interface AudioNarrationBarProps {
  text: string;
  label?: string;
}

export function AudioNarrationBar({ text, label }: AudioNarrationBarProps) {
  const language = useAtlasStore((s) => s.language);
  const speech = useSpeechNarration();

  if (!speech.supported) return null;

  const khmerMissingVoice = language === 'km' && !speech.hasKhmerVoice;

  const handleToggle = () => {
    if (!speech.speaking) {
      speech.speak(text, language);
    } else if (speech.paused) {
      speech.resume();
    } else {
      speech.pause();
    }
  };

  return (
    <div className="space-y-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Volume2 className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
          <span className="font-medium text-[var(--text-primary)]">
            {label ?? (language === 'km' ? 'ស្តាប់ការអធិប្បាយ' : 'Audio Narration')}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleToggle}
            disabled={khmerMissingVoice}
            className="inline-flex h-7 items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 text-[11px] font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {speech.speaking && !speech.paused ? (
              <>
                <Pause className="h-3 w-3" /> {language === 'km' ? 'ផ្អាក' : 'Pause'}
              </>
            ) : (
              <>
                <Play className="h-3 w-3" /> {speech.paused ? (language === 'km' ? 'បន្ត' : 'Resume') : language === 'km' ? 'ស្តាប់' : 'Listen'}
              </>
            )}
          </button>

          {speech.speaking && (
            <button
              type="button"
              onClick={speech.stop}
              aria-label="Stop narration"
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
            >
              <Square className="h-3 w-3" />
            </button>
          )}

          <select
            value={speech.rate}
            onChange={(e) => speech.setRate(Number(e.target.value))}
            aria-label="Narration speed"
            className="h-7 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 text-[11px] text-[var(--text-secondary)]"
          >
            <option value={0.85}>0.85×</option>
            <option value={1}>1.0×</option>
            <option value={1.25}>1.25×</option>
          </select>
        </div>
      </div>

      {khmerMissingVoice && (
        <p className="text-[11px] text-[var(--text-muted)]">
          កម្មវិធីរុករក ឬប្រព័ន្ធប្រតិបត្តិការនេះមិនទាន់មានសំឡេងភាសាខ្មែរ (km-KH) ទេ។ សូមប្តូរទៅភាសាអង់គ្លេសដើម្បីស្តាប់ ឬដំឡើងសំឡេងភាសាខ្មែរក្នុងប្រព័ន្ធ។
        </p>
      )}
    </div>
  );
}
