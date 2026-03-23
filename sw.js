// sw.js
const CACHE_NAME = 'biorhythms-cache-v1';

const urlsToCache = [
  '/biorhythms/',
  '/biorhythms/index.html',
  '/biorhythms/icon-192.png',
  '/biorhythms/icon-512.png'
];
// Событие install срабатывает при первой установке Service Worker.
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
});
// Событие fetch перехватывает все сетевые запросы, которые делает приложение.
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});