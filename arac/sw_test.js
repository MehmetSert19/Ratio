/* sw.js içerik denetimi testi (tarayıcısız): node arac/sw_test.js
   Sunucunun yayın sonrası eski dosya vermesi, eski kopyanın onarılması ve çevrimdışı açılış denenir. */
const fs = require('fs'), path = require('path'), vm = require('vm'), { webcrypto: crypto, createHash } = require('crypto');
const KOK = path.join(__dirname, '..'), TABAN = 'https://ornek.test/Ratio/';
const kaynak = fs.readFileSync(path.join(KOK, 'sw.js'), 'utf8');
const sha = b => createHash('sha1').update(b).digest('hex').slice(0, 12);
const YENI = '{"v":"yeni"}', ESKI = '{"v":"eski"}', F = 'paket/kamp-idare.json';
let hata = 0; const ok = (k, a) => { console.log((k ? 'tamam  ' : 'HATA   ') + a); if (!k) hata++; };
function kur({ agKamp, agDizin, dizinYeni }) {
  const D = new Map(), log = [], H = {};
  const tam = r => new URL(typeof r === 'string' ? r : r.url, TABAN).href, sade = u => u.split('?')[0];
  const cache = m => ({
    async match(r, o) { const u = tam(r); for (const [k, v] of m) if (k === u || (o && o.ignoreSearch && sade(k) === sade(u))) return v.clone(); },
    async put(r, v) { m.set(tam(r), v); }, async delete(r) { return m.delete(tam(r)); }, async keys() { return [...m.keys()].map(url => ({ url })); }
  });
  const caches = { async open(n) { if (!D.has(n)) D.set(n, new Map()); return cache(D.get(n)); }, async keys() { return [...D.keys()]; }, async delete(n) { return D.delete(n); } };
  const st = { cevrimdisi: false };
  const fetch = async r => {
    const u = tam(r); log.push(u); if (st.cevrimdisi) throw new Error('ağ yok');
    const p = u.slice(TABAN.length).split('?')[0];
    if (p === F) return new Response(agKamp(u, log.filter(x => sade(x) === sade(u)).length));
    if (p === 'paket/index.json') return new Response(agDizin(u, log.filter(x => sade(x) === sade(u)).length));
    return new Response('x');
  };
  const self = { registration: { scope: TABAN }, addEventListener: (t, f) => { H[t] = f; }, clients: { claim: async () => {} }, skipWaiting() {} };
  const s = kaynak.replace(/const DIZIN_OZET = '[^']*'/, `const DIZIN_OZET = '${sha(dizinYeni)}'`);
  vm.runInNewContext(s, { self, caches, fetch, crypto, Response, URL, location: new URL(TABAN), setTimeout: (f, t) => setTimeout(f, Math.min(t, 50)), console, Uint8Array, Array, Promise, JSON, Date, Error, Object, decodeURIComponent });
  const olay = async t => { let p; H[t]({ waitUntil: x => { p = x; } }); return p; };
  const iste = async p => { let x; H.fetch({ request: { method: 'GET', url: TABAN + p, mode: 'cors' }, respondWith: y => { x = y; } }); return (await x).text(); };
  return { D, log, st, olay, iste, caches };
}
const dz = v => JSON.stringify({ dosyalar: { 'kamp-idare.json': sha(v) } });
(async () => {
  // 1) Dizin güncel, içerik eski kalmış (bugünkü iPad durumu): etkinleşince onarılır
  let t = kur({ dizinYeni: dz(YENI), agDizin: () => dz(YENI), agKamp: () => YENI });
  let pc = await t.caches.open('ratiop-paket');
  await pc.put(F, new Response(ESKI)); await pc.put('paket/__index__', new Response(JSON.stringify(JSON.parse(dz(YENI)).dosyalar)));
  await t.olay('install'); await t.olay('activate');
  ok(!!(await pc.match('paket/__b__/kamp-idare.json')), 'eski kopya bayat işaretlendi');
  ok(await t.iste(F) === YENI, 'ilk istekte yenisi geldi');
  ok(!(await pc.match('paket/__b__/kamp-idare.json')), 'işaret kalktı');
  let n = t.log.length; ok(await t.iste(F) === YENI && t.log.length === n, 'sonraki istek önbellekten');
  t.st.cevrimdisi = true; ok(await t.iste(F) === YENI, 'çevrimdışı açılıyor');
  // 2) Sunucu ilk istekte eski içeriği veriyor
  t = kur({ dizinYeni: dz(YENI), agDizin: () => dz(YENI), agKamp: (u, k) => k === 1 ? ESKI : YENI });
  await t.olay('install'); await t.olay('activate');
  ok(await t.iste(F) === YENI, 'eski yanıt ikinci adresle aşıldı');
  // 3) Sunucu iki kez eski veriyor: açılır ama kalıcı sayılmaz
  t = kur({ dizinYeni: dz(YENI), agDizin: () => dz(YENI), agKamp: (u, k) => k <= 2 ? ESKI : YENI });
  await t.olay('install'); await t.olay('activate');
  ok(await t.iste(F) === ESKI, 'geçici olarak eskisi açıldı'); ok(await t.iste(F) === YENI, 'sonraki istekte düzeldi');
  // 4) Bayat kopya + internet yok: eskisi açılır
  t = kur({ dizinYeni: dz(YENI), agDizin: () => dz(YENI), agKamp: () => YENI });
  pc = await t.caches.open('ratiop-paket'); await pc.put(F, new Response(ESKI));
  await t.olay('install'); await t.olay('activate'); t.st.cevrimdisi = true;
  ok(await t.iste(F) === ESKI, 'internet yokken eski kopya açılıyor');
  // 5) Kurulumda dizin önce eski gelir; hep eskiyse kurulum başarısız olur (eski sürüm çalışır)
  t = kur({ dizinYeni: dz(YENI), agDizin: (u, k) => k === 1 ? dz(ESKI) : dz(YENI), agKamp: () => YENI });
  await t.olay('install'); ok(true, 'eski dizin yeniden istendi, kurulum tamam');
  t = kur({ dizinYeni: dz(YENI), agDizin: () => dz(ESKI), agKamp: () => YENI });
  ok(await t.olay('install').then(() => false, () => true), 'dizin hep eskiyse kurulum tamamlanmıyor');
  // 6) Gerçek dosyalar birbiriyle uyumlu mu
  const ix = fs.readFileSync(path.join(KOK, 'paket/index.json')); ok(kaynak.includes(`DIZIN_OZET = '${sha(ix)}'`), 'sw.js dizin özeti güncel');
  const kt = Object.entries(JSON.parse(ix).dosyalar).filter(([f, o]) => sha(fs.readFileSync(path.join(KOK, 'paket', f))) !== o); ok(!kt.length, 'bütün paket özetleri tutuyor');
  console.log(hata ? hata + ' hata' : 'hata yok'); process.exit(hata ? 1 : 0);
})();
