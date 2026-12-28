/* Telefon–tablet eşitleme ve çevrimdışı testi (gerçek Firebase SDK + yerel benzetici).
   Önce: npx firebase-tools@14 emulators:start --only auth,firestore --project demo-ratio  (auth 9099, firestore 8085; firestore.rules bu depodan)
   Sonra: NODE_PATH=$(npm root -g) node arac/esitleme_test.js [kök klasör] */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const KOK = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const TUR = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const EK = ";(()=>{const i=firebase.initializeApp;firebase.initializeApp=function(c){const a=i.call(firebase,c);firebase.auth().useEmulator('http://127.0.0.1:9099',{disableWarnings:true});firebase.firestore().useEmulator('127.0.0.1',8085);return a}})();";
const degis = {};   // yol → içerik (güncelleme benzetimi)
const sunucu = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(KOK, p); if (!f.startsWith(KOK) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  let b = fs.readFileSync(f);
  if (degis[p]) b = Buffer.from(degis[p](b.toString('utf8')));
  if (p === '/firebase-config.js') b = Buffer.from("window.RATIO_FIREBASE={apiKey:'demo',authDomain:'demo-ratio.firebaseapp.com',projectId:'demo-ratio',appId:'1:1:web:1'};");
  if (p === '/vendor/firebase-firestore-compat.js') b = Buffer.concat([b, Buffer.from(EK)]);
  r.writeHead(200, { 'Content-Type': TUR[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache' }); r.end(b);
});
let n = 0, hata = 0; const ok = (s, x, ek) => { n++; if (!s) hata++; console.log((s ? '  tamam  ' : '  HATA   ') + x + (ek ? ' · ' + ek : '')); };
const bek = async (p, f, a, t = 15000) => { const s = Date.now(); for (;;) { let r = false; try { r = await p.evaluate(f, a); } catch (e) { r = false; } if (r) return true; if (Date.now() - s > t) return false; await p.waitForTimeout(200); } };   // söz (promise) dönen koşul da beklenir
const kayit = p => p.evaluate(() => { try { return Object.keys(JSON.parse(localStorage.getItem('ratio.kamp.v1')).o).sort(); } catch (e) { return []; } });
const git = async (p, h) => { await p.evaluate(x => { location.hash = x; }, h); await p.waitForTimeout(700); };
async function soru(p, ders, k) {   // madde turunda k soru çöz
  await git(p, `#kamp-${ders}`); await git(p, `#kamp-${ders}-madde`);
  for (let i = 0; i < k; i++) { await p.locator('.km-secler button, .km-secler [role=radio], .km-sec').first().click({ timeout: 6000 }); await p.waitForTimeout(250); const d = p.locator('.km-bar .btn.pri').first(); if (await d.count()) await d.click(); await p.waitForTimeout(300); }
}
async function giris(p, tur, e, s) {
  await git(p, '#hesap'); await p.locator('.hesap-form input[name=e]').fill(e); await p.locator('.hesap-form input[name=p]').fill(s);
  await p.locator(`.hesap-form [data-v=${tur}]`).click();
  return bek(p, () => /ile girişli/.test(document.body.innerText));
}
module.exports = { sunucu, degis, KOK };
(async () => {
  await new Promise(z => sunucu.listen(0, '127.0.0.1', z)); const url = `http://127.0.0.1:${sunucu.address().port}/`;
  const b = await chromium.launch(), ac = async (w, h) => { const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }); const p = await c.newPage(); p.on('pageerror', e => { hata++; console.log('  SAYFA HATASI', e.message.slice(0, 200)); }); await p.goto(url + '#kamp'); await p.waitForTimeout(1500); return { c, p }; };
  const e = `deneme${Date.now()}@ornek.test`, T = await ac(390, 844), I = await ac(820, 1180);
  console.log('1) Hesap');
  await T.p.evaluate(() => { const t = Date.now(); localStorage.setItem('ratio.medeni.a1.v1', JSON.stringify({ v: 1, t, cards: { denemekart: { s: 1, d: 1, due: t, last: t, reps: 1, lapses: 0, t } } })); });
  await soru(T.p, 'umumi', 2); const once = await kayit(T.p); ok(once.length >= 2, 'girmeden önce telefonda kayıt var', once.length + ' kayıt');
  ok(await giris(T.p, 'kayit', e, 'deneme123'), 'telefonda hesap açıldı'); ok(await giris(I.p, 'giris', e, 'deneme123'), 'tablette aynı hesapla girildi');
  console.log('2) Eşitleme');
  ok(await bek(I.p, async () => { try { const s = await firebase.firestore().collection('data/users/' + firebase.auth().currentUser.uid).doc('ratio-medeni-a1').get({ source: 'server' }); return s.exists && !!s.data().cards.denemekart; } catch (e) { return false; } }), 'hesapsız çalışılmış konu ilerlemesi de hesaba gitti');
  const esit = async (ad, t) => { const A = await kayit(T.p), s = Date.now(); const r = await bek(I.p, L => { try { const o = JSON.parse(localStorage.getItem('ratio.kamp.v1')).o; return L.every(k => o[k]); } catch (x) { return false; } }, A, t); ok(r, ad, A.length + ' kayıt, ' + ((Date.now() - s) / 1000).toFixed(1) + ' sn'); };
  await esit('girişten önceki telefon kayıtları tablete geçti');
  await soru(T.p, 'ceza', 3); await esit('telefonda çözülenler tablette göründü');
  await soru(I.p, 'medeni', 2); const L2 = await kayit(I.p);
  ok(await bek(T.p, L => { const o = JSON.parse(localStorage.getItem('ratio.kamp.v1')).o; return L.every(k => o[k]); }, L2), 'tablette çözülenler telefonda göründü', L2.length + ' kayıt');
  console.log('3) İnternet kesik');
  await T.c.setOffline(true); await soru(T.p, 'umumi', 3); const kapali = await kayit(T.p); await soru(I.p, 'borclar', 2); const tab = await kayit(I.p);
  ok(kapali.length > L2.length, 'telefon internetsiz çözmeye devam etti', kapali.length + ' kayıt');
  await T.p.reload(); await T.p.waitForTimeout(2000); ok((await kayit(T.p)).length === kapali.length, 'internetsiz yeniden açılınca kayıt duruyor'); ok(await T.p.evaluate(() => !!document.querySelector('.km-ders, .km-dersler li, .km, main .card')), 'internetsiz açılışta uygulama yüklendi');
  await T.c.setOffline(false); await T.p.evaluate(() => window.dispatchEvent(new Event('online')));
  const hep = [...new Set([...kapali, ...tab])];
  for (const [ad, p] of [['telefon', T.p], ['tablet', I.p]]) ok(await bek(p, L => { const o = JSON.parse(localStorage.getItem('ratio.kamp.v1')).o; return L.every(k => o[k]); }, hep, 40000), `bağlantı gelince ${ad} iki tarafın kaydını da aldı`, hep.length + ' kayıt');
  const oz = p => p.evaluate(() => { const o = JSON.parse(localStorage.getItem('ratio.kamp.v1')).o; return JSON.stringify(Object.keys(o).sort().map(k => [k, o[k].d, o[k].y || 0, o[k].v || 0])); });
  await T.p.waitForTimeout(2500); ok(await oz(T.p) === await oz(I.p), 'iki cihazdaki sonuçlar birebir aynı');
  console.log('4) Kalem notları');
  const KONU = 'ceza-k3_5', M = {};
  for (const [ad, x] of [['T', T], ['I', I]]) {
    const cdp = await x.c.newCDPSession(x.p), kalem = (type, X, Y) => cdp.send('Input.dispatchMouseEvent', { type, x: X, y: Y, button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1, pointerType: 'pen', force: .55 });
    const ac = async () => { await git(x.p, '#konu-' + KONU); await x.p.waitForTimeout(1200); await x.p.locator('[data-act="step"][data-step="oku"]').first().dispatchEvent('click'); await x.p.waitForTimeout(600); };
    const ciz = async i => {
      if (!(await x.p.evaluate(() => window.RATIO_OKI.OKI.acik))) { await x.p.locator('[data-act="oku-kalem"]').first().dispatchEvent('click'); await x.p.locator('.oki-bar [data-k="arac"][data-v="fos"]').first().dispatchEvent('click'); await x.p.waitForTimeout(400); }
      const h = await x.p.evaluate(i => { const p = document.querySelectorAll('article.sec .sec-body [data-bi] p')[i]; p.scrollIntoView({ block: 'center' }); const r = document.createRange(); r.selectNodeContents(p); const k = r.getClientRects()[0]; return { x0: k.left + 4, x1: k.left + k.width * .6, y: k.top + k.height / 2 }; }, i);
      await x.p.waitForTimeout(250); await kalem('mousePressed', h.x0, h.y); for (let j = 1; j <= 12; j++) await kalem('mouseMoved', h.x0 + (h.x1 - h.x0) * j / 12, h.y + Math.sin(j)); await kalem('mouseReleased', h.x1, h.y); await x.p.waitForTimeout(900);
    };
    const say = () => x.p.evaluate(async () => { const { KLM } = window.RATIO_OKI; let n = 0; for (const k in KLM.notlar) n += KLM.notlar[k].s.length; return n; });
    const ids = () => x.p.evaluate(() => { const { KLM } = window.RATIO_OKI, o = []; for (const k in KLM.notlar) KLM.notlar[k].s.forEach(s => o.push(k + s.id)); return o.sort().join(); });
    M[ad] = { ac, ciz, say, ids, p: x.p };
  }
  const notBek = (m, n, t = 25000) => bek(m.p, n => { const { KLM } = window.RATIO_OKI; let k = 0; for (const a in KLM.notlar) k += KLM.notlar[a].s.length; return k === n; }, n, t);
  await M.I.ac(); await M.I.ciz(0); await M.I.ciz(1); const c1 = await M.I.say(); ok(c1 === 2, 'tablette iki çizgi çizildi', c1 + '');
  await M.T.ac(); ok(await notBek(M.T, 2), 'tabletteki boyama telefona geçti');
  ok(await T.p.evaluate(() => { const { OKI } = window.RATIO_OKI; return [...document.querySelectorAll('#view article.sec')].some(a => { const st = OKI.kat.get(a); return st && st.hl.length + (OKI.mut.get(a) || []).length > 0; }); }), 'telefonda ekrana da çizildi');
  await T.c.setOffline(true); await M.T.ciz(0); await M.I.ciz(2); await I.p.waitForTimeout(5000);
  await T.c.setOffline(false); await T.p.evaluate(() => window.dispatchEvent(new Event('online')));
  ok(await notBek(M.T, 4, 40000) && await notBek(M.I, 4, 40000), 'telefonda internetsiz + tablette aynı anda çizilenler birleşti', `${await M.T.say()} / ${await M.I.say()}`);
  await I.p.locator('.oki-bar [data-k="geri"]').first().click(); await I.p.waitForTimeout(800); const g = await M.I.say();
  ok(g === 3 && await notBek(M.T, 3, 30000), 'tablette geri alınan çizgi telefonda da kalktı', `${await M.T.say()} / ${g}`); ok(await M.T.ids() === await M.I.ids(), 'kalem notları iki cihazda aynı');
  ok(await T.p.evaluate(async () => { try { await firebase.firestore().collection('data/users/baskasi').doc('ratio-kamp').get({ source: 'server' }); return false; } catch (e) { return e.code === 'permission-denied'; } }), 'başka hesabın kaydı okunamıyor');
  await I.p.locator('[data-act="step"][data-step="kartlar"], [data-act="step"][data-step="kart"]').first().dispatchEvent('click').catch(() => {});
  console.log('5) Bütün içerik internetsiz');
  const inBek = (p, t = 200000) => bek(p, async () => { const L = Object.keys((await (await fetch('paket/index.json')).json()).dosyalar), c = await caches.open('ratiop-paket'), v = new Set((await c.keys()).map(r => decodeURIComponent(new URL(r.url).pathname.split('/paket/')[1]))); return L.every(f => v.has(f)) && ![...v].some(x => x.startsWith('__b__/')); }, null, t);
  let t0 = Date.now(); ok(await inBek(T.p), 'bütün paketler kendiliğinden indi', ((Date.now() - t0) / 1000).toFixed(0) + ' sn');
  const D = await T.p.evaluate(async () => (await (await fetch('paket/kamp.json')).json()).dersler.map(x => ({ id: x.id, d: x.duraklar.map(y => y.id) })));
  const gez = async ad => {
    const eks = []; let n = 0;
    for (const d of D) for (const h of [d.id, d.id + '-' + d.d[d.d.length - 1], d.id + '-kartlar', d.id + '-sabah', d.id + '-prova', d.id + '-test']) { await T.p.evaluate(x => { location.hash = x; }, '#kamp-' + h); n++; await T.p.waitForTimeout(120); if (!(await bek(T.p, () => { const t = document.querySelector('.km') && document.querySelector('.km').innerText; return t && t.length > 40 && !/Hazırlanıyor…|yüklenemedi|Çevrimdışı/.test(t); }, null, 4000))) eks.push(h); }
    ok(!eks.length, ad + ': kamp ekranları açılıyor', `${n - eks.length}/${n}` + (eks.length ? ' eksik: ' + eks.slice(0, 8).join(', ') : ''));
    const K = await T.p.evaluate(async () => (await (await fetch('paket/katalog.json')).json()).dersler.map(x => { const k = x.konular.filter(y => y.paket); return k.length ? x.id + '-' + k[k.length - 1].id : null; }).filter(Boolean)), ek2 = [];
    for (const k of K) { await T.p.evaluate(x => { location.hash = x; }, '#konu-' + k); await T.p.waitForTimeout(250); if (!(await bek(T.p, () => document.querySelector('[data-act="step"]') && !/yüklenemedi/.test(document.body.innerText), null, 5000))) ek2.push(k); }
    ok(!ek2.length, ad + ': ders konuları açılıyor', `${K.length - ek2.length}/${K.length}` + (ek2.length ? ' eksik: ' + ek2.join(', ') : ''));
  };
  await git(T.p, '#kamp'); await T.c.setOffline(true); await T.p.reload(); await T.p.waitForTimeout(1500); await gez('internetsiz');
  console.log('6) Güncellemeden hemen sonra internet kesilirse');
  await T.c.setOffline(false);
  degis['/sw.js'] = x => x.replace(/const SURUM = 'ratio-[0-9a-f]+'/, "const SURUM = 'ratio-000000000001'");
  degis['/paket/index.json'] = x => { const j = JSON.parse(x); for (const k in j.dosyalar) if (/^(kamp-|ceza|medeni)/.test(k)) j.dosyalar[k] = 'yeni' + j.dosyalar[k]; return JSON.stringify(j); };
  degis['/paket/kamp-umumi.json'] = x => x.replace(/^\{/, '{"yeniSurum":1,');
  await T.p.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); await r.update(); });
  ok(await bek(T.p, async () => { const r = await navigator.serviceWorker.getRegistration(); return !!r.waiting; }, null, 30000), 'yeni sürüm indi, bekliyor');
  let kes = false; await T.c.route('**/paket/**', r => kes ? r.abort() : r.continue()); kes = true;   // paketler yenilenemeden internet gidecek
  await T.p.evaluate(async () => { (await navigator.serviceWorker.getRegistration()).waiting.postMessage('atla'); }); await T.p.waitForTimeout(3500);
ok(await bek(T.p, async () => { const k = (await caches.keys()).filter(x => /^ratio-/.test(x)); return k.length === 1 && k[0] === 'ratio-000000000001'; }), 'yeni sürüme geçti'); await T.c.setOffline(true);
  await gez('güncelleme sonrası internetsiz');
  kes = false; await T.c.unroute('**/paket/**'); await T.c.setOffline(false); await T.p.reload(); t0 = Date.now(); ok(await inBek(T.p), 'bağlanınca değişen paketler yenilendi', ((Date.now() - t0) / 1000).toFixed(0) + ' sn');
  ok(await T.p.evaluate(async () => { const c = await caches.open('ratiop-paket'); return !!(await (await c.match('paket/kamp-umumi.json')).json()).yeniSurum; }), 'önbellekteki paket yeni sürüm');
  await b.close(); sunucu.close(); console.log(`${n} denetim, ${hata} hata`); process.exit(hata ? 1 : 0);
})().catch(e => { console.log('TEST DURDU', e.message.slice(0, 500)); process.exit(2); });
