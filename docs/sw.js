// Sahifa: avval internetdan yangi versiya, aloqa bo'lmasa saqlangan nusxa.
// Audio (a/...mp3): fayl nomi matnga bog'liq, shuning uchun bir marta eshitilgani telefondan olinadi
const C = 'xam-ogzaki', A = 'xam-ogzaki-audio';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'f/ms.woff2', 'icon.png', 'manifest.webmanifest']))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  if (/\/a\/[^?]+\.mp3$/.test(e.request.url)) {
    e.respondWith(caches.open(A).then(c => c.match(e.request).then(r => r || fetch(e.request).then(n => {
      if (n.status === 200) c.put(e.request, n.clone()).catch(() => { }); return n; }))));
    return;
  }
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; })
    .catch(() => caches.open(C).then(c => c.match(e.request, { ignoreSearch: true }).then(r => r || c.match('./')))));
});
