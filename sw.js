const CACHE_NAME = 'shorts-player-shell-v18';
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
      .then((cache) =>
        Promise.all(
          APP_SHELL.map(async (url) => {
            // HTTP-Cache (z. B. max-age=600 auf GitHub Pages) beim Update immer umgehen
            const response = await fetch(url, { cache: 'reload' });
            if (!response.ok) {
              throw new Error(`SW install fetch failed: ${url} (${response.status})`);
            }
            await cache.put(url, response);
          })
        )
      )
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

  // Network-First mit Cache-Revalidierung & Cache-Fallback: Updates kommen sofort an
  event.respondWith(
    fetch(request, { cache: 'no-cache' })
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
