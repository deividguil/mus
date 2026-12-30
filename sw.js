// La cartilla se ha mudado a apps.panosfera.com/mus: este service worker se borra solo.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll()).then(cs => cs.forEach(c => c.navigate('https://apps.panosfera.com/mus/' + new URL(c.url).search)))
));
