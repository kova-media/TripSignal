/* TripSignal service worker (Dec 15, 2026).
   App-shell precache + offline fallback + web push.
   Never caches /api, auth, admin, account or profile responses. */
const VERSION = 'tripsignal-v3';
const SHELL_CACHE = `${VERSION}-shell`;
const STATIC_CACHE = `${VERSION}-static`;
const PRECACHE = ['/', '/offline', '/icon-192.png', '/icon-512.png', '/apple-touch-icon.png', '/manifest.webmanifest', '/admin-manifest-v2.webmanifest', '/admin-icon-192.png', '/admin-icon-512.png', '/admin-apple-touch-icon.png'];
const NEVER_CACHE = ['/api/', '/admin', '/account', '/profile', '/signin', '/signup', '/reset'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => !key.startsWith(VERSION)).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (NEVER_CACHE.some((prefix) => url.pathname === prefix || url.pathname.startsWith(prefix))) {
    // Network-only: private admin/account data is never cached. Offline
    // navigations (e.g. installed admin app) get the offline page.
    if (request.mode === 'navigate') {
      event.respondWith(fetch(request).catch(() => caches.match('/offline')));
    }
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok && url.pathname === '/') {
            const copy = response.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put('/', copy)).catch(() => undefined);
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          return cached || caches.match('/offline');
        }),
    );
    return;
  }

  const isStatic = url.pathname.startsWith('/_next/static/')
    || /\.(?:png|jpg|jpeg|webp|svg|ico|woff2?|css|js)$/.test(url.pathname);
  if (!isStatic) return;
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(request, copy)).catch(() => undefined);
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});

self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch { data = { body: event.data ? event.data.text() : '' }; }
  const title = data.title || 'TripSignal fare alert';
  const options = {
    body: data.body || 'A fare dropped under your target.',
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    tag: data.tag || 'tripsignal-fare',
    data: { url: data.url || '/deals' },
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || '/deals';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) {
          client.navigate(target).catch(() => undefined);
          return client.focus();
        }
      }
      return self.clients.openWindow(target);
    }),
  );
});
