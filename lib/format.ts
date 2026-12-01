import type { Song } from '@/data/songs';

/** App label format required by the project brief: `BTS - [Song Title] - [Album/Single]`. */
export const songLabel = (song: Pick<Song, 'title' | 'album'>) => `BTS - ${song.title} - ${song.album}`;

/** Setlist card subtitle: `BTS - Album` with ALL-CAPS words (e.g. ARIRANG) shown in title case. */
export const setlistSubtitle = (song: Pick<Song, 'album'>) =>
  `BTS - ${song.album.replace(/\b[A-Z]{3,}\b/g, word => word[0] + word.slice(1).toLowerCase())}`;

/** Lyric-page subtitle: `BTS - ALBUM` exactly as stored in the song metadata. */
export const detailSubtitle = (song: Pick<Song, 'album'>) => `BTS - ${song.album}`;
