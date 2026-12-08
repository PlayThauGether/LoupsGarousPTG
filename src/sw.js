// Service worker : l'app fonctionne hors ligne. Il ne met en cache que les fichiers du site lui-même.
const CACHE_NAME = 'loups-garous-@@VERSION@@';
const BASE = '/LoupsGarousPTG/';

const ASSETS = [
  '', 'index.html', 'app.js', 'theme.js', 'pwa.js', 'manifest.json',
  'vendor/react.production.min.js', 'vendor/react-dom.production.min.js',
  'fonts/fonts.css',
  'fonts/outfit-latin-400-normal.woff2', 'fonts/outfit-latin-500-normal.woff2',
  'fonts/outfit-latin-600-normal.woff2', 'fonts/outfit-latin-700-normal.woff2',
  'icon-192.png', 'icon-512.png', 'icon-180.png', 'icon-152.png', 'icon-120.png', 'icon-76.png',
  'icon-maskable-192.png', 'icon-maskable-512.png',
  'favicon-32.png', 'favicon-16.png', 'favicon.ico'
].map(f => BASE + f);

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      for (const url of ASSETS) {
        try {
          const res = await fetch(url, { cache: 'reload' });
          if (res.ok) await cache.put(url, res);
        } catch (e) { console.warn('[SW] skip:', url); }
      }
    }).then(() => self.skipWaiting())
  );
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
