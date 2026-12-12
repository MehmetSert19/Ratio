// Kalem 2 testi (Oku kalemi, Notability gibi): kalem (pointerType "pen") ile sentetik çizim.
// - Çizimin ORTASINDA mürekkep ekranda mı (asıl şikâyet), bırakınca yer değişiyor mu (serbest kip)
// - düz çizgi tanıma (kalem + fosforlu), yazı boyu değişince aynı kelimeler, yenileyince kalıcılık, eski biçimli kayıt
// - avuç reddi (kalem görüldükten sonra parmak çizmez), 220 çizgide karo sayısı ve kaydırma kare süresi
// - iPad Pro 11 ve telefon (Pixel 7) görünümü, açık + koyu tema ekran görüntüleri → arac/cikti/k2-*.png
// Kullanım: node arac/kalem2_test.js [konu]
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium, devices } = require('playwright');
const sharp = require('sharp');
const ROOT = path.join(__dirname, '..'), KONU = process.argv[2] || 'ceza-k3_5';
const OUT = path.join(__dirname, 'cikti'); fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
const ok = [], err = [], bilgi = [];
const sonuc = (kosul, m) => (kosul ? ok : err).push(m);
const cihaz = ad => { const d = { ...devices[ad] }; delete d.defaultBrowserType; return d; };

/* İki ekran görüntüsünün (aynı kırpım) farklı piksel oranı */
/* bulanık: kenar yumuşatmasındaki alt piksel farkları (kesirli devicePixelRatio) sayılmasın; gerçek kayma yine görünür */
async function fark(a, b, esik = 24, bulanik = 0) {
  const [x, y] = await Promise.all([a, b].map(buf => (bulanik ? sharp(buf).blur(bulanik) : sharp(buf)).raw().toBuffer({ resolveWithObject: true })));
  const n = x.info.width * x.info.height, c = x.info.channels; let say = 0;
  for (let i = 0; i < n; i++) { const j = i * c; if (Math.abs(x.data[j] - y.data[j]) + Math.abs(x.data[j + 1] - y.data[j + 1]) + Math.abs(x.data[j + 2] - y.data[j + 2]) > esik) say++; }
  return say / n;
}

