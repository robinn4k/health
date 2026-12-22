const CACHE_NAME = 'plan-fitness-v8';

// La base sale de dónde está publicado el propio sw.js: vale para cualquier `base`.
const BASE = new URL('./', self.location).pathname;

const PRECACHE = [
  BASE,
  `${BASE}index.html`,
].map(url => new Request(url, { cache: 'reload' }));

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

// Lo que no cambia nunca (archivos con huella en el nombre e imágenes de los
// ejercicios) sale de la caché; el resto, primero de la red.
self.addEventListener('fetch', (e) => {
  const { request } = e;

  // Solo se guardan los archivos de la app y las fuentes. Las llamadas de inicio
  // de sesión y de datos van directas a la red y no quedan en la caché.
  const { origin } = new URL(request.url);
  const isCacheable = origin === self.location.origin
    || origin === 'https://fonts.googleapis.com'
    || origin === 'https://fonts.gstatic.com';
  if (request.method !== 'GET' || !isCacheable) return;

  const { pathname } = new URL(request.url);
  if (pathname.startsWith(`${BASE}assets/`) || pathname.startsWith(`${BASE}ejercicios/`)) {
    e.respondWith(
      caches.match(request).then(cached => cached || fetch(request).then(res => {
        if (res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
        }
        return res;
      }))
    );
    return;
  }

  e.respondWith(
    // GitHub Pages deja guardar la página 10 minutos: hay que preguntar siempre
    // si hay una nueva, o la app tarda en actualizarse.
    fetch(request, origin === self.location.origin ? { cache: 'no-cache' } : undefined)
      .then(res => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
        return res;
      })
      .catch(() => caches.match(request))
  );
});
