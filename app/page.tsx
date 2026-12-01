'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { songs } from '@/data/songs';
import { setlistSubtitle } from '@/lib/format';
import OfflineStatus from './OfflineStatus';

export default function Home() {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'setlist' | 'az'>('setlist');
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = songs.filter(song =>
      song.title.toLowerCase().includes(q) ||
      song.album.toLowerCase().includes(q)
    );
    return [...filtered].sort((a, b) =>
      sort === 'az' ? a.title.localeCompare(b.title) : songs.indexOf(a) - songs.indexOf(b)
    );
  }, [query, sort]);

  return (
    <main className="shell">
      <div className="topline"><span>FAN-MADE CONCERT COMPANION</span><img className="arirang-logo" src="/arirang-logo.png" alt="ARIRANG" /></div>
      <div className="brand">BTS WORLD TOUR <span>ARIRANG</span></div>
      <p className="subtitle">Sing along. Every moment.</p>

      <section className="hero">
        <div className="eyebrow">JAKARTA · DECEMBER 2026</div>
        <h1>Your concert, your lyrics companion.</h1>
        <p>A fan-made concert companion featuring {songs.length} songs from the final setlist, with romanized lyrics and fan chants.</p>
        <div className="event-details">
          <div><span>VENUE</span><strong>Gelora Bung Karno Stadium, Jakarta</strong></div>
          <div><span>DATES</span><strong>26–27 &amp; 29 December 2026</strong></div>
        </div>
        <div className="stats">
          <span className="pill">🎤 {songs.length} songs in setlist</span>
          <span className="pill">Romanized lyrics</span>
          <OfflineStatus />
        </div>
      </section>

      <section className="intro-copy">
        <p>All Korean lyrics are presented in romanized form using Latin letters, so you can sing along without needing to read Hangul.</p>
        <p>Browse the setlist, choose a song, and use the <strong>Previous</strong> and <strong>Next</strong> buttons to move between lyrics.</p>
      </section>

      <input className="search" placeholder="⌕ Search songs..." value={query} onChange={e => setQuery(e.target.value)} />
      <div className="toolbar">
        <select className="select" value={sort} onChange={e => setSort(e.target.value as 'setlist' | 'az')}>
          <option value="setlist">Order: Setlist</option>
          <option value="az">Order: A–Z</option>
        </select>
        <Link className="secondary" href="/suggest">＋ Suggest</Link>
      </div>

      <div className="section-title">{list.length} SONGS · {sort === 'az' ? 'ALPHABETICAL' : 'SETLIST ORDER'}</div>
      <div className="song-list">
        {list.map(song => (
          <Link className="song-card" href={`/song/${song.id}`} key={song.id}>
            <div className="number">{String(songs.indexOf(song) + 1).padStart(2, '0')}</div>
            <div><div className="song-title">{song.title}</div><div className="meta">{setlistSubtitle(song)}</div></div>
            <span className="arrow">›</span>
          </Link>
        ))}
        {!list.length && <p className="hint">No songs found.</p>}
      </div>

      <footer className="disclaimer">
        <h2>Disclaimer</h2>
        <p>This is an unofficial, fan-made project created for fellow ARMYs. It is not affiliated with or endorsed by BTS, BIGHIT MUSIC, or HYBE.</p>
        <p>Lyrics and fanchants are intended to be compiled from publicly available sources, including social media. All rights remain with their respective copyright owners. Accuracy is not guaranteed.</p>
        <p>For lyric corrections, missing songs, or other suggestions, please use the contact button below.</p>
        <a className="primary contact-button" href="mailto:alifikaas@gmail.com?subject=BTS%20PWA%20%E2%80%93%20Lyrics%20%26%20Setlist%20Suggestion">Contact via Email</a>
        <div className="footer-note"><span className="footer-credit">Made for ARMY, by ARMY</span><span className="footer-author">-alifanggun-</span></div>
      </footer>
    </main>
  );
}
