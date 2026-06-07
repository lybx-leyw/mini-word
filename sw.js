const CACHE = "mimi-word-v1";
const URLS = [
  "./", "./index.html", "./manifest.json",
  "./vendor/ts-fsrs/index.umd.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(URLS)));
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((r) => {
      const fetchPromise = fetch(e.request).then((resp) => {
        if (resp.ok) {
          const clone = resp.clone();
          caches.open(CACHE).then((c) => c.put(e.request, clone));
        }
        return resp;
      }).catch(() => null);
      return r || fetchPromise;
    })
  );
});
