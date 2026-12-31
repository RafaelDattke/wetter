// Startet die App sofort aus dem Speicher, auch ohne Internet, und holt im Hintergrund die neueste Fassung.
const NAME = 'wetter-app';
const fresh = async () => {
  const r = await fetch('./', {cache: 'no-cache'});
  if (r.ok) await (await caches.open(NAME)).put('./', r.clone());
  return r;
};
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(fresh()); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return; // nur die App selbst, nie die Wetterdaten
  e.respondWith((async () => {
    const old = await (await caches.open(NAME)).match('./'), next = fresh();
    if (!old) return next;
    e.waitUntil(next.catch(() => {}));
    return old;
  })());
});
