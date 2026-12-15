import { useEffect, useState } from 'react';
import { Download, Trash2 } from 'lucide-react';
import { resolveOfflineImageUrls } from '@/services/mediaResolver';
import { isDigitalBookOffline, removeDigitalBookOffline, saveDigitalBookOffline } from '@/services/offlineLibrary';
import { useAtlasStore } from '@/stores/useAtlasStore';

export function DigitalBookOfflineButton({ bookId, coverSrc }: { bookId: string; coverSrc?: string | null }) {
  const language = useAtlasStore((state) => state.language);
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let active = true;
    void isDigitalBookOffline(bookId).then((available) => {
      if (active) setSaved(available);
    });
    return () => { active = false; };
  }, [bookId]);

  const toggle = async () => {
    setBusy(true);
    setMessage('');
    try {
      if (saved) await removeDigitalBookOffline(bookId);
      else await saveDigitalBookOffline(bookId, coverSrc ? resolveOfflineImageUrls([coverSrc], ['detail']) : []);
      setSaved(!saved);
      setMessage(saved
        ? (language === 'km' ? 'បានលុបច្បាប់ចម្លងក្រៅបណ្ដាញ។' : 'Offline copy removed.')
        : (language === 'km' ? 'បានទាញយកជំពូកទាំងអស់សម្រាប់អានក្រៅបណ្ដាញ។' : 'All chapters are available offline.'));
    } catch (error) {
      const full = error instanceof Error && (error.name === 'QuotaExceededError' || error.message === 'Offline library is full');
      setMessage(full
        ? (language === 'km' ? 'ទំហំផ្ទុកមិនគ្រប់គ្រាន់។ សូមលុបសៀវភៅក្រៅបណ្ដាញមួយ ហើយព្យាយាមម្តងទៀត។' : 'Offline storage is full. Remove an offline book and try again.')
        : (language === 'km' ? 'រក្សាទុកក្រៅបណ្ដាញមិនបាន។ សូមពិនិត្យអ៊ីនធឺណិត រួចសាកល្បងម្ដងទៀត។' : 'Could not update offline storage. Check your connection and try again.'));
    } finally {
      setBusy(false);
    }
  };

  const Icon = saved ? Trash2 : Download;
  return (
    <div className="space-y-1">
      <button
        type="button"
        onClick={() => void toggle()}
        disabled={busy}
        aria-busy={busy}
        className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-2 py-1 text-left text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] disabled:opacity-60"
      >
        <Icon className="h-3.5 w-3.5 shrink-0" />
        {busy
          ? (language === 'km' ? 'កំពុងធ្វើបច្ចុប្បន្នភាព…' : 'Updating offline copy…')
          : saved
            ? (language === 'km' ? 'លុបច្បាប់ចម្លងក្រៅបណ្ដាញ' : 'Remove offline copy')
            : (language === 'km' ? 'ទាញយកសៀវភៅសម្រាប់អានក្រៅបណ្ដាញ' : 'Download book for offline reading')}
      </button>
      <p role="status" className={message ? 'text-xs text-[var(--text-secondary)]' : 'sr-only'}>{message}</p>
    </div>
  );
}
