/* Template for the service worker. `npm run build` (scripts/build-service-worker.mjs) regenerates
   CACHE_NAME and PRECACHE_URLS with the final song routes and every built local Next.js asset. */
const CACHE_NAME = 'bts-arirang-dev';
const PRECACHE_URLS = [
  "/",
  "/suggest",
  "/manifest.json",
  "/icon.svg",
  "/icon-192.png",
  "/icon-512.png",
  "/arirang-logo.png",
  "/song/hooligan",
  "/song/aliens",
  "/song/run-bts",
  "/song/they-don-t-know-bout-us",
  "/song/like-animals",
  "/song/fake-love",
  "/song/swim",
  "/song/merry-go-round",
  "/song/2-0",
  "/song/normal",
  "/song/not-today",
  "/song/mic-drop",
  "/song/fya",
  "/song/burning-up-fire",
  "/song/body-to-body",
  "/song/idol",
  "/song/come-over",
  "/song/butter",
  "/song/dynamite",
  "/song/please",
  "/song/into-the-sun"
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Cache every URL independently so one failure does not abort the rest; failures are retried at runtime.
    await Promise.all(PRECACHE_URLS.map(async url => {
      try { await cache.add(new Request(url, { cache: 'reload' })); } catch (error) { /* retried when requested online */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('bts-arirang-') && name !== CACHE_NAME).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Page navigations: cache-first (instant and reliable on a weak stadium connection), refreshed in the background.
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = (await cache.match(url.pathname, { ignoreSearch: true })) || (await cache.match(request, { ignoreSearch: true }));
      const refresh = fetch(request).then(response => {
        if (response && response.ok) cache.put(url.pathname, response.clone());
        return response;
      }).catch(() => undefined);
      if (cached) { event.waitUntil(refresh); return cached; }
      const fresh = await refresh;
      if (fresh) return fresh;
      return (await cache.match('/')) || Response.error();
    })());
    return;
  }

  // Static assets and Next.js RSC payloads: cache-first, then network (and store local assets for later).
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const fresh = await fetch(request);
      if (fresh.ok && (url.pathname.startsWith('/_next/static/') || /\.(?:css|js|png|svg|webp|json)$/.test(url.pathname))) cache.put(request, fresh.clone());
      return fresh;
    } catch (error) {
      return Response.error();
    }
  })());
});
