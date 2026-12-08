import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Compass,
  MapPin,
  NotebookPen,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { getLandmarkById, LANDMARKS } from '@/data/landmarks';
import { getProvinceById, PROVINCES } from '@/data/provinces';
import type { PersonalMarker } from '@/services/storage';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { formatCoords, tText } from '@/utils/format';

export function VisitedExplorationView() {
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const visitedPlaces = useAtlasStore((s) => s.visitedPlaces);
  const recentlyViewed = useAtlasStore((s) => s.recentlyViewed);
  const toggleVisitedPlace = useAtlasStore((s) => s.toggleVisitedPlace);
  const [filter, setFilter] = useState<'all' | 'visited' | 'unvisited'>('all');

  const visitedProvSet = new Set(
    visitedPlaces.filter((v) => v.type === 'province').map((v) => v.id),
  );
  const visitedLandmarks = visitedPlaces.filter((v) => v.type === 'landmark');
  const digitalProvCount = new Set(
    recentlyViewed.filter((r) => r.type === 'province').map((r) => r.id),
  ).size;

  const filteredProvinces = PROVINCES.filter((p) => {
    if (filter === 'visited') return visitedProvSet.has(p.id);
    if (filter === 'unvisited') return !visitedProvSet.has(p.id);
    return true;
  });

  return (
    <div className="space-y-4 text-xs">
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
          <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {language === 'km' ? 'ខេត្តបានទៅដល់ផ្ទាល់' : 'Visited in Person'}
          </div>
          <div className="mt-1 text-lg font-semibold tabular-nums">
            {visitedProvSet.size} / {PROVINCES.length}
          </div>
          <div className="text-[10px] text-[var(--text-muted)]">
            {visitedLandmarks.length} {language === 'km' ? 'ទីតាំង-ប្រាសាទ' : 'landmarks marked'}
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
          <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {language === 'km' ? 'ខេត្តបានអានឌីជីថល' : 'Digitally Explored'}
          </div>
          <div className="mt-1 text-lg font-semibold tabular-nums">
            {digitalProvCount} / {PROVINCES.length}
          </div>
          <div className="text-[10px] text-[var(--text-muted)]">
            {language === 'km' ? 'ញែកច្បាស់ពីការទៅដល់ផ្ទាល់' : 'Distinct from physical visits'}
          </div>
        </div>
      </div>

      <p className="text-[11px] text-[var(--text-secondary)]">
        {language === 'km'
          ? 'សម្គាល់ខេត្តដែលអ្នកបានទៅទស្សនាផ្ទាល់ដោយដៃ (កម្មវិធីមិនតាមដានទីតាំង GPS របស់អ្នកដោយស្វ័យប្រវត្តិទេ)។'
          : 'Manually mark provinces and landmarks you have visited in person. Stored locally; no automatic GPS tracking.'}
      </p>

      <div className="flex gap-1">
        {(
          [
            ['all', 'All (25)', 'ទាំងអស់ (២៥)'],
            ['visited', `Visited (${visitedProvSet.size})`, `បានទៅ (${visitedProvSet.size})`],
            ['unvisited', `Not Yet (${PROVINCES.length - visitedProvSet.size})`, `មិនទាន់ទៅ (${PROVINCES.length - visitedProvSet.size})`],
          ] as const
        ).map(([id, enL, kmL]) => (
          <button
            key={id}
            type="button"
            onClick={() => setFilter(id)}
            className={cn(
              'rounded-md border px-2 py-1 text-[11px] font-medium',
              filter === id
                ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]',
            )}
          >
            {language === 'km' ? kmL : enL}
          </button>
        ))}
      </div>

      <ul className="max-h-64 divide-y divide-[var(--border-subtle)] overflow-y-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        {filteredProvinces.map((p) => {
          const isVis = visitedProvSet.has(p.id);
          return (
            <li key={p.id} className="flex items-center justify-between gap-2 px-3 py-2">
              <button
                type="button"
                onClick={() => navigate(`/province/${p.id}`)}
                className="truncate text-left font-medium hover:text-[var(--accent-forest)]"
              >
                {tText(p.name, language)}
              </button>
              <button
                type="button"
                onClick={() => toggleVisitedPlace('province', p.id)}
                className={cn(
                  'inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-semibold transition',
                  isVis
                    ? 'border-emerald-600 bg-emerald-600/15 text-emerald-700 dark:text-emerald-300'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]',
                )}
              >
                <CheckCircle2 className="h-3 w-3" />
                {isVis
                  ? language === 'km'
                    ? 'បានទៅ'
                    : 'Visited'
                  : language === 'km'
                    ? 'សម្គាល់'
                    : 'Mark'}
              </button>
            </li>
          );
        })}
      </ul>

      {visitedLandmarks.length > 0 && (
        <div className="space-y-1.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {language === 'km' ? 'ប្រាសាទ និងទីតាំងបានទៅដល់' : 'Visited Landmarks'}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {visitedLandmarks.map((v) => {
              const lm = getLandmarkById(v.id);
              if (!lm) return null;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => navigate(`/landmark/${lm.id}`)}
                  className="rounded-md border border-emerald-600/35 bg-emerald-600/10 px-2 py-1 text-[11px] font-medium"
                >
                  {tText(lm.name, language)}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function TravelJournalView() {
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const journalEntries = useAtlasStore((s) => s.journalEntries);
  const addJournalEntry = useAtlasStore((s) => s.addJournalEntry);
  const deleteJournalEntry = useAtlasStore((s) => s.deleteJournalEntry);

  const [title, setTitle] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [locationId, setLocationId] = useState('');
  const [notes, setNotes] = useState('');
  const [search, setSearch] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !notes.trim()) return;
    addJournalEntry({
      title: title.trim(),
      date,
      locationType: locationId ? 'province' : undefined,
      locationId: locationId || undefined,
      notes: notes.trim(),
    });
    setTitle('');
    setNotes('');
    setLocationId('');
  };

  const filtered = journalEntries.filter((j) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return j.title.toLowerCase().includes(q) || j.notes.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-4 text-xs">
      <form
        onSubmit={handleAdd}
        className="space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3"
      >
        <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
          <NotebookPen className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
          {language === 'km' ? 'កំណត់ហេតុដំណើរកម្សាន្តថ្មី' : 'New Travel Journal Entry'}
        </div>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={language === 'km' ? 'ចំណងជើងកំណត់ហេតុ…' : 'Entry title (e.g., Sunrise at Angkor Wat)…'}
          required
          className="h-8 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs"
        />
        <div className="grid grid-cols-2 gap-2">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="h-8 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-xs"
          />
          <select
            value={locationId}
            onChange={(e) => setLocationId(e.target.value)}
            className="h-8 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-xs"
          >
            <option value="">{language === 'km' ? 'ភ្ជាប់ខេត្ត (ស្រេចចិត្ត)' : 'Link province (optional)'}</option>
            {PROVINCES.map((p) => (
              <option key={p.id} value={p.id}>
                {tText(p.name, language)}
              </option>
            ))}
          </select>
        </div>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={language === 'km' ? 'កំណត់ត្រាផ្ទាល់ខ្លួនរបស់អ្នក…' : 'Write your observations or field notes (stored locally)…'}
          required
          className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-xs"
        />
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-forest)] py-1.5 text-xs font-medium text-[var(--accent-on-primary)] hover:bg-[var(--accent-forest-hover)]"
        >
          <Plus className="h-3.5 w-3.5" />
          {language === 'km' ? 'រក្សាទុកកំណត់ហេតុ' : 'Save Local Entry'}
        </button>
      </form>

      {journalEntries.length > 0 && (
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={language === 'km' ? 'ស្វែងរកកំណត់ហេតុ…' : 'Search journal entries…'}
            className="h-8 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] pr-2 pl-8 text-xs"
          />
        </div>
      )}

      <div className="space-y-2">
        {filtered.map((entry) => {
          const prov = entry.locationId ? getProvinceById(entry.locationId) : undefined;
          return (
            <article
              key={entry.id}
              className="space-y-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)]">{entry.title}</h3>
                  <div className="text-[10px] text-[var(--text-muted)] tabular-nums">
                    {entry.date}
                    {prov ? ` · ${tText(prov.name, language)}` : ''}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => deleteJournalEntry(entry.id)}
                  aria-label="Delete journal entry"
                  className="text-[var(--text-muted)] hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="whitespace-pre-wrap leading-relaxed text-[var(--text-secondary)]">
                {entry.notes}
              </p>
              {prov && (
                <button
                  type="button"
                  onClick={() => navigate(`/province/${prov.id}`)}
                  className="text-[11px] font-medium text-[var(--accent-forest)] hover:underline"
                >
                  {language === 'km' ? 'មើលខេត្តលើផែនទី →' : 'Open Province →'}
                </button>
              )}
            </article>
          );
        })}
        {filtered.length === 0 && (
          <p className="py-4 text-center text-[11px] text-[var(--text-muted)]">
            {language === 'km'
              ? 'មិនទាន់មានកំណត់ហេតុផ្ទាល់ខ្លួនទេ។'
              : 'No personal travel notes yet. Entries stay strictly on this device.'}
          </p>
        )}
      </div>
    </div>
  );
}

