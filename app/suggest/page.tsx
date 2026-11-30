'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

export default function Suggest() {
  const [type, setType] = useState<'fix' | 'add'>('fix');
  const [song, setSong] = useState('');
  const [album, setAlbum] = useState('');
  const [lyrics, setLyrics] = useState('');
  const [notes, setNotes] = useState('');

  const subject = type === 'fix' ? 'BTS PWA – Lyrics Correction' : 'BTS PWA – Add Song Suggestion';
  const body = useMemo(() => type === 'fix'
    ? `Song: ${song}\nCorrected romanized lyrics / fanchant:\n${lyrics}\nNotes / source: ${notes}`
    : `Song title: ${song}\nAlbum / release: ${album}\nRomanized lyrics / fanchant (if available):\n${lyrics}\nNotes / source: ${notes}`,
    [type, song, album, lyrics, notes]);
  const mailto = `mailto:alifikaas@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <main className="shell">
      <div className="page-head"><Link href="/" className="back">‹</Link><div><strong>Suggest an update</strong><small>Help improve the song catalogue</small></div></div>
      <p className="intro-copy">Found something to correct or a song missing from the setlist? Send a suggestion for review.</p>
      <div className="filters">
        <button className={`chip ${type === 'fix' ? 'active' : ''}`} onClick={() => setType('fix')}>Fix lyrics</button>
        <button className={`chip ${type === 'add' ? 'active' : ''}`} onClick={() => setType('add')}>＋ Add song</button>
      </div>
      <form className="form" onSubmit={e => e.preventDefault()}>
        <label>Song title *<input required value={song} onChange={e => setSong(e.target.value)} placeholder="Enter song title" /></label>
        {type === 'add' && <label>Album / release (optional)<input value={album} onChange={e => setAlbum(e.target.value)} placeholder="Album or release name" /></label>}
        <label>{type === 'fix' ? 'Corrected romanized lyrics / fanchant' : 'Romanized lyrics / fanchant (optional)'}<textarea value={lyrics} onChange={e => setLyrics(e.target.value)} placeholder="Add your correction or suggestion..." /></label>
        <label>Notes / source (optional)<input value={notes} onChange={e => setNotes(e.target.value)} placeholder="Reference or explanation" /></label>
        <p className="hint">Your email app will open with the suggestion prepared. Nothing is submitted automatically.</p>
        <a className="primary contact-button" href={mailto}>Send Suggestion via Email</a>
      </form>
    </main>
  );
}
