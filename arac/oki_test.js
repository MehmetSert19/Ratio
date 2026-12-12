// Oku üzerine kalem testi ("Metne hizala" açık kip): fosforlu metne yapışıyor mu, yazı boyu değişince doğru kelimede mi, yenileyince kalıcı mı,
// serbest kalem çizgisi kelimeyle akıyor mu, koyu temada ekran görüntüsü.
// Kullanım: node arac/oki_test.js [genişlik] [konu]   → ekran görüntüleri arac/cikti/oki-*.png
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), W = +process.argv[2] || 390, KONU = process.argv[3] || 'ceza-k3_5';
const OUT = path.join(__dirname, 'cikti'); fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0, async () => {
  const url = 'http://127.0.0.1:' + srv.address().port + '/';
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: W, height: 844 }, serviceWorkers: 'block' });
  const pg = await ctx.newPage();
  const err = [], ok = [], hata = m => err.push(m);
  pg.on('pageerror', e => hata('pageerror: ' + e.message));
  pg.on('console', m => { if (m.type() === 'error' && !/firebase|favicon|net::ERR/i.test(m.text())) hata('console: ' + m.text()); });
  const ac = async () => {
    await pg.goto(url + '#konu-' + KONU); await pg.reload(); await pg.waitForTimeout(1500);
    await pg.click('[data-act="step"][data-step="oku"]'); await pg.waitForTimeout(600);
  };
  await ac();
  await pg.click('[data-act="oku-kalem"]');
  await pg.click('.oki-bar [data-k="arac"][data-v="fos"]');
  await pg.click('.oki-bar [data-k="hizala"]');   // Kalem 2: kelimeye yapışma artık isteğe bağlı ("Metne hizala")
  await pg.waitForTimeout(4200); await pg.screenshot({ path: path.join(OUT, 'oki-0-arac.png') });
  // ilk bölümün ilk paragrafının ilk satırı
  const hedef = await pg.evaluate(() => {
    const p = document.querySelector('article.sec .sec-body [data-bi] p'); p.scrollIntoView({ block: 'center' });
    const r = document.createRange(); r.selectNodeContents(p); const k = r.getClientRects()[0];
    return { x0: k.left + 4, x1: k.left + k.width * 0.55, y: k.top + k.height / 2, bi: p.closest('[data-bi]').dataset.bi };
  });
  // kaydırma sonrası tekrar ölç
  const h2 = await pg.evaluate(() => { const p = document.querySelector('article.sec .sec-body [data-bi] p'); const r = document.createRange(); r.selectNodeContents(p); const k = r.getClientRects()[0]; return { x0: k.left + 4, x1: k.left + k.width * 0.55, y: k.top + k.height / 2 }; });
  await pg.mouse.move(h2.x0, h2.y); await pg.mouse.down();
  for (let i = 1; i <= 20; i++) await pg.mouse.move(h2.x0 + (h2.x1 - h2.x0) * i / 20, h2.y + Math.sin(i) * 2);
  await pg.mouse.up(); await pg.waitForTimeout(200);
  const vurgu = () => pg.evaluate(() => { const h = window.RATIO_OKI.vurgular('sari'); return h ? [...h].map(r => r.toString()) : []; });
  const v1 = await vurgu();
  (v1.length === 1 && v1[0].length > 5 ? ok : err).push('fosforlu metne yapıştı: «' + (v1[0] || '') + '»');
  // vurgunun ekrandaki yeri ile kelimelerin yeri aynı mı (yazı boyu değişince)
  const yer = () => pg.evaluate(() => { const h = window.RATIO_OKI.vurgular('sari'); const r = [...h][0]; const k = r.getClientRects()[0]; return { t: r.toString(), x: Math.round(k.left), y: Math.round(k.top), w: Math.round(k.width) }; });
  // serbest kalem: bir kelimenin çevresine daire
  await pg.click('.oki-bar [data-k="arac"][data-v="kalem"]');
  const kel = await pg.evaluate(() => {
    const ps = [...document.querySelectorAll('article.sec .sec-body [data-bi] p')]; const p = ps[1] || ps[0];
    const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let n, i = -1, j; while ((n = w.nextNode())) { const mm = /(^|\s)([\p{L}]{6,})(?=[\s,.;:]|$)/u.exec(n.data.slice(10)); if (mm) { i = 10 + mm.index + mm[1].length; j = i + mm[2].length; break; } }
    const r = document.createRange(); r.setStart(n, i); r.setEnd(n, j); const k = r.getBoundingClientRect();
    return { kelime: n.data.slice(i, j), cx: k.left + k.width / 2, cy: k.top + k.height / 2, rx: k.width / 2 + 6, ry: k.height / 2 + 4 };
  });
  await pg.mouse.move(kel.cx + kel.rx, kel.cy); await pg.mouse.down();
  for (let i = 1; i <= 36; i++) await pg.mouse.move(kel.cx + kel.rx * Math.cos(i / 36 * 6.6), kel.cy + kel.ry * Math.sin(i / 36 * 6.6));
  await pg.mouse.up(); await pg.waitForTimeout(250);
  const daire = () => pg.evaluate(k => {
    const art = document.querySelector('article.sec'); const { OKI, okiOrj } = window.RATIO_OKI; const m = OKI.mut.get(art) || []; if (!m.length) return null;
    const a = m[m.length - 1], [ox, oy] = okiOrj(art); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (let i = 0; i < a.p.length; i += 3) { x0 = Math.min(x0, a.p[i]); x1 = Math.max(x1, a.p[i]); y0 = Math.min(y0, a.p[i + 1]); y1 = Math.max(y1, a.p[i + 1]); }
    let cx = (x0 + x1) / 2 + ox, cy = (y0 + y1) / 2 + oy;
    if (cy < 80 || cy > innerHeight - 200) { scrollBy(0, cy - innerHeight / 2); const o2 = okiOrj(art); cx = (x0 + x1) / 2 + o2[0]; cy = (y0 + y1) / 2 + o2[1]; }
    // dairenin ortasındaki kelime
    const c = document.caretRangeFromPoint(cx, cy); const t = c.startContainer.data || ''; let s = c.startOffset, e = c.startOffset;
    while (s > 0 && /\S/.test(t[s - 1])) s--; while (e < t.length && /\S/.test(t[e])) e++;
    return t.slice(s, e);
  }, kel);
  const d1 = await daire();
  (d1 && d1.includes(kel.kelime) ? ok : err).push('daire kelimenin üstünde: ' + kel.kelime + ' → ' + d1);
  await pg.screenshot({ path: path.join(OUT, 'oki-1-acik.png') });
  // yazı boyunu büyüt (Aa ile aynı kök özniteliği)
  await pg.evaluate(() => document.documentElement.setAttribute('data-oku-boy', '5')); await pg.waitForTimeout(400);
  await pg.evaluate(() => document.querySelector('article.sec .sec-body [data-bi] p').scrollIntoView({ block: 'center' })); await pg.waitForTimeout(300);
  const v2 = await vurgu(), d2 = await daire();
  (v2[0] === v1[0] ? ok : err).push('yazı boyu 5: aynı kelimeler boyalı');
  (d2 && d2.includes(kel.kelime) ? ok : err).push('yazı boyu 5: daire hâlâ «' + kel.kelime + '» üstünde → ' + d2);
  await pg.screenshot({ path: path.join(OUT, 'oki-2-buyuk.png') });
  // genişlik değişimi (döndürme / iPad)
  await pg.setViewportSize({ width: 820, height: 1100 }); await pg.waitForTimeout(500);
  const d3 = await daire();
  (d3 && d3.includes(kel.kelime) ? ok : err).push('genişlik 820: daire «' + kel.kelime + '» üstünde → ' + d3);
  await pg.setViewportSize({ width: W, height: 844 });
  // yenile → kalıcı
  await pg.waitForTimeout(700);
  await ac(); await pg.waitForTimeout(400);
  const v3 = await vurgu();
  (v3[0] === v1[0] ? ok : err).push('yenileyince kalıcı');
  // geri al / silgi
  // koyu tema
  await pg.evaluate(() => { localStorage.setItem('ratio.gorunum', JSON.stringify({ ton: 'koyu', tema: 'gece' })); });
  await ac(); await pg.click('[data-act="oku-kalem"]');
  await pg.evaluate(() => document.querySelector('article.sec .sec-body [data-bi] p').scrollIntoView({ block: 'center' })); await pg.waitForTimeout(400);
  await pg.screenshot({ path: path.join(OUT, 'oki-3-koyu.png') });
  // silgi ile fosforluyu sil, geri al
  await pg.click('.oki-bar [data-k="arac"][data-v="silgi"]');
  const h3 = await pg.evaluate(() => { const r = [...window.RATIO_OKI.vurgular('sari')][0]; const k = r.getClientRects()[0]; return { x: k.left + k.width / 2, y: k.top + k.height / 2 }; });
  await pg.mouse.move(h3.x - 10, h3.y); await pg.mouse.down(); await pg.mouse.move(h3.x + 10, h3.y); await pg.mouse.up(); await pg.waitForTimeout(200);
  ((await vurgu()).length === 0 ? ok : err).push('silgi fosforluyu sildi');
  await pg.click('.oki-bar [data-k="geri"]'); await pg.waitForTimeout(100);
  ((await vurgu()).length === 1 ? ok : err).push('geri al geri getirdi');
  await pg.click('.oki-bar [data-k="bitti"]');
  const fab = await pg.$('.oki-bar .oki-fab');
  (fab ? ok : err).push('Bitti → küçük kalem düğmesi');
  // Dokunmatik (telefon, kalem algılanmadı → parmak çizer): ikinci paragrafın ilk satırını parmakla boya
  const tc = await b.newContext({ viewport: { width: W, height: 844 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  const tp = await tc.newPage(); tp.on('pageerror', e => hata('dokunma pageerror: ' + e.message));
  await tp.goto(url + '#konu-' + KONU); await tp.waitForTimeout(1500);
  await tp.tap('[data-act="step"][data-step="oku"]'); await tp.waitForTimeout(500);
  await tp.tap('.oki-bar .oki-fab'); await tp.tap('.oki-bar [data-k="arac"][data-v="fos"]'); await tp.tap('.oki-bar [data-k="hizala"]'); await tp.tap('.oki-bar [data-k="renk"][data-v="yesil"]');
  const t1 = await tp.evaluate(() => { const p = document.querySelectorAll('article.sec .sec-body [data-bi] p')[2]; p.scrollIntoView({ block: 'center' }); const r = document.createRange(); r.selectNodeContents(p); const k = r.getClientRects()[0]; return { x0: k.left + 3, x1: k.left + k.width * 0.5, y: k.top + k.height / 2, y0: scrollY }; });
  const cdp = await tc.newCDPSession(tp), dok = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] });
  await dok('touchStart', t1.x0, t1.y);
  for (let i = 1; i <= 15; i++) await dok('touchMove', t1.x0 + (t1.x1 - t1.x0) * i / 15, t1.y);
  await dok('touchEnd'); await tp.waitForTimeout(300);
  const tv = await tp.evaluate(() => { const h = window.RATIO_OKI.vurgular('yesil'); return h ? [...h].map(r => r.toString()) : []; });
  const y1 = await tp.evaluate(() => scrollY);
  (tv.length === 1 && Math.abs(y1 - t1.y0) < 2 ? ok : err).push('parmakla fosforlu (sayfa kaymadı): «' + (tv[0] || '') + '»');
  await tp.screenshot({ path: path.join(OUT, 'oki-4-dokunma.png') });
  await tc.close();
  await b.close(); srv.close();
  console.log(ok.map(x => 'ok  ' + x).join('\n'));
  console.log(err.length ? err.map(x => 'HATA ' + x).join('\n') : 'hata yok');
});
