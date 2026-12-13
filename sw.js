/* Offline support for travel.html – keeps the app and its icon/fonts on the phone.
   The page is served from the cache at once and refreshed in the background,
   so a new version shows up on the next open. Exchange rates, maps and
   addresses still need internet and are never cached here. */
const CACHE = 'travel-v13';
const SHELL = ['./travel.html', './travel-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const isShell = url => url.origin === location.origin && /\/(travel\.html|travel-icon\.png)$/.test(url.pathname);
const isStatic = url => /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname) || url.hostname === 'cdnjs.cloudflare.com' || url.hostname === 'cdn.jsdelivr.net';

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (!isShell(url) && !isStatic(url)) return; // everything else (rates, maps, the wife's app) goes to the network as usual
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: isShell(url) });
    const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()); return res; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    const res = await net;
    return res || new Response('אין חיבור לאינטרנט', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }));
});
