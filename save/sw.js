// Haritt Save offline shell: the app's own files load from the cache, so it opens instantly from the home screen.
// API calls and media never go through the cache.
const V = 'hs-2';
const SHELL = ['./', 'app.css', 'app.js', 'sources.js', 'vendor/client-zip.js', 'f/inter.woff2', 'f/sora.woff2', 'icons/mark.png', 'icons/icon-192.png', 'icons/haritt-developers.png', 'manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/save/api/')) return;
  // network first, so a new version shows up right away; the cache covers offline starts
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(e.request.url.split('?')[0] === e.request.url ? e.request : new Request(u.pathname), c)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
});
