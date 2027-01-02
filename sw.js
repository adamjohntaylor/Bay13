/* Bay13 offline cache. Serves the saved copy first, refreshes it in the background when online. */
const VERSION = 'v3.11.1';
const CACHE = 'bay13-' + VERSION;
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('bay13-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const isPage = req.mode === 'navigate' && (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'));
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = isPage ? 'index.html' : req;
    const hit = await cache.match(key, { ignoreSearch: true });
    const net = fetch(req.url, { cache: 'no-cache' })
      .then((res) => { if (res && res.ok && res.type === 'basic' && !res.redirected) cache.put(key, res.clone()); return res; })
      .catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    return (await net) || new Response('Bay13 is offline and has not been saved to this phone yet.', { status: 503, headers: { 'Content-Type': 'text/plain' } });
  })());
});

/* The app's "Check for update" button asks for a fresh copy of every file. */
self.addEventListener('message', (e) => {
  if (!e.data || e.data.type !== 'refresh') return;
  e.waitUntil((async () => {
    let version = null;
    try {
      const cache = await caches.open(CACHE);
      await Promise.all(ASSETS.map(async (u) => {
        const res = await fetch(new Request(u, { cache: 'reload' }));
        if (res && res.ok && !res.redirected) await cache.put(u, res.clone());
        if (u === 'index.html' && res && res.ok) { const m = (await res.text()).match(/var APP_VERSION='(\d+\.\d+\.\d+)'/); version = m ? m[1] : null; }
      }));
    } catch (err) { /* offline or blocked: report nothing new */ }
    if (e.ports && e.ports[0]) e.ports[0].postMessage({ version });
  })());
});
