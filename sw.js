self.addEventListener('install', event => {
  event.waitUntil(caches.open('optimus-stack-v1').then(cache => cache.addAll(['./','./index.html','./data.json','./manifest.webmanifest','./icon.svg'])));
});
self.addEventListener('fetch', event => {
  event.respondWith(caches.match(event.request).then(response => response || fetch(event.request)));
});