/* TachiMail service worker: app shell only.
   Never intercepts provider/API or any cross-origin request. Never stores mail, addresses or tokens. */
const CACHE = 'tm-shell-082dc25f8c';
const SHELL = ['/', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png', '/assets/app.626387a004.css', '/assets/app.b00893f464.js', '/_p/pages.8e5556b07c.html'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); });
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('tm-shell-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin) return;          // APIs, fonts, everything external: untouched
  if (r.mode === 'navigate') {                                                   // network-first for pages; each page cached under its own URL
    e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })
      .catch(() => caches.match(r).then(m => m || caches.match('/'))));
    return;
  }
  if (SHELL.includes(u.pathname) || u.pathname.startsWith('/assets/')||u.pathname.startsWith('/_p/')) {     // static shell files: cache-first
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })));
  }
});
