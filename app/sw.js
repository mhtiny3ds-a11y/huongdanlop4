/* Gốc Vững 4 — lưu sẵn ứng dụng để mở được khi mất mạng. */
const CACHE = 'gocvung4-v9';
const SHELL = ['./', 'index.html', 'css/app.css?v=3', 'js/nen.js?v=2', 'js/toan.js?v=2', 'js/tv.js?v=2', 'js/bt-toan.js?v=2', 'js/bt-tv.js?v=2', 'js/bt-auto.js?v=2', 'js/bt-hk1.js?v=5', 'js/bt-tvhk1.js?v=1', 'js/bt-hk2.js?v=2', 'js/bt-tvhk2.js?v=2', 'js/app.js?v=8', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png',
  'fonts/baloo2-normal-600-800-vietnamese.woff2', 'fonts/baloo2-normal-600-800-latin.woff2', 'fonts/nunito-normal-500-800-vietnamese.woff2', 'fonts/nunito-normal-500-800-latin.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); return res; }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
});
