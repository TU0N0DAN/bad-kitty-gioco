/* il gioco sta in una dispensa del telefono. Quando cambia, cambia il nome della dispensa: la versione nuova si vede dalla volta dopo */
const D = 'badkitty-5307394700', F = ['./', 'app.json', 'icona180.png', 'icona512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(D).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('badkitty-') && n !== D).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith(caches.open(D).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request))); });
