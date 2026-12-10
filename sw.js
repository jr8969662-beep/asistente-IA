// Guarda la app en el celular para que funcione sin internet.
// Cuando cambies algo en la página, subí el número de versión (v1 -> v2).
const CACHE = 'grooming-salta-v12';
const ARCHIVOS = [
  './',
  './index.html',
  './manifest.json',
  './entrenamiento.js',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './avatars/leo.glb',
  './modules/dynamicbones.mjs',
  './modules/lipsync-es.mjs',
  './modules/playback-worklet.js',
  './modules/retargeter.mjs',
  './modules/talkinghead.mjs',
  './vendor/three/examples/jsm/libs/fflate.module.js',
  './vendor/three/examples/jsm/libs/meshopt_decoder.module.js',
  './vendor/three/examples/jsm/libs/stats.module.js',
  './vendor/three/examples/jsm/curves/NURBSCurve.js',
  './vendor/three/examples/jsm/curves/NURBSUtils.js',
  './vendor/three/examples/jsm/controls/OrbitControls.js',
  './vendor/three/examples/jsm/loaders/DRACOLoader.js',
  './vendor/three/examples/jsm/loaders/FBXLoader.js',
  './vendor/three/examples/jsm/loaders/GLTFLoader.js',
  './vendor/three/examples/jsm/environments/RoomEnvironment.js',
  './vendor/three/examples/jsm/utils/BufferGeometryUtils.js',
  './vendor/three/examples/jsm/utils/SkeletonUtils.js',
  './vendor/three/build/three.core.js',
  './vendor/three/build/three.module.js'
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
