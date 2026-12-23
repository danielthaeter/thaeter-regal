/* THAETER moments – Service Worker: App auch im Funkloch öffnen + Mitteilungen */
const C = 'thaeter-app-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const k = res.clone(); caches.open(C).then(c => c.put(r, k)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: true }).then(h => h || caches.match('./index.html', { ignoreSearch: true }))));
});
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch { d = { titel: e.data ? e.data.text() : 'THAETER shopping' }; }
  e.waitUntil(self.registration.showNotification(d.titel || 'THAETER shopping', { body: d.text || '', icon: 'icon-192.png', badge: 'icon-192.png', tag: 'shopping', data: { url: './#shopping' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => {
    const w = l.find(c => c.url.includes(self.registration.scope)); if (w) { w.focus(); w.navigate && w.navigate('./#shopping'); return; }
    return self.clients.openWindow('./#shopping');
  }));
});
