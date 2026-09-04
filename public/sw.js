/* براعم الإيمان — عامل الخدمة: تطبيق يعمل بلا إنترنت بالكامل */
const VERSION = "baraem-v1";
const APP_CACHE = `${VERSION}-app`;
const MEDIA_CACHE = `${VERSION}-media`;

const PRECACHE = ["/", "/index.html", "/manifest.webmanifest", "/img/icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(APP_CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const isAudio = (url) => url.hostname.includes("everyayah.com");
const isFont = (url) => url.hostname.includes("fonts.googleapis.com") || url.hostname.includes("fonts.gstatic.com");

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // تنقّلات الصفحات: شبكة أولًا مع سقوط للنسخة المخزنة (SPA)
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(APP_CACHE).then((c) => c.put("/index.html", copy));
          return res;
        })
        .catch(() => caches.match(request).then((r) => r || caches.match("/index.html")))
    );
    return;
  }

  // الصوتيات والخطوط: كاش أولًا (تُخزن بعد أول استماع للعمل بلا إنترنت)
  if (isAudio(url) || isFont(url)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((res) => {
          const copy = res.clone();
          caches.open(MEDIA_CACHE).then((c) => c.put(request, copy));
          return res;
        });
      })
    );
    return;
  }

  // بقية الموارد: Stale-While-Revalidate
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const network = fetch(request)
          .then((res) => {
            if (res && res.status === 200) {
              const copy = res.clone();
              caches.open(APP_CACHE).then((c) => c.put(request, copy));
            }
            return res;
          })
          .catch(() => cached);
        return cached || network;
      })
    );
  }
});
