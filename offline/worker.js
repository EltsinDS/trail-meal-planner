// The production build injects a version and a fixed list of same-origin resources.
const prefix = "trail-meal-planner-v1-";
const cacheName = prefix + buildId;
const documents = ["/preset", "/custom", "/custom/offline-plan"];
const assets = new Set(files);

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    const paths = [...documents, ...assets];
    await cache.addAll(paths.map((path) => new Request(path, {
      cache: "reload", credentials: "omit", redirect: "error",
    })));
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin ||
      request.headers.has("Authorization") || request.headers.has("Range")) return;
  if (assets.has(url.pathname) && !url.search) {
    event.respondWith(caches.open(cacheName).then(async (cache) =>
      (await cache.match(url.pathname)) || fetch(request)));
    return;
  }
  if (request.mode !== "navigate") return;
  const fallback = /^\/custom\/[^/]+\/?$/.test(url.pathname)
    ? "/custom/offline-plan" : url.pathname.replace(/\/$/, "") || "/";
  if (fallback !== "/" && !documents.includes(fallback)) return;
  event.respondWith(fetch(request).catch(async () => {
    if (fallback === "/") return Response.redirect(new URL("/preset", url), 302);
    const cached = await (await caches.open(cacheName)).match(fallback);
    return cached || Response.error();
  }));
});
