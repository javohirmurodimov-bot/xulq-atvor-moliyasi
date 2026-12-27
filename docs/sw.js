// Sahifa: avval internetdan yangi versiya, aloqa bo'lmasa saqlangan nusxa
const C = 'xam-ogzaki';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'f/ms.woff2', 'icon.png', 'manifest.webmanifest']))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; })
    .catch(() => caches.open(C).then(c => c.match(e.request, { ignoreSearch: true }).then(r => r || c.match('./')))));
});
