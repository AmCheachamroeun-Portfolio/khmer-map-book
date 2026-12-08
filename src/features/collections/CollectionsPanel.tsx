import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  FolderPlus,
  HardDrive,
  MapPin,
  NotebookPen,
  Plus,
  Trash2,
  Upload,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { getLandmarkById } from '@/data/landmarks';
import { getProvinceById } from '@/data/provinces';
import {
  PersonalMarkersView,
  TravelJournalView,
  VisitedExplorationView,
} from '@/features/collections/PersonalExplorationTabs';
import {
  estimateStorageUsageMB,
  listOfflineReadingItems,
  removeOfflineChapter,
  type OfflineReadingItem,
} from '@/services/offline';
import { parseAtlasBackup, type AtlasBackup } from '@/services/storage';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

export function CollectionsPanel() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const language = useAtlasStore((s) => s.language);
  const favoriteProvinces = useAtlasStore((s) => s.favoriteProvinces);
  const favoriteLandmarks = useAtlasStore((s) => s.favoriteLandmarks);
  const recentlyViewed = useAtlasStore((s) => s.recentlyViewed);
  const collections = useAtlasStore((s) => s.collections);
  const savedPlans = useAtlasStore((s) => s.savedPlans);
  const visitedPlaces = useAtlasStore((s) => s.visitedPlaces);
  const journalEntries = useAtlasStore((s) => s.journalEntries);
  const personalMarkers = useAtlasStore((s) => s.personalMarkers);
  const selectedProvinceId = useAtlasStore((s) => s.selectedProvinceId);
  const selectedLandmarkId = useAtlasStore((s) => s.selectedLandmarkId);

  const [subTab, setSubTab] = useState<'saved' | 'visited' | 'journal' | 'markers'>('saved');

  const createCollection = useAtlasStore((s) => s.createCollection);
  const deleteCollection = useAtlasStore((s) => s.deleteCollection);
  const toggleItemInCollection = useAtlasStore((s) => s.toggleItemInCollection);
  const importBackupData = useAtlasStore((s) => s.importBackupData);
  const clearAllPersonalData = useAtlasStore((s) => s.clearAllPersonalData);
  const requestCamera = useAtlasStore((s) => s.requestCamera);

  const [newName, setNewName] = useState('');
  const [pendingBackup, setPendingBackup] = useState<AtlasBackup | null>(null);
  const [backupMessage, setBackupMessage] = useState<string | null>(null);
  const [backupError, setBackupError] = useState<string | null>(null);

  const [offlineItems, setOfflineItems] = useState<OfflineReadingItem[]>(() =>
    listOfflineReadingItems(),
  );
  const [storageUsageMB, setStorageUsageMB] = useState<number | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  useEffect(() => {
    void estimateStorageUsageMB().then(setStorageUsageMB);
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    createCollection(newName);
    setNewName('');
  };

  const handleExportBackup = () => {
    const payload: AtlasBackup = {
      app: 'khmer-map-book',
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      favoriteProvinces,
      favoriteLandmarks,
      collections,
      savedPlans,
      visitedPlaces,
      journalEntries,
      personalMarkers,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `khmer-map-book-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupError(null);
    setBackupMessage(
      language === 'km'
        ? 'បានទាញយកឯកសារបម្រុង JSON ដោយជោគជ័យ។'
        : 'Backup JSON exported to your device.',
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBackupMessage(null);
    setBackupError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const res = parseAtlasBackup(String(reader.result ?? ''));
      if (!res.ok) {
        setPendingBackup(null);
        setBackupError(res.error);
      } else {
        setPendingBackup(res.data);
      }
    };
    reader.onerror = () => setBackupError('Could not read the selected file.');
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleApplyBackup = (strategy: 'merge' | 'replace') => {
    if (!pendingBackup) return;
    importBackupData(pendingBackup, strategy);
    setPendingBackup(null);
    setBackupError(null);
    setBackupMessage(
      strategy === 'merge'
        ? language === 'km'
          ? 'បានបញ្ចូលទិន្នន័យបម្រុងរួមគ្នាដោយជោគជ័យ។'
          : 'Backup merged into your saved atlas items.'
        : language === 'km'
          ? 'បានជំនួសទិន្នន័យដែលបានរក្សាទុកដោយជោគជ័យ។'
          : 'Saved atlas items replaced from backup.',
    );
  };

  const handleRemoveOffline = async (item: OfflineReadingItem) => {
    await removeOfflineChapter(item.type, item.id);
    setOfflineItems(listOfflineReadingItems());
    void estimateStorageUsageMB().then(setStorageUsageMB);
  };

  const currentItem = selectedLandmarkId
    ? { type: 'landmark' as const, id: selectedLandmarkId }
    : selectedProvinceId
      ? { type: 'province' as const, id: selectedProvinceId }
      : null;

  return (
    <div className="space-y-6 pb-8">
      <header className="space-y-1">
        <h2 className="flex items-center gap-2 font-editorial text-xl font-semibold text-[var(--text-primary)]">
          <Bookmark className="h-4 w-4 text-[var(--accent-bronze)]" />
          {t('collections.title')}
        </h2>
        <p className="text-xs text-[var(--text-muted)]">{t('collections.subtitle')}</p>
      </header>

      {/* Personal Exploration Sub-Tabs */}
      <div
        role="tablist"
        className="grid grid-cols-4 gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1 text-[10px] font-medium"
      >
        {(
          [
            ['saved', language === 'km' ? 'បានរក្សា' : 'Saved', Bookmark],
            ['visited', language === 'km' ? 'បានទៅ' : 'Visited', CheckCircle2],
            ['journal', language === 'km' ? 'កំណត់ហេតុ' : 'Journal', NotebookPen],
            ['markers', language === 'km' ? 'ចំណុចខ្ញុំ' : 'Markers', MapPin],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={subTab === id}
            onClick={() => setSubTab(id)}
            className={cn(
              'flex flex-col items-center justify-center gap-0.5 rounded-md py-1.5 transition',
              subTab === id
                ? 'bg-[var(--accent-forest)] font-semibold text-[var(--accent-on-primary)]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </div>

      {subTab === 'visited' && <VisitedExplorationView />}
      {subTab === 'journal' && <TravelJournalView />}
      {subTab === 'markers' && <PersonalMarkersView />}

      {subTab === 'saved' && (
        <div className="space-y-6">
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
          <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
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
                    className="flex w-full items-center justify-between py-2 text-left text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent-forest)]"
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
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-xs"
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
                          navigate(
                            it.type === 'province' ? `/province/${it.id}` : `/landmark/${it.id}`,
                          )
                        }
                        className="rounded bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)] hover:text-[var(--accent-forest)]"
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

      {/* Offline Map Book Reading Manager */}
      <section className="space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            <BookOpen className="h-3.5 w-3.5 text-[var(--accent-forest)]" />
            {language === 'km' ? 'ការអានក្រៅបណ្ដាញ' : 'Offline Reading Cache'}
          </h3>
          <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[var(--text-muted)]">
            {isOnline ? (
              <>
                <Wifi className="h-3 w-3 text-[var(--accent-forest)]" />
                {language === 'km' ? 'មានអ៊ីនធឺណិត' : 'Online'}
              </>
            ) : (
              <>
                <WifiOff className="h-3 w-3 text-[var(--accent-bronze)]" />
                {language === 'km' ? 'ក្រៅបណ្ដាញ' : 'Offline'}
              </>
            )}
          </span>
        </div>

        {storageUsageMB !== null && (
          <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)] tabular-nums">
            <HardDrive className="h-3.5 w-3.5" />
            <span>
              {language === 'km' ? 'ទំហំប្រើប្រាស់ក្នុងកម្មវិធីរុករក' : 'Browser storage used'}:{' '}
              {storageUsageMB} MB
            </span>
          </div>
        )}

        {offlineItems.length === 0 ? (
          <p className="rounded-lg border border-dashed border-[var(--border-subtle)] p-3 text-xs text-[var(--text-muted)]">
            {language === 'km'
              ? 'មិនទាន់មានជំពូកសៀវភៅផែនទី ឬរឿងរ៉ាវដែលបានរក្សាទុកសម្រាប់អានក្រៅបណ្ដាញទេ។ ប្រើប៊ូតុង «រក្សាទុកក្រៅបណ្ដាញ» នៅក្នុងសៀវភៅផែនទី។'
              : 'No Map Book chapters or Story Maps cached yet. Use “Save Offline” on any chapter or story to cache its text & photography.'}
          </p>
        ) : (
          <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {offlineItems.map((item) => (
              <li
                key={`${item.type}-${item.id}`}
                className="flex items-center justify-between gap-2 py-2 text-xs"
              >
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      item.type === 'story'
                        ? `/stories/${item.id}`
                        : item.type === 'province'
                          ? `/book/province/${item.id}`
                          : `/book/landmark/${item.id}`,
                    )
                  }
                  className="min-w-0 flex-1 truncate text-left font-medium text-[var(--text-primary)] hover:text-[var(--accent-forest)]"
                >
                  {language === 'km' ? item.titleKm : item.titleEn}
                </button>
                <button
                  type="button"
                  onClick={() => void handleRemoveOffline(item)}
                  aria-label={`Remove offline chapter ${item.titleEn}`}
                  className="rounded p-1 text-[var(--text-muted)] hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}

        <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
          {language === 'km'
            ? 'ជំពូកសៀវភៅផែនទី និងរូបថតដែលបានរក្សាទុកអាចអានក្រៅបណ្ដាញបាន។ ផែនទីវ៉ិចទ័រ និងផ្កាយរណបខាងក្រៅត្រូវការអ៊ីនធឺណិត។'
            : 'Saved Map Book chapters, datasets, and cached photography work offline. External vector, satellite, and DEM map tiles still require internet access.'}
        </p>
      </section>

      {/* Versioned JSON Backup & Import */}
      <section className="space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {language === 'km' ? 'បម្រុងទុក & នាំចូល (JSON v1)' : 'Portable JSON Backup (v1)'}
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleExportBackup}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
          >
            <Download className="h-3.5 w-3.5 text-[var(--accent-forest)]" />
            {language === 'km' ? 'នាំចេញ JSON' : 'Export JSON'}
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
          >
            <Upload className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
            {language === 'km' ? 'នាំចូល JSON' : 'Import JSON'}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {pendingBackup && (
          <div className="space-y-2 rounded-lg border border-[var(--accent-bronze)]/50 bg-[var(--bg-canvas)] p-3 text-xs">
            <div className="font-semibold text-[var(--text-primary)]">
              {language === 'km' ? 'ពិនិត្យឯកសារបម្រុងមុននាំចូល' : 'Preview Backup Before Importing'}
            </div>
            <p className="text-[11px] text-[var(--text-secondary)]">
              {pendingBackup.favoriteProvinces.length} provinces ·{' '}
              {pendingBackup.favoriteLandmarks.length} landmarks ·{' '}
              {pendingBackup.collections.length} collections · {pendingBackup.savedPlans.length}{' '}
              route plans
            </p>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => handleApplyBackup('merge')}
                className="rounded-lg bg-[var(--accent-forest)] px-2.5 py-1 text-[11px] font-medium text-[var(--accent-on-primary)]"
              >
                {language === 'km' ? 'បញ្ចូលរួមគ្នា (Merge)' : 'Merge with existing'}
              </button>
              <button
                type="button"
                onClick={() => handleApplyBackup('replace')}
                className="rounded-lg border border-[var(--border-strong)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
              >
                {language === 'km' ? 'ជំនួសទាំងអស់ (Replace)' : 'Replace existing'}
              </button>
              <button
                type="button"
                onClick={() => setPendingBackup(null)}
                className="ml-auto text-[11px] text-[var(--text-muted)] hover:underline"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {backupMessage && (
          <p className="text-[11px] font-medium text-[var(--accent-forest)]">{backupMessage}</p>
        )}
        {backupError && (
          <div className="flex items-start gap-1.5 text-[11px] text-red-600">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>{backupError}</span>
          </div>
        )}
      </section>

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section className="space-y-2 border-t border-[var(--border-subtle)] pt-4">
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
      )}
    </div>
  );
}
