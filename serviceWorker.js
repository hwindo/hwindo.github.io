const logName = '[serviceWorker] ';
const CACHE_NAME = 'windo-cache-V7';
const urlsToCache = [
    '/',
    '/index.html',
    '/projects.html',
    '/about/index.html',
    '/blog/index.html',
    '/playground/index.html',
    '/assets/img/windo-mountain-hero.webp',
    '/assets/img/windo-mountain-hero-small.webp',
    '/assets/js/app.js',
    '/manifest.json',
    '/assets/icons/android-icon-144x144.png',
    '/css/styles.css'
];

self.addEventListener('install', function (event) {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function (cache) { return cache.addAll(urlsToCache); })
            .then(function () { return self.skipWaiting(); })
    );
});

self.addEventListener('activate', function (event) {
    event.waitUntil(
        caches.keys().then(function (cacheNames) {
            return Promise.all(
                cacheNames
                    .filter(function (cacheName) { return cacheName !== CACHE_NAME; })
                    .map(function (cacheName) { return caches.delete(cacheName); })
            );
        }).then(function () { return self.clients.claim(); })
    );
});

self.addEventListener('fetch', function (event) {
    if (event.request.mode === 'navigate') {
        event.respondWith(
            fetch(event.request)
                .then(function (response) {
                    const responseToCache = response.clone();
                    caches.open(CACHE_NAME).then(function (cache) { cache.put(event.request, responseToCache); });
                    return response;
                })
                .catch(function () { return caches.match(event.request); })
        );
        return;
    }

    event.respondWith(
        caches.match(event.request)
            .then(function (response) {
                if (response) {
                    // console.log(logName, 'load from cache', response.url);
                    return response;
                }
                // console.log(logName, 'fetch network', event.request.url);
                const fetchRequest = event.request.clone();

                return fetch(fetchRequest).then(function(response) {
                    if (!response || response.status !== 200 || response.type !== 'basic') {
                        return response;
                    }

                    const responseToCache = response.clone();
                    caches.open(CACHE_NAME)
                        .then(function(cache) {
                            cache.put(event.request, responseToCache);
                        });
                    return response;
                })
            })
    );
});
