const CACHE_NAME = 'plan-fitness-v5';

// La base sale de dónde está publicado el propio sw.js: vale para cualquier `base`.
const BASE = new URL('./', self.location).pathname;

const PRECACHE = [
  BASE,
  `${BASE}index.html`,
];

// Install: cache shell, skip waiting immediately
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

// Activate: clear ALL old caches and take control immediately
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// Fetch: network-first for everything
self.addEventListener('fetch', (e) => {
  const { request } = e;

  // Solo se guardan los archivos de la app y las fuentes. Las llamadas de inicio
  // de sesión y de datos van directas a la red y no quedan en la caché.
  const { origin } = new URL(request.url);
  const isCacheable = origin === self.location.origin
    || origin === 'https://fonts.googleapis.com'
    || origin === 'https://fonts.gstatic.com';
  if (request.method !== 'GET' || !isCacheable) return;

  e.respondWith(
    fetch(request)
      .then(res => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
        return res;
      })
      .catch(() => caches.match(request))
  );
});
