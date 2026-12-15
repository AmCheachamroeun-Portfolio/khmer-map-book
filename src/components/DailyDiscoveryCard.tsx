import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, Headphones, Sparkles } from 'lucide-react';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { LANDMARKS } from '@/data/landmarks';
import { getLandmarkPhotos } from '@/data/media';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { useAudioGuideStore } from '@/stores/useAudioGuideStore';
import { tText } from '@/utils/format';

/**
 * Deterministic Daily Discovery Card (zero backend, zero API calls).
 * Selects a verified Cambodian landmark with authentic photography for the current calendar date.
 */
export function DailyDiscoveryCard() {
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const requestCamera = useAtlasStore((s) => s.requestCamera);
  const playTrack = useAudioGuideStore((s) => s.playTrack);

  const daily = useMemo(() => {
    const withPhotos = LANDMARKS.filter((l) => getLandmarkPhotos(l.id).length > 0);
    const now = new Date();
    const daySeed =
      now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
    const chosen = withPhotos[daySeed % withPhotos.length] ?? LANDMARKS[0];
    return {
      landmark: chosen,
      photo: getLandmarkPhotos(chosen.id)[0],
      dateStr: now.toISOString().slice(0, 10),
    };
  }, []);

  if (!daily.landmark) return null;
  const { landmark, photo, dateStr } = daily;

  return (
    <section
      aria-label={language === 'km' ? 'របកគំហើញប្រចាំថ្ងៃ' : 'Daily Discovery'}
      className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
    >
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-3 py-2 text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
          <Sparkles className="h-3 w-3" />
          {language === 'km' ? 'របកគំហើញប្រចាំថ្ងៃ' : 'Daily Discovery'}
        </span>
        <span className="text-[var(--text-muted)] tabular-nums">{dateStr}</span>
      </div>

      <div className="flex gap-3 p-3">
        {photo && (
          <ResponsiveImage
            src={photo.thumbSrc}
            alt={language === 'km' ? photo.altKm : photo.altEn}
            preset="thumbnail"
            sizes="96px"
            compactFallback
            className="h-20 w-24 shrink-0 rounded-lg object-cover"
          />
        )}
        <div className="min-w-0 flex-1 space-y-1">
          <h3 className="truncate font-editorial text-sm font-semibold text-[var(--text-primary)]">
            {tText(landmark.name, language)}
          </h3>
          <p className="line-clamp-2 text-[11px] leading-relaxed text-[var(--text-secondary)]">
            {tText(landmark.summary, language)}
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
            <button
              type="button"
              onClick={() => navigate(`/landmark/${landmark.id}`)}
              className="font-semibold text-[var(--accent-forest)] hover:underline"
            >
              {language === 'km' ? 'អានបន្ថែម →' : 'Read Profile →'}
            </button>
            <button
              type="button"
              onClick={() =>
                requestCamera({ center: landmark.coordinates, zoom: 12.2, pitch: 45 })
              }
              className="inline-flex items-center gap-0.5 text-[var(--text-secondary)] hover:text-[var(--accent-bronze)]"
            >
              <Compass className="h-3 w-3" />
              {language === 'km' ? 'ផែនទី' : 'Map'}
            </button>
            <button
              type="button"
              onClick={() =>
                playTrack(
                  {
                    articleId: `landmark:${landmark.id}`,
                    titleEn: landmark.name.en,
                    titleKm: landmark.name.km,
                    textEn: `${landmark.name.en}. ${landmark.summary.en} ${landmark.history.en}`,
                    textKm: `${landmark.name.km}។ ${landmark.summary.km} ${landmark.history.km}`,
                    routePath: `/landmark/${landmark.id}`,
                  },
                  language,
                  0,
                )
              }
              className="inline-flex items-center gap-0.5 text-[var(--text-secondary)] hover:text-[var(--accent-bronze)]"
            >
              <Headphones className="h-3 w-3" />
              {language === 'km' ? 'ស្តាប់' : 'Listen'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
