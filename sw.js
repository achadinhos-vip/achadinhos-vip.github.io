const V78_CACHE = 'achadinhos-v78';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  if (u.pathname.endsWith('ofertas.json') || u.pathname.endsWith('ofertas-inicio.json')) {
    e.respondWith(fetch(e.request).then(r => {
      const c = r.clone();
      caches.open(V78_CACHE).then(cache => cache.put(e.request, c));
      return r;
    }).catch(() => caches.match(e.request)));
  }
});
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) {}
  const title = d.title || 'Clube Achadinhos VIP';
  const opts = {
    body: d.body || 'Um produto do seu alerta baixou de preço!',
    icon: 'logo.png',
    badge: 'logo.png',
    data: { url: d.url || './' }
  };
  e.waitUntil(self.registration.showNotification(title, opts));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(clients.openWindow(url));
});
