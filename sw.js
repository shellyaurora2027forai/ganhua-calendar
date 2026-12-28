/* 幹話日曆 Service Worker — 離線快取（網路優先，確保更新） */
var CACHE = 'ganhua-v3';
var ASSETS = [
  './', './index.html', './app.js', './lunar.js',
  './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

// 允許頁面要求立即套用新版
self.addEventListener('message', function (e) { if (e.data === 'skipWaiting') self.skipWaiting(); });

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // 只處理本站資源，外部(Drive圖、Firebase等)直接走網路
  var isHTML = e.request.mode === 'navigate' || /\.(html)$/.test(url.pathname) || url.pathname.endsWith('/');
  var isCode = /\.(js|webmanifest)$/.test(url.pathname);

  if (isHTML || isCode) {
    // 網路優先：永遠拿最新的 index.html / app.js，拿不到(離線)才用快取
    e.respondWith(
      fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        return res;
      }).catch(function () {
        return caches.match(e.request).then(function (c) { return c || caches.match('./index.html'); });
      })
    );
    return;
  }

  // 其餘靜態資源(圖示、lunar.js)：快取優先，背景更新
  e.respondWith(
    caches.match(e.request).then(function (cached) {
      var net = fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        return res;
      }).catch(function () { return cached; });
      return cached || net;
    })
  );
});