async function senaryo(b, url, ad, cfg) {
  const ctx = await b.newContext({ ...cfg, serviceWorkers: 'block' });
  const pg = await ctx.newPage();
  pg.on('pageerror', e => err.push(ad + ' pageerror: ' + e.message));
  pg.on('console', m => { if (m.type() === 'error' && !/firebase|favicon|net::ERR/i.test(m.text())) err.push(ad + ' console: ' + m.text()); });
  const cdp = await ctx.newCDPSession(pg);
  const kalem = (type, x, y, force = 0.55) => cdp.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1, pointerType: 'pen', force });
  const dokun = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map((p, i) => ({ x: p[0], y: p[1], id: i + 1 })) });
  const tik = async sel => { await pg.locator(sel).first().dispatchEvent('click'); await pg.waitForTimeout(60); };
  const ac = async () => {
    await pg.goto(url + '#konu-' + KONU); await pg.reload(); await pg.waitForTimeout(1500);
    await tik('[data-act="step"][data-step="oku"]'); await pg.waitForTimeout(600);
  };
  const satir = (i, kesir = 0.6) => pg.evaluate(([i, kesir]) => {
    const p = document.querySelectorAll('article.sec .sec-body [data-bi] p')[i]; p.scrollIntoView({ block: 'center' });
    const r = document.createRange(); r.selectNodeContents(p); const k = r.getClientRects()[0];
    return { x0: k.left + 4, x1: k.left + k.width * kesir, y: k.top + k.height / 2, h: k.height };
  }, [i, kesir]);
  const cizgiler = () => pg.evaluate(() => { const { KLM, okiAnahtar } = window.RATIO_OKI; const out = []; document.querySelectorAll('#view article.sec[id^="sec-"]').forEach(art => { const n = KLM.notlar[okiAnahtar(art.id.slice(4))]; if (n) out.push(...JSON.parse(JSON.stringify(n.s))); }); return out.sort((a, b) => a.t - b.t); });
  // Kalem 3: kelime aralıkları CSS Highlight yerine karo tuvaline boyanır → bölüm durumundaki aralıklar (st.hl) okunur
  const vurgu = renk => pg.evaluate(r => { const { OKI } = window.RATIO_OKI, out = []; document.querySelectorAll('#view article.sec[id^="sec-"]').forEach(a => { const st = OKI.kat.get(a); if (st) st.hl.forEach(([s, x]) => { if (s.c === r) out.push(x.toString()); }); }); return out; }, renk);

  await ac();
  await tik('[data-act="oku-kalem"]');
  await tik('.oki-bar [data-k="arac"][data-v="fos"]');
  await pg.waitForTimeout(3800);   // ipucu tostu kapansın

  // 1) Fosforlu: çizerken görünür mü?
  const h = await satir(0); await pg.waitForTimeout(250);
  const kirp = { x: Math.max(0, h.x0 - 6), y: h.y - h.h, width: (h.x1 - h.x0) + 12, height: h.h * 2 };
  const yariKirp = { ...kirp, width: kirp.width / 2 - 10 };
  const onceYari = await pg.screenshot({ clip: yariKirp });
  const N = 40, yari = 20, yol = i => [h.x0 + (h.x1 - h.x0) * i / N, h.y + Math.sin(i / 3) * 1.5];
  await pg.evaluate(() => { window.RATIO_OKI.OKI.duzMs = 1e9; });   // ekran görüntüsü süresince düz çizgi tanıma tetiklenmesin
  await kalem('mousePressed', ...yol(0));
  for (let i = 1; i <= yari; i++) await kalem('mouseMoved', ...yol(i));
  await pg.waitForTimeout(50);
  const orta = await pg.screenshot({ clip: yariKirp });
  await pg.screenshot({ path: path.join(OUT, `k2-${ad}-1-cizerken.png`) });
  const f1 = await fark(onceYari, orta);
  sonuc(f1 > 0.25, `${ad}: çizerken fosforlu ekranda (ilk yarıda değişen piksel %${(f1 * 100).toFixed(0)})`);
  for (let i = yari + 1; i <= N; i++) await kalem('mouseMoved', ...yol(i));
  for (let i = 0; i < 3; i++) await kalem('mouseMoved', ...yol(N));   // kalkmadan önce durur (tahmin edilen uç söner)
  await pg.waitForTimeout(60);
  const bas = await pg.screenshot({ clip: kirp });
  const canliUc = await pg.evaluate(() => { const c = window.RATIO_OKI.OKI.ciz; return { p: c.s.p.slice(-6), ham: c.ham, t: c.tahmin, w: c.s.w }; });
  await kalem('mouseReleased', ...yol(N)); await pg.waitForTimeout(150);
  const son = await pg.screenshot({ clip: kirp });
  await pg.evaluate(() => { window.RATIO_OKI.OKI.duzMs = 420; });
  fs.writeFileSync(path.join(OUT, `k2-${ad}-bas.png`), bas); fs.writeFileSync(path.join(OUT, `k2-${ad}-son.png`), son);
  const f2 = await fark(bas, son, 36, 1.2);
  if (f2 >= 0.03) bilgi.push(`${ad}: canlı uç ${JSON.stringify(canliUc)} / kalıcı uç ${JSON.stringify(await pg.evaluate(() => { const m = window.RATIO_OKI.OKI.mut.get(document.querySelector('article.sec')); const a = m[m.length - 1]; return { p: a.p.slice(-6), w: a.w, o: window.RATIO_OKI.okiOrj(document.querySelector('article.sec')) }; }))}`);
  sonuc(f2 < 0.03, `${ad}: bırakınca fosforlu yerinde kaldı (değişen piksel %${(f2 * 100).toFixed(1)})`);
  let ss = await cizgiler(); const fz = ss[ss.length - 1];
  sonuc(fz && fz.a === 'f' && fz.p.length > 6 && fz.g && fz.L, `${ad}: serbest fosforlu + kelime aralığı + düzen kaydı (p ${fz && fz.p.length / 3} nokta, g ${fz && JSON.stringify(fz.g)}, L ${fz && JSON.stringify(fz.L)})`);
  sonuc((await vurgu('sari')).length === 0, `${ad}: aynı düzende kelime vurgusu değil serbest çizgi gösteriliyor`);

  // 2) Kalem: çizerken görünür mü + düz çizgi tanıma
  await tik('.oki-bar [data-k="arac"][data-v="kalem"]');
  const k = await satir(1, 0.5); await pg.waitForTimeout(200);
  const kk = { x: Math.max(0, k.x0 - 6), y: k.y + k.h * 0.4, width: k.x1 - k.x0 + 12, height: k.h * 1.4 };
  const kOnce = await pg.screenshot({ clip: kk });
  await kalem('mousePressed', k.x0, k.y + k.h * 0.9);
  for (let i = 1; i <= 30; i++) await kalem('mouseMoved', k.x0 + (k.x1 - k.x0) * i / 30, k.y + k.h * 0.9 + Math.sin(i) * 3, 0.3 + i / 50);
  await pg.waitForTimeout(40);
  const kOrta = await pg.screenshot({ clip: kk });
  sonuc(await fark(kOnce, kOrta) > 0.02, `${ad}: çizerken kalem mürekkebi ekranda`);
  await pg.waitForTimeout(650);   // kalemi tut → düz çizgi
  await pg.screenshot({ path: path.join(OUT, `k2-${ad}-2-duz.png`) });
  await kalem('mouseReleased', k.x1, k.y + k.h * 0.9); await pg.waitForTimeout(150);
  ss = await cizgiler(); const kd = ss[ss.length - 1];
  sonuc(kd && kd.a === 'k' && kd.p.length === 6, `${ad}: kalem düz çizgiye döndü (${kd && kd.p.length / 3} nokta)`);
  // fosforlu düz çizgi: yalpalayan yatay çizgi → satır boyunca yatay
  await tik('.oki-bar [data-k="arac"][data-v="fos"]');
  const f = await satir(2, 0.7); await pg.waitForTimeout(200);
  await kalem('mousePressed', f.x0, f.y + 3);
  for (let i = 1; i <= 30; i++) await kalem('mouseMoved', f.x0 + (f.x1 - f.x0) * i / 30, f.y + 3 + Math.sin(i / 2) * 4);
  await pg.waitForTimeout(650);
  await kalem('mouseReleased', f.x1, f.y + 3); await pg.waitForTimeout(150);
  ss = await cizgiler(); const fd = ss[ss.length - 1];
  sonuc(fd && fd.a === 'f' && fd.p.length === 6, `${ad}: fosforlu düz çizgiye döndü`);
  const yatay = fd && fd.p[1] === fd.p[4];
  sonuc(yatay, `${ad}: düz fosforlu yatay`);
  // hızlı çizimde düz çizgi tanıma tetiklenmemeli
  await kalem('mousePressed', f.x0, f.y + 40);
  for (let i = 1; i <= 20; i++) await kalem('mouseMoved', f.x0 + 8 * i, f.y + 40 + (i % 4) * 5);
  await kalem('mouseReleased', f.x0 + 160, f.y + 40); await pg.waitForTimeout(150);
  ss = await cizgiler(); sonuc(ss[ss.length - 1].p.length > 6, `${ad}: bekletmeden bırakınca serbest kaldı`);
  await pg.screenshot({ path: path.join(OUT, `k2-${ad}-3-acik.png`) });

  // 3) Yazı boyu → aynı kelimeler; geri → serbest hâl
  const gMetin = await pg.evaluate(id => { const { KLM, okiAnahtar } = window.RATIO_OKI; const art = document.querySelector('article.sec'); const s = KLM.notlar[okiAnahtar(art.id.slice(4))].s.find(x => x.id === id); const bl = art.querySelector('[data-bi="' + s.b + '"]'); return bl.textContent.slice(s.g[0], s.g[1]); }, fz.id);
  await pg.evaluate(() => document.documentElement.setAttribute('data-oku-boy', '5')); await pg.waitForTimeout(400);
  const v5 = await vurgu('sari');
  sonuc(v5.includes(gMetin), `${ad}: yazı boyu 5 → aynı kelimeler boyalı «${gMetin}»`);
  await pg.evaluate(() => document.querySelector('article.sec .sec-body [data-bi] p').scrollIntoView({ block: 'center' })); await pg.waitForTimeout(250);
  await pg.screenshot({ path: path.join(OUT, `k2-${ad}-4-buyuk.png`) });
  await pg.evaluate(() => document.documentElement.setAttribute('data-oku-boy', '3')); await pg.waitForTimeout(400);
  sonuc((await vurgu('sari')).length === 0, `${ad}: yazı boyu geri → serbest çizgi geri geldi`);
  const h2 = await satir(0); await pg.waitForTimeout(200);
  const geri = await pg.screenshot({ clip: { x: Math.max(0, h2.x0 - 6), y: h2.y - h2.h, width: kirp.width, height: kirp.height } });
  const f3 = await fark(son, geri, 36, 1.2);
  sonuc(f3 < 0.03, `${ad}: aynı düzene dönünce piksel piksel aynı yerde (fark %${(f3 * 100).toFixed(1)})`);

  // 4) Yenile → kalıcı
  const say1 = (await cizgiler()).length; await pg.waitForTimeout(700);
  await ac(); await pg.waitForTimeout(500);
  const say2 = (await cizgiler()).length;
  const mutSay = await pg.evaluate(() => [...document.querySelectorAll('#view article.sec[id^="sec-"]')].reduce((t, a) => t + (window.RATIO_OKI.OKI.mut.get(a) || []).length, 0));
  sonuc(say1 === say2 && mutSay >= 4, `${ad}: yenileyince kalıcı (${say2} çizgi, ${mutSay} serbest)`);

  // 5) Avuç reddi: kalem görüldü → parmak sürüklemesi çizmez
  await tik('[data-act="oku-kalem"]');
  const ap = await pg.evaluate(() => ({ s: window.RATIO_OKI.OKI.kalemOturum }));
  const t = await satir(3); const say3 = (await cizgiler()).length;
  if (cfg.hasTouch) {
    await kalem('mousePressed', t.x0, t.y); await kalem('mouseReleased', t.x0 + 1, t.y);   // bu oturumda kalem görülsün (nokta)
    const say4 = (await cizgiler()).length;
    await dokun('touchStart', [[t.x0 + 30, t.y]]);
    for (let i = 1; i <= 10; i++) await dokun('touchMove', [[t.x0 + 30 + i * 12, t.y - i * 6]]);
    await dokun('touchEnd', []); await pg.waitForTimeout(200);
    sonuc((await cizgiler()).length === say4, `${ad}: kalem varken parmak çizmedi (avuç reddi)`);
    void say3; void ap;
  }

  // 6) Koyu tema
  await pg.evaluate(() => localStorage.setItem('ratio.gorunum', JSON.stringify({ ton: 'koyu', tema: 'gece' })));
  await ac(); await tik('[data-act="oku-kalem"]'); await tik('.oki-bar [data-k="arac"][data-v="fos"]');
  const hk = await satir(4); await pg.waitForTimeout(3600);
  await kalem('mousePressed', hk.x0, hk.y);
  for (let i = 1; i <= 25; i++) await kalem('mouseMoved', hk.x0 + (hk.x1 - hk.x0) * i / 25, hk.y);
  await pg.waitForTimeout(40);
  await pg.screenshot({ path: path.join(OUT, `k2-${ad}-5-koyu-cizerken.png`) });
  await kalem('mouseReleased', hk.x1, hk.y); await pg.waitForTimeout(150);
  await pg.evaluate(() => document.querySelector('article.sec .sec-body [data-bi] p').scrollIntoView({ block: 'center' })); await pg.waitForTimeout(250);
  await pg.screenshot({ path: path.join(OUT, `k2-${ad}-6-koyu.png`) });
  const bar = await pg.evaluate(() => { const b = document.querySelector('.oki-bar'); return { h: b.offsetHeight, sw: b.scrollWidth, cw: b.clientWidth }; });
  bilgi.push(`${ad}: araç çubuğu yükseklik ${bar.h}px, içerik ${bar.sw}/${bar.cw}px`);
  sonuc(bar.h < 64, `${ad}: araç çubuğu tek satır (${bar.h}px)`);
  await pg.evaluate(() => localStorage.removeItem('ratio.gorunum'));
  await ctx.close();
}

