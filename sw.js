// Raise VERSION (and ?v= in index.html) whenever app.js or app.css changes.
const VERSION = "5";
const CACHE = "zianagar-voter-v" + VERSION;
const CORE = ["./", "./manifest.json", "./logo.jpg", "./icon-192.png",
  "./app.css?v=" + VERSION, "./app.js?v=" + VERSION,
  "./fonts/hind-siliguri-bengali-400.woff2", "./fonts/hind-siliguri-bengali-600.woff2", "./fonts/hind-siliguri-bengali-700.woff2",
  "./fonts/hind-siliguri-latin-400.woff2", "./fonts/hind-siliguri-latin-600.woff2", "./fonts/hind-siliguri-latin-700.woff2"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

// Also removes the old cache, which held the voter list without encryption.
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE && k.startsWith("zianagar-")).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function save(req, res) {
  if (res.ok) (await caches.open(CACHE)).put(req, res.clone()).catch(() => {});
  return res;
}

// Page and encrypted data: newest first, saved copy when offline or slow.
async function networkFirst(req, key) {
  const cached = await caches.match(key, { ignoreVary: true });
  const net = fetch(req).then(res => save(key, res));
  if (!cached) return net;
  net.catch(() => {});
  const slow = new Promise(r => setTimeout(r, 5000, cached));
  return Promise.race([net.then(res => (res.ok ? res : cached), () => cached), slow]);
}

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  if (e.request.mode === "navigate") return e.respondWith(networkFirst(e.request, new Request("./")));
  if (url.pathname.endsWith("/data/voters.enc")) return e.respondWith(networkFirst(e.request, new Request("./data/voters.enc")));
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => save(e.request, res))));
});
