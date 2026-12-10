// 한 번 연 화면은 인터넷이 끊겨도 열리게 저장해 둬요
const CACHE = "weihnachten-v10";
const CORE = ["./", "index.html", "style.css", "app.js", "manifest.webmanifest", "images/app/icon-192.png", "fonts/LeeSeoyun.woff", "fonts/BusanDandiL.woff2", "fonts/BusanDandiM.woff2", "fonts/BusanDandiB.woff2"]; // 아이콘은 처음 볼 때 저장돼요;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

// 인터넷이 되면 새 내용을, 안 되면 저장해 둔 걸 보여줘요
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok && new URL(e.request.url).origin === location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
