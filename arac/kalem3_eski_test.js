// Kalem 3: GERÇEK eski kayıt testi. Aynı kökenden önce Kalem 1 kodu (arac/eski/kalem1_index.html = git a7aec17^)
// sunulur, onunla kalem/fosforlu çizilir (IndexedDB'ye eski kodun kendisi yazar); sonra aynı köken yeni index.html'e
// geçer, sayfa yenilenir → eski kayıtlar görünüyor mu, ezilmeden kalıyor mu, yedekte duruyor mu.
// Kullanım: node arac/kalem3_eski_test.js [konu]   (çıktı: arac/cikti/k3-eski-*.png, arac/eski/kayit-*.json)
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), KONU = process.argv[2] || 'ceza-k3_5';
const OUT = path.join(__dirname, 'cikti'); fs.mkdirSync(OUT, { recursive: true });
const ESKI = path.join(__dirname, 'eski', 'kalem1_index.html');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
let KIP = 'eski';
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  let f = path.join(ROOT, p);
  if (p === '/index.html' && KIP === 'eski') f = ESKI;
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(f).pipe(r);
});
const ok = [], err = [], bilgi = [];
const sonuc = (k, m) => (k ? ok : err).push(m);

async function calis(b, url, ad, cfg, zorla) {
  const ctx = await b.newContext({ ...cfg, serviceWorkers: 'block' });
  if (zorla) await ctx.addInitScript(zorla);
  const pg = await ctx.newPage();
  pg.on('pageerror', e => err.push(ad + ' pageerror: ' + e.message));
  const cdp = await ctx.newCDPSession(pg);
  const kalem = (type, x, y, force = 0.55) => cdp.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1, pointerType: 'pen', force });
  const tik = async sel => { await pg.locator(sel).first().dispatchEvent('click'); await pg.waitForTimeout(80); };
  const ac = async () => { await pg.goto(url + '#konu-' + KONU); await pg.reload(); await pg.waitForTimeout(1500); await tik('[data-act="step"][data-step="oku"]'); await pg.waitForTimeout(700); };
  /* i. bölümün j. paragrafı (görünür hâle getirilir) */
  const satir = (si, pj, kesir = 0.6) => pg.evaluate(([si, pj, kesir]) => {
    const art = document.querySelectorAll('#view article.sec[id^="sec-"]')[si]; if (!art) return null;
    const p = art.querySelectorAll('.sec-body [data-bi] p')[pj] || art.querySelectorAll('.sec-body [data-bi]')[pj]; if (!p) return null;
    p.scrollIntoView({ block: 'center' });
    const r = document.createRange(); r.selectNodeContents(p); const k = r.getClientRects()[0];
    return { x0: k.left + 4, x1: k.left + Math.min(k.width, 500) * kesir, y: k.top + k.height / 2, h: k.height };
  }, [si, pj, kesir]);
  const idb = () => pg.evaluate(() => new Promise(res => { const q = indexedDB.open('ratio-kalem', 1); q.onsuccess = () => { const o = {}; const c = q.result.transaction('notlar').objectStore('notlar').openCursor(); c.onsuccess = () => { const x = c.result; if (x) { o[x.key] = x.value; x.continue(); } else res(o); }; }; q.onerror = () => res({}); }));

  // ---- 1) ESKİ KOD: çiz ----
  KIP = 'eski'; await ac();
  sonuc(await pg.evaluate(() => /2026\.12\.07/.test(window.RATIO_SURUM)), `${ad}: eski kod (${await pg.evaluate(() => window.RATIO_SURUM)}) yüklendi`);
  const secSay = await pg.evaluate(() => document.querySelectorAll('#view article.sec[id^="sec-"]').length);
  await tik('[data-act="oku-kalem"]'); await pg.waitForTimeout(3600);
  const hedef = [0, 1, Math.max(2, secSay - 1)].filter((v, i, a) => v < secSay && a.indexOf(v) === i);
  for (const si of hedef) {
    await tik('.oki-bar [data-k="arac"][data-v="fos"]');
    const h = await satir(si, 0); if (!h) continue; await pg.waitForTimeout(200);
    await kalem('mousePressed', h.x0, h.y); for (let i = 1; i <= 25; i++) await kalem('mouseMoved', h.x0 + (h.x1 - h.x0) * i / 25, h.y); await kalem('mouseReleased', h.x1, h.y); await pg.waitForTimeout(120);
    await tik('.oki-bar [data-k="arac"][data-v="kalem"]');
    const k = await satir(si, 1, 0.4) || h; await pg.waitForTimeout(200);
    await kalem('mousePressed', k.x0, k.y + k.h * 0.6); for (let i = 1; i <= 20; i++) await kalem('mouseMoved', k.x0 + (k.x1 - k.x0) * i / 20, k.y + k.h * 0.6 + Math.sin(i) * 3); await kalem('mouseReleased', k.x1, k.y + k.h * 0.6); await pg.waitForTimeout(120);
  }
  await pg.waitForTimeout(900);
  const eskiKayit = await idb();
  fs.writeFileSync(path.join(__dirname, 'eski', `kayit-${ad}.json`), JSON.stringify(eskiKayit, null, 1));
  const okuK = Object.keys(eskiKayit).filter(k => /\/oku\//.test(k));
  const eskiSay = okuK.reduce((t, k) => t + eskiKayit[k].s.length, 0);
  const eskiG = okuK.reduce((t, k) => t + eskiKayit[k].s.filter(s => s.g).length, 0);
  bilgi.push(`${ad}: eski kod ${okuK.length} anahtara ${eskiSay} çizgi yazdı (${eskiG} kelime aralığı) → arac/eski/kayit-${ad}.json`);
  sonuc(eskiSay >= hedef.length * 2 - 1, `${ad}: eski kod gerçek kayıt üretti (${eskiSay})`);
  await pg.screenshot({ path: path.join(OUT, `k3-eski-${ad}-1-eskikod.png`) });

  // ---- 2) YENİ KOD: aynı köken, yenile ----
  KIP = 'yeni'; await ac();
  sonuc(await pg.evaluate(() => !/2026\.12\.07/.test(window.RATIO_SURUM)), `${ad}: yeni kod yüklendi`);
  for (const si of hedef) {
    const h = await satir(si, 0); if (!h) continue; await pg.waitForTimeout(450);
    const r = await pg.evaluate(si => {
      const { OKI, KLM, okiAnahtar } = window.RATIO_OKI, art = document.querySelectorAll('#view article.sec[id^="sec-"]')[si];
      const st = OKI.kat.get(art) || { mut: [], hl: [], k: new Map() }, n = KLM.notlar[okiAnahtar(art.id.slice(4))] || { s: [] };
      const hl = []; let kut = 0;
      if (window.RATIO_OKI.okiHepsiniCiz && !st.kut) { /* eski sürüm */ }
      if (st.kut) kut = new Set(st.kut.map(k => k[0].id)).size;   // Kalem 3: kelime aralıkları tuvalde kutu
      if (window.CSS && CSS.highlights) for (const [ad, h] of CSS.highlights) for (const x of h) if (art.contains(x.startContainer)) hl.push(ad + ':' + x.toString().slice(0, 30));
      const tuval = [...art.querySelectorAll(':scope > canvas.oki-cv')].filter(c => c.width > 1).length;
      return { kayit: n.s.length, g: n.s.filter(s => s.g).length, serbest: n.s.filter(s => !s.g).length, mut: st.mut.length, hl, kut, tuval };
    }, si);
    await pg.screenshot({ path: path.join(OUT, `k3-eski-${ad}-2-yeni-sec${si}.png`) });
    const gorunen = (r.hl.length + r.kut) >= r.g && r.mut >= r.serbest;
    sonuc(r.kayit > 0 && gorunen && (r.serbest === 0 || r.tuval > 0), `${ad}: bölüm ${si}: ${r.kayit} eski çizgi → ${r.hl.length} vurgu + ${r.kut} kutu (beklenen ${r.g}), ${r.mut}/${r.serbest} serbest, ${r.tuval} tuval`);
  }
  // ---- 3) yeni kodla bir çizim daha → eski kayıtlar ezilmedi ----
  await tik('[data-act="oku-kalem"]'); await pg.waitForTimeout(300); await tik('.oki-bar [data-k="arac"][data-v="fos"]');
  const h = await satir(hedef[0], 2) || await satir(hedef[0], 0); await pg.waitForTimeout(200);
  await kalem('mousePressed', h.x0, h.y + 2); for (let i = 1; i <= 20; i++) await kalem('mouseMoved', h.x0 + (h.x1 - h.x0) * i / 20, h.y + 2); await kalem('mouseReleased', h.x1, h.y + 2);
  await pg.waitForTimeout(1200);
  const sonra = await idb();
  const kayip = []; for (const k of okuK) for (const s of eskiKayit[k].s) if (!(sonra[k] && sonra[k].s.some(x => x.id === s.id))) kayip.push(k + '#' + s.id);
  sonuc(!kayip.length, `${ad}: yeni çizimden sonra eski çizgilerin hepsi IndexedDB'de (kayıp ${kayip.length})`);
  // ---- 3b) Metne hizala: çizimin ORTASINDA mürekkep + kelime önizlemesi görünür, bırakınca kelimeye oturur ----
  if (ad !== 'safari-hlyok') {
    if (!(await pg.evaluate(() => window.RATIO_OKI.OKI.hizala))) await tik('.oki-bar [data-k="hizala"]');
    await pg.evaluate(() => { window.RATIO_OKI.OKI.duzMs = 1e9; window.RATIO_OKI.OKI.olc.length = 0; });
    const z = await satir(hedef[0], 3) || await satir(hedef[0], 1); await pg.waitForTimeout(300);
    const kz = { x: Math.max(0, z.x0 - 6), y: z.y - z.h, width: (z.x1 - z.x0) / 2, height: z.h * 2 };
    const once = await pg.screenshot({ clip: kz });
    await kalem('mousePressed', z.x0, z.y); for (let i = 1; i <= 12; i++) await kalem('mouseMoved', z.x0 + (z.x1 - z.x0) * i / 24, z.y);
    await pg.waitForTimeout(120);
    const orta = await pg.screenshot({ clip: kz });
    const on = await pg.evaluate(() => { const c = window.RATIO_OKI.OKI.ciz; return c && c.on ? c.on.length : 0; });
    await pg.screenshot({ path: path.join(OUT, `k3-${ad}-hizala-cizerken.png`) });
    const sharp = require('sharp');
    const px = async buf => (await sharp(buf).raw().toBuffer({ resolveWithObject: true }));
    const [x, y] = await Promise.all([px(once), px(orta)]); let fk = 0; const n = x.info.width * x.info.height, ch = x.info.channels;
    for (let i = 0; i < n; i++) { const j = i * ch; if (Math.abs(x.data[j] - y.data[j]) + Math.abs(x.data[j + 1] - y.data[j + 1]) + Math.abs(x.data[j + 2] - y.data[j + 2]) > 24) fk++; }
    sonuc(fk / n > 0.03 && on > 0, `${ad}: hizala kipinde çizerken mürekkep görünür (%${(fk / n * 100).toFixed(0)} piksel) + ${on} kelime önizleme kutusu`);
    for (let i = 13; i <= 24; i++) await kalem('mouseMoved', z.x0 + (z.x1 - z.x0) * i / 24, z.y);
    await kalem('mouseReleased', z.x1, z.y); await pg.waitForTimeout(300);
    const g = await pg.evaluate(si => { const { OKI, KLM, okiAnahtar } = window.RATIO_OKI, art = document.querySelectorAll('#view article.sec[id^="sec-"]')[si]; const n = KLM.notlar[okiAnahtar(art.id.slice(4))]; const s = n.s[n.s.length - 1]; const ol = OKI.olc.slice().sort((a, b) => a - b); return { g: s.g, p: s.p.length, med: ol[ol.length >> 1], mx: ol[ol.length - 1], kut: (OKI.kat.get(art).kut || []).some(k => k[0] === s) }; }, hedef[0]);
    sonuc(g.g && !g.p && g.kut, `${ad}: hizala bırakınca kelimeye oturdu ve tuvalde boyalı (g ${JSON.stringify(g.g)})`);
    bilgi.push(`${ad}: olay→boyama gecikmesi ortanca ${g.med && g.med.toFixed(1)} ms, en çok ${g.mx && g.mx.toFixed(1)} ms (başsız Chromium)`);
    await pg.screenshot({ path: path.join(OUT, `k3-${ad}-hizala-sonra.png`) });
  }
  // ---- 3c) okuma hatası: bellek boşken yazma diski ezmemeli ----
  await pg.waitForTimeout(900);   // bekleyen kayıt diske insin
  const ez = await pg.evaluate(async si => {
    const { KLM, okiAnahtar, klmDiskKat } = window.RATIO_OKI, art = document.querySelectorAll('#view article.sec[id^="sec-"]')[si], key = okiAnahtar(art.id.slice(4));
    const disk = await new Promise(res => { const q = indexedDB.open('ratio-kalem', 1); q.onsuccess = () => { const g = q.result.transaction('notlar').objectStore('notlar').get(key); g.onsuccess = () => res(g.result ? g.result.s.length : 0); }; });
    const mem = KLM.notlar[key]; const yedek = mem.s; mem.s = [{ id: 'oyeni', t: Date.now(), r: 0, a: 'k', c: 'ink', w: 0.16, p: [0, 0, 0.5], b: yedek[0].b, o: 0 }];   // "okunamamış" bellek
    await klmDiskKat(key); return { disk, sonra: mem.s.length };
  }, hedef[0]);
  sonuc(ez.sonra === ez.disk + 1, `${ad}: boş bellek + yeni çizgi diske katılınca eski çizgiler geri geldi (${ez.disk} → ${ez.sonra})`);
  // ---- 4) yedek dışa aktarma: eski kayıtlar içinde mi ----
  const yedek = await pg.evaluate(async () => {   // Hesap › yedek dışa aktarmanın kalem kısmı (klmDisa) açılır
    const k = await window.RATIO_OKI.klmDisa(); if (!k) return { kalem: {} };
    if (k.z === 'yok') return { kalem: k.d };
    const b = atob(k.d), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    return { kalem: JSON.parse(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text()) };
  });
  if (yedek) {
    const yk = yedek.kalem || {}; const eksik = okuK.filter(k => !yk[k] || !eskiKayit[k].s.every(s => yk[k].s.some(x => x.id === s.id)));
    sonuc(!eksik.length, `${ad}: yedekte eski kalem kayıtları var (eksik anahtar ${eksik.length})`);
  } else bilgi.push(`${ad}: yedek kancası yok (RATIO_YEDEK)`);
  await ctx.close();
}

srv.listen(0, async () => {
  const url = 'http://127.0.0.1:' + srv.address().port + '/';
  const b = await chromium.launch();
  try {
    await calis(b, url, 'masa', { viewport: { width: 1280, height: 900 } });
    await calis(b, url, 'ipad', { viewport: { width: 834, height: 1194 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
    // Safari dalları: Highlight API yok + caretPositionFromPoint yok (yalnız caretRangeFromPoint)
    await calis(b, url, 'safari-hlyok', { viewport: { width: 834, height: 1194 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true },
      () => { try { delete window.Highlight; Object.defineProperty(window, 'Highlight', { value: undefined }); } catch (e) {} try { Object.defineProperty(CSS, 'highlights', { value: undefined }); } catch (e) {} try { Object.defineProperty(Document.prototype, 'caretPositionFromPoint', { value: undefined }); } catch (e) {} });
  } catch (e) { err.push('istisna: ' + (e && e.stack || e)); }
  await b.close(); srv.close();
  console.log(ok.map(x => 'ok   ' + x).join('\n'));
  console.log(bilgi.map(x => 'bilgi ' + x).join('\n'));
  console.log(err.length ? err.map(x => 'HATA ' + x).join('\n') : 'hata yok');
});
