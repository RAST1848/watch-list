// Service worker: guarda el cascarón de la app para que abra al instante
// y muestra las notificaciones push que manda el Apps Script vía Firebase.
// Los datos (API de Apps Script) siempre van a la red.
var VERSION = 'wl-v3';
var ARCHIVOS = ['./', './index.html', './config.js', './manifest.webmanifest',
  './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(ARCHIVOS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(function (r) {
      var copia = r.clone();
      caches.open(VERSION).then(function (c) { c.put(e.request, copia); });
      return r;
    }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); })
  );
});

// ---- Notificaciones push (los mensajes llegan de FCM como eventos push normales) ----
self.addEventListener('push', function (e) {
  var datos = {};
  try { datos = e.data ? e.data.json() : {}; } catch (err) { }
  var n = datos.notification || (datos.data && datos.data.notification) || {};
  var titulo = n.title || '🍿 Watch list';
  var opciones = {
    body: n.body || '',
    icon: n.icon || './icons/icon-192.png',
    badge: './icons/icon-192.png',
    tag: n.tag || 'watchlist',
    data: { url: (datos.fcmOptions && datos.fcmOptions.link) || './' }
  };
  e.waitUntil(self.registration.showNotification(titulo, opciones));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (lista) {
    for (var i = 0; i < lista.length; i++) {
      if ('focus' in lista[i]) return lista[i].focus();
    }
    return clients.openWindow(e.notification.data && e.notification.data.url ? e.notification.data.url : './');
  }));
});
