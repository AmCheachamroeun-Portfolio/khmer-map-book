import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Bookmark, Clock, FolderPlus, Plus, Trash2 } from 'lucide-react';
import { getLandmarkById } from '@/data/landmarks';
import { getProvinceById } from '@/data/provinces';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { tText } from '@/utils/format';

export function CollectionsPanel() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const favoriteProvinces = useAtlasStore((s) => s.favoriteProvinces);
  const favoriteLandmarks = useAtlasStore((s) => s.favoriteLandmarks);
  const recentlyViewed = useAtlasStore((s) => s.recentlyViewed);
  const collections = useAtlasStore((s) => s.collections);
  const selectedProvinceId = useAtlasStore((s) => s.selectedProvinceId);
  const selectedLandmarkId = useAtlasStore((s) => s.selectedLandmarkId);

  const createCollection = useAtlasStore((s) => s.createCollection);
  const deleteCollection = useAtlasStore((s) => s.deleteCollection);
  const toggleItemInCollection = useAtlasStore((s) => s.toggleItemInCollection);
  const clearAllPersonalData = useAtlasStore((s) => s.clearAllPersonalData);
  const requestCamera = useAtlasStore((s) => s.requestCamera);

  const [newName, setNewName] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    createCollection(newName);
    setNewName('');
  };

  const currentItem = selectedLandmarkId
    ? { type: 'landmark' as const, id: selectedLandmarkId }
    : selectedProvinceId
      ? { type: 'province' as const, id: selectedProvinceId }
      : null;

  return (
    <div className="space-y-5 pb-8">
      <header className="space-y-1">
        <h2 className="flex items-center gap-2 font-editorial text-xl font-semibold text-[var(--text-primary)]">
          <Bookmark className="h-4 w-4 text-[var(--accent-bronze)]" />
          {t('collections.title')}
        </h2>
        <p className="text-xs text-[var(--text-muted)]">{t('collections.subtitle')}</p>
      </header>

      {/* Saved Provinces */}
      <section className="space-y-2">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {t('collections.favProvinces')} ({favoriteProvinces.length})
        </h3>
        {favoriteProvinces.length === 0 ? (
          <p className="rounded-lg border border-dashed border-[var(--border-subtle)] p-3 text-xs text-[var(--text-muted)]">
            {t('collections.emptyFavorites')}
          </p>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {favoriteProvinces.map((pid) => {
              const prov = getProvinceById(pid);
              if (!prov) return null;
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => navigate(`/province/${pid}`)}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-bronze)]"
                >
                  {tText(prov.name, language)}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Saved Landmarks */}
      <section className="space-y-2">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {t('collections.favLandmarks')} ({favoriteLandmarks.length})
        </h3>
        {favoriteLandmarks.length === 0 ? (
          <p className="rounded-lg border border-dashed border-[var(--border-subtle)] p-3 text-xs text-[var(--text-muted)]">
            {t('collections.emptyFavorites')}
          </p>
        ) : (
          <ul className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            {favoriteLandmarks.map((lid) => {
              const lm = getLandmarkById(lid);
              if (!lm) return null;
              return (
                <li key={lid}>
                  <button
                    type="button"
                    onClick={() => {
                      navigate(`/landmark/${lid}`);
                      requestCamera({ center: lm.coordinates, zoom: 12.2 });
                    }}
                    className="flex w-full items-center justify-between px-3 py-2 text-left text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                  >
                    <span>{tText(lm.name, language)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Custom Collections */}
      <section className="space-y-2.5">
        <h3 className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          <FolderPlus className="h-3.5 w-3.5" />
          {t('collections.customCollections')} ({collections.length})
        </h3>

        <form onSubmit={handleCreate} className="flex gap-1.5">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder={t('collections.namePlaceholder')}
            aria-label={t('collections.createLabel')}
            className="h-8 flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs text-[var(--text-primary)]"
          />
          <button
            type="submit"
            className="inline-flex h-8 items-center gap-1 rounded-lg bg-[var(--accent-forest)] px-3 text-xs font-medium text-[var(--accent-on-primary)]"
          >
            <Plus className="h-3.5 w-3.5" />
            {t('collections.createBtn')}
          </button>
        </form>

        <div className="space-y-2">
          {collections.map((col) => (
            <div
              key={col.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="font-semibold text-[var(--text-primary)]">
                  {col.name} ({col.itemIds.length})
                </div>
                <div className="flex items-center gap-1.5">
                  {currentItem && (
                    <button
                      type="button"
                      onClick={() => toggleItemInCollection(col.id, currentItem)}
                      className="rounded border border-[var(--border-strong)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                    >
                      {col.itemIds.some(
                        (i) => i.type === currentItem.type && i.id === currentItem.id,
                      )
                        ? 'Remove current'
                        : '+ Add current'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => deleteCollection(col.id)}
                    aria-label={`Delete ${col.name}`}
                    className="rounded p-1 text-[var(--text-muted)] hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              {col.itemIds.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {col.itemIds.map((it) => {
                    const label =
                      it.type === 'province'
                        ? getProvinceById(it.id)?.name
                        : getLandmarkById(it.id)?.name;
                    if (!label) return null;
                    return (
                      <button
                        key={`${it.type}-${it.id}`}
                        type="button"
                        onClick={() =>
                          navigate(it.type === 'province' ? `/province/${it.id}` : `/landmark/${it.id}`)
                        }
                        className="rounded bg-[var(--bg-canvas)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)] hover:text-[var(--accent-forest)]"
                      >
                        {tText(label, language)}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section className="space-y-2">
          <h3 className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            <Clock className="h-3.5 w-3.5" />
            {t('collections.recentPlaces')}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {recentlyViewed.slice(0, 8).map((rv) => {
              const label =
                rv.type === 'province'
                  ? getProvinceById(rv.id)?.name
                  : getLandmarkById(rv.id)?.name;
              if (!label) return null;
              return (
                <button
                  key={`${rv.type}-${rv.id}`}
                  type="button"
                  onClick={() =>
                    navigate(rv.type === 'province' ? `/province/${rv.id}` : `/landmark/${rv.id}`)
                  }
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-1 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  {tText(label, language)}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Clear All Local Personal Data */}
      <div className="border-t border-[var(--border-subtle)] pt-4">
        <button
          type="button"
          onClick={() => {
            if (window.confirm(t('collections.clearConfirm'))) {
              clearAllPersonalData();
            }
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-red-600"
        >
          <Trash2 className="h-3.5 w-3.5" />
          {t('collections.clearAll')}
        </button>
      </div>
    </div>
  );
}
