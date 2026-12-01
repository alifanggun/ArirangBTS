'use client';

import { useEffect, useState } from 'react';
import { songs } from '@/data/songs';

type Status = 'checking' | 'ready' | 'partial' | 'none' | 'unsupported';

/** Shows whether every lyric page has been saved by the service worker for offline use. */
export default function OfflineStatus() {
  const [status, setStatus] = useState<Status>('checking');
  const [saved, setSaved] = useState(0);

  useEffect(() => {
    let cancelled = false;
    async function check() {
      if (typeof caches === 'undefined' || !('serviceWorker' in navigator)) { if (!cancelled) setStatus('unsupported'); return; }
      try {
        const names = (await caches.keys()).filter(name => name.startsWith('bts-arirang-'));
        let best = 0;
        for (const name of names) {
          const cache = await caches.open(name);
          let count = 0;
          for (const song of songs) if (await cache.match(`/song/${song.id}`)) count += 1;
          best = Math.max(best, count);
        }
        if (cancelled) return;
        setSaved(best);
        setStatus(best === songs.length ? 'ready' : best > 0 ? 'partial' : 'none');
      } catch { if (!cancelled) setStatus('unsupported'); }
    }
    check();
    const timer = window.setInterval(check, 4000);
    const stop = window.setTimeout(() => window.clearInterval(timer), 60000);
    return () => { cancelled = true; window.clearInterval(timer); window.clearTimeout(stop); };
  }, []);

  if (status === 'checking' || status === 'unsupported') return null;
  const text = status === 'ready'
    ? `✓ Offline ready · all ${songs.length} lyric pages saved`
    : `Saving for offline… ${saved}/${songs.length} lyric pages. Keep the app open while connected.`;
  return <span className="pill offline-pill" role="status">{text}</span>;
}
