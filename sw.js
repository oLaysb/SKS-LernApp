/* SKS-Trainer Service Worker
   Cache-Name bei JEDER Veröffentlichung erhöhen (siehe README). */
const CACHE = 'sks-trainer-v1';

const ASSETS = [
  './',
  './index.html',
  './tokens.css',
  './app.css',
  './app.js',
  './data-navigation.js',
  './data-recht.js',
  './data-wetter.js',
  './data-seemannschaft1.js',
  './data-seemannschaft2.js',
  './manifest.webmanifest',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

/* Cache-first: Die App ist vollständig offline nutzbar.
   Netz nur als Fallback (und zum Nachladen unbekannter Anfragen). */
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      return (
        cached ||
        fetch(event.request).then((resp) => {
          const copy = resp.clone();
          if (resp.ok && new URL(event.request.url).origin === self.location.origin) {
            caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          }
          return resp;
        }).catch(() => cached)
      );
    })
  );
});
