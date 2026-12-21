/* Ratio service worker.
   Kurulumda: uygulama kabuğu, yazı tipleri, vendor, katalog ve paket dizini (paket/index.json) önbelleğe alınır.
   Paketler (paket/<ders>-<konu>.json, paket/kamp-<ders>.json) ve şema dosyaları (*.fig.json) isteğe bağlıdır: ilk istendiğinde ayrı,
   sürümler arası kalıcı bir önbelleğe (ratiop-paket) yazılır. Yeni sürüm etkinleşince paket/index.json'daki
   özetler eskisiyle karşılaştırılır; değişen ya da kaldırılan paketler önbellekten silinir (dizin yoksa hepsi). */
const SURUM = 'ratio-ead387f616d5';
const PAKET_C = 'ratiop-paket';
const DOSYALAR = ["./", "firebase-config.js", "fonts.css", "fonts/gloock-latin-400-normal.woff2", "fonts/gloock-latin-ext-400-normal.woff2", "fonts/ibm-plex-mono-latin-400-normal.woff2", "fonts/ibm-plex-mono-latin-500-normal.woff2", "fonts/ibm-plex-mono-latin-ext-400-normal.woff2", "fonts/ibm-plex-mono-latin-ext-500-normal.woff2", "fonts/literata-latin-400-italic.woff2", "fonts/literata-latin-400-normal.woff2", "fonts/literata-latin-500-normal.woff2", "fonts/literata-latin-600-italic.woff2", "fonts/literata-latin-600-normal.woff2", "fonts/literata-latin-ext-400-italic.woff2", "fonts/literata-latin-ext-400-normal.woff2", "fonts/literata-latin-ext-500-normal.woff2", "fonts/literata-latin-ext-600-italic.woff2", "fonts/literata-latin-ext-600-normal.woff2", "fonts/source-sans-3-latin-400-italic.woff2", "fonts/source-sans-3-latin-400-normal.woff2", "fonts/source-sans-3-latin-600-normal.woff2", "fonts/source-sans-3-latin-700-normal.woff2", "fonts/source-sans-3-latin-ext-400-italic.woff2", "fonts/source-sans-3-latin-ext-400-normal.woff2", "fonts/source-sans-3-latin-ext-600-normal.woff2", "fonts/source-sans-3-latin-ext-700-normal.woff2", "icons/apple-touch-icon.png", "icons/favicon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "kamp.css", "kamp.js", "manifest.webmanifest", "paket/index.json", "paket/kamp.json", "paket/katalog.json", "vendor/firebase-app-compat.js", "vendor/firebase-auth-compat.js", "vendor/firebase-firestore-compat.js", "vendor/mermaid.min.js"];
const KABUK_PAKET = ['paket/katalog.json', 'paket/index.json', 'paket/kamp.json'];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(SURUM);
    await Promise.all(DOSYALAR.map(u => fetch(u, { cache: 'reload' }).then(r => { if (r.ok) return c.put(u, r); }).catch(() => {})));
  })());
});
async function paketTazele() {
  const c = await caches.open(SURUM), pc = await caches.open(PAKET_C);
  let yeni = null, eski = null;
  try { const r = await c.match('paket/index.json'); yeni = r ? (await r.json()).dosyalar : null; } catch (e) { yeni = null; }
  try { const r = await pc.match('paket/__index__'); eski = r ? await r.json() : null; } catch (e) { eski = null; }
  for (const req of await pc.keys()) {
    const ad = decodeURIComponent(new URL(req.url).pathname.split('/paket/')[1] || '');
    if (ad === '__index__') continue;
    if (!yeni || !eski || !yeni[ad] || eski[ad] !== yeni[ad]) await pc.delete(req);
  }
  if (yeni) await pc.put('paket/__index__', new Response(JSON.stringify(yeni), { headers: { 'Content-Type': 'application/json' } }));
}
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== SURUM && k.startsWith('ratio-')) await caches.delete(k);
    try { await paketTazele(); } catch (er) { /* yok */ }
    await self.clients.claim();
  })());
});
self.addEventListener('message', e => { if (e.data === 'atla') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // Firebase ve diğerleri: doğrudan ağ
  e.respondWith((async () => {
    const c = await caches.open(SURUM);
    if (req.mode === 'navigate') return (await c.match('./')) || fetch(req);
    if (url.pathname.endsWith('firebase-config.js')) { try { const r = await fetch(req, { cache: 'no-cache' }); if (r.ok) { c.put(req, r.clone()); return r; } } catch (er) { /* çevrimdışı */ } }
    const pi = url.pathname.indexOf('/paket/');
    if (pi >= 0 && !KABUK_PAKET.some(k => url.pathname.endsWith('/' + k))) {
      const pc = await caches.open(PAKET_C);
      const hit = await pc.match(req, { ignoreSearch: true });
      if (hit) return hit;
      try { const r = await fetch(req); if (r.ok) pc.put(req, r.clone()); return r; }
      catch (er) { return new Response('Çevrimdışı', { status: 503 }); }
    }
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try { return await fetch(req); }
    catch (er) { return new Response('Çevrimdışı', { status: 503 }); }
  })());
});
