# BTS WORLD TOUR ARIRANG PWA - changelog

## 1.1.1 - text format revision
- Setlist cards: subtitle is now `BTS - Album` (e.g. `BTS - Arirang`); number and title unchanged.
- Lyric page header: top title in capitals, `SETLIST #nn / 21`, subtitle `BTS - ALBUM`.
- Lyrics for all 21 songs re-synced from 'BTS LYRICS & FANCHANT GUIDE.pdf' (sole source): text, romanization, section/member labels, repetitions and order. Blue/red cues follow the PDF's [BIRU]/[MERAH] tags, including partial-line cues (new optional `spans` field + `.fc-inline` / `.tg-inline` styles; empty section labels are not rendered).
- Not changed from the PDF text: stray artifacts and typos are kept as-is (see hand-off notes). Repeated song-title lines at the start of songs 3-15 were not carried over, and one header merged with a lyric line (Normal) was split.

## 1.1.0 - final 21-song setlist
- Setlist reduced from 22 to 21 songs and order aligned with the master reference. 'One More Night' is archived (not deleted) in `data/archive/`.
- Album/single metadata added per song; placeholder year (2026) removed. Labels shown as `BTS - Title - Album/Single`.
- Lyric sections, lines, labels and blue/red cue kinds are unchanged (verified line-by-line against the PDF).
- Fixed: song numbers on the home list followed list position instead of setlist number when searching/sorting A-Z.
- Fixed: hard-coded '22 songs' copy; now derived from data.
- Service worker: precache and cache version derived from data/build; navigations are cache-first for weak stadium networks; stale caches are removed on update.
- Added offline-ready indicator on the home page and a position counter (n/21) in the lyric navigation.
- Added `npm run typecheck` and `npm run validate`.

## 1.0.0 - offline revision

## What changed

- Kept the existing 22-song setlist order and lyric content source.
- Applied the approved cue meaning consistently: blue is `fanchant` / shout loudly, red is `together` / sing along, and regular lyrics remain uncolored.
- Reworded the lyric-page legend to match those approved terms.
- Removed the Google Fonts request so the interface has no external runtime dependency.
- Added 192 px and 512 px PNG application icons, expanded metadata, and updated the web manifest for installability.
- Rebuilt the service worker during `npm run build`. It precaches the app shell, manifest, icons, all 22 lyric routes, and every built local Next.js script and stylesheet. It also caches later local asset requests and falls back to the cached home page for offline navigations.

## Validation

- `npm run build` completed successfully.
- The generated service worker contains 48 precache URLs, including 22 song routes.
- All 22 lyric routes returned HTTP 200 from the production server.
- Service worker syntax and manifest/icon presence were checked.

## Offline note

Open the deployed app once while connected so the browser can install the service worker and cache its app shell. After that, the included pages and local assets are available offline. A browser cannot install or update a service worker from `file://`; serve or deploy the project over HTTPS (or `localhost` for local testing).
