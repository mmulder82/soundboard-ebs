// Bewaart de app en alle geluiden zodat hij ook offline werkt.
// Verhoog VERSION als je geluiden of knoppen wijzigt.
const VERSION = "ebs-v1";
const FILES = [
  "./", "index.html", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png",
  "audio/geluid-01.m4a",
  "audio/geluid-02.m4a",
  "audio/geluid-03.m4a",
  "audio/geluid-04.m4a",
  "audio/geluid-05.m4a",
  "audio/geluid-06.m4a",
  "audio/geluid-07.m4a",
  "audio/geluid-08.m4a",
  "audio/geluid-09.m4a",
  "audio/geluid-10.m4a",
  "audio/geluid-11.m4a",
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
