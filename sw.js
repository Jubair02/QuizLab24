// Give our cache a unique name
const CACHE_NAME = 'js-quiz-lab-v1';

// List all the files the app needs to work offline
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './questions.js',
  './script.js'
];

// 1. Install Event: Cache the application "shell"
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Cache opened');
        return cache.addAll(ASSETS_TO_CACHE);
      })
  );
});

// 2. Fetch Event: Serve from Cache first, fall back to network
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((cachedResponse) => {
        // If the file is in the cache, return it. Otherwise, fetch from network.
        return cachedResponse || fetch(event.request);
      })
  );
});

// 3. Activate Event: Clean up old caches when the app updates
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});