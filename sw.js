// Guarda la app en el celular para que funcione sin internet.
// Cuando cambies algo en la página, subí el número de versión (v1 -> v2).
const CACHE = 'grooming-salta-v19';
const ARCHIVOS = [
  './',
  './index.html',
  './manifest.json',
  './entrenamiento.js',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './modules/lipsync-es.mjs',
  './img/escudo-policia-salta.webp',
  './leo/leo-base.webp',
  './leo/leo-brazo-relieve.png',
  './leo/leo-brazo.webp',
  './leo/leo-cara.webp',
  './leo/leo-irisL.webp',
  './leo/leo-irisR.webp',
  './leo/leo-relieve.png',
  './leo/leo3d.glb',
  './leo/leo3d.mjs'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Primero intenta internet (para tener lo último); si no hay, usa lo guardado.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(r => {
        const copia = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copia));
        return r;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
