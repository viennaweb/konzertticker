// Konzertticker Service Worker: App-Dateien beim Installieren cachen, danach auch offline nutzbar.
// Nach einer Änderung an Gestaltung oder Logik VERSION erhöhen, damit alte Caches verschwinden.
const VERSION = 'konzertticker-v4';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './css/style.css', './css/fonts.css', './js/app.js', './js/daten.js',
  './fonts/anton-latin.woff2', './fonts/anton-latin-ext.woff2',
  './fonts/worksans-latin.woff2', './fonts/worksans-latin-ext.woff2',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'
];
// Diese Dateien immer zuerst aus dem Netz holen, damit neue Termine sofort ankommen.
const FRESH = ['/', '/index.html', '/js/daten.js', '/js/app.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Fremde Adressen (Spotify, Ticketseiten) gehen am Worker vorbei.
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const fresh = req.mode === 'navigate' || FRESH.some(p => url.pathname.endsWith(p));
  if (fresh) {
    const key = req.mode === 'navigate' ? './index.html' : req;
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(key, copy)); }
      return r;
    }).catch(() => caches.match(key)));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return r;
  })));
});
