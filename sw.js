const APP_VERSION = 'ghp-offline-2025-08-19';
const PRECACHE = 'precache-' + APP_VERSION;
const PRECACHE_URLS = [
  './index.html',
  './404.html',
  './public/manifest.webmanifest',
  './public/sw.js',
  './public/icons/icon-192.png',
  './public/icons/icon-512.png',
  './public/vendor/docx.umd.js',
  './public/vendor/onnxruntime-web.stub.js',
  './public/pricing_defects_detailed.csv'
];
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(PRECACHE);
    try { await cache.addAll(PRECACHE_URLS); } catch(e){}
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => (!k.includes('2025-08-19') && k.startsWith('precache-')) ? caches.delete(k) : null));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try { return await fetch('./index.html', { cache:'no-cache' }); }
      catch { const c = await caches.open(PRECACHE); return (await c.match('./index.html')) || new Response('Offline', {status:503}); }
    })());
    return;
  }
  event.respondWith((async () => {
    const c = await caches.open(PRECACHE);
    const m = await c.match(req);
    if (m) return m;
    try {
      const resp = await fetch(req);
      try { await c.put(req, resp.clone()); } catch(e){}
      return resp;
    } catch(e) {
      return m || Response.error();
    }
  })());
});
self.addEventListener('message', (e)=>{ if (e.data?.type==='SKIP_WAITING') self.skipWaiting(); });
