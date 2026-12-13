const CACHE_NAME = 'grimoire-v2.11';
const ASSETS = [
  './',
  './index.html',
  './styles.css?v=2.11',
  './i18n.js?v=2.11',
  './features.js?v=2.11',
  './app.js?v=2.11',
  './manifest.json',
  './logo.png'
];
const OPTIONAL_ASSETS = [
  './libs/html2canvas.min.js',
  './libs/jspdf.umd.min.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        [...ASSETS, ...OPTIONAL_ASSETS].map(async (url) => {
          try {
            const resp = await fetch(url, { cache: 'no-cache' });
            if (resp && resp.ok) await cache.put(url, resp);
          } catch {}
        })
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

function fetchWithTimeout(request, timeoutMs = 2000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Network timeout')), timeoutMs);
    fetch(request, { cache: 'no-cache' }).then((resp) => {
      clearTimeout(timer);
      resolve(resp);
    }, (err) => {
      clearTimeout(timer);
      reject(err);
    });
  });
}

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    fetchWithTimeout(e.request, 2000).then((resp) => {
      if (resp && resp.ok) {
        const clone = resp.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone)).catch(() => {});
      }
      return resp;
    }).catch(() =>
      caches.match(e.request).then((cached) => {
        if (cached) return cached;
        if (e.request.mode === 'navigate') return caches.match('./index.html');
        return new Response('', { status: 504, statusText: 'Offline' });
      })
    )
  );
});
