'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { songs } from '@/data/songs';
import { detailSubtitle } from '@/lib/format';

const contactHref = 'mailto:alifikaas@gmail.com?subject=BTS%20PWA%20%E2%80%93%20Lyrics%20%26%20Setlist%20Suggestion';

export default function SongPage() {
  const { id } = useParams<{ id: string }>();
  const index = songs.findIndex(song => song.id === id);
  const song = songs[index];

  if (!song) return <main className="shell"><Link href="/" className="back">‹ Back</Link><h1>Song not found</h1></main>;

  const previous = songs[(index - 1 + songs.length) % songs.length];
  const next = songs[(index + 1) % songs.length];

  return (
    <main className="shell song-page">
      <div className="page-head">
        <Link href="/" className="back">‹</Link>
        <div><strong>{song.title.toUpperCase()}</strong><small>SETLIST #{String(index + 1).padStart(2, '0')} / {songs.length}</small></div>
      </div>
      <div className="eyebrow">BTS WORLD TOUR ARIRANG · JAKARTA</div>
      <h1 className="song-heading">{song.title}</h1>
      <div className="meta">{detailSubtitle(song)}</div>

      <section className="lyric-card">
        <div className="eyebrow">LYRICS · ROMANIZED</div>
        <div className="legend">
          <span><i className="dot lyric-dot" />Lyrics</span>
          <span><i className="dot fan-dot" />Shout loudly / fanchant</span>
          <span><i className="dot together-dot" />Sing along</span>
        </div>
        {song.sections.map((section, sectionIndex) => (
          <div className="lyric-section" key={sectionIndex}>
            {section.label && <h3>{section.label}</h3>}
            {section.lines.map((line, lineIndex) => (
              <p className={`lyric-line ${line.kind === 'fanchant' ? 'fanchant' : line.kind === 'together' ? 'together' : ''}`} key={lineIndex}>{line.spans ? line.spans.map((span, spanIndex) => <span className={span.kind === 'fanchant' ? 'fc-inline' : span.kind === 'together' ? 'tg-inline' : undefined} key={spanIndex}>{span.text}</span>) : line.text}</p>
            ))}
          </div>
        ))}
        
      </section>

      <div className="bottom-nav">
        <Link href={`/song/${previous.id}`}>‹ Previous</Link>
        <span className="position" aria-label={`Song ${index + 1} of ${songs.length}`}>{index + 1}/{songs.length}</span>
        <Link href={`/song/${next.id}`}>Next ›</Link>
      </div>

      <footer className="disclaimer lyric-disclaimer">
        <h2>Disclaimer</h2>
        <p>This is an unofficial, fan-made project created for fellow ARMYs. It is not affiliated with or endorsed by BTS, BIGHIT MUSIC, or HYBE.</p>
        <p>Lyrics and fanchants are intended to be compiled from publicly available sources, including social media. All rights remain with their respective copyright owners. Accuracy is not guaranteed.</p>
        <p>For lyric corrections, missing songs, or other suggestions, please use the button below.</p>
        <a className="primary contact-button" href={contactHref}>Contact via Email</a>
        <div className="footer-note"><span className="footer-credit">Made for ARMY, by ARMY</span><span className="footer-author">-alifanggun-</span></div>
      </footer>
    </main>
  );
}
