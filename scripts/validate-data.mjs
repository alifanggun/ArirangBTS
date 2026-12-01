// Lightweight sanity check for the setlist: `node scripts/validate-data.mjs`
import { readFile } from 'node:fs/promises';
const src = await readFile(new URL('../data/songs.ts', import.meta.url), 'utf8');
const ids = [...src.matchAll(/^    id: "([^"]+)",$/gm)].map(m => m[1]);
const expected = ['hooligan','aliens','run-bts','they-don-t-know-bout-us','like-animals','fake-love','swim','merry-go-round','2-0','normal','not-today','mic-drop','fya','burning-up-fire','body-to-body','idol','come-over','butter','dynamite','please','into-the-sun'];
const ok = ids.length === 21 && ids.every((id, i) => id === expected[i]);
console.log(ok ? `OK: ${ids.length} songs in final setlist order.` : `MISMATCH: got ${ids.join(', ')}`);
process.exit(ok ? 0 : 1);
