// OneSignal first: it handles morning verse notifications. Our caching below stays as it was.
importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");

// Service worker: app shell works offline; videos list is network-first with saved fallback.
var CACHE = "ddc-app-v6";
var SHELL = [
  "./", "index.html", "manifest.webmanifest", "css/app.css?v=6", "fonts/cinzel-latin.woff2",
  "js/i18n.js?v=6", "js/panchang.js?v=6", "js/vrats-data.js?v=6", "js/vrat.js?v=6", "js/mantras-data.js?v=6", "js/app.js?v=6", "js/config.js?v=6", "js/gita.js?v=6", "js/notify.js?v=6", "js/myth.js?v=6",
  "icons/icon-96.png", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"
];
var IMG = "ddc-thumbs-v1";

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE && k !== IMG; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);

  // Video list from the website: fresh when online, saved copy offline.
  if (url.hostname === "devotionalchants.in" && url.pathname.indexOf("/data/") === 0) return; // app.js keeps its own copy

  // YouTube thumbnails: show instantly, refresh in the background.
  if (url.hostname === "i.ytimg.com") {
    e.respondWith(caches.open(IMG).then(function (c) {
      return c.match(req).then(function (hit) {
        var net = fetch(req).then(function (r) { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; }).catch(function () { return hit; });
        return hit || net;
      });
    }));
    return;
  }
  if (url.origin !== location.origin) return;

  // Pages: network first so updates arrive, shell as fallback.
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).catch(function () { return caches.match("index.html"); }));
    return;
  }
  // Static files: cache first.
  e.respondWith(caches.match(req).then(function (hit) {
    return hit || fetch(req).then(function (r) {
      var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); return r;
    });
  }));
});
