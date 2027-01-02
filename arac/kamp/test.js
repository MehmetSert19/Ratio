// Vize Kampı testi. Kullanım: node arac/kamp/test.js [--gercek]
// Varsayılan: arac/kamp/ornek verisi (medeni ve maliye yerine sanal paket; depoya yazılmaz), sınav tarihleri bugüne göre.
// --gercek: paket/kamp.json ve hazır paketlerle her durağın her adımı gezilir (taşma ve hata denetimi).
// Ekran görüntüleri: arac/cikti/kamp-*.png
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..', '..'), OUT = path.join(ROOT, 'arac', 'cikti'); fs.mkdirSync(OUT, { recursive: true });
const GERCEK = process.argv.includes('--gercek'), SEC = process.argv.slice(2).filter(x => !x.startsWith('--'));   // --gercek deniz roma: yalnız bu dersler
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const oku = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'ornek', f), 'utf8'));
const G = oku('genel.json'), D1 = oku('d1.json');
const gun = n => { const d = new Date(Date.now() + n * 864e5), p = x => String(x).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T09:00`; };
const DUR = [1, 2, 3].map(n => Object.assign({}, D1, { id: 'd' + n, no: n, ad: n === 1 ? D1.ad : n === 2 ? 'Yorum, boşluk ve dürüstlük kuralı' : 'Kişilik ve ehliyet', agirlik: 4 - n }));
const paket = (d, ad, kisa) => Object.assign({}, G, { ders: d, ad, kisa, duraklar: DUR });
const dz = DUR.map(o => ({ id: o.id, no: o.no, ad: o.ad, dk: o.dk, agirlik: o.agirlik, n: [8, 4, 3, 5, 8] }));
const SANAL = GERCEK ? {} : {
  '/paket/kamp.json': { v: 1, dersler: [{ id: 'medeni', ad: 'Medeni Hukuk', kisa: 'Medeni', sinav: gun(13), hazir: true, duraklar: dz }, { id: 'maliye', ad: 'Maliye', kisa: 'Maliye', sinav: gun(13).replace('09:00', '13:00'), hazir: true, duraklar: dz }, { id: 'borclar', ad: 'Borçlar Hukuku Genel Hükümler', sinav: gun(14), hazir: false }, { id: 'thl', ad: 'Türk Hukuk Tarihi', sinav: gun(24), hazir: false, not: 'TEK 15:00 · ÇİFT 17:00' }, { id: 'roma', ad: 'Roma Hukuku', sinav: gun(-2), hazir: false }] },
  '/paket/kamp-medeni.json': paket('medeni', 'Medeni Hukuk', 'Medeni'), '/paket/kamp-maliye.json': paket('maliye', 'Maliye', 'Maliye')
};
const srv = http.createServer((q, r) => {
  if (srvKapali) return q.socket.destroy();
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  if (SANAL[p]) { r.writeHead(200, { 'Content-Type': MIME['.json'] }); return r.end(JSON.stringify(SANAL[p])); }
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
let gecen = 0, srvKapali = false; const err = [];
const ok = (k, m) => { if (k) gecen++; else err.push(m); };

async function sayfa(b, w, h, tema) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', deviceScaleFactor: w < 500 ? 2 : 1, hasTouch: true, colorScheme: tema === 'koyu' ? 'dark' : 'light' });
  await ctx.addInitScript(() => {   // sahte Türkçe ses: başsız tarayıcıda ses yok
    window.__soz = []; const s = { cancel() {}, getVoices: () => [], speak(u) { window.__soz.push(u.text); setTimeout(() => u.onend && u.onend(), 400); } };
    Object.defineProperty(window, 'speechSynthesis', { value: s, configurable: true }); window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  });
  const pg = await ctx.newPage(); pg.setDefaultTimeout(5000);
  pg.on('pageerror', e => err.push(`${w} pageerror: ${e.message}`));
  pg.on('console', m => { if (m.type() === 'error' && !/firebase|favicon|net::ERR/i.test(m.text())) err.push(`${w} console: ${m.text()}`); });
  return { ctx, pg };
}
/* taşma: sayfa yana kaymaz, hiçbir düğme 44 px'in altında değil, metin 12,5 px altına inmez */
async function denet(pg, ad) {
  const r = await pg.evaluate(() => {
    const W = document.documentElement.clientWidth, tas = [], kucuk = [], ince = [];
    document.querySelectorAll('.km *, .km-ses *, .km-lgp:not([hidden]) *').forEach(e => {
      const q = e.getBoundingClientRect(); if (!q.width || !q.height || e.closest('#klm-yer,.klm-yer')) return;
      if (q.right > W + 1 && !e.closest('.tbl-wrap,.tl')) tas.push((e.className.baseVal || e.className || e.tagName) + ' ' + Math.round(q.right));
      if (e.matches('button,summary') && !e.matches('.km-link') && q.height < 43.5) kucuk.push(e.className + ' ' + e.textContent.slice(0, 20) + ' ' + Math.round(q.height));
      if (e.ownerSVGElement) return;   // çizim içi yazı ölçekle büyür
      if (e.childNodes.length && [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && parseFloat(getComputedStyle(e).fontSize) < 12.5 && parseFloat(getComputedStyle(e).fontSize) > 0) ince.push(e.className + ' ' + getComputedStyle(e).fontSize);
      if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflowX === 'visible' && e.clientWidth && getComputedStyle(e).display !== 'inline' && !e.closest('.km-akis,.km-iki-s,.km-harita,.km-agac')) tas.push('içerik ' + (e.className || e.tagName) + ' ' + e.scrollWidth + '>' + e.clientWidth);
    });
    return { tas: [...new Set(tas)].slice(0, 4), kucuk: [...new Set(kucuk)].slice(0, 4), ince: [...new Set(ince)].slice(0, 4), yatay: document.documentElement.scrollWidth > W };
  });
  ok(!r.yatay && !r.tas.length, `${ad}: taşma ${r.tas.join(' | ')}`); ok(!r.kucuk.length, `${ad}: küçük dokunma hedefi ${r.kucuk.join(' | ')}`); ok(!r.ince.length, `${ad}: küçük yazı ${r.ince.join(' | ')}`);
}
async function tur(b, url, w, h, tema) {
  const { ctx, pg } = await sayfa(b, w, h, tema), et = `${w}${tema ? '-' + tema : ''}`;
  const git = async h2 => { await pg.evaluate(x => { location.hash = x; }, h2); await pg.waitForTimeout(350); };
  const foto = async (ad, tam) => { await pg.waitForTimeout(260); await denet(pg, `${et} ${ad}`); await pg.screenshot({ path: path.join(OUT, `kamp-${et}-${ad}.png`), fullPage: !!tam }); };
  const tik = async s => { await pg.locator(s).first().click(); await pg.waitForTimeout(50); };
  const pri = () => tik('.km-bar .btn.pri'), kay = k => pg.evaluate(x => (JSON.parse(localStorage.getItem('ratio.kamp.v1') || '{"o":{}}').o || {})[x], k);
  await pg.goto(url + '#bugun'); await pg.waitForTimeout(1300);
  ok(await pg.locator('.km-bugun').count() === 1, et + ' Bugün kartı yok'); await pg.screenshot({ path: path.join(OUT, `kamp-${et}-bugun.png`) });
  await git('#kamp'); await foto('ana', true);
  ok(await pg.locator('.km-plan li').count() >= 2, et + ' plan boş');
  ok(new Set(await pg.locator('.km-plan li b').allTextContents().then(L => L.map(x => x.split(' ')[0]))).size >= 2, et + ' planda iki ders yok');
  await git('#kamp-medeni'); await foto('ders', true);
  /* ısınma: bütün türler; w1 ve w3 bilerek yanlış */
  await git('#kamp-medeni-d1'); await foto('w-kanca'); await tik('[data-act="km-kanca"]'); await pri(); await foto('w-resim'); await pri();
  for (const q of D1.isinma.sorular) {
    const yan = q.id === 'w1' || q.id === 'w3';
    if (q.t === 'dy') await tik(`.km-dy [data-v="${(q.d ? 1 : 0) ^ (yan ? 1 : 0)}"]`);
    else if (q.t === 'sec' || q.t === 'fazla') await tik(`.km-secler [data-v="${q.a}"]`);
    else if (q.t === 'bosluk') { await foto('w-bosluk'); await tik(`.km-secler [data-v="${q.o.indexOf(q.a)}"]`); }
    else {
      const n = (q.c || q.o).length, sr = [...Array(n).keys()]; if (yan) [sr[0], sr[1]] = [sr[1], sr[0]];
      for (let i = 0; i < n; i++) { await tik(`.km-havuz [data-v="${sr[i]}"]`); if (i === 1) await foto('w-' + q.t); }
      await pri();
    }
    ok(await pg.locator(`.km-geri.${yan ? 'no' : 'ok'}`).count() === 1, `${et} ${q.id} geri bildirimi yanlış`);
    if (['w1', 'w2', 'w3'].includes(q.id)) await foto('w-' + q.id + '-cvp');
    await pri();
  }
  await foto('w-sonuc'); ok((await pg.locator('.km-buyuk').textContent()) === '6/8', et + ' ısınma puanı ' + await pg.locator('.km-buyuk').textContent());
  ok((await kay('medeni/d1/w1')).y === 1 && (await kay('medeni/d1/~1')).d === 1, et + ' ısınma kaydı');
  /* tekrar */
  await pri(); await pg.waitForTimeout(500); await foto('tekrar'); await foto('tekrar-tam', true);
  ok(await pg.locator('.km-b .pill.warn').count() === 2, et + ' "Isınmada kaçırdın" işareti');
  ok(await pg.locator('.km-fig img').count() === 1, et + ' fig şeması yüklenmedi');
  await tik('[data-act="km-perde"]'); ok(await pg.evaluate(() => getComputedStyle(document.querySelector('.km-metin strong')).color) === 'rgba(0, 0, 0, 0)', et + ' perde kapanmadı');
  await foto('perde'); await tik('.km-metin strong'); ok(await pg.evaluate(() => getComputedStyle(document.querySelector('.km-metin strong')).color) !== 'rgba(0, 0, 0, 0)', et + ' perde kelimesi açılmadı');
  await tik('[data-act="km-perde"]'); await tik('#sec-b1 [data-act="km-madde"]'); ok(await pg.locator('#sec-b1 .km-mx:visible').count() === 1, et + ' madde çipi');
  await pg.locator('#sec-b1 .km-mx').first().scrollIntoViewIfNeeded(); await foto('madde');
  await tik('#sec-b1 [data-act="km-yokla"]'); await tik('#sec-b1 [data-act="km-bil"][data-v="0"]'); ok((await kay('medeni/d1/b1')).y === 1, et + ' yokla deftere düşmedi');
  await pg.evaluate(() => scrollTo(0, 0)); await tik('[data-act="km-dinle"]'); await pg.waitForTimeout(1300); ok((await pg.evaluate(() => window.__soz.length)) > 2 && await pg.locator('.km-ses').count() === 1, et + ' dinle'); await foto('dinle'); await tik('.km-ses [data-v="kapat"]');
  /* kalem: b1 öz satırına bir çizgi, yenileyince kalır */
  await pg.evaluate(() => scrollTo(0, 0)); await tik('.oki-bar [data-k="ac"]'); await pg.waitForTimeout(300);
  await pg.evaluate(() => document.querySelector('#sec-b1 .km-oz').scrollIntoView({ block: 'center' })); await pg.waitForTimeout(200);
  const r = await pg.locator('#sec-b1 .km-oz').boundingBox(), cdp = await ctx.newCDPSession(pg);
  const kl = (type, x, y) => cdp.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1, pointerType: 'pen', force: .5 });
  await kl('mousePressed', r.x + 24, r.y + 14); for (let i = 1; i <= 12; i++) await kl('mouseMoved', r.x + 24 + i * 14, r.y + 14); await kl('mouseReleased', r.x + 192, r.y + 14); await pg.waitForTimeout(1500);
  const cz = () => pg.evaluate(() => { const n = window.RATIO_OKI.KLM.notlar['kamp-medeni-d1/oku/b1']; return n ? n.s.length : 0; });
  ok(await cz() === 1, et + ' OKI çizgisi yok'); await pg.screenshot({ path: path.join(OUT, `kamp-${et}-kalem.png`) }); await tik('.oki-bar [data-k="bitti"]');
  await pg.reload(); await pg.waitForTimeout(1600); ok(await cz() === 1, et + ' OKI çizgisi yenileyince kayboldu'); ok(await pg.locator('.km-adim [aria-current]').getAttribute('data-i') === '1', et + ' adım belleği');
  /* hap */
  await tik('[data-act="km-adim-bitir"]'); await foto('hap-kapali');
  for (const x of D1.hap) { for (let i = 0; i < x.sorular.length; i++) await pri(); if (x.id !== 'h3') await foto('hap-' + x.id, true); await tik(`.km-bar [data-act="km-bil"][data-v="${x.id === 'h2' ? 0 : 1}"]`); await pri(); }
  await foto('hap-son'); ok((await kay('medeni/d1/h2')).y === 1 && (await kay('medeni/d1/~3')).d === 1, et + ' hap kaydı');
  /* dene: t1 yanlış, t2 kararsız doğru, kalanı doğru */
  await pri(); await foto('dene'); ok(!(await pg.locator('.km-sag').textContent()).includes('[['), et + ' [[ ]] cevaptan önce görünüyor');
  for (const t of D1.dene) {
    const dg = t.c.findIndex(c => c.d), v = t.id === 't1' ? (dg + 1) % 3 : dg; ok(await pg.locator('.km-hata').count() === 0, et + ' hata işareti erken');
    await tik(`.km-kagit[data-v="${v}"]`); await tik(t.id === 't2' ? '.km-bar .btn:not(.pri)' : '.km-bar .btn.pri');
    ok(await pg.locator('.km-hata').count() === 2, `${et} ${t.id} hata işareti`); if (t.id === 't1') await foto('dene-cvp', true); await pri();
  }
  await foto('dene-son'); ok((await kay('medeni/d1/t1')).y === 1 && (await kay('medeni/d1/t2')).y === 1 && !(await kay('medeni/d1/t3')).y, et + ' dene defteri');
  /* kartlar: ilki bilemedim → oturumda geri gelir */
  await pri(); await foto('kart'); let n = 0;
  while (await pg.locator('.km-kart').count() && n < 20) { await tik('.km-bar [data-act="km-cevir"]'); if (!n) await foto('kart-arka'); await tik(`.km-not [data-g="${n === 0 ? 1 : n === 1 ? 2 : 3}"]`); n++; }
  ok(n === 9, `${et} kart sayısı ${n} (8 + 1 yeniden)`); await foto('kart-son'); ok((await kay('medeni/d1/~5')).d === 1, et + ' durak bitmedi'); ok((await pg.locator('.km-sonuc h2').textContent()) === 'Durak tamam', et + ' durak sonu');
  await git('#kamp-medeni-defter'); await foto('defter', true); ok(await pg.locator('.km-ylist li').count() === 7, et + ' defter sayısı ' + await pg.locator('.km-ylist li').count());
  await tik('[data-act="km-tek"]'); await pg.waitForTimeout(300); ok(await pg.locator('.km-tur').count() === 1, et + ' defterden tur'); await foto('tur');
  await git('#kamp'); await tik('[data-act="km-bes"]'); await pg.waitForTimeout(400); ok(await pg.locator('.km-ilr').textContent().then(x => /1\/8/.test(x)), et + ' 5 dakikalık tur 8 öğe değil');
  await git('#kamp-medeni-kartlar'); await foto('kartlar'); await git('#kamp-medeni-sabah'); await foto('sabah', true); await tik('[data-act="km-perde"]'); await foto('sabah-perde'); await tik('[data-act="km-perde"]');
  /* yazılı */
  await git('#kamp-medeni-yazili'); await foto('yazili-bas'); await tik('[data-act="km-y-basla"]'); await foto('yazili'); await tik('[data-act="km-y-kalem"][data-v="k"]'); await pg.waitForTimeout(700); await foto('yazili-kalem', true); ok(await pg.locator('#klm-yer canvas').count() > 0, et + ' kalem sayfası yok');
  await pri(); await pri(); await tik('[data-act="km-y-olcut"]'); await foto('yazili-olcut', true); await pri(); await pri(); ok((await kay('medeni/yazili/y1')).p === 20, et + ' yazılı puanı');
  /* test */
  await git('#kamp-medeni-test'); await tik('[data-act="km-s-basla"]'); await tik('.km-sec[data-v="1"]'); await foto('test'); await pri(); await tik('.km-sec[data-v="0"]'); await pri(); await tik('[data-act="km-s-onay"]'); await foto('test-onay'); await tik('[data-act="km-s-gonder"]'); await foto('test-sonuc', true);
  ok((await kay('medeni/test/s1')).p === 33, et + ' test puanı'); await tik('.km-ylist button'); await foto('test-cozum', true); await tik('[data-act="km-bolum"]'); await pg.waitForTimeout(600); ok(await pg.locator('#sec-b2').count() === 1, et + ' testten bölüme dönüş');
  if (w === 390 || w === 820) await araclar(pg, { git, foto, tik, pri, kay, et });
  await git('#dersler'); ok(await pg.locator('.km').count() === 0, et + ' kamptan çıkış');
  await ctx.close();
}
/* çalışma araçları: zayıf bölümler, kapat–anlat, madde ve sayı, karışık prova */
async function araclar(pg, { git, foto, tik, pri, kay, et }) {
  const yenile = async () => { await pg.reload(); await pg.waitForTimeout(1300); };
  await git('#kamp-medeni'); await foto('ders-tur', true); ok(await pg.locator('.km-turlar a').count() === 4, et + ' çalışma turları'); const zy = await pg.locator('.km-zyf li').count(); ok(zy >= 1 && zy <= 3, et + ' zayıf bölüm sayısı ' + zy);
  await git('#kamp-maliye'); ok(await pg.locator('.km-zyf').count() === 0, et + ' kayıtsız derste zayıf kutusu');
  /* kapat–anlat: ilk bölüm hiç (tekrar bak), ikincisi tam (tamam) */
  await git('#kamp-medeni-anlat'); await tik('[data-act="km-a-sure"]'); ok(await pg.locator('.km-anl [data-sure]').count() === 1, et + ' anlat sayacı'); await foto('anlat'); await pri();
  ok(await pg.locator('.km-anl .km-olcut button').count() >= 3, et + ' anlat listesi'); const k1 = await pg.locator('.km-anl .km-olcut button').first().getAttribute('data-k'); await tik('.km-anl .km-olcut button'); await foto('anlat-liste', true);
  await tik('.km-anl .km-olcut button'); await pri(); const r1 = await kay(k1); ok(r1.y === 1 && r1.p === 0 && r1.v > Date.now() - 1e3, et + ' anlat kaydı ' + JSON.stringify(r1)); await foto('anlat-sonuc', true); await pri();
  await yenile(); ok(/^2\//.test(await pg.locator('.km-ilr').textContent()), et + ' anlat turu yenileyince sürmedi'); await pri();
  const n = await pg.locator('.km-anl .km-olcut button').count(), k2 = await pg.locator('.km-anl .km-olcut button').first().getAttribute('data-k'); for (let i = 0; i < n; i++) await pg.locator('.km-anl .km-olcut button').nth(i).click(); await pri(); ok((await kay(k2)).p === 100 && !(await kay(k2)).y, et + ' anlat tamam');
  await git('#kamp-medeni-defter'); await foto('defter2', true); ok(await pg.locator(`.km-ylist [data-k="${k1}"]`).count() === 1, et + ' anlat defterde yok');
  await git('#kamp-medeni-d1'); await tik('[data-act="km-adim"][data-i="1"]'); await tik('#sec-b2 [data-act="km-anlat-tek"]'); await pg.waitForTimeout(400); ok(await pg.locator('.km-tur .km-anl').count() === 1, et + ' bölümden kapat–anlat'); await pri(); await pri(); await pri(); await pg.waitForTimeout(500); ok(await pg.locator('#sec-b2').count() === 1, et + ' bölüme dönüş');
  /* madde ve sayı: birincisi yanlış, gerisi doğru; sonraki turda yanlış önce gelir */
  await git('#kamp-medeni-madde'); await foto('madde-tur'); let i = 0, ky = '';
  const N = +(await pg.locator('.km-ilr .tnum').textContent()).split('/')[1]; ok(N >= 6 && N <= 10, et + ' madde turu ' + N);
  while (await pg.locator('.km-secler').count() && i < 12) { ok(await pg.locator('.km-sec').count() === 4, et + ' madde şık sayısı'); if (!i) ky = await pg.locator('.km-sec').first().getAttribute('data-k'); await tik(`.km-sec[data-v="${i ? 0 : 1}"]`); if (i < 2) await foto('madde-cvp' + i); await pri(); i++; }
  ok(i === N && (await pg.locator('.km-buyuk').textContent()) === `${N - 1}/${N}`, et + ' madde sonucu'); await foto('madde-son'); ok((await kay(ky)).y === 1, et + ' madde defteri');
  await tik('[data-act="km-tur-yeni"]'); ok(await pg.locator('.km-sec').first().getAttribute('data-k') === ky, et + ' yanlış madde önce gelmedi');
  /* prova: üç soru işaretle, yenile, gönder */
  await git('#kamp-medeni-prova'); await foto('prova-bas'); await tik('[data-act="km-p-basla"][data-v="10"]'); await foto('prova', true); const S3 = await pg.locator('.km-nokta button').count(); ok(S3 === 7, et + ' prova soru sayısı ' + S3);
  for (let j = 0; j < 3; j++) { await tik('.km-sec'); ok(await pg.locator('.km-sec.d,.km-sec.y,.km-hata,.km-kn').count() === 0 && !/\[\[/.test(await pg.locator('.km-test').textContent()), et + ' provada erken açıklama'); await pri(); }
  await yenile(); ok(await pg.locator('.km-nokta .dolu').count() === 3 && await pg.locator('.km-sure').count() === 1, et + ' prova yenileyince kayboldu');
  await tik('[data-act="km-s-onay"]'); await tik('[data-act="km-s-gonder"]'); await foto('prova-sonuc', true); ok((await kay('medeni/prova/~')).p >= 0 && await pg.locator('.km-dok li').count() >= 2, et + ' prova sonucu');
  await yenile(); ok(await pg.locator('.km-dok').count() === 1, et + ' prova sonucu yenileyince kayboldu'); await tik('[data-act="km-s-git"][data-i="0"]'); await foto('prova-cozum', true); await tik('[data-act="km-bolum"]'); await pg.waitForTimeout(600); ok(await pg.locator('.km-b').count() > 0, et + ' provadan bölüme dönüş');
}
/* hesaplar: birleştirme, sınava göre aralık, sınav öncesi plan */
async function hesap(b, url) {
  const { ctx, pg } = await sayfa(b, 390, 800); await pg.goto(url + '#kamp'); await pg.waitForTimeout(1200);
  const r = await pg.evaluate(() => {
    const T = window.RATIO_KAMP_T, o = {}, e = T.D().dersler[0], g = n => { const d = new Date(Date.now() + n * 864e5); d.setHours(23, 59); e.sinav = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}T23:59`; };
    const a = T.temiz({ o: { x: { t: 1, d: 0 }, z: { t: 9, d: 1 } } }), b = T.temiz({ j: JSON.stringify({ x: { t: 5, d: 1 }, z: { t: 2, d: 0 } }) }), m = T.birlestir(a, b), m2 = T.birlestir(b, a); o.bir = m.o.x.d === 1 && m.o.z.d === 1 && JSON.stringify(m.o.x) === JSON.stringify(m2.o.x);
    const k = 'medeni/d1/k1'; g(13); o.uc = T.aralik(k, 3); o.zor = T.aralik(k, 2); T.kartNot(k, 3); o.alti = T.aralik(k, 3); g(4); o.sikis = T.aralik(k, 3); g(2); o.iki = T.aralik(k, 3); g(1); o.bir1 = [T.aralik(k, 3), T.aralik(k, 1)];
    T.R().o['medeni/d1/k2'] = { t: Date.now() - 2 * 864e5, g: 2, v: 9e15 }; o.son2 = T.vadeli('medeni/d1/k2'); g(10); o.son10 = T.vadeli('medeni/d1/k2');
    g(1); o.plan = T.plan().G.map(x => x.tip + ':' + (x.d || '')); return o;
  });
  ok(r.bir, 'birleştirme'); ok(r.uc === 3 && r.zor === 1 && r.alti === 6 && r.sikis === 2 && r.iki === 1 && r.bir1[0] === null && r.bir1[1] === 1, 'aralık ' + JSON.stringify(r)); ok(r.son2 && !r.son10, 'son iki gün'); ok(r.plan.includes('sabah:medeni') && !r.plan.some(x => /maliye|durak/.test(x)), 'sınav öncesi plan ' + r.plan);
  /* çalışma programı: gerçek paketle, tarihleri ileri sararak bütün günler gezilir; her ders kendi bloklarında biter */
  const gercek = JSON.parse(fs.readFileSync(path.join(ROOT, 'paket', 'kamp.json'), 'utf8'));
  if (gercek.program) {
    const s2 = await pg.evaluate(D2 => {
      const T = window.RATIO_KAMP_T, D = T.D(), R = T.R(), U = T.U(), N = Date.now, son = {}, sira = []; Object.assign(D, D2); R.o = {}; U.oto = 0; const bos = [];
      for (const g of Object.keys(D2.program).sort()) {
        const t0 = new Date(g + 'T07:00').getTime(); Date.now = () => t0; const pl = T.plan();
        if (!pl.program) { bos.push(g); continue; } if (!pl.G.length) bos.push(g + ' boş');
        sira.push(g.slice(5) + ' ' + pl.G.map(x => (x.d || '') + '·' + x.tip + (x.k ? x.k.no : '')).join(' '));
        if (g < '2026-12-22') continue;
        pl.G.forEach(x => { if (x.k) { for (let i = 1; i < 6; i++) R.o[`${x.d}/${x.k.id}/~${i}`] = { t: t0 + 36e5, d: 1 }; son[x.d] = g; } if (x.tip === 'yazili') R.o[x.d + '/yazili/y1'] = { t: t0 + 36e5, p: 70 }; if (x.tip === 'test') R.o[x.d + '/test/s1'] = { t: t0 + 36e5, p: 70 }; });
        const pl2 = T.plan(); if (pl2.G.length !== pl.G.length || pl2.G.some((x, i) => x.k && !x.ok)) bos.push(g + ' tikli liste değişti');
      }
      Date.now = N; const eks = D2.dersler.filter(e => e.hazir && e.duraklar.some(k => !R.o[`${e.id}/${k.id}/~5`])).map(e => e.id);
      return { bos, eks, son, sira, sinav: Object.fromEntries(D2.dersler.map(e => [e.id, e.sinav.slice(0, 10)])) };
    }, gercek);
    if (process.argv.includes('--program')) console.log(s2.sira.join('\n'), s2.son);
    ok(!s2.bos.length, 'program boş gün ' + s2.bos); ok(!s2.eks.length, 'programda bitmeyen ders ' + s2.eks); ok(Object.keys(s2.son).every(d => s2.son[d] < s2.sinav[d]), 'durak sınav gününe kaldı ' + JSON.stringify(s2.son));
    /* yetişme planı: 28 Aralık'ta hiç başlamamış biri; her durağın en az hızlı tekrarı ve hapı sınavdan önce planlanır */
    const s3 = await pg.evaluate(D2 => {
      const T = window.RATIO_KAMP_T, D = T.D(), R = T.R(), U = T.U(), N = Date.now, bos = [], sira = []; Object.assign(D, D2); R.o = {}; U.oto = 0; U.hz = 0; let ger = null, hizli = 0;
      for (const g of Object.keys(D2.program).sort()) {
        if (g < '2026-12-28') continue; const t0 = new Date(g + 'T07:00').getTime(); Date.now = () => t0; if (!ger) { ger = T.geride(); U.hz = 1; } const pl = T.plan();
        sira.push(g.slice(5) + ' ' + pl.G.map(x => (x.d || '') + '·' + x.tip + (x.k ? x.k.no + (x.k.hz ? 'h' : '') : '')).join(' '));
        pl.G.forEach(x => { if (!x.k) return; for (const i of x.k.hz ? [2, 3] : [1, 2, 3, 4, 5]) R.o[`${x.d}/${x.k.id}/~${i}`] = { t: t0 + 36e5, d: 1 }; if (x.k.hz) hizli++; });
        const p2 = T.plan(); if (p2.G.length !== pl.G.length || p2.G.some(x => x.k && !x.ok)) bos.push(g);
      }
      Date.now = N; U.hz = 0; const eks = D2.dersler.filter(e => e.hazir).flatMap(e => e.duraklar.filter(k => !R.o[`${e.id}/${k.id}/~3`]).map(k => e.id + '/' + k.id)); R.o = {};
      return { ger, hizli, bos, eks, sira };
    }, gercek);
    if (process.argv.includes('--program')) console.log(s3.sira.join('\n'), s3.ger, s3.hizli);
    ok(!s3.bos.length && !s3.eks.length && s3.ger.length > 0 && s3.hizli > 0, 'yetişme planı ' + JSON.stringify({ ger: s3.ger, hizli: s3.hizli, bos: s3.bos, eks: s3.eks }));
  }
  await ctx.close();
}
/* eşlik (sahte bulut belgesi), yedekten geri alma, çevrimdışı açılış */
async function eslik(b, url) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 } }), pg = await ctx.newPage(); pg.on('pageerror', e => err.push('eşlik pageerror: ' + e.message));
  await ctx.addInitScript(() => { let f; Object.defineProperty(window, 'RATIO_KAMP', { get: () => f && (k => (window.__k = f(k))), set: v => { f = v; } }); });
  await pg.goto(url + '#kamp'); await pg.waitForTimeout(1500);
  const r = await pg.evaluate(async () => {
    const T = window.RATIO_KAMP_T, X = window.RATIO_KOPRU.DBX, bek = n => new Promise(r => setTimeout(r, n)); let belge = { v: 1, t: 5, j: JSON.stringify({ 'medeni/d1/w1': { t: 50, d: 1 }, 'medeni/d1/w2': { t: 9e12, d: 0, y: 1 } }) }, cb = null, ad = '';
    T.yaz('medeni/d1/w1', { d: 0, y: 1 }); T.yaz('medeni/d1/w2', { d: 1 });
    const snap = () => cb && cb({ exists: !!belge, data: () => belge, metadata: { fromCache: false } });
    X.db = { collection: p => ({ doc: id => { ad = p + '/' + id; return { set: async v => { belge = v; snap(); }, onSnapshot: n => { cb = n; setTimeout(snap, 10); return () => {}; } }; } }) }; X.uid = 'u'; window.__k.bagla(); await bek(1800);
    const o = JSON.parse(belge.j), y = T.R().o, s = { ad, uzak: o['medeni/d1/w1'].d === 0 && o['medeni/d1/w2'].d === 0, yerel: y['medeni/d1/w1'].d === 0 && y['medeni/d1/w2'].y === 1 };
    window.__k.birak(); window.__k.ice({ v: 1, o: { 'medeni/d1/w3': { t: 7, d: 1 } } }); s.ice = T.R().o['medeni/d1/w3'].d === 1 && T.R().o['medeni/d1/w1'].d === 0; const f = await window.__k.sekiller(); s.indir = Array.isArray(f) && f.every(x => /\.fig\.json$/.test(x)); return s;
  });
  ok(r.ad.endsWith('/ratio-kamp') && r.uzak && r.yerel && r.ice && r.indir, 'eşlik/yedek/indir ' + JSON.stringify(r));
  await pg.evaluate(() => navigator.serviceWorker.ready); await pg.waitForTimeout(2500); await pg.reload(); await pg.waitForTimeout(1200);
  await ctx.setOffline(true); srvKapali = true; await pg.goto(url + '#kamp-maliye-d1'); await pg.reload(); await pg.waitForTimeout(1800); ok(await pg.locator('.km-kanca').count() === 1, 'çevrimdışı durak açılmadı'); srvKapali = false; await ctx.close();
}
/* madde atfı tanıma (madde.py atif() ile aynı) ve Baktıkların listesi */
const ATIF = [['TBK 66 uyarınca', 'borclar', '', 'TBK 66'], ['TMK 1/I', 'medeni', '', 'TMK 1'], ['TBK 49, 50 ve 61', 'borclar', '', 'TBK 49,TBK 50,TBK 61'], ['TBK 49 ve 2 yıl', 'borclar', '', 'TBK 49'], ['TBK 72: 2 ve 10 yıl', 'borclar', '', ''], ['4722 s. K. m. 4', 'medeni', '', ''], ['m. 4 uyarınca', 'medeni', '', 'TMK 4'], ['m. 1355', 'deniz', '', 'TTK 1355'], ['m.29’un', 'deniz', 'd4', 'BMDHS 29'], ['m. 19', 'deniz', 'd7', 'MONTRÖ 19'], ['m. 87', 'deniz', 'd7', 'BMDHS 87'], ['Montrö rejimi; m. 5', 'deniz', 'd4', ''], ['m. 31', 'umumi', 'd9', 'VAHS 31'], ['m. 31', 'umumi', 'd2', ''], ['Viyana 1961 m. 22', 'umumi', 'd2', 'VK61 22'], ['İYUK 20/A', 'idare', '', 'İYUK 20/A'], ['Anayasa’nın 90. maddesi', 'anayasa', '', ''], ['Anayasa m. 90', 'umumi', 'd2', 'AY 90'], ['TBK\u00a0m.\u00a049/2, 51', '', '', 'TBK 49,TBK 51'], ['HMK m. 200', 'medeni', '', ''], ['Fransa’da başkan meclisi fesheder (md. 12) ve önlem alır (md. 16)', 'anayasa', 'd8', ''], ['1924 md. 102, 1982 md. 4', 'anayasa', 'd2', 'AY 4'], ['ABD\'de yoktur; Türkiye\'de md. 116', 'anayasa', 'd8', 'AY 116'], ['Fransa böyledir. Seçim yenilenir (md. 116).', 'anayasa', 'd8', 'AY 116'], ['ABD Any. md. 5', 'anayasa', 'd2', '']];
async function madde(b, url) {
  const { ctx, pg } = await sayfa(b, 390, 800); await pg.goto(url + '#kamp'); await pg.waitForFunction(() => window.RATIO_KAMP_T && window.RATIO_KAMP_T.MD() && window.RATIO_KAMP_T.LG());
  const R2 = await pg.evaluate(L => L.map(([s, d, q]) => window.RATIO_KAMP_T.atif(s, d, q).map(x => x[0]).join()), ATIF); ATIF.forEach((x, i) => ok(R2[i] === x[3], `atıf "${x[0]}" (${x[1]}) → ${R2[i] || 'yok'}, beklenen ${x[3] || 'yok'}`));
  ok(await pg.locator('.km-bak').count() === 0, 'boşken Baktıkların görünüyor');
  const kur = () => pg.evaluate(() => { const T = window.RATIO_KAMP_T, d = new Date(); d.setHours(0, 0, 0, 0); const g = n => d.getTime() - n * 864e5 + 36e5, o = T.R().o; Object.assign(o, { '~md/TBK 66': { t: g(1), bt: g(1), n: 1 }, '~lg/butlan': { t: g(1), n: 2 }, '~md/TMK 2': { t: g(0), bt: g(1), n: 1 }, '~md/TMK 1': { t: g(0), bt: g(0), n: 3 }, '~md/TMK 3': { t: g(5), bt: g(5), n: 1 }, '~md/TMK 4': { t: g(1), bt: g(1), n: 1, bk: g(2) }, '~md/TMK 5': { t: g(1), bt: g(1), n: 1, o: 1 }, '~lg/actio': { t: g(1), n: 1 } }); return T.bakL().map(x => x.t + '/' + x.id).sort().join(); });
  const r = await kur(); ok(r === 'lg/butlan,md/TBK 66,md/TMK 2', 'Baktıkların ' + r); ok(await pg.evaluate(() => window.RATIO_KAMP_T.bakL('medeni').length) >= 2, 'derse göre Baktıkların');
  await pg.evaluate(() => { location.hash = '#kamp-lugat'; }); await pg.waitForTimeout(250); await pg.locator('.km-bak summary').click(); ok(/Dün 3 şeye/.test(await pg.locator('.km-bak summary').innerText()), 'Baktıkların başlığı'); await denet(pg, 'lügatte Baktıkların');
  await pg.evaluate(() => { location.hash = '#kamp'; }); await pg.waitForTimeout(250); await denet(pg, 'ana ekranda Baktıkların'); await pg.locator('[data-act="km-bk-bil"][data-v="TMK 2"]').click(); await pg.waitForTimeout(80); ok(await pg.locator('.km-bak li').count() === 2, 'Biliyorum listeden düşürmedi');
  await pg.locator('[data-act="km-bk-ac"][data-v="TBK 66"]').click(); ok(await pg.locator('.km-lgp:not([hidden]) h2').innerText().then(x => x.startsWith('TBK 66')), 'Baktıkların paneli'); await denet(pg, 'Baktıkların paneli'); await pg.keyboard.press('Escape'); ok(await pg.evaluate(() => !window.RATIO_KAMP_T.bakL().some(x => x.id === 'TBK 66') && window.RATIO_KAMP_T.R().o['~md/TBK 66'].n === 2), 'bugün bakılan öge kaldı');
  await ctx.close();
}
/* gerçek paketle: panel, yığın, kartta gidip dönme, yan yana, Sınavdan önce bak */
/* sınav gecesi, bu olay ne soruyor, şöyle olsaydı */
async function geceG(pg, w, d) {
  const git = async a => { await pg.evaluate(h => { location.hash = h; }, `#kamp-${d}${a}`); await pg.waitForTimeout(220); }, say = s => pg.locator(s).count();
  await git('-gece'); ok(await say('.km-gece h1') === 1, `${w} ${d} sınav gecesi açılmadı`); await denet(pg, `${w} ${d} sınav gecesi (ilk)`);
  const v = await pg.evaluate(d => { const p = window.RATIO_KAMP_T.P[d], ek = p.duraklar.filter(o => o.ek).map(o => o.id), C = ((p.cikmis || {}).kartlar || []).filter(x => x.tur !== 'cikabilir' && !ek.includes(x.dk.split('/')[0])); return { n: C.filter(x => x.kur && x.olay).length, o: C.reduce((s, x) => s + (x.ya || []).length, 0), sd: !!p.sade }; }, d);
  await git('-bak'); { const k = pg.locator('.km-kpl .km-kp:visible'), n = await pg.evaluate(d => (window.RATIO_KAMP_T.LG().kp || []).filter(x => x.a.d === d || x.b.d === d).length, d); ok(n ? await k.count() >= Math.min(5, n) : !await k.count(), `${w} ${d} köprü sayısı`); if (n) { await k.first().locator('summary').click(); ok(await k.first().locator('.km-kpg .btn').count() === 2, `${w} ${d} köprü düğmeleri`); await denet(pg, `${w} ${d} köprü`); await k.first().locator('.km-kpg .btn').last().click(); await pg.waitForTimeout(350); ok(/^#kamp-.+-d\d+$/.test(await pg.evaluate(() => location.hash)), `${w} ${d} köprüden bölüme`); } }
  await git('-cikmis'); ok(await say(`a[href="#kamp-${d}-ne"]`) === (v.n && !v.sd ? 1 : 0) && await say(`a[href="#kamp-${d}-olsa"]`) === (v.o && !v.sd ? 1 : 0), `${w} ${d} olay turlarının girişi`);
  if (v.n) {
    await git('-ne'); const top = Math.min(10, v.n);
    for (let i = 0; i < top; i++) { ok(await pg.locator('[data-act="km-ne-bak"]').isDisabled(), `${w} ${d} seçmeden Bak açık`); await pg.locator('[data-act="km-ne-s"]').first().click(); if (!i) { ok(!/saniye|\d\d?:\d\d/.test(await pg.locator('.km-ck').innerText()) && !await say('.km-ck i[style*="animation"]'), `${w} ${d} ne soruyor süresiz`); await denet(pg, `${w} ${d} ne soruyor`); } await pg.locator('[data-act="km-ne-bak"]').click(); ok(await say('.km-ne .km-ok, .km-ne .km-at') >= 2 && await say('.km-nq .km-csoru') >= 1, `${w} ${d} ne soruyor yanıtı`); await denet(pg, `${w} ${d} ne soruyor ${i}`); await pg.locator('[data-act="km-ne-git"]').click(); }
    ok(await say('.km-sonuc') === 1, `${w} ${d} ne soruyor sonucu`);
  }
  if (v.o) {
    await git('-olsa'); const top = Math.min(10, v.o);
    for (let i = 0; i < top; i++) { await pg.locator('[data-act="km-ya"]').nth(i % 2).click(); ok(await say('.km-ya .km-ok') === 1 && await say('.km-ya .km-no') <= 1, `${w} ${d} şöyle olsaydı yanıtı`); await denet(pg, `${w} ${d} şöyle olsaydı ${i}`); await pg.locator('[data-act="km-olsa-git"]').click(); }
    ok(await say('.km-sonuc') === 1, `${w} ${d} şöyle olsaydı sonucu`);
  }
  if (v.n || v.o) { await git('-gece'); await denet(pg, `${w} ${d} sınav gecesi (dolu)`); const k = pg.locator('[data-act="km-g-kart"]:visible'); if (await k.count()) { await k.first().click(); await pg.waitForTimeout(250); ok(await say('.km-cy') === 1, `${w} ${d} geceden kart`); await pg.locator('.back').first().click(); await pg.waitForTimeout(300); ok(/-gece$/.test(await pg.evaluate(() => location.hash)), `${w} ${d} geceye dönüş`); } }
}
async function maddeG(pg, w, d, ds) {
  const T = f => pg.evaluate(f, d), acik = () => pg.locator('.km-lgp:not([hidden])').count(), bas = () => pg.locator('.km-lgp h2').innerText().then(x => x.split('\n')[0]), foto = ad => pg.screenshot({ path: path.join(OUT, `kamp-g-${w}-${d}-madde-${ad}.png`) }), G = '.km-md[role]:not(details:not([open]) *):not([hidden] *)';
  await pg.waitForFunction(() => window.RATIO_KAMP_T.MD());
  let say = 0;
  for (const [dk] of ds) {
    await pg.evaluate(([d, dk]) => { const u = window.RATIO_KAMP_T.U(); u.perde = 0; u.d[d + '/' + dk] = { a: 1, wi: 0, hi: 0, di: 0, c: {}, r: 'x', t: Date.now() }; location.hash = '#kamp'; setTimeout(() => { location.hash = `#kamp-${d}-${dk}`; }, 15); }, [d, dk]); await pg.waitForTimeout(300);
    const cift = await pg.evaluate(() => [...document.querySelectorAll('.km-b')].filter(b => { const L = [...b.querySelectorAll('.km-md[role]')].filter(x => !x.closest('.km-mx')).map(x => x.dataset.md); return new Set(L).size !== L.length; }).length); ok(!cift, `${w} ${d}/${dk} bölümde aynı madde iki kez çizili`);
    if (say || !(await pg.locator(G).count())) continue; say = 1;
    const y = await pg.evaluate(() => scrollY); await pg.locator(G).first().click(); await pg.waitForTimeout(220); ok(await acik() === 1, `${w} ${d} madde paneli`); await foto('panel'); await denet(pg, `${w} ${d} madde paneli`);
    await pg.evaluate(() => document.querySelectorAll('.km-lgp details').forEach(x => { x.open = true; })); await denet(pg, `${w} ${d} madde paneli açık`); await foto('panel-acik');
    await pg.locator('.km-lgh [data-lgkapat]').click(); ok(await acik() === 0, `${w} ${d} panel kapanmadı`);
    /* perdede kapalı kavram panel açmaz */
    await pg.locator('[data-act="km-perde"]').first().click(); const pr = await pg.evaluate(() => { const x = [...document.querySelectorAll('.km-metin strong:not(.ac) .km-md')].find(z => z.offsetParent); if (!x) return null; x.click(); const o = !!document.querySelector('.km-lgp:not([hidden])'); return !o && x.closest('strong').classList.contains('ac'); }); ok(pr !== false, `${w} ${d} perdeli madde panel açtı`); await pg.locator('[data-act="km-perde"]').first().click();
    /* karta git, dön: aynı ekran, aynı yer */
    const ha = await pg.evaluate(() => { const M = window.RATIO_KAMP_T.MD().m, x = [...document.querySelectorAll('.km-md[role]')].filter(z => z.offsetParent && M[z.dataset.md].s); const z = x[x.length - 1]; if (!z) return null; z.scrollIntoView({ block: 'center' }); const y = Math.round(scrollY); z.click(); return { y, h: location.hash }; });
    if (ha) { await pg.locator('.km-lgp summary', { hasText: 'Nerede soruldu' }).click(); await pg.locator('[data-mdkart]').first().click(); await pg.waitForTimeout(450); ok(await acik() === 0 && await pg.locator('.km-cy[data-yuz="on"]').count() === 1, `${w} ${d} panelden kart açılmadı`); await denet(pg, `${w} ${d} panelden kart`);
      /* karttan karta */
      const k1 = await pg.locator('.km-cy').innerText(), bg = await pg.evaluate(() => { const M = window.RATIO_KAMP_T.MD().m, z = [...document.querySelectorAll('.km-cy .km-md[role]')].find(z => z.offsetParent && M[z.dataset.md].s); if (z) z.click(); return !!z; });
      if (bg) { await pg.locator('.km-lgp summary', { hasText: 'Nerede soruldu' }).click(); await pg.locator('.km-lgp ul [data-mdkart]:visible').last().click(); await pg.waitForTimeout(450); await pg.locator('.back[data-act="km-c-don"]').click(); await pg.waitForTimeout(450); ok(await pg.locator('.km-cy').innerText() === k1, `${w} ${d} karttan karta dönüş`); }
      await pg.locator('.back[data-act="km-c-don"]').click(); await pg.waitForTimeout(500); const s2 = await pg.evaluate(() => ({ h: location.hash, y: Math.round(scrollY) })); ok(s2.h === ha.h && Math.abs(s2.y - ha.y) < 40, `${w} ${d} karttan dönüş ${JSON.stringify([ha, s2])}`); }
  }
  ok(say || /^(maliye|thl|genel-kamu|roma)$/.test(d), `${w} ${d} altı çizili madde yok`);
  /* yan yana */
  await pg.evaluate(d => { window.RATIO_KAMP_T.U().d['~lugat'] = undefined; location.hash = `#kamp-${d}-lugat`; }, d); await pg.waitForTimeout(300);
  const c = await T(d => { const L = window.RATIO_KAMP_T.LG(), k = L.t.filter(t => t.d.includes(d) && t.kar && L.id[t.kar[0]]), n = t => Math.max(t.ne.length, L.id[t.kar[0]].ne.length); k.sort((a, b) => n(b) - n(a)); return k.length ? [k[0].id, k[k.length >> 1].id] : []; });
  for (const x of c) { await pg.locator(`[data-act="km-l-ac"][data-v="${x}"]`).click(); const b0 = await bas(); await pg.locator('[data-lgyan]').click(); ok(await pg.locator('.km-yan section').count() === 2, `${w} ${d} yan yana`); { const h = pg.locator('.km-lgp [data-lghng]'); if (await h.count()) { ok(await h.count() === 2 && await pg.locator('.km-lgp .km-kars .km-kr').count() >= 3, `${w} ${d} kıyas tablosu`); await pg.locator('.km-lgp [data-lghng="0"]').click(); ok(await pg.locator('.km-lgp .km-ok').count() === 1 && await pg.locator('.km-lgp .km-no').count() === 1 && (await pg.locator('.km-hgs').innerText()).length > 10, `${w} ${d} hangisi`); } } await denet(pg, `${w} ${d} yan yana ${x}`); await foto('yan'); await pg.locator('[data-lggeri]').click(); ok(await bas() === b0 && await pg.locator('[data-lggeri]').count() === 0, `${w} ${d} yan yanadan geri`); await pg.locator('.km-lgp [data-lgac]').click(); ok(await bas() !== b0 && await pg.locator('[data-lggeri]').count() === 1, `${w} ${d} "ne demek" geçişi`); await pg.locator('[data-lggeri]').click(); ok(await bas() === b0, `${w} ${d} "ne demek" geri`); await pg.keyboard.press('Escape'); }
  /* Sınavdan önce bak */
  await pg.evaluate(d => { location.hash = '#kamp-' + d; }, d); await pg.waitForTimeout(250);
  const v = await T(d => { const t = window.RATIO_KAMP_T, k = t.kirmizi(t.P[d]); return { on: (t.MD().on[d] || []).length, n: k.reduce((s, g) => s + g.L.length, 0), g: k.length }; }), gir = pg.locator(`a[href="#kamp-${d}-bak"]`); ok(await gir.count() === (v.on || v.n ? 1 : 0), `${w} ${d} Sınavdan önce bak girişi`); if (!await gir.count()) return;
  if (await T(d => !!window.RATIO_KAMP_T.P[d].sade, d)) await pg.evaluate(d => { location.hash = `#kamp-${d}-bak`; }, d); else await gir.click(); await pg.waitForTimeout(250); await denet(pg, `${w} ${d} Sınavdan önce bak`); await foto('bak'); ok(await pg.locator('.km-onm li').count() === v.on && await pg.locator('.km-kk li').count() === v.n && await pg.locator('.km-onc2 h3').count() === v.g, `${w} ${d} bak sayıları`);
  if (v.on) { const n = () => pg.evaluate(() => Object.keys(window.RATIO_KAMP_T.R().o).filter(k => k.startsWith('~md/')).reduce((s, k) => s + (window.RATIO_KAMP_T.R().o[k].n || 0), 0)), n0 = await n(); for (const x of await pg.locator('[data-act="km-md-ac"]').all()) { await x.click(); await denet(pg, `${w} ${d} ${await bas()}`); const y = pg.locator('.km-lgp [data-mdac]:visible').first(); if (await y.count()) { const b0 = await bas(); await y.click(); ok(await bas() !== b0, `${w} ${d} panel içi geçiş`); await pg.locator('[data-lggeri]').click(); ok(await bas() === b0, `${w} ${d} panel geri`); } await pg.keyboard.press('Escape'); } ok(await n() >= n0 + v.on, `${w} ${d} madde kaydı`);
await pg.locator('[data-act="km-md-ac"]').first().click(); ok(!await pg.locator('.km-lgp [data-lgog]').count(), `${w} ${d} altı hep çizili`); await pg.keyboard.press('Escape'); }
  if (v.n) { const x = pg.locator('[data-act="km-kk"]:visible').last(); await x.scrollIntoViewIfNeeded(); const y = await pg.evaluate(() => scrollY); await x.click(); await pg.waitForTimeout(350); ok(await pg.locator('.km-cy').count() === 1, `${w} ${d} kırmızı kalem kartı`); await pg.locator('.back').click(); await pg.waitForTimeout(400); ok(/-bak$/.test(await pg.evaluate(() => location.hash)) && Math.abs(await pg.evaluate(() => scrollY) - y) < 40, `${w} ${d} kırmızı kalem dönüşü`); }
}
async function gercek(b, url, w) {
  const { ctx, pg } = await sayfa(b, 390, 800); await pg.goto(url + '#kamp'); await pg.waitForTimeout(1200);
  const L = await pg.evaluate(() => window.RATIO_KAMP_T.D().dersler.filter(e => e.hazir).map(e => [e.id, e.duraklar.map(d => [d.id, d.n])])); let say = 0;
  {
    await pg.setViewportSize({ width: w, height: 800 });
    for (const [d, ds] of L.filter(x => !SEC.length || SEC.includes(x[0]))) {
      if (d === 'thl') { await pg.evaluate(() => { location.hash = '#kamp-thl-kartlar'; }); await pg.waitForTimeout(300); const kb = pg.locator('[data-act="km-deste"][data-v="kim"]'); ok(await kb.count() === 1 && !await kb.isDisabled(), `${w} thl kim kimdir satırı`); await kb.click(); await pg.waitForTimeout(250); ok(/Kim kimdir|Makamı anlat|Bu iş kime|Kim yargılar|Eser–yazar/.test(await pg.locator('main,#app,body').first().innerText()), `${w} thl kim kimdir destesi`); await denet(pg, `${w} thl kim kimdir`); }
      for (const a of ['', '-sabah', '-yazili', '-test', '-sinav', '-kartlar', '-anlat', '-madde', '-prova']) { await pg.evaluate(x => { location.hash = x; }, `#kamp-${d}${a}`); await pg.waitForTimeout(200); await denet(pg, `${w} ${d}${a}`); say++;
        if (a === '-anlat') { await pg.locator('.km-bar .btn.pri').click(); await denet(pg, `${w} ${d} anlat listesi`); ok(await pg.locator('.km-anl .km-olcut button').count() >= 3, `${w} ${d} anlat kavramı az`); }
        if (a === '-prova') { await pg.locator('[data-v="20"]').click(); const n = await pg.locator('.km-nokta button').count(); ok(n === 13, `${w} ${d} prova ${n} soru`); for (let i = 0; i < n; i++) { if (i) await pg.locator('.km-bar [data-act="km-s-git"].pri').click(); await denet(pg, `${w} ${d} prova ${i + 1}`); } await pg.locator('[data-act="km-s-onay"]').click(); await pg.locator('[data-act="km-s-gonder"]').click(); await denet(pg, `${w} ${d} prova sonucu`); }
        if (/anlat|madde|prova/.test(a)) await pg.screenshot({ path: path.join(OUT, `kamp-g-${w}-${d}${a}.png`), fullPage: true }); }
      if (await pg.evaluate(d => !!window.RATIO_KAMP_T.P[d].klasik, d)) {   // klasik soru bankası
        const say2 = () => pg.evaluate(d => Object.keys(window.RATIO_KAMP_T.R().o).filter(k => k.startsWith(d + '/klasik/')).length, d), foto = ad => pg.screenshot({ path: path.join(OUT, `kamp-g-${w}-${d}-klasik-${ad}.png`), fullPage: true });
        await pg.evaluate(d => { location.hash = `#kamp-${d}-klasik`; }, d); await pg.waitForTimeout(250); await denet(pg, `${w} ${d} klasik liste`); await foto('1');
        const L2 = await pg.evaluate(d => { const p = window.RATIO_KAMP_T.P[d], ek = p.duraklar.filter(o => o.ek).map(o => o.id); return p.klasik.filter(q => !ek.includes(q.dk.split('/')[0])).map(q => q.id); }, d);
        await pg.locator(`[data-act="km-k-sor"][data-v="${L2[1]}"]`).last().click(); await pg.locator('[data-act="km-y-cik"]').click(); ok(await pg.locator('.km-klasik').count() === 1 && await say2() === 0, `${w} ${d} klasik kayıtsız çıkış`);
        for (const id of L2) { await pg.locator(`[data-act="km-k-sor"][data-v="${id}"]`).last().click(); if (id === L2[0]) await foto('2'); await pg.locator('[data-act="km-k-isk"]').click(); await denet(pg, `${w} ${d} klasik ${id}`); ok(await pg.locator('.km-isk li').count() >= 3, `${id} iskelet`); await pg.locator('[data-act="km-y-oku"]').click(); await denet(pg, `${w} ${d} klasik ${id} cevap`); for (const b of await pg.locator('[data-act="km-y-olcut"]').all()) await b.click(); if (id === L2[0]) await foto('3'); ok(/20\/20/.test(await pg.locator('.km-kh1').innerText()), `${id} puan`); await pg.locator('[data-act="km-y-kaydet"]').click(); say++; }
        ok(await say2() === L2.length, `${w} ${d} klasik kayıt ${await say2()}/${L2.length}`);
        await pg.locator('[data-act="km-i-sor"]').click(); await denet(pg, `${w} ${d} iskelet`); await foto('i1'); await pg.locator('[data-act="km-i-ac"]').click(); await pg.locator('[data-act="km-i-is"]').first().click(); await denet(pg, `${w} ${d} iskelet karşılaştır`); await foto('i2');
        await pg.locator('[data-act="km-i-kaydet"][data-v]').click(); ok(await pg.locator('[data-act="km-i-ac"]').count() === 1, `${w} ${d} iskelet sıradaki`); await pg.locator('[data-act="km-y-cik"]').click(); ok(await pg.evaluate(d => Object.keys(window.RATIO_KAMP_T.R().o).filter(k => k.startsWith(d + '/~isk/')).length, d) === 1 && await pg.locator('.km-klasik').count() === 1, `${w} ${d} iskelet kaydı`);
        await pg.locator('[data-act="km-k-sinav"]').click(); ok(await pg.locator('.km-nokta button').count() === 5, `${w} ${d} klasik sınav 5 soru`); ok(await pg.evaluate(d => { const u = window.RATIO_KAMP_T.U().d[d + '/klasik']; const L = window.RATIO_KAMP_T.P[d].klasik, D = i => L.find(q => q.id === i).dk.split('/')[0]; return new Set(u.q.map(D)).size === Math.min(5, new Set(L.map(q => D(q.id))).size); }, d), `${w} ${d} klasik sınav ayrı duraklar`); await foto('4'); await pg.locator('[data-act="km-y-oku"]').click(); await denet(pg, `${w} ${d} klasik sınav cevap`); for (let i = 0; i < 4; i++) await pg.locator('.km-bar .btn.pri').click(); await pg.locator('[data-act="km-y-kaydet"]').click(); ok(await say2() === L2.length + 1, `${w} ${d} klasik sınav kaydı`); await foto('5');
      }
      if (await pg.evaluate(d => { const p = window.RATIO_KAMP_T.P[d]; return !!p.cikmis && !p.sade; }, d)) {   // çıkmışlar destesi (sade dersin ana sayfası ve listesi farklı)
        const foto = ad => pg.screenshot({ path: path.join(OUT, `kamp-g-${w}-${d}-cikmis-${ad}.png`), fullPage: true }), kay = id => pg.evaluate(([d, id]) => window.RATIO_KAMP_T.R().o[`${d}/cikmis/${id}`], [d, id]);
        await pg.evaluate(d => { location.hash = '#kamp-' + d; }, d); await pg.waitForTimeout(200); await foto('0'); await pg.locator('.km-sek a').nth(1).click(); await pg.waitForTimeout(250); await denet(pg, `${w} ${d} çıkmış liste`); await foto('1');
        const L3 = await pg.evaluate(d => { const p = window.RATIO_KAMP_T.P[d], ek = p.duraklar.filter(o => o.ek).map(o => o.id); return p.cikmis.kartlar.filter(k => !k.dis && k.tur !== 'cikabilir' && !ek.includes(k.dk.split('/')[0])).map(k => [k.id, k.adim.length]); }, d); ok(await pg.locator('.km-cko .km-ylist li').count() === L3.length + await pg.evaluate(d => window.RATIO_KAMP_T.P[d].cikmis.kartlar.filter(k => k.dis).length, d), `${w} ${d} çıkmış satır sayısı`);
        {   // katmanlı ders (Anayasa): tur ve sayaç yalnız temel kartlar
          const T4 = await pg.evaluate(d => { const c = window.RATIO_KAMP_T.P[d].cikmis; return c.katman ? c.kartlar.filter(k => !k.bz && !k.ay && !k.dis && k.tur !== 'cikabilir' && !window.RATIO_KAMP_T.P[d].duraklar.some(o => o.ek && k.dk.startsWith(o.id + '/'))).map(k => k.id) : null; }, d);
          if (T4) { L3.splice(0, L3.length, ...L3.filter(k => T4.includes(k[0]))); ok(new RegExp('/' + T4.length + ' ').test(await pg.locator('.km-cil').innerText()), `${w} ${d} sayaç temel kartları saymıyor`); await pg.locator('.km-kat summary').first().click(); await denet(pg, `${w} ${d} katman açık`); await pg.locator('.km-kat [data-act="km-c-ac"]').first().click(); await pg.waitForTimeout(200); await pg.locator('.back').first().click(); await pg.waitForTimeout(200); ok(await pg.locator('.km-kat[open]').count() === 1, `${w} ${d} dönünce konu açık kalmadı`); }
        }
        const bk = await pg.evaluate(d => { const P = window.RATIO_KAMP_T.P[d], k = P.cikmis.kartlar.find(x => !x.as && x.tur !== 'not' && P.duraklar.some(o => x.dk.startsWith(o.id + '/'))); if (!k) return null; return [k.dk.split('/')[0], P.cikmis.kartlar.filter(x => x.dk.startsWith(k.dk.split('/')[0] + '/') && !x.as && !x.dis && x.tur !== 'not').length]; }, d);
        if (bk) {
        await pg.evaluate(([d, dk]) => { const u = window.RATIO_KAMP_T.U(); u.d[d + '/' + dk] = { a: 1, wi: 0, hi: 0, di: 0, c: {}, r: 'x', t: Date.now() }; location.hash = `#kamp-${d}-${dk}`; }, [d, bk[0]]); await pg.waitForTimeout(400);
        ok(await pg.locator('.km-bs button').count() === bk[1], `${w} ${d} böyle soruldu ${await pg.locator('.km-bs button').count()}/${bk[1]}`); await pg.locator('.km-bs button').first().click(); await pg.waitForTimeout(300); ok(await pg.locator('.km-cy[data-yuz="on"]').count() === 1, `${w} ${d} böyle soruldu kartı`); await pg.locator('.back').first().click(); await pg.waitForTimeout(400); ok(await pg.locator('.km-bs').count() > 0, `${w} ${d} konuya dön`); await pg.evaluate(d => { location.hash = `#kamp-${d}-cikmis`; }, d); await pg.waitForTimeout(300);
        }
        await pg.locator('[data-act="km-c-tur"][data-v="yeni"]').click();
        for (const [i, [id, n]] of L3.entries()) {
          await denet(pg, `${w} ${d} çıkmış ${id} ön`); if (!i) await foto('2');
          if (await pg.locator('[data-act="km-iz"]').count()) {   // olayın röntgeni
            ok(!await pg.locator('.km-izl').isVisible(), `${id} röntgen kapalı başlar`); await pg.locator('[data-act="km-iz"]').click();
            const z = await pg.evaluate(() => [document.querySelectorAll('.km-iz').length, document.querySelectorAll('.km-izl li').length]); ok(z[0] === z[1] && z[0] >= 2, `${id} röntgen ${z}`);
            await pg.locator('.km-izl button').first().click(); ok(await pg.locator('.sec').count() === 2, `${id} röntgen eşleşme`); if (i < 4) await denet(pg, `${w} ${d} röntgen ${id}`); await pg.locator('[data-act="km-iz"]').click();
          }
          await pg.locator('.km-bar [data-act="km-c-yuz"][data-v="hap"]').click(); ok(await pg.locator('.km-chp li').count() >= 2 && await pg.locator('.km-cgor > *').count() >= 1, `${id} hap cevap ve şema`); await denet(pg, `${w} ${d} çıkmış ${id} hap`); if (i < 3 || /a1$/.test(id)) await foto('hap-' + id);
          await pg.locator('.km-bar [data-act="km-c-yuz"][data-v="tam"]').click(); ok(await pg.locator('.km-cad li').count() === n, `${id} adım sayısı`); await denet(pg, `${w} ${d} çıkmış ${id} arka`); if (i < 2 || /a1$/.test(id)) await foto(id);
          if (i === 1) await pg.locator('[data-act="km-c-is"]').first().click(); else await pg.locator('[data-act="km-c-hep"]').click();
          await pg.locator('[data-act="km-c-git"][data-v="1"]').click(); const r = await kay(id); ok(i === 1 ? r.p < 100 && r.e.split(',').length === n - 1 : r.p === 100 && r.e === '', `${id} çıkmış kaydı`); say++;
        }
        await denet(pg, `${w} ${d} çıkmış sonuç`); await foto('4'); await pg.locator('.km-bar [data-act="km-c-cik"]').click(); await pg.locator('[data-act="km-c-tur"][data-v="eksik"]').click(); await pg.locator('.km-bar [data-act="km-c-yuz"][data-v="tam"]').click(); ok(await pg.locator('.km-ce .warn').count() === L3[1][1] - 1, `${w} ${d} atlanan işaretleri`); await pg.locator('.back').click(); ok(await pg.locator('.km-cko').count() > 0, `${w} ${d} çıkmış çıkış`);
      }
      if (await pg.evaluate(() => !!window.RATIO_KAMP_T.LG())) {   // lügat: altı çizili terim, pencere, sayfa, kart
        const foto = ad => pg.screenshot({ path: path.join(OUT, `kamp-g-${w}-${d}-lugat-${ad}.png`) }), kayL = () => pg.evaluate(() => Object.keys(window.RATIO_KAMP_T.R().o).filter(k => k.startsWith('~lg/')).length);
        await pg.evaluate(([d, dk]) => { const u = window.RATIO_KAMP_T.U(); u.d[d + '/' + dk] = { a: 1, wi: 0, hi: 0, di: 0, c: {}, r: 'x', t: Date.now() }; location.hash = '#kamp'; setTimeout(() => { location.hash = `#kamp-${d}-${dk}`; }, 15); }, [d, ds[Math.min(2, ds.length - 1)][0]]); await pg.waitForTimeout(500);
        const n = await pg.locator('.km-lg:not(details:not([open]) *)').count(); ok(n >= 1, `${w} ${d} altı çizili terim yok`); if (n) { const o = await kayL(), y = await pg.evaluate(() => scrollY); await pg.locator('.km-lg:not(details:not([open]) *)').first().click(); await pg.waitForTimeout(120); ok(await pg.locator('.km-lgp:not([hidden])').count() === 1, `${w} ${d} lügat penceresi`); await foto('1'); await denet(pg, `${w} ${d} lügat penceresi`); await pg.keyboard.press('Escape'); ok(await pg.locator('.km-lgp:not([hidden])').count() === 0, `${w} ${d} pencere kapanmadı`); ok(await kayL() >= o, `${w} lügat kaydı`); }
        await pg.evaluate(d => { location.hash = `#kamp-${d}-lugat`; }, d); await pg.waitForTimeout(300); await denet(pg, `${w} ${d} lügat sayfası`); await foto('2');
        for (const v of ['cift', 'hepsi']) { await pg.locator(`[data-act="km-l-tur"][data-v="${v}"]`).click(); await pg.waitForTimeout(60); const hg = pg.locator('[data-act="km-l-hng"]'), cv = pg.locator('[data-act="km-l-cevir"]'); if (v === 'cift') ok(await hg.count() === 2 || await cv.count() > 0, `${w} ${d} hangisi turu iki düğme`); if (await hg.count() || await cv.count()) { await (await hg.count() ? hg.first() : cv).click(); await denet(pg, `${w} ${d} lügat kartı ${v}`); await foto(v); await pg.locator('[data-act="km-l-not"]').last().click(); await pg.locator('.back').click(); } }
      }
      await maddeG(pg, w, d, ds); say += 8; await geceG(pg, w, d); say += 6;
      {   // yeni dene türleri: doğru çözülünce "doğru", yanlışta deftere
        const T3 = await pg.evaluate(d => { const o = []; for (const tip of ['hata', 'degis', 'test']) for (const y of [1, 0]) { const L = []; window.RATIO_KAMP_T.P[d].duraklar.forEach(z => z.dene.forEach((t, i) => { if (t.tip === tip) L.push({ dk: z.id, i, id: t.id, tip, y, d: t.c.map(c => !!c.d) }); })); if (L[y]) o.push(L[y]); } return o; }, d);
        for (const x of T3) {
          await pg.evaluate(([d, x]) => { const u = window.RATIO_KAMP_T.U(); u.d[d + '/' + x.dk] = { a: 3, wi: 0, hi: 0, di: 0, tam: 1, c: {}, r: 'x', t: Date.now() }; u.d[d + '/' + x.dk].di = window.RATIO_KAMP_T.dL(d, x.dk).findIndex(z => z.id === x.id); location.hash = '#kamp'; setTimeout(() => { location.hash = `#kamp-${d}-${x.dk}`; }, 15); }, [d, x]); await pg.waitForTimeout(250); await denet(pg, `${w} ${d} ${x.tip}`); await pg.screenshot({ path: path.join(OUT, `kamp-g-${w}-${d}-tip-${x.tip}${x.y}.png`), fullPage: true });
          if (x.tip === 'degis') for (let i = 0; i < x.d.length; i++) await pg.locator(`[data-act="km-t-dg"][data-i="${i}"][data-v="${+(x.y ? x.d[i] : !x.d[i])}"]`).click(); else await pg.locator(`[data-act="km-t"][data-v="${x.y ? x.d.indexOf(true) : x.d.indexOf(false)}"]`).click();
          await pg.locator('.km-bar [data-act="km-t-kontrol"].pri').click(); await denet(pg, `${w} ${d} ${x.tip} cevap`); ok(await pg.locator('.km-ys').evaluate((e, y) => e.classList.contains(y ? 'ok' : 'no'), x.y), `${w} ${d} ${x.dk}/${x.id} ${x.tip} sonucu`); await pg.screenshot({ path: path.join(OUT, `kamp-g-${w}-${d}-tip-${x.tip}${x.y}c.png`), fullPage: true });
        }
        await pg.evaluate(d => { location.hash = '#kamp-' + d; }, d); await pg.waitForTimeout(250); const yb = pg.locator('[data-act="km-yeni-tur"]'); if (await yb.count()) { await yb.click(); await pg.waitForTimeout(400); await denet(pg, `${w} ${d} yeni tur`); ok(/tur$/.test(await pg.evaluate(() => location.hash)), `${w} ${d} yeni tur açılmadı`); }
      }
      for (const [dk, n] of ds) {
        {   // hızlı tekrar, hap'ın konusu, dene turları
          const ac = x => pg.evaluate(([k, x]) => { window.RATIO_KAMP_T.U().d[k] = Object.assign({ a: 1, wi: 0, hi: 0, di: 0, c: {}, r: 'x', t: Date.now() }, x); location.hash = '#kamp'; setTimeout(() => { location.hash = '#kamp-' + k.replace('/', '-'); }, 15); }, [d + '/' + dk, x]);
          const v = await pg.evaluate(([d, dk]) => { const T = window.RATIO_KAMP_T, o = T.P[d].duraklar.find(z => z.id === dk), L = T.dL(d, dk), K = T.ilk(d, dk); return { hz: (o.hizli || []).length, rf: (o.hizli || []).flatMap(s => s.x).filter(x => x.t === 'ref' && !x.r.startsWith('t:') || x.t === 'sema').length, ek: !!o.ek, g: [...new Set(L.map(z => z.g))], id: new Set(L.map(z => z.g + z.id)).size === L.length, k: K.length, hi: o.hap.findIndex(h => h.b) }; }, [d, dk]);
          ok(v.ek || v.hz > 1, `${w} ${d}/${dk} hızlı tekrar yok`); ok(v.id && v.g.length > 1, `${w} ${d}/${dk} dene turları ${v.g}`); ok(v.k >= 4, `${w} ${d}/${dk} ilk kart turu ${v.k}`);
          if (v.hz) { await ac({}); await pg.waitForTimeout(250); await pg.locator('[data-act="km-hh"]').first().click(); await pg.waitForTimeout(120); ok(await pg.locator('.km-hh.km-b').count() === v.hz && await pg.locator('.km-hhm .km-sema').count() >= v.rf - 1, `${w} ${d}/${dk} hızlı tekrar bölümleri`); await denet(pg, `${w} ${d}/${dk} hızlı`); await pg.screenshot({ path: path.join(OUT, `kamp-g-${w}-${d}-${dk}-hizli.png`), fullPage: true }); await pg.locator('[data-act="km-hh-git"]').last().click(); await pg.waitForTimeout(150); ok(await pg.locator('.km-hh.km-b').count() === 0, `${w} ${d}/${dk} ayrıntıya dönüş`); say++; }
          if (v.hi >= 0) { await ac({ a: 2 }); await pg.waitForTimeout(120); const g = pg.locator('.km-bar [data-act="km-goster"]'); while (await g.count()) await g.click(); ok(await pg.locator('.km-konu[open]').count() === 1, `${w} ${d}/${dk} hap konusu`); }
        }
        const dn = await pg.evaluate(([d, dk]) => window.RATIO_KAMP_T.dL(d, dk).length, [d, dk]);
        for (let a = 0; a < 5; a++) for (let i = 0; i < (a === 0 ? n[0] + 2 : a === 2 ? n[2] : a === 3 ? dn : 1); i++) {
          await pg.evaluate(([k, a, i]) => { const u = window.RATIO_KAMP_T.U(), P = window.RATIO_KAMP_T.P; const o = P[k.split('/')[0]].duraklar.find(z => z.id === k.split('/')[1]), c = {}; o.hap.forEach(h => { c[h.id] = { n: 9, v: 1, ok: 1 }; }); o.dene.forEach(t => { c[t.id] = { c: 0, v: 1, ok: 0, m: {} }; }); if (!i) window.RATIO_KAMP_T.dL(...k.split('/')).forEach(z => { if (z.q) { const [d, t, id] = z.key.split('/'); const y = u.d[d + '/' + t] || (u.d[d + '/' + t] = { c: {}, r: 'x' }); (y.c || (y.c = {}))[id] = { c: 0, v: 1, ok: 0 }; } }); u.d[k] = { a, wi: i, hi: i, di: i, c, r: 'x', t: Date.now() }; location.hash = '#kamp'; setTimeout(() => { location.hash = '#kamp-' + k.replace('/', '-'); }, 15); }, [d + '/' + dk, a, i]);
          await pg.waitForTimeout(a === 1 ? 300 : 90); await denet(pg, `${w} ${d}/${dk} adım ${a + 1}.${i}`); say++;
          if (i === 0 || a === 0 && i === 1) await pg.screenshot({ path: path.join(OUT, `kamp-g-${w}-${d}-${dk}-${a}${i}.png`), fullPage: a > 0 });
        }
      }
    }
  }
  console.log(w + ' gerçek: ' + (SEC.length ? SEC : L.map(x => x[0])).join(', ') + ` · ${say} ekran`); await ctx.close();
}
srv.listen(0, async () => {
  const url = 'http://127.0.0.1:' + srv.address().port + '/', b = await chromium.launch();
  const dene = async (ad, f) => { try { await f(); } catch (e) { err.push(ad + ' durdu: ' + String(e.message).split('\n').slice(0, 4).join(' ')); } };
  if (GERCEK) await Promise.all([360, 820].map(w => dene('gerçek ' + w, () => gercek(b, url, w))));
  else { await Promise.all([[390, 844], [360, 740], [820, 1180], [1180, 820], [390, 844, 'koyu']].map(([w, h, t]) => dene(w + (t || ''), () => tur(b, url, w, h, t)))); await dene('hesap', () => hesap(b, url)); await dene('madde', () => madde(b, url)); await dene('eşlik', () => eslik(b, url)); }
  await b.close(); srv.close();
  console.log(gecen + ' denetim geçti' + (err.length ? ', ' + err.length + ' HATA:\n' + err.join('\n') : ', hata yok')); process.exit(err.length ? 1 : 0);
});
