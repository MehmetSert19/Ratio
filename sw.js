/* Ratio service worker.
   Kurulumda: uygulama kabuğu, yazı tipleri, vendor, katalog ve paket dizini (paket/index.json) önbelleğe alınır.
   Paketler (paket/<ders>-<konu>.json, paket/kamp-<ders>.json) ve şema dosyaları (*.fig.json) isteğe bağlıdır: ilk istendiğinde ayrı,
   sürümler arası kalıcı bir önbelleğe (ratiop-paket) yazılır. Yeni sürüm etkinleşince paket/index.json'daki
   özetler eskisiyle karşılaştırılır; değişen paket SİLİNMEZ, "bayat" işaretlenir (paket/__b__/<ad>): internet varsa
   ilk istekte yenisi alınır, yoksa eskisi açılır. Yalnız kaldırılan paketler silinir.
   Kabuk dosyalarından biri bile alınamazsa kurulum başarısız sayılır; eski sürüm çalışmaya devam eder. */
const SURUM = 'ratio-3f705f8d55a7';
const PAKET_C = 'ratiop-paket';
const DOSYALAR = ["./", "firebase-config.js", "fonts.css", "fonts/gloock-latin-400-normal.woff2", "fonts/gloock-latin-ext-400-normal.woff2", "fonts/ibm-plex-mono-latin-400-normal.woff2", "fonts/ibm-plex-mono-latin-500-normal.woff2", "fonts/ibm-plex-mono-latin-ext-400-normal.woff2", "fonts/ibm-plex-mono-latin-ext-500-normal.woff2", "fonts/literata-latin-400-italic.woff2", "fonts/literata-latin-400-normal.woff2", "fonts/literata-latin-500-normal.woff2", "fonts/literata-latin-600-italic.woff2", "fonts/literata-latin-600-normal.woff2", "fonts/literata-latin-ext-400-italic.woff2", "fonts/literata-latin-ext-400-normal.woff2", "fonts/literata-latin-ext-500-normal.woff2", "fonts/literata-latin-ext-600-italic.woff2", "fonts/literata-latin-ext-600-normal.woff2", "fonts/source-sans-3-latin-400-italic.woff2", "fonts/source-sans-3-latin-400-normal.woff2", "fonts/source-sans-3-latin-600-normal.woff2", "fonts/source-sans-3-latin-700-normal.woff2", "fonts/source-sans-3-latin-ext-400-italic.woff2", "fonts/source-sans-3-latin-ext-400-normal.woff2", "fonts/source-sans-3-latin-ext-600-normal.woff2", "fonts/source-sans-3-latin-ext-700-normal.woff2", "icons/apple-touch-icon.png", "icons/favicon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "kamp.css", "kamp.js", "manifest.webmanifest", "paket/index.json", "paket/kamp.json", "paket/katalog.json", "vendor/firebase-app-compat.js", "vendor/firebase-auth-compat.js", "vendor/firebase-firestore-compat.js", "vendor/mermaid.min.js"];
const KABUK_PAKET = ['paket/katalog.json', 'paket/index.json', 'paket/kamp.json'];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(SURUM);
    const al = async u => {
      if (await c.match(u)) return;                       // yarıda kalmış kurulumun kaldığı yer
      for (let i = 0; ; i++) {
        try { const r = await fetch(u, { cache: 'reload' }); if (!r.ok) throw new Error(u + ' ' + r.status); await c.put(u, r); return; }
        catch (er) { if (i >= 2) throw er; await new Promise(z => setTimeout(z, 800 * (i + 1))); }
      }
    };
    await Promise.all(DOSYALAR.map(al));
  })());
});
const bayatU = ad => new URL('paket/__b__/' + ad, self.registration.scope).href;
const sureli = (p, ms) => Promise.race([p, new Promise((_, n) => setTimeout(() => n(new Error('süre')), ms))]);
async function paketTazele() {
  const c = await caches.open(SURUM), pc = await caches.open(PAKET_C);
  let yeni = null, eski = null;
  try { const r = await c.match('paket/index.json'); yeni = r ? (await r.json()).dosyalar : null; } catch (e) { yeni = null; }
  try { const r = await pc.match('paket/__index__'); eski = r ? await r.json() : null; } catch (e) { eski = null; }
  for (const req of await pc.keys()) {
    const ad = decodeURIComponent(new URL(req.url).pathname.split('/paket/')[1] || '');
    if (ad === '__index__' || ad.startsWith('__b__/')) continue;
    if (yeni && !yeni[ad]) { await pc.delete(req); await pc.delete(bayatU(ad)); }
    else if (!yeni || !eski || eski[ad] !== yeni[ad]) await pc.put(bayatU(ad), new Response('1'));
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
    if (url.pathname.endsWith('firebase-config.js')) {     // ağ önce; zayıf bağlantıda açılışı bekletmesin
      const eski = await c.match(req, { ignoreSearch: true });
      const ag = fetch(req, { cache: 'no-cache' }).then(async r => { if (r.ok) await c.put(req, r.clone()); return r; });
      ag.catch(() => {});
      try { const r = await (eski ? sureli(ag, 2000) : ag); if (r.ok) return r; } catch (er) { /* çevrimdışı */ }
      if (eski) return eski;
    }
    const pi = url.pathname.indexOf('/paket/');
    if (pi >= 0 && !KABUK_PAKET.some(k => url.pathname.endsWith('/' + k))) {
      const pc = await caches.open(PAKET_C);
      const ad = decodeURIComponent(url.pathname.slice(pi + 7));
      const hit = await pc.match(req, { ignoreSearch: true }), bayat = hit && await pc.match(bayatU(ad));
      if (hit && !bayat) return hit;
      const ag = fetch(req, { cache: 'no-cache' }).then(async r => {
        if (r.ok) { try { await pc.put(url.origin + url.pathname, r.clone()); await pc.delete(bayatU(ad)); } catch (er) { /* yer yok */ } }
        return r;
      });
      ag.catch(() => {});
      try { const r = await (hit ? sureli(ag, 6000) : ag); if (r.ok || !hit) return r; }
      catch (er) { if (!hit) return new Response('Çevrimdışı', { status: 503 }); }
      return hit;
    }
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try { return await fetch(req); }
    catch (er) { return new Response('Çevrimdışı', { status: 503 }); }
  })());
});
