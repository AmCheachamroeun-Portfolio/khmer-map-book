import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Compass, FolderPlus, Shuffle } from 'lucide-react';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { CURATED_COLLECTIONS } from '@/data/discover-glossary-quiz';
import { getLandmarkById, LANDMARKS } from '@/data/landmarks';
import { getLandmarkPhotos } from '@/data/media';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { tText } from '@/utils/format';

export function DiscoverPanel() {
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const requestCamera = useAtlasStore((s) => s.requestCamera);
  const createCollection = useAtlasStore((s) => s.createCollection);
  const toggleItemInCollection = useAtlasStore((s) => s.toggleItemInCollection);
  const [expandedId, setExpandedId] = useState<string | null>(CURATED_COLLECTIONS[0]?.id ?? null);
  const [savedToast, setSavedToast] = useState<string | null>(null);

  const handleRandomDiscovery = () => {
    const pick = LANDMARKS[Math.floor(Math.random() * LANDMARKS.length)];
    if (!pick) return;
    navigate(`/landmark/${pick.id}`);
    requestCamera({ center: pick.coordinates, zoom: 12.4, pitch: 48 });
  };

  const handleSaveCollectionCopy = (colId: string) => {
    const col = CURATED_COLLECTIONS.find((c) => c.id === colId);
    if (!col) return;
    createCollection(tText(col.title, language), tText(col.description, language));
    const created = useAtlasStore.getState().collections[0];
    if (created) {
      for (const lid of col.landmarkIds) {
        toggleItemInCollection(created.id, { type: 'landmark', id: lid });
      }
      setSavedToast(colId);
      setTimeout(() => setSavedToast(null), 2000);
    }
  };

  return (
    <div className="space-y-4 pb-8">
      <header className="space-y-1.5 border-b border-[var(--border-subtle)] pb-3.5">
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-bronze)]">
          {language === 'km' ? 'ការជ្រើសរើសពិសេស' : 'Curated Thematic Collections'}
        </div>
        <h2 className="font-editorial text-2xl font-semibold text-[var(--text-primary)]">
          {language === 'km' ? 'ស្វែងរកកម្ពុជា' : 'Discover Cambodia'}
        </h2>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          {language === 'km'
            ? 'បណ្តុំទីតាំងដែលបានជ្រើសរើសយ៉ាងម៉ត់ចត់ពីប្រាសាទបុរាណ ភ្នំខ្ពង់រាប ទន្លេមេគង្គ និងកោះសមុទ្រ។'
            : 'Editorial collections curated from our 95 verified landmarks across all 25 Cambodian administrative divisions.'}
        </p>

        <button
          type="button"
          onClick={handleRandomDiscovery}
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--accent-forest)] bg-[var(--accent-forest)] px-3 py-2 text-xs font-medium text-[var(--accent-on-primary)] transition hover:bg-[var(--accent-forest-hover)]"
        >
          <Shuffle className="h-3.5 w-3.5" />
          {language === 'km' ? 'រកទីតាំងថ្មីដោយចៃដន្យ' : 'Discover a Random Verified Place'}
        </button>
      </header>

      <div className="space-y-3">
        {CURATED_COLLECTIONS.map((col) => {
          const cover = getLandmarkPhotos(col.coverLandmarkId)[0];
          const isOpen = expandedId === col.id;
          return (
            <div
              key={col.id}
              className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : col.id)}
                className="group block w-full text-left"
              >
                {cover && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--bg-subtle)]">
                    <ResponsiveImage
                      src={cover.thumbSrc}
                      alt={tText(col.title, language)}
                      preset="landmark-card"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-3.5 pt-8 pb-2.5 text-white">
                      <div className="text-[10px] font-semibold uppercase tracking-widest text-[#e6d6bc]">
                        {col.landmarkIds.length} {language === 'km' ? 'ទីតាំង' : 'places'}
                      </div>
                      <h3 className="font-editorial text-lg font-semibold leading-snug">
                        {tText(col.title, language)}
                      </h3>
                    </div>
                  </div>
                )}
              </button>

              <div className="space-y-2.5 p-3">
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {tText(col.description, language)}
                </p>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : col.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-forest)] hover:underline"
                  >
                    <Compass className="h-3.5 w-3.5" />
                    {isOpen
                      ? language === 'km'
                        ? 'លាក់បញ្ជី'
                        : 'Hide places'
                      : language === 'km'
                        ? 'មើលទីតាំងទាំងអស់'
                        : 'Explore collection'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveCollectionCopy(col.id)}
                    className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] px-2 py-1 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-bronze)]"
                  >
                    <FolderPlus className="h-3 w-3" />
                    {savedToast === col.id
                      ? language === 'km'
                        ? 'បានរក្សាទុក!'
                        : 'Saved!'
                      : language === 'km'
                        ? 'រក្សាទុកបណ្តុំ'
                        : 'Save'}
                  </button>
                </div>

                {isOpen && (
                  <ul className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                    {col.landmarkIds.map((lid) => {
                      const lm = getLandmarkById(lid);
                      if (!lm) return null;
                      return (
                        <li key={lid}>
                          <button
                            type="button"
                            onClick={() => {
                              navigate(`/landmark/${lm.id}`);
                              requestCamera({ center: lm.coordinates, zoom: 12.2 });
                            }}
                            className="flex w-full items-center justify-between px-3 py-2 text-left text-xs hover:bg-[var(--bg-subtle)]"
                          >
                            <span className="font-medium text-[var(--text-primary)]">
                              {tText(lm.name, language)}
                            </span>
                            <ChevronRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
