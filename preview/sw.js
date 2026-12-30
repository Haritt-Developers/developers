// Shows an opened project preview. The files were unlocked in this browser and wait in its cache.
const PART = /^\/preview\/([a-z0-9-]+)\/site(\/.*)?$/;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), m = u.origin === location.origin && u.pathname.match(PART);
  if (m && e.request.method === 'GET') e.respondWith(find(e.request, u, m[1], m[2] || ''));
});
async function find(request, u, id, path) {
  const base = `/preview/${id}/site`, box = await caches.open('preview:' + id), get = p => box.match(base + p);
  if (!path) return Response.redirect(base + '/', 302);
  const hit = await get(path.endsWith('/') ? path + 'index.html' : decodeURIComponent(path));
  if (hit) return hit;
  if (!/\.\w+$/.test(path) && !path.endsWith('/') && await get(path + '/index.html')) return Response.redirect(base + path + '/' + u.search, 302);
  if (request.mode !== 'navigate') return new Response('', { status: 404 });
  // Nothing unlocked in this browser: ask for the code, then come back to this page.
  if (!await get('/index.html')) return Response.redirect(`/preview/${id}/?to=${encodeURIComponent(path.slice(1))}`, 302);
  const lost = await get('/404.html');
  return new Response(lost ? (await lost.text()).replace(/="\/(?!\/)/g, `="${base}/`) : 'This page is not in the preview.', { status: 404, headers: { 'content-type': 'text/html; charset=utf-8' } });
}
