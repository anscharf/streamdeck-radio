// Service Worker für StreamDeck Radio PWA
const CACHE_NAME = 'streamdeck-radio-v1';
const ASSETS = [
  './index.html',
  './manifest.json'
];

// Installation: Statische Assets cachen
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Aktivierung: Alte Caches bereinigen
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: Network-first für HTML, Cache-first für Assets
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Audio-Streams nicht cachen
  if (url.pathname.includes('stream') || url.pathname.endsWith('.mp3') || url.pathname.endsWith('.aac')) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