/* Eski biçimli kayıt + 220 çizgilik performans (masaüstü) */
async function eskiVePerf(b, url) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' });
  const pg = await ctx.newPage(); pg.on('pageerror', e => err.push('perf pageerror: ' + e.message));
  await pg.goto(url + '#konu-' + KONU); await pg.waitForTimeout(1500);
  await pg.locator('[data-act="step"][data-step="oku"]').first().dispatchEvent('click'); await pg.waitForTimeout(800);
  const r = await pg.evaluate(async () => {
    const { KLM, okiAnahtar, OKI } = window.RATIO_OKI;
    const arts = [...document.querySelectorAll('#view article.sec[id^="sec-"]')], art = arts[0], key = okiAnahtar(art.id.slice(4));
    // Eski biçim (Kalem 1): yalnız kelime aralığı + karaktere bağlı serbest kalem
    const eski = { v: 1, key, yer: 'oku', t: 1, zemin: 'cizgili', sayfa: 1, del: {}, s: [
      { id: 'oeski1', t: 1, r: 0, a: 'f', c: 'pembe', w: 0, p: [], b: '0', g: [0, 12] },
      { id: 'oeski2', t: 2, r: 0, a: 'k', c: 'kirmizi', w: 0.16, p: [0, 0, 0.5, 3, 0.4, 0.5, 6, 0, 0.5], b: '0', o: 3 }] };
    await new Promise(res => { const q = indexedDB.open('ratio-kalem', 1); q.onsuccess = () => { const tx = q.result.transaction('notlar', 'readwrite'); tx.objectStore('notlar').put(eski, key); tx.oncomplete = res; }; });
    return key;
  });
  await pg.reload(); await pg.waitForTimeout(1500);
  await pg.locator('[data-act="step"][data-step="oku"]').first().dispatchEvent('click'); await pg.waitForTimeout(800);
  const e = await pg.evaluate(() => { const { OKI } = window.RATIO_OKI; const art = document.querySelector('#view article.sec[id^="sec-"]'); const st = OKI.kat.get(art); return { hl: st ? st.hl.filter(([s]) => s.c === 'pembe').map(([, x]) => x.toString()) : [], mut: (OKI.mut.get(art) || []).length }; });
  sonuc(e.hl.length === 1 && e.mut === 1, `eski biçimli kayıt okundu (vurgu «${e.hl[0] || ''}», serbest ${e.mut})`);
  // 220 çizgi: ilk bölüme dağıt
  const p = await pg.evaluate(async () => {
    const { KLM, okiAnahtar, OKI, okiHepsiniCiz } = window.RATIO_OKI;
    const art = document.querySelector('#view article.sec[id^="sec-"]'), key = okiAnahtar(art.id.slice(4)), n = KLM.notlar[key];
    const bls = [...art.querySelectorAll('[data-bi]')].filter(b => b.textContent.trim().length > 20);
    for (let i = 0; i < 220; i++) {
      const pts = []; for (let j = 0; j < 60; j++) pts.push(j * 0.25, Math.sin(j / 5) * 0.3, 0.5);
      n.s.push({ id: 'operf' + i, t: 10 + i, r: 0, a: i % 3 ? 'k' : 'f', c: i % 3 ? 'ink' : 'sari', w: i % 3 ? 0.16 : 1.2, p: pts, b: bls[i % bls.length].dataset.bi, o: (i * 7) % 20 });
    }
    const t0 = performance.now(); okiHepsiniCiz(); const t1 = performance.now();
    const tuval = () => document.querySelectorAll('canvas.oki-cv').length;
    const c0 = tuval();
    // kaydırma: 60 kare boyunca aşağı in, en uzun kare
    let enUzun = 0, son = performance.now();
    await new Promise(res => { let i = 0; const f = () => { const t = performance.now(); enUzun = Math.max(enUzun, t - son); son = t; scrollBy(0, 120); if (++i < 90) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
    return { ciz: Math.round(t1 - t0), tuval: c0, tuvalSonra: tuval(), enUzun: Math.round(enUzun), h: art.clientHeight };
  });
  bilgi.push(`220 çizgi: hesap+çizim ${p.ciz} ms, tuval ${p.tuval} → kaydırınca ${p.tuvalSonra}, bölüm ${p.h}px, en uzun kare ${p.enUzun} ms (başsız Chromium)`);
  sonuc(p.ciz < 400 && p.tuvalSonra <= 8, `220 çizgide karo yönetimi (tuval ${p.tuvalSonra}, ${p.ciz} ms)`);
  await ctx.close();
}

srv.listen(0, async () => {
  const url = 'http://127.0.0.1:' + srv.address().port + '/';
  const b = await chromium.launch();
  try {
    await senaryo(b, url, 'ipad', cihaz('iPad Pro 11'));
    await senaryo(b, url, 'tel', cihaz('Pixel 7'));
    await senaryo(b, url, 'masa', { viewport: { width: 1280, height: 900 } });
    await eskiVePerf(b, url);
  } catch (e) { err.push('istisna: ' + (e && e.stack || e)); }
  await b.close(); srv.close();
  console.log(ok.map(x => 'ok   ' + x).join('\n'));
  console.log(bilgi.map(x => 'bilgi ' + x).join('\n'));
  console.log(err.length ? err.map(x => 'HATA ' + x).join('\n') : 'hata yok');
});
