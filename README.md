# BTS WORLD TOUR ARIRANG PWA

Fan-made, offline-friendly concert lyrics and fan chant companion for the final 21-song setlist.

- Stack: Next.js 15 (App Router), React 19, TypeScript.
- Song label format: `BTS - [Song Title] - [Album/Single]`. Release years are intentionally not shown until verified.
- Cue colors: **blue** = fan chant / shout loudly, **red** = sing along, no color = normal lyric.

## Requirements
- Node.js 18.18+ (Node 20 or 22 recommended) and npm.

## Install
```bash
npm install
```

## Run locally (development)
```bash
npm run dev
```
Open http://localhost:3000. The service worker is only meaningful in a production build.

## Build and run production locally (needed to test offline)
```bash
npm run build     # next build, then regenerates public/sw.js (precache + cache version)
npm start         # serves on http://localhost:3000
```
Open the app once while online, wait for the "Offline ready" pill on the home page, then switch the browser to offline / airplane mode and reload.

## Deployment
The app needs a Node host that runs `next start` (Vercel, Netlify, Render, a VPS, etc.). It must be served over **HTTPS** (or `localhost`) for the service worker to install.
- Vercel / Netlify: import the repo, build command `npm run build`, no extra configuration.
- Any Node host: `npm install && npm run build && npm start`.
Always deploy with `npm run build` (not bare `next build`), otherwise `public/sw.js` keeps the development template and will not precache the built assets.

## Checks
```bash
npm run typecheck   # TypeScript
npm run validate    # confirms 21 songs in final setlist order
```

## Data rules
`data/songs.ts` is the curated source of truth (synced from `BTS LYRICS & FANCHANT GUIDE.pdf`; partial-line colors use the optional `spans` field). Do not edit lyric text, spelling, romanization, section labels, line order or cue colors without explicit instruction. `data/archive/one-more-night.ts` holds a song that is not in the final setlist (kept, not exported).
To add or reorder songs, edit `data/songs.ts` only; routes, search and the service worker precache follow automatically.

## Offline behavior
`npm run build` generates `public/sw.js` with every song route (read from `data/songs.ts`) and all built local assets. Page navigations are served cache-first and refreshed in the background; the cache name changes with each build so old caches are removed on update. Lyrics live in the bundled JavaScript, so they persist across refresh and restart.

## Test summary (v1.1.0)
Passed: TypeScript typecheck; setlist validation (21 songs, correct order); line-by-line comparison of lyrics, section labels and cue colors against the master PDF; service worker generation (idempotent); simulated offline navigation for all routes.
Not run in the authoring sandbox (no network): `npm install`, `next build`, browser/mobile rendering. Run the build steps above on your machine to confirm.

## Disclaimer
Unofficial fan-made project, not affiliated with BTS, BIGHIT MUSIC, or HYBE. Lyrics are compiled from user-supplied sources; accuracy is not guaranteed. See CHANGELOG.md for change history.
