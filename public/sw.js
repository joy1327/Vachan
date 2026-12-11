const CACHE_VERSION = 'v1';
const APP_SHELL_CACHE = `vachan-shell-${CACHE_VERSION}`;
const STATIC_CACHE = `vachan-static-${CACHE_VERSION}`;
const DATA_CACHE = `vachan-data-${CACHE_VERSION}`;

const KNOWN_CACHES = [APP_SHELL_CACHE, STATIC_CACHE, DATA_CACHE];

const CRITICAL_SHELL_URLS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/favicon.svg',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

const OPTIONAL_PRECACHE_URLS = [
  '/icons/icon-maskable-512.png',
  '/icons/apple-touch-icon.png',
  '/images/hero-sanctuary.jpg',
  '/data/songs/bhajansangrah.json',
  '/data/bible/guj/JHN.json',
  '/data/bible/eng/JHN.json',
  '/data/bible/guj/PSA.json',
  '/data/bible/eng/PSA.json',
];

const CORE_OFFLINE_BOOKS = [
  '/data/songs/bhajansangrah.json',
  '/data/bible/guj/GEN.json',
  '/data/bible/guj/PSA.json',
  '/data/bible/guj/PRO.json',
  '/data/bible/guj/MAT.json',
  '/data/bible/guj/MRK.json',
  '/data/bible/guj/LUK.json',
  '/data/bible/guj/JHN.json',
  '/data/bible/guj/ROM.json',
  '/data/bible/guj/PHP.json',
  '/data/bible/eng/GEN.json',
  '/data/bible/eng/PSA.json',
  '/data/bible/eng/PRO.json',
  '/data/bible/eng/MAT.json',
  '/data/bible/eng/MRK.json',
  '/data/bible/eng/LUK.json',
  '/data/bible/eng/JHN.json',
  '/data/bible/eng/ROM.json',
  '/data/bible/eng/PHP.json',
];

function shouldBypassRequest(url, request) {
  if (request.method !== 'GET') return true;
  if (!url.protocol.startsWith('http')) return true;

  // Never interfere with Vite dev server modules or HMR
  if (
    url.pathname.startsWith('/@') ||
    url.pathname.startsWith('/src/') ||
    url.pathname.includes('node_modules') ||
    url.searchParams.has('t') ||
    url.searchParams.has('import')
  ) {
    return true;
  }

  const isSameOrigin = url.origin === self.location.origin;
  const isGoogleFonts =
    url.origin === 'https://fonts.googleapis.com' ||
    url.origin === 'https://fonts.gstatic.com';

  return !isSameOrigin && !isGoogleFonts;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const shellCache = await caches.open(APP_SHELL_CACHE);
      await Promise.allSettled(
        CRITICAL_SHELL_URLS.map(async (url) => {
          const response = await fetch(url, { cache: 'no-cache' });
          if (response.ok) {
            await shellCache.put(url, response);
          }
        })
      );

      const dataCache = await caches.open(DATA_CACHE);
      await Promise.allSettled(
        OPTIONAL_PRECACHE_URLS.map(async (url) => {
          const targetCache = url.startsWith('/data/') ? dataCache : shellCache;
          const existing = await targetCache.match(url);
          if (!existing) {
            const response = await fetch(url);
            if (response.ok) {
              await targetCache.put(url, response);
            }
          }
        })
      );
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => !KNOWN_CACHES.includes(key))
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (response && (response.ok || response.type === 'opaque')) {
    cache.put(request, response.clone());
  }
  return response;
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);

  const networkPromise = fetch(request)
    .then((response) => {
      if (response && (response.ok || response.type === 'opaque')) {
        cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => null);

  if (cached) {
    return cached;
  }

  const networkResponse = await networkPromise;
  if (networkResponse) {
    return networkResponse;
  }

  return new Response('', { status: 503, statusText: 'Offline' });
}

async function handleNavigation(request) {
  const shellCache = await caches.open(APP_SHELL_CACHE);

  try {
    const response = await fetch(request);
    if (response && response.ok) {
      shellCache.put('/index.html', response.clone());
    }
    return response;
  } catch {
    const cachedIndex =
      (await shellCache.match('/index.html')) ||
      (await shellCache.match('/')) ||
      (await caches.match('/index.html'));

    if (cachedIndex) {
      return cachedIndex;
    }

    return new Response(
      '<!doctype html><html lang="gu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Vachan Offline</title><style>body{font-family:system-ui,sans-serif;background:#F7F4EC;color:#173D32;display:grid;place-items:center;min-height:100vh;margin:0;padding:24px;text-align:center}.card{background:#fff;border:1px solid #e5e0d3;border-radius:20px;padding:32px;max-width:420px;box-shadow:0 12px 30px rgba(23,61,50,.08)}h1{margin:0 0 8px;font-size:22px}p{margin:0;color:#52605b;line-height:1.6}</style></head><body><div class="card"><h1>વચન ઓફલાઇન | Vachan Offline</h1><p>ઇન્ટરનેટ કનેક્શન ઉપલબ્ધ નથી. કૃપા કરીને કનેક્શન તપાસો અથવા અગાઉ સેવ કરેલા અધ્યાય ખોલો.</p></div></body></html>',
      {
        status: 200,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      }
    );
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (shouldBypassRequest(url, request)) {
    return;
  }

  // SPA navigation requests: Network-first with cached app-shell fallback
  if (request.mode === 'navigate') {
    event.respondWith(handleNavigation(request));
    return;
  }

  // Never cache sw.js cleanly across updates; always go to network
  if (url.origin === self.location.origin && url.pathname === '/sw.js') {
    return;
  }

  // Google Fonts binaries -> long-lived Cache-First
  if (url.origin === 'https://fonts.gstatic.com') {
    event.respondWith(cacheFirst(request, STATIC_CACHE));
    return;
  }

  // Google Fonts CSS stylesheets -> Stale-While-Revalidate
  if (url.origin === 'https://fonts.googleapis.com') {
    event.respondWith(staleWhileRevalidate(request, STATIC_CACHE));
    return;
  }

  // Bible JSON, Songs JSON, Bhajan media -> Stale-While-Revalidate in DATA_CACHE
  if (
    url.pathname.startsWith('/data/') ||
    url.pathname.startsWith('/bhajan-media/')
  ) {
    event.respondWith(staleWhileRevalidate(request, DATA_CACHE));
    return;
  }

  // Vite hashed bundles, icons, hero images -> Cache-First in STATIC_CACHE
  if (
    url.pathname.startsWith('/assets/') ||
    url.pathname.startsWith('/icons/') ||
    url.pathname.startsWith('/images/') ||
    url.pathname === '/favicon.svg' ||
    url.pathname === '/manifest.webmanifest'
  ) {
    event.respondWith(cacheFirst(request, STATIC_CACHE));
    return;
  }

  // Default same-origin GET -> Stale-While-Revalidate
  event.respondWith(staleWhileRevalidate(request, STATIC_CACHE));
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }

  if (data.type === 'CACHE_CORE_OFFLINE') {
    event.waitUntil(
      (async () => {
        const cache = await caches.open(DATA_CACHE);
        let cachedCount = 0;
        await Promise.allSettled(
          CORE_OFFLINE_BOOKS.map(async (url) => {
            const response = await fetch(url);
            if (response.ok) {
              await cache.put(url, response);
              cachedCount += 1;
            }
          })
        );
        if (event.ports && event.ports[0]) {
          event.ports[0].postMessage({ ok: true, count: cachedCount });
        }
      })()
    );
  }
});
