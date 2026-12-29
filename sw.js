// Service worker : l'app fonctionne hors ligne. Il ne met en cache que les fichiers du site lui-même.
const CACHE_NAME = 'loups-garous-v49';
const BASE = '/LoupsGarousPTG/';

// Liste générée automatiquement à la construction : tous les fichiers du site
const ASSETS = [
  '',
  'app.js',
  'favicon-16.png',
  'favicon-32.png',
  'favicon.ico',
  'fonts/arcade.css',
  'fonts/fonts.css',
  'fonts/outfit-latin-400-normal.woff2',
  'fonts/outfit-latin-500-normal.woff2',
  'fonts/outfit-latin-600-normal.woff2',
  'fonts/outfit-latin-700-normal.woff2',
  'fonts/outfit-latin-ext-400-normal.woff2',
  'fonts/outfit-latin-ext-500-normal.woff2',
  'fonts/outfit-latin-ext-600-normal.woff2',
  'fonts/outfit-latin-ext-700-normal.woff2',
  'fonts/silkscreen-latin-400-normal.woff2',
  'fonts/silkscreen-latin-700-normal.woff2',
  'fonts/silkscreen-latin-ext-400-normal.woff2',
  'fonts/silkscreen-latin-ext-700-normal.woff2',
  'fonts/vt323-latin-400-normal.woff2',
  'fonts/vt323-latin-ext-400-normal.woff2',
  'icon-120.png',
  'icon-144.png',
  'icon-152.png',
  'icon-180.png',
  'icon-192.png',
  'icon-48.png',
  'icon-512.png',
  'icon-76.png',
  'icon-96.png',
  'icon-maskable-192.png',
  'icon-maskable-512.png',
  'index.html',
  'manifest.json',
  'pwa.js',
  'splash.js',
  'theme.js',
  'vendor/react-dom.production.min.js',
  'vendor/react.production.min.js'
].map(f => BASE + f);

const READY = BASE + '__offline_ready__';
// Met en cache tous les fichiers manquants ; quand tout y est, pose le repère « prêt hors ligne »
async function fill() {
  const cache = await caches.open(CACHE_NAME);
  let allOk = true;
  for (const url of ASSETS) {
    if (await cache.match(url)) continue;
    try {
      const res = await fetch(url, { cache: 'reload' });
      if (res.ok) await cache.put(url, res); else allOk = false;
    } catch (e) { allOk = false; }
  }
  if (allOk) await cache.put(READY, new Response('1'));
  return allOk;
}

self.addEventListener('install', event => {
  event.waitUntil(fill().then(() => self.skipWaiting()));
});

// La page peut demander de compléter le cache (si l'installation a été coupée par le réseau)
self.addEventListener('message', event => {
  if (event.data === 'fill') event.waitUntil(fill());
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return; // rien d'extérieur
  event.respondWith(
    caches.open(CACHE_NAME).then(cache =>
      cache.match(req, { ignoreSearch: true }).then(cached => {
        const fresh = fetch(req)
          .then(res => { if (res.ok && res.type === 'basic') cache.put(req, res.clone()); return res; })
          .catch(() => cached || cache.match(BASE + 'index.html'));
        return cached || fresh;
      })
    )
  );
});
