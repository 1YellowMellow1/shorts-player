const CACHE_NAME = 'shorts-player-shell-v16';
const APP_SHELL = [
  './',
  './index.html',
  './css/styles.css',
  './css/game.css',
  './js/app.js',
  './js/clips.js',
  './js/logic.js',
  './js/game.js',
  './js/game-logic.js',
  './js/game-sound.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // Externe Requests (YouTube, youtube-nocookie, ytimg, googlevideo usw.) niemals abfangen oder cachen!
  if (url.origin !== self.location.origin) {
    return;
  }

  // Network-First mit Cache-Fallback: Updates kommen sofort beim ersten Reload an
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(() =>
        caches.match(request).then((hit) => {
          if (hit) return hit;
          if (request.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return undefined;
        })
      )
  );
});
