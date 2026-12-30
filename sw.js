// The app shell is installable offline. Large versioned TTS files are fetched
// and cached only when needed. Scope-specific names avoid other site caches.
const scope = new URL(self.registration.scope);
const prefix = "why-lab:" + scope.pathname + ":";
const release = new URL(self.location.href).searchParams.get("v") || "dev";
const shell = prefix + "shell-" + release;
const models = prefix + "models-v1";
const shared = prefix + "shared-v1";
const files = [
  "index.html",
  "app.js",
  "manifest.webmanifest",
  "assets/style.css",
  "assets/icon.svg",
  "assets/icon-180.png",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "audio/effects.js",
  "audio/media.js",
  "audio/speech.js",
  "audio/tts-worker.js",
  "components/layout.js",
  "components/owl.js",
  "components/pages.js",
  "engine/canvas.js",
  "engine/dom.js",
  "engine/scene.js",
  "lessons/ac/cold.js",
  "lessons/ac/shared.js",
  "lessons/ac/warm.js",
  "lessons/bike.js",
  "lessons/earth.js",
  "lessons/fan.js",
  "lessons/registry.js",
  "lessons/stars.js",
  "locales/ac-cold.js",
  "locales/ac-warm.js",
  "locales/bike.js",
  "locales/earth.js",
  "locales/fan.js",
  "locales/index.js",
  "locales/stars.js",
  "locales/ui.js",
  "vendor/i18next.js",
  "vendor/language-detector.js",
  "audio/mili/files.json"
];
function assetUrl(file) {
  const url = new URL(file,scope);
  url.searchParams.set("v",release);
  return url.href;
}
const urls = files.map(assetUrl);
const known = new Set(files);
const entry = assetUrl("index.html");
async function navigate(request) {
  // Keep the installed release's cached document intact. When online, the
  // server can return a newer HTML/import-map without poisoning the cache.
  try { return await fetch(request); }
  catch (error) {
    const cached = await (await caches.open(shell)).match(entry);
    if (cached) return cached;
    throw error;
  }
}

self.addEventListener("install",event => {
  event.waitUntil(caches.open(shell).then(cache => cache.addAll(urls)));
});
self.addEventListener("activate",event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && ![shell,models,shared].includes(name)) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

async function load(request, key, name, cacheFirst = false) {
  const cache = await caches.open(name);
  if (cacheFirst) {
    const cached = await cache.match(key);
    if (cached) return cached;
  }
  try {
    const response = await fetch(request);
    if (response.ok && ["basic","cors"].includes(response.type)) {
      try { await cache.put(key,response.clone()); } catch {}
    }
    return response;
  } catch (error) {
    const cached = await cache.match(key);
    if (cached) return cached;
    throw error;
  }
}
function isSharedModule(url) {
  return url.origin === "https://lsong.org" &&
    url.pathname.startsWith("/scripts/") &&
    url.pathname.endsWith(".js");
}
self.addEventListener("message",event => {
  if (event.data?.type !== "cache-shared" || !Array.isArray(event.data.urls)) return;
  const urls = [...new Set(event.data.urls)].slice(0,100).filter(value => {
    try { return isSharedModule(new URL(value)); } catch { return false; }
  });
  event.waitUntil(caches.open(shared).then(cache => Promise.allSettled(urls.map(url => cache.add(new Request(url,{mode:"cors",credentials:"omit"}))))));
});
self.addEventListener("fetch",event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET") return;
  if (isSharedModule(url)) {
    event.respondWith(load(request,url.href,shared));
    return;
  }
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const relative = url.pathname.slice(scope.pathname.length);
  if (/^audio\/mili\/bin\/[^/]+-[0-9a-f]{10}\.(?:wasm|gguf|js)$/.test(relative)) {
    event.respondWith(load(request,url.href,models,true));
  } else if (request.mode === "navigate" && (relative === "" || relative === "index.html")) {
    event.respondWith(navigate(request));
  } else if (known.has(relative)) {
    const requestedVersion = url.searchParams.get("v");
    if (requestedVersion && requestedVersion !== release) return;
    event.respondWith(load(request,assetUrl(relative),shell));
  }
});
