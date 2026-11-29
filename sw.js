self.__A=["a1-b26c875f.js", "a2-ad461024.js"];
/* Ofir Karate service worker: show the saved copy instantly, refresh it in the background. ver 1795946407 */
const C = 'ofk-1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => Promise.all(['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'].concat(self.__A || []).map(p => { const u = new URL(p, location.href); return fetch(u).then(r => r.status === 200 && c.put(u.origin + u.pathname, r)).catch(() => {}); })))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || r.headers.has('range') || /\.mp3$/.test(u.pathname) || /stats\.html$/.test(u.pathname)) return;
  const key = u.origin + u.pathname;
  e.respondWith(caches.open(C).then(async c => {
    const hit = await c.match(key);
    const net = fetch(r).then(res => { if (res.status === 200) c.put(key, res.clone()); return res; }).catch(() => hit || Response.error());
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});
