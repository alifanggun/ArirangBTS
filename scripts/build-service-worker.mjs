import { readdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join, relative, sep } from 'node:path';

const root = process.cwd();
const staticDirectory = join(root, '.next', 'static');
const output = join(root, 'public', 'sw.js');

// Song routes are derived from data/songs.ts so the precache can never drift from the setlist.
const songsSource = await readFile(join(root, 'data', 'songs.ts'), 'utf8');
const songIds = [...songsSource.matchAll(/^    id: "([^"]+)",$/gm)].map(match => match[1]);
if (songIds.length === 0) throw new Error('No song ids found in data/songs.ts');
const songRoutes = songIds.map(id => `/song/${id}`);

async function files(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(entry => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? files(path) : [path];
  }));
  return nested.flat();
}

const staticFiles = (await files(staticDirectory)).map(path => `/_next/static/${relative(staticDirectory, path).split(sep).join('/')}`).sort();
// Precache only the app shell and immutable build assets. Song HTML/RSC routes
// are fetched on demand so install/update does not download every page and stale
// App Router payloads are never replayed from the document cache.
const shell = ['/', '/suggest', '/manifest.json', '/icon.svg', '/icon-192.png', '/icon-512.png', '/arirang-logo.png', ...staticFiles];

// The cache name changes whenever the precache list or lyric data changes, so old caches are replaced on update.
const version = createHash('sha256').update(JSON.stringify(shell)).update(songsSource).digest('hex').slice(0, 10);
const cacheName = `bts-arirang-${version}`;

const template = await readFile(output, 'utf8');
if (!/const PRECACHE_URLS = \[[\s\S]*?\];/.test(template) || !/const CACHE_NAME = '[^']*';/.test(template)) throw new Error('sw.js template markers not found');
const generated = template
  .replace(/const CACHE_NAME = '[^']*';/, `const CACHE_NAME = '${cacheName}';`)
  .replace(/const PRECACHE_URLS = \[[\s\S]*?\];/, `const PRECACHE_URLS = ${JSON.stringify(shell, null, 2)};`);
await writeFile(output, generated);
console.log(`Service worker ${cacheName}: precache updated with ${shell.length} local URLs (song routes fetched on demand).`);
