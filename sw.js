/* Keeps Darkness Before Dawn on the device, so it opens like an app and solo play works without internet after the first visit. */
const C = 'dawn-1', LIB = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => Promise.all(['./', LIB].map(u => c.add(u).catch(() => {}))))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('dawn-') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.pathname.endsWith('/health')) return;
  const own = u.origin === location.origin, keep = own || /jsdelivr|googleapis|gstatic/.test(u.hostname); if (!keep) return;
  const save = r => { if (r && (r.ok || r.type === 'opaque')) { const k = r.clone(); caches.open(C).then(c => c.put(own && e.request.mode === 'navigate' ? './' : e.request, k)); } return r; };
  e.respondWith(own ? fetch(e.request).then(save).catch(() => caches.match(e.request.mode === 'navigate' ? './' : e.request)) : caches.match(e.request).then(r => r || fetch(e.request).then(save)));
});
