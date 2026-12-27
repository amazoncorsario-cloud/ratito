// Permite abrir Ratito sin conexión. Primero busca la versión nueva y, si no hay red, usa la guardada.
const CAJA = 'ratito-1798331110641';
const BASE = ['./', 'index.html', 'icono-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CAJA).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CAJA).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); caches.open(CAJA).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
