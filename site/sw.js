// Isocentre offline support. Bump VERSION whenever you change any file so installed copies update.
const VERSION = 'iso-v23';
const LOCAL = [
  './', './index.html', './manifest.webmanifest',
  './assets/theme.css', './assets/theme.js', './assets/contact.js',
  './assets/icons/icon-192.png', './assets/icons/icon-512.png', './assets/icons/favicon-32.png', './assets/icons/favicon-96.png', './favicon.ico', './assets/icons/apple-touch-icon.png',
  './radiotherapy/', './radiotherapy/index.html', './radiotherapy/content.js', './radiotherapy/formulas.js', './radiotherapy/figs1.js', './radiotherapy/figs2.js', './radiotherapy/examples1.js', './radiotherapy/examples2.js', './radiotherapy/app.js',
  './radiobiology/', './radiobiology/index.html',
  './about/', './about/index.html',
  './terms/', './terms/index.html',
  './tr/', './tr/index.html', './tr/manifest.webmanifest',
  './tr/radiotherapy/', './tr/radiotherapy/index.html', './tr/radiotherapy/content.js', './tr/radiotherapy/formulas.js', './tr/radiotherapy/figs-tr.js', './tr/radiotherapy/examples1.js', './tr/radiotherapy/examples2.js',
  './tr/radiobiology/', './tr/radiobiology/index.html',
  './tr/about/', './tr/about/index.html',
  './tr/terms/', './tr/terms/index.html'
];
const FONTS = 'https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap';
const CDN = [
  'https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/contrib/auto-render.min.js',
  FONTS
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(LOCAL);
    // Third-party files are nice to have offline but must not block installing.
    await Promise.all(CDN.map(u => fetch(u, {mode: 'cors'}).then(r => r.ok && c.put(u, r)).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // Site files: answer from cache at once, refresh the cache in the background.
    e.respondWith((async () => {
      const c = await caches.open(VERSION);
      const nav = req.mode === 'navigate';
      const key = nav ? url.origin + url.pathname : req;
      let hit = await c.match(key, {ignoreSearch: nav});
      if (!hit && nav && !url.pathname.endsWith('/') && !/\.\w+$/.test(url.pathname)) hit = await c.match(url.origin + url.pathname + '/');
      const net = fetch(req).then(r => { if (r.ok && !r.redirected) c.put(key, r.clone()); return r; }).catch(() => null);
      if (hit) { e.waitUntil(net); return hit; }
      return (await net) || (nav ? await c.match('./index.html') : null) || new Response('Offline', {status: 503});
    })());
  } else if (/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(url.host)) {
    // Libraries and fonts never change at a given URL: cache first.
    e.respondWith((async () => {
      const c = await caches.open(VERSION);
      const hit = await c.match(req.url);
      if (hit) return hit;
      try { const r = await fetch(req); if (r.ok || r.type === 'opaque') c.put(req.url, r.clone()); return r; }
      catch (err) { return new Response('', {status: 504}); }
    })());
  }
});
