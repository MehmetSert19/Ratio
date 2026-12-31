/* Ratio service worker.
   Kurulumda: uygulama kabuğu, yazı tipleri, vendor, katalog ve paket dizini (paket/index.json) önbelleğe alınır.
   Paketler (paket/<ders>-<konu>.json, paket/kamp-<ders>.json) ve şema dosyaları (*.fig.json) isteğe bağlıdır: ilk istendiğinde ayrı,
   sürümler arası kalıcı bir önbelleğe (ratiop-paket) yazılır. Yeni sürüm etkinleşince paket/index.json'daki
   özetler eskisiyle karşılaştırılır; değişen paket SİLİNMEZ, "bayat" işaretlenir (paket/__b__/<ad>): internet varsa
   ilk istekte yenisi alınır, yoksa eskisi açılır. Yalnız kaldırılan paketler silinir.
   İçerik denetimi: yayından hemen sonra sunucu kısa süre eski dosyayı verebiliyor. Bu yüzden dosyalar sürüm/özet ekli
   adresle istenir ve özeti (sha1[:12]) paket/index.json ile karşılaştırılır; tutmayan kopya "bayat" kalır, yeniden istenir.
   Kabuk dosyalarından biri bile alınamazsa kurulum başarısız sayılır; eski sürüm çalışmaya devam eder. */
const SURUM = 'ratio-63135afb8103';
const DIZIN_OZET = '74bd91978dd5';   // paket/index.json özeti (arac/yayinla.py yazar)
const PAKET_C = 'ratiop-paket';
const DOSYALAR = ["./", "firebase-config.js", "fonts.css", "fonts/gloock-latin-400-normal.woff2", "fonts/gloock-latin-ext-400-normal.woff2", "fonts/ibm-plex-mono-latin-400-normal.woff2", "fonts/ibm-plex-mono-latin-500-normal.woff2", "fonts/ibm-plex-mono-latin-ext-400-normal.woff2", "fonts/ibm-plex-mono-latin-ext-500-normal.woff2", "fonts/literata-latin-400-italic.woff2", "fonts/literata-latin-400-normal.woff2", "fonts/literata-latin-500-normal.woff2", "fonts/literata-latin-600-italic.woff2", "fonts/literata-latin-600-normal.woff2", "fonts/literata-latin-ext-400-italic.woff2", "fonts/literata-latin-ext-400-normal.woff2", "fonts/literata-latin-ext-500-normal.woff2", "fonts/literata-latin-ext-600-italic.woff2", "fonts/literata-latin-ext-600-normal.woff2", "fonts/source-sans-3-latin-400-italic.woff2", "fonts/source-sans-3-latin-400-normal.woff2", "fonts/source-sans-3-latin-600-normal.woff2", "fonts/source-sans-3-latin-700-normal.woff2", "fonts/source-sans-3-latin-ext-400-italic.woff2", "fonts/source-sans-3-latin-ext-400-normal.woff2", "fonts/source-sans-3-latin-ext-600-normal.woff2", "fonts/source-sans-3-latin-ext-700-normal.woff2", "icons/apple-touch-icon.png", "icons/favicon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "kamp.css", "kamp.js", "manifest.webmanifest", "paket/index.json", "paket/kamp.json", "paket/katalog.json", "vendor/firebase-app-compat.js", "vendor/firebase-auth-compat.js", "vendor/firebase-firestore-compat.js", "vendor/mermaid.min.js"];
const KABUK_PAKET = ['paket/katalog.json', 'paket/index.json', 'paket/kamp.json'];
const ozetle = async r => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-1', await r.arrayBuffer())), b => b.toString(16).padStart(2, '0')).join('').slice(0, 12);
let DIZIN = null;
const dizin = async () => {
  if (!DIZIN) { try { const r = await (await caches.open(SURUM)).match('paket/index.json'); DIZIN = r ? (await r.json()).dosyalar : null; } catch (e) { DIZIN = null; } }
  return DIZIN || {};
};
/* true: özet biliniyor ve tutmuyor. Denetlenemeyen dosya eskisi gibi geçerli sayılır. */
const tutmuyor = async (r, oz) => { if (!oz) return false; try { return (await ozetle(r)) !== oz; } catch (e) { return false; } };
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(SURUM);
    const al = async u => {
      if (await c.match(u)) return;                       // yarıda kalmış kurulumun kaldığı yer
      for (let i = 0; ; i++) {
        try {
          const r = await fetch(u + '?s=' + SURUM + (i ? '-' + Date.now() : ''), { cache: 'reload' }); if (!r.ok) throw new Error(u + ' ' + r.status);
          if (u === 'paket/index.json' && await tutmuyor(r.clone(), DIZIN_OZET)) throw new Error(u + ' eski');
          await c.put(u, r); return;
        }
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
    else if (!yeni || !eski || eski[ad] !== yeni[ad] || (ad.startsWith('kamp-') && await tutmuyor(await pc.match(req), yeni[ad]))) await pc.put(bayatU(ad), new Response('1'));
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
      const oz = (await dizin())[ad], hit = await pc.match(req, { ignoreSearch: true });
      const bayat = hit && (await pc.match(bayatU(ad)) || await tutmuyor(hit.clone(), oz));
      if (hit && !bayat) return hit;
      const adres = url.origin + url.pathname;
      const ag = (async () => {
        let r = await fetch(oz ? adres + '?v=' + oz : req, { cache: 'no-cache' }), kotu = r.ok && await tutmuyor(r.clone(), oz);
        if (kotu) {                                          // sunucu eski kopyayı verdi: bir kez daha, başka adresle
          try { const r2 = await fetch(adres + '?v=' + oz + '-' + Date.now(), { cache: 'no-cache' }); if (r2.ok) { r = r2; kotu = await tutmuyor(r2.clone(), oz); } } catch (er) { /* ilki kalsın */ }
        }
        if (r.ok) { try { if (kotu) await pc.put(bayatU(ad), new Response('1')); await pc.put(adres, r.clone()); if (!kotu) await pc.delete(bayatU(ad)); } catch (er) { /* yer yok */ } }
        return r;
      })();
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