export function PersonalMarkersView() {
  const language = useAtlasStore((s) => s.language);
  const mapCenterCoords = useAtlasStore((s) => s.mapCenterCoords);
  const personalMarkers = useAtlasStore((s) => s.personalMarkers);
  const addPersonalMarker = useAtlasStore((s) => s.addPersonalMarker);
  const deletePersonalMarker = useAtlasStore((s) => s.deletePersonalMarker);
  const requestCamera = useAtlasStore((s) => s.requestCamera);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<PersonalMarker['category']>('note');
  const [notes, setNotes] = useState('');

  const handleAddAtCenter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addPersonalMarker({
      title: title.trim(),
      category,
      coordinates: [
        Number(mapCenterCoords[0].toFixed(5)),
        Number(mapCenterCoords[1].toFixed(5)),
      ],
      notes: notes.trim(),
    });
    setTitle('');
    setNotes('');
  };

  return (
    <div className="space-y-4 text-xs">
      <p className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-[11px] text-[var(--text-secondary)]">
        {language === 'km'
          ? 'ចំណុចសម្គាល់ផ្ទាល់ខ្លួនត្រូវបានរក្សាទុកក្នុងឧបករណ៍របស់អ្នក និងបង្ហាញដាច់ដោយឡែកពីទិន្នន័យភូមិសាស្ត្រផ្លូវការ។'
          : 'Personal map markers are stored locally and visually distinguished from verified geographic datasets.'}
      </p>

      <form
        onSubmit={handleAddAtCenter}
        className="space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3"
      >
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold">
            {language === 'km' ? 'ដាក់ចំណុចសម្គាល់នៅកណ្ដាលផែនទី' : 'Drop Marker at Map Center'}
          </span>
          <span className="text-[10px] text-[var(--text-muted)] tabular-nums">
            {formatCoords(mapCenterCoords)}
          </span>
        </div>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={language === 'km' ? 'ឈ្មោះចំណុចសម្គាល់…' : 'Marker title…'}
          required
          className="h-8 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as PersonalMarker['category'])}
          className="h-8 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-xs"
        >
          <option value="note">{language === 'km' ? 'កំណត់ត្រាផ្ទាល់ខ្លួន' : 'Personal Note'}</option>
          <option value="photo-spot">{language === 'km' ? 'កន្លែងថតរូប' : 'Photo Viewpoint'}</option>
          <option value="heritage">{language === 'km' ? 'បេតិកភណ្ឌ' : 'Heritage Stop'}</option>
          <option value="nature">{language === 'km' ? 'ធម្មជាតិ' : 'Nature Spot'}</option>
          <option value="other">{language === 'km' ? 'ផ្សេងៗ' : 'Other'}</option>
        </select>
        <input
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={language === 'km' ? 'កំណត់សម្គាល់ខ្លី (ស្រេចចិត្ត)…' : 'Optional note…'}
          className="h-8 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs"
        />
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-forest)] py-1.5 text-xs font-medium text-[var(--accent-on-primary)] hover:bg-[var(--accent-forest-hover)]"
        >
          <MapPin className="h-3.5 w-3.5" />
          {language === 'km' ? 'បន្ថែមចំណុចសម្គាល់' : 'Save Personal Marker'}
        </button>
      </form>

      <div className="space-y-2">
        {personalMarkers.map((m) => (
          <div
            key={m.id}
            className="flex items-start justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5"
          >
            <div className="min-w-0 flex-1">
              <div className="font-semibold text-[var(--text-primary)]">{m.title}</div>
              <div className="text-[10px] text-[var(--text-muted)] tabular-nums">
                {m.category} · {formatCoords(m.coordinates)}
              </div>
              {m.notes && <div className="mt-1 text-[11px] text-[var(--text-secondary)]">{m.notes}</div>}
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => requestCamera({ center: m.coordinates, zoom: 12.5, pitch: 35 })}
                aria-label={`Fly to ${m.title}`}
                className="flex h-7 w-7 items-center justify-center rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-bronze)]"
              >
                <Compass className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => deletePersonalMarker(m.id)}
                aria-label={`Delete ${m.title}`}
                className="flex h-7 w-7 items-center justify-center rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
        {personalMarkers.length === 0 && (
          <p className="py-3 text-center text-[11px] text-[var(--text-muted)]">
            {language === 'km'
              ? `មិនទាន់មានចំណុចសម្គាល់ផ្ទាល់ខ្លួនទេ (ទិន្នន័យផ្លូវការមាន ${LANDMARKS.length} ទីតាំង)។`
              : `No personal markers saved yet (${LANDMARKS.length} verified landmarks remain untouched).`}
          </p>
        )}
      </div>
    </div>
  );
}
