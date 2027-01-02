const CACHE_NAME = 'shorts-player-shell-v38';
const APP_SHELL = [
  './',
  './index.html',
  './css/styles.css',
  './css/game.css',
  './css/bell.css',
  './css/carwash.css',
  './css/album.css',
  './js/app.js',
  './js/clips.js',
  './js/logic.js',
  './js/game.js',
  './js/game-logic.js',
  './js/game-sound.js',
  './js/bell.js',
  './js/bell-logic.js',
  './js/bell-sound.js',
  './js/bell-weather.js',
  './js/bell-art.js',
  './js/bell-festive.js',
  './js/carwash.js',
  './js/carwash-art.js',
  './js/carwash-fx.js',
  './js/carwash-logic.js',
  './js/carwash-sound.js',
  './js/kaboomeow.js',
  './js/album.js',
  './js/album-logic.js',
  './js/album-store.js',
  './js/diagnostics.js',
  './games/kaboomeow/files.json',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(async (cache) => {
        // HTTP-Cache (z. B. max-age=600 auf GitHub Pages) beim Update immer umgehen
        const fetchAndCache = async (url) => {
          const response = await fetch(url, { cache: 'reload' });
          if (!response.ok) {
            throw new Error(`SW install fetch failed: ${url} (${response.status})`);
          }
          await cache.put(url, response);
          return response;
        };

        await Promise.all(APP_SHELL.map((url) => fetchAndCache(url)));

        // Kaboomeow-Assets dynamisch aus files.json vorab cachen
        const manifestRes = await cache.match('./games/kaboomeow/files.json');
        if (manifestRes) {
          const gameFiles = await manifestRes.json();
          if (Array.isArray(gameFiles)) {
            await Promise.all(gameFiles.map((url) => fetchAndCache(url)));
          }
        }
      })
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
        caches
          .match(request)
          .then((hit) => hit || caches.match(request, { ignoreSearch: true }))
          .then((hit) => {
            if (hit) return hit;
            if (request.mode === 'navigate') {
              return caches.match('./index.html');
            }
            return undefined;
          })
      )
  );
});
