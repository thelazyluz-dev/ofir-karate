self.__A=["a1-9c5675eb.js", "a2-671082f4.js"];
/* Ofir Karate service worker. ver 1795967969
   page + everything else: network first (no-cache, so updates reach everyone right away), saved copy only when offline.
   image files a1-/a2-<hash>.js never change (new name each build): saved copy first. */
const C = 'ofk-2';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => Promise.all(['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'].concat(self.__A || []).map(p => { const u = new URL(p, location.href); return fetch(u, { cache: 'no-cache' }).then(r => r.status === 200 && c.put(u.origin + u.pathname, r)).catch(() => {}); })))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ofk-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || r.headers.has('range') || /\.mp3$/.test(u.pathname) || /stats\.html$/.test(u.pathname)) return;
  const key = u.origin + u.pathname;
  if (/\/a[12]-[0-9a-f]+\.js$/.test(u.pathname)) {
    e.respondWith(caches.open(C).then(async c => (await c.match(key)) || fetch(r).then(res => { if (res.status === 200) c.put(key, res.clone()); return res; })));
    return;
  }
  e.respondWith(caches.open(C).then(c => fetch(u.href, { cache: 'no-cache', credentials: 'same-origin' })
    .then(res => { if (res.status === 200) c.put(key, res.clone()); return res; })
    .catch(async () => (await c.match(key)) || Response.error())));
});
