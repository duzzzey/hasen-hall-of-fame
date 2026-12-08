// Service-Worker: App startet auch bei schlechtem Netz. Immer erst online laden, sonst aus dem Speicher.
const CACHE = 'hof-v1';
const SHELL = ['./eingabe.html', './common.js', './config.js', './pwa.js', './theme.css', './wappen.svg', './wappen-hell.svg', './icon-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // Daten (Google) nie zwischenspeichern
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
