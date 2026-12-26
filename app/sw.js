// Opens Thriviyo even with no signal. Files with a code in their name never change, so the saved copy is used;
// the page itself is always fetched fresh first. Nothing about your money is stored here.
const BOX = 'thriviyo-app-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith('/app/')) return;
  const keep = async (r) => { if (r.ok) { const c = await caches.open(BOX); await c.put(e.request.mode === 'navigate' ? './' : e.request, r.clone()); } return r; };
  if (e.request.mode === 'navigate') return e.respondWith(fetch(e.request).then(keep).catch(() => caches.match('./')));
  if (/\/(_expo|assets)\//.test(u.pathname)) e.respondWith(caches.match(e.request).then((m) => m || fetch(e.request).then(keep)));
});
