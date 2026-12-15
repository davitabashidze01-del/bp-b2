// App shell is cached at install; libraries are cached the first time they are used.
const C = 'reader-v2';
const SHELL = ['./', 'index.html', 'app.css?v=2', 'app.js?v=2', 'import.js?v=2', 'tts-worker.js?v=2', 'manifest.json', 'icon-192.png', 'icon-512.png'];
const LIBS = 'reader-libs-v1';
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('reader-') && x !== C && x !== LIBS && x !== 'reader-voices-v1').map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.includes('/vendor/')) {
    // big libraries: cache first, they never change for a given path
    e.respondWith(caches.open(LIBS).then(async (c) => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const res = await fetch(e.request);
      if (res.ok) c.put(e.request, res.clone());
      return res;
    }));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: e.request.mode === 'navigate' }).then((hit) => {
    const net = fetch(e.request).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(C).then((c) => c.put(e.request, copy)); }
      return res;
    }).catch(() => hit || caches.match('index.html'));
    return hit || net;
  }));
});
