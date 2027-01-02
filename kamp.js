/* Ratio · Vize Kampı motoru (tasarım: arac/kamp/KAMP.md, arac/kamp/MOTOR.md)
   index.html'deki RATIO_KOPRU ile kurulur ve KAMP nesnesini döndürür. Yollar:
   #kamp · #kamp-<ders> · #kamp-<ders>-<dN> · -sabah · -yazili · -klasik · -test · -anlat · -madde · -prova · -kartlar · -cikmis · -lugat · -bak · #kamp-lugat · #kamp-defter · #kamp-tur
   Kayıt: ratio.kamp.v1 = { v, t, o: { "<ders>/<durak>/<id>": { t, d, y, s, v, g, i, p } } }
     d son sonuç (1/0) · y yanlış defterinde · s defterdeyken üst üste doğru · v kartın vadesi · g son kart notu (1–3) · i aralık · p puan (0–100)
     "<ders>/<durak>/<bN>~a" bölümün kapat–anlat kaydı (p oran, v vade) · "<ders>/madde/<id>" madde ve sayı turu · "<ders>/prova/~" son prova
     "~lg/<terim>" lügat, "~md/<TBK 66>" madde (n bakış, bt son dokunma, bk "Biliyorum" denilen an, b üst üste bilme, o öğrenildi: altı çizilmez) · "<ders>/cikmis/<id>" çıkmış kartı (p söylenen adım yüzdesi, e atlanan adımlar "1,4") · "<ders>/<durak>/~1".."~5" biten adımlar. Birleştirme öğe başına: en yeni t kazanır.
   ratio.kamp.ui yalnız bu cihazın yarım kalan ekranıdır; eşitlenmez. */
window.RATIO_KAMP = function (K) {
'use strict';
const { S, ACT, render, renderSoon, toast, esc, IC, lsGet, lsSet, shuffle, mmss, fmtDate, loadJSON } = K;
const LS = 'ratio.kamp.v1', LSU = 'ratio.kamp.ui', DOC = 'ratio-kamp', GUN = 864e5;
const arr = x => Array.isArray(x) ? x : [];
const say = (f, L) => L.reduce((n, x) => n + (f(x) ? 1 : 0), 0);
const yuzde = x => Math.round(Math.max(0, Math.min(1, x || 0)) * 100);
const plain = s => String(s == null ? '' : s).replace(/\*\*|\[\[|\]\]/g, '').replace(/(^|[\s(“"])_([^_]+)_/g, '$1$2');
/* metin: **kalın** ve _italik_ */
const mt = s => K.fmt(String(s == null ? '' : s).replace(/(^|[\s(“*])([A-ZÇĞİÖŞÜ]{2,5}|m\.) (?=\d)/g, '$1$2\u00a0')).replace(/(^|[\s(“‘/;>])_([^_]+)_(?=$|[\s).,;:!?”’/&<])/g, '$1<em>$2</em>');
const SVG = {
  tik: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', carpi: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>', perde: '<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><path d="M4 20L20 4"/>',
  goz: '<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.6"/>', ses: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
  dur: '<path d="M8 5.5v13M16 5.5v13"/>', oynat: '<path d="M8 5.5l10 6.5-10 6.5z"/>', saat: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', kalem: '<path d="M4 20l1-4.2L16.2 4.6a1.7 1.7 0 0 1 2.4 0l.8.8a1.7 1.7 0 0 1 0 2.4L8.2 19z"/>',
  defter: '<path d="M6 3.5h12.5v17H6a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 6 3.5z"/><path d="M9 9l5 5M14 9l-5 5"/>', ayir: '<path d="M12 20v-7M12 13L5 5M12 13l7-8M5 10V5h5M14 5h5v5"/>', ay: '<path d="M19.5 14.5A8 8 0 1 1 10 4.6a6.3 6.3 0 0 0 9.5 9.9z"/>', gunes: '<path d="M3 18.5h18M6 18.5a6 6 0 0 1 12 0M12 5v3.5M4.5 9.5l2 2M19.5 9.5l-2 2"/>', yazdir: '<path d="M7 9V4h10v5M7 17H4.5V9h15v8H17M7 14h10v6H7z"/>',
  test: '<path d="M4 6l1.5 1.5L8 5M4 12.5L5.5 14 8 11.5M4 19l1.5 1.5L8 18M11.5 6.5H20M11.5 13H20M11.5 19.5H20"/>', simsek: '<path d="M13 3L5.5 13.5H11L10 21l8-11h-5.5z"/>', liste: '<path d="M4 6h16M4 12h16M4 18h10"/>', asagi: '<path d="M6 9.5l6 6 6-6"/>', lugat: '<path d="M5 5.5A2 2 0 0 1 7 3.5h11.5v14H7a2 2 0 0 0-2 2z"/><path d="M5 19.5a1.5 1.5 0 0 0 1.5 1.5h12v-3.5M9 13l2.7-6.5h.6L15 13M10 11h4"/>'
};
const ik = n => SVG[n] ? `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${SVG[n]}</svg>` : IC(n);
const TUR_AD = { okul: 'Okul pratiği', cikmis: 'Çıkmış', cikabilir: 'Çıkabilir', kitap: 'Pratik kitabı', not: 'Ders notu', ek: 'Ek olay', iskelet: 'İskelet' };
const TIP_AD = { w: 'Isınma', b: 'Yokla', h: 'Hap', t: 'Kendini dene', k: 'Kart', q: 'Test', a: 'Kapat–anlat', m: 'Madde ve sayı' };
const ADIM = [['Isınma', 'Isınma'], ['Hızlı tekrar', 'Tekrar'], ['Hap', 'Hap'], ['Kendini dene', 'Dene'], ['Kartlar', 'Kartlar']];

/* ================= KAYIT VE EŞLİK ================= */
/* Kapsam değişince başka durağa taşınan öğeler: eski kaydın anahtarı yenisine çevrilir (id'ler boşa çıkar, yeniden kullanılmaz) */
const TASI = (H => { const M = {}; for (const d in H) for (const g in H[d]) for (const z of H[d][g].split(' ')) { const [i, j = i] = z.split(':'), [a, b = a] = g.split('>'); M[`${d}/${a}/${i}`] = `${d}/${b}/${j}`; if (/^b\d+$/.test(i)) M[`${d}/${a}/${i}~a`] = `${d}/${b}/${j}~a`; } return M; })(
  { umumi: { 'd14>d16': 'w6 w7 w8 b4 h3 h4 t3 t4 t8 t10 k28 k40 k41 k42 k43' }, roma: { 'd2>d1': 'w1:w10 b1:b9 h8:h10 k1:k24 k2:k25', 'd1>d10': 'w2 w4 w5 w6 w7 b3 b4 b5 b6 h1 h4 h6 h9 t1 t4 t5 t7 t10 k1 k2 k9 k10 k11 k12 k13 k18 k22 k23', 'd1>d8': 'w8 w9 b7 b8 h2 h7 t2 t6 t8 k3 k4 k14 k19 k20', 'd5>d8': 'w1 w6 w7 b1 b2 h10 h12 t5 t7 k9 k13 k15 k17 k20:k21', 'd3>d9': 'w5 w6 w7 w8 w9 b3 b5 b6 b7 h1 h2 h6 h8 h9 t1 t2 t5 t7 t9 k2 k3 k4 k5 k9 k10 k13 k14 k16 k18 k21 k22', test: 's1.q12:s9.q1 s1.q13:s9.q2 s1.q14:s9.q3 s1.q15:s9.q4 s1.q16:s9.q5 s1.q17:s9.q6 s1.q18:s9.q7 s1.q19:s9.q8 s1.q20:s9.q9 s2.q6:s9.q10 s2.q8:s9.q11 s2.q9:s9.q12 s2.q10:s9.q13 s2.q11:s9.q14 s2.q12:s9.q15 s2.q13:s9.q16 s2.q14:s9.q17' } });
function temiz(x) {
  const o = { v: 1, t: 0, o: {} };
  if (!x || typeof x !== 'object') return o;
  let m = x.o; if (typeof x.j === 'string') { try { m = JSON.parse(x.j); } catch (e) { m = null; } }
  if (m && typeof m === 'object' && !Array.isArray(m)) for (const k in m) if (m[k] && typeof m[k] === 'object' && +m[k].t) { const y = TASI[k] || k; if (!o.o[y] || o.o[y].t < m[k].t) o.o[y] = m[k]; }
  o.t = +x.t || 0;
  return o;
}
function birlestir(a, b) {
  const o = { v: 1, t: Math.max(a.t, b.t), o: Object.assign({}, a.o) };
  for (const k in b.o) { const x = o.o[k], y = b.o[k]; if (!x || y.t > x.t || (y.t === x.t && K.stable(y) > K.stable(x))) o.o[k] = y; }
  return o;
}
let R = temiz(lsGet(LS));
/* Bulutta tek alan (j): Firestore'un belge başına dizin sınırına takılmaz */
const KS = K.syncer(() => ({ v: 1, t: R.t, j: JSON.stringify(R.o) }), (uzak, X) => {
  if (!uzak) return;
  const u = temiz(uzak), m = birlestir(R, u), k = K.stable(m.o);
  if (k !== K.stable(R.o)) { R = m; lsSet(LS, R); if (S.ui.view === 'kamp' || S.ui.view === 'bugun') renderSoon(); }
  if (k !== K.stable(u.o)) X.schedule();
});
function yaz(key, v) { const t = Date.now(); R.o[key] = Object.assign({}, R.o[key], v, { t }); const r = R.o[key]; for (const a of ['y', 's']) if (!r[a]) delete r[a]; R.t = t; lsSet(LS, R); KS.schedule(); }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && KS.ref && KS.timer) KS.flush(); });
/* Sonuç yaz: yanlış ya da kararsız → defter; defterdeyken iki kez üst üste doğru → çıkar */
function sonuc(key, ok, kararsiz) {
  const r = R.o[key] || {}, y = { d: ok ? 1 : 0, y: r.y ? 1 : 0, s: r.s || 0 };
  if (!ok || kararsiz) { y.y = 1; y.s = 0; }
  else if (y.y) { y.s++; if (y.s >= 2) { y.y = 0; y.s = 0; } }
  yaz(key, y);
}
let U = Object.assign({ d: {}, hiz: 1 }, lsGet(LSU));
function uiYaz() {
  const ks = Object.keys(U.d); if (ks.length > 14) ks.sort((a, b) => (U.d[a].t || 0) - (U.d[b].t || 0)).slice(0, ks.length - 14).forEach(k => { delete U.d[k]; });
  lsSet(LSU, U);
}
/* bir ekranın yarım kalan durumu: a adım, wi/hi/di sıradaki öğe, c öğe durumları, r karıştırma tohumu */
function ui(k) { const u = U.d[k] || (U.d[k] = { a: 0, wi: 0, hi: 0, di: 0, c: {}, r: Math.random().toString(36).slice(2, 7) }); u.t = Date.now(); return u; }

/* ================= VERİ ================= */
let D = null, dYuk = null, dHata = false;           // paket/kamp.json (dizin)
const P = {}, pYuk = {}, pHata = {};                // paket/kamp-<ders>.json
const Y = { ders: null, alt: null };                // yol
let OT = null;                                      // oturum (kart destesi ya da karışık tur)
const DF = { ders: '', acik: false };               // defter süzgeci
const ekran = () => S.ui.view === 'kamp';
function dizinYukle() {
  if (D || dYuk) return dYuk || Promise.resolve();
  dYuk = loadJSON('paket/kamp.json').then(x => { D = x; dHata = false; }).catch(() => { dHata = true; })
    .finally(() => { dYuk = null; if (ekran() || S.ui.view === 'bugun') renderSoon(); });
  return dYuk;
}
function paket(d) {
  if (P[d] || pYuk[d] || pHata[d]) return pYuk[d] || Promise.resolve();
  pYuk[d] = loadJSON('paket/kamp-' + d + '.json').then(x => { P[d] = x; }).catch(() => { pHata[d] = true; })
    .finally(() => { delete pYuk[d]; if (ekran()) renderSoon(); });
  return pYuk[d];
}
const dersE = d => D && D.dersler.find(e => e.id === d);
const kisa = d => { const e = dersE(d); return e ? e.kisa || e.ad.replace(/ Hukuku?.*$/, '') : d; };
const T = e => new Date(e.sinav).getTime();
const gunBas = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
const gunFark = t => Math.round((gunBas(t) - gunBas(Date.now())) / GUN);
const gecti = e => T(e) <= Date.now();
const gunAd = n => n <= 0 ? 'bugün' : n === 1 ? 'yarın' : n + ' gün';
const tarih = e => fmtDate(new Date(e.sinav), { day: 'numeric', month: 'long', weekday: 'long' }) + ', ' + e.sinav.slice(11, 16);
function kalanAd(t) {
  const ms = t - Date.now(); if (ms <= 0) return 'başladı';
  const g = Math.floor(ms / GUN), s = Math.floor(ms % GUN / 36e5), d = Math.floor(ms % 36e5 / 6e4);
  return g ? `${g} gün ${s} saat` : s ? `${s} saat ${d} dk` : `${Math.max(1, d)} dk`;
}
/* anahtar → öğe */
function bul(key) {
  const [d, dk, id] = key.split('/'), p = P[d]; if (!p) return null;
  if (dk === 'test' || dk === 'sinav') { const [ti, qi] = id.split('.'), x = arr(p[dk]).find(z => z.id === ti), q = x && x.sorular.find(z => z.id === qi); return q ? { d, dk, tip: 'q', x: q, b: q.dk } : null; }
  if (dk === 'madde') { const it = maddeler(d).find(z => z.id === id); return it ? { d, dk, tip: 'm', x: maddeSoru(d, it, OT && otEkranda() ? OT.r + key : key), it, b: it.b } : null; }
  const o = p.duraklar.find(z => z.id === dk); if (!o) return null;
  if (/~a$/.test(id)) { const x = o.tekrar.find(z => z.id === id.slice(0, -2)); return x ? { d, dk, tip: 'a', x, o, b: dk + '/' + x.id } : null; }
  for (const [tip, L] of [['w', o.isinma.sorular], ['b', o.tekrar], ['h', o.hap], ['t', o.dene], ['k', o.kartlar]]) { const x = L.find(z => z.id === id); if (x) return { d, dk, tip, x, o, b: dk + '/' + (tip === 'b' ? x.id : x.b) }; }
  return null;
}
const adimBitti = (d, dk, n) => !!(R.o[`${d}/${dk}/~${n}`] || {}).d;
/* sade ders (arac/kamp/<ders>/sade.json): durak iki adımdır, Konu (~2) ve Sorular (~5); ısınma, hap, dene ve öteki kartlar isteğe bağlı kalır */
const sadeMi = d => !!(dersE(d) || {}).sade;
const durakN = (d, dk) => [1, 2, 3, 4, 5].reduce((s, i) => s + (adimBitti(d, dk, i) ? 1 : 0), 0);
const durakBitT = (d, dk) => durakN(d, dk) < 5 ? 0 : Math.max(...[1, 2, 3, 4, 5].map(i => R.o[`${d}/${dk}/~${i}`].t));
/* sade derste ısınma, hap ve dene de kısa: sade.json'daki seçme (ayrıntılı anlatımda hepsi) */
const secme = (L, s) => s.split(' ').map(i => L.find(x => x.id === i)), kisaO = (o, u) => o.sade && !u.tam ? Object.assign({}, o, { isinma: Object.assign({}, o.isinma, { sorular: secme(o.isinma.sorular, o.sade.isinma) }), hap: secme(o.hap, o.sade.hap), dene: secme(o.dene, o.sade.dene) }) : o;
const durakO = () => kisaO(P[Y.ders].duraklar.find(x => x.id === Y.alt), ui(Y.ders + '/' + Y.alt));
const sadeKart = o => o.sade.kart.split(' ').map(i => o.kartlar.find(k => k.id === i)), deste0 = (d, o) => o.sade && !ui(d + '/' + o.id).tam ? sadeKart(o) : o.kartlar;
/* ilk kart turu: hap ve dene'de aynısı geçen kartlar (k.tk, derle.py işaretler) ilk turda çıkmaz; tur bitince ertesi güne tekrar olarak yazılır */
const ilkD = (d, o) => { const L = deste0(d, o), A = L.filter(k => !k.tk); return A.length >= 4 ? A : L; };
function kartTur(d, o) { ilkD(d, o).length && deste0(d, o).filter(k => k.tk).forEach(k => { const key = `${d}/${o.id}/${k.id}`; if (!R.o[key] && !gecti(dersE(d))) yaz(key, { v: gunBas(Date.now()) + GUN }); }); }
function adimBitir(d, dk, n) { if (!adimBitti(d, dk, n)) yaz(`${d}/${dk}/~${n}`, { d: 1 }); }
/* bu dönemin duraklarında olmayan (o.ek: "2. dönem") duraklar: açılıp çalışılır; plana, provaya, turlara, yüzdelere girmez */
const asil = p => p.duraklar.filter(o => !o.ek);
const ekMi = key => { let [d, dk, id] = key.split('/'); const e = dersE(d); if (!(e && e.ek)) return false; if ((dk === 'test' || dk === 'sinav') && P[d]) { const B = bul(key); if (B) dk = B.b.split('/')[0]; } return e.ek.includes(dk); };
/* o duraklara bağlı Pratikler kartı, klasik soru, test ve deneme de ayrı durur; sayılara, turlara ve sıraya girmez */
const ekDk = (p, dk) => p.duraklar.some(o => o.ek && o.id === dk.split('/')[0]), kap = (p, L) => arr(L).filter(x => !x.ek && !(x.dk && ekDk(p, x.dk))), kapD = (p, L) => arr(L).filter(x => x.ek || (x.dk && ekDk(p, x.dk)));
/* Pratikler destesinin asıl kartları: sade derste çıkabilir (kurgu) olaylar ayrı durur */
const ckL = p => kap(p, p.cikmis.kartlar).filter(x => !x.dis && x.tur !== 'cikabilir'), ckF = p => kap(p, p.cikmis.kartlar).filter(x => x.tur === 'cikabilir');   // kurgu olaylar (cikabilir) yalnız kendi bölümünde: sayı, tur ve konu listelerine girmez
const ekKutu = (p, ad, h) => h ? `<details class="km-str km-ekl"><summary>${esc((p.duraklar.find(o => o.ek) || { ek: '2. dönem' }).ek)}: ${ad} (vizede yok)${ik('asagi')}</summary>${h}</details>` : '';
function basari(on) {
  let n = 0, k = 0;
  for (const key in R.o) if (key.startsWith(on + '/') && !/\/~|\/yazili\/|\/sabah\//.test(key) && !ekMi(key)) { const r = R.o[key]; if (r.d != null) { n++; k += r.d; } }
  return n >= 5 ? yuzde(k / n) : null;
}
const defterKeys = d => Object.keys(R.o).filter(k => R.o[k].y && !ekMi(k) && !eskiMi(k) && (!d || k.startsWith(d + '/')) && (!P[k.split('/')[0]] || bul(k)));
/* bölüm başına son sonuçlar: { 'd2/b3': { n kayıt, k doğru, t son bakış } } */
function bolumler(d) {
  const M = {};
  for (const key in R.o) if (key.startsWith(d + '/') && R.o[key].d != null && !ekMi(key)) { const B = bul(key); if (B && B.b) { const m = M[B.b] || (M[B.b] = { n: 0, k: 0, t: 0 }), r = R.o[key]; m.n++; m.k += r.d; m.t = Math.max(m.t, r.t); } }
  return M;
}
const zayiflar = d => { const M = bolumler(d); return Object.keys(M).filter(b => M[b].n >= 3 && M[b].k < M[b].n).sort((a, b) => M[a].k / M[a].n - M[b].k / M[b].n || M[b].n - M[a].n).slice(0, 3).map(b => ({ b, o: yuzde(M[b].k / M[b].n), n: M[b].n })); };

/* ---------- kart aralığı: sınavdan önceki güne sığar ---------- */
function aralik(key, g) {   // kaç gün sonra; sınavdan sonra gerekmiyorsa null
  const e = dersE(key.split('/')[0]), kal = e ? gunFark(T(e)) : 30, r = R.o[key] || {};
  let i = g < 3 ? 1 : (r.i || 0) >= 3 ? Math.min(6, Math.max(1, Math.floor(kal / 2))) : Math.min(3, Math.max(1, Math.round(kal / 3)));
  if (kal <= 0) return null;
  if (kal === 1) return g < 3 ? 1 : null;
  return Math.min(i, kal - 1);
}
function kartNot(key, g, tekrar) {
  const i = tekrar ? aralik(key, 1) : aralik(key, g), r = R.o[key] || {};
  sonuc(key, g > 1);
  yaz(key, { g: tekrar ? 2 : g, i: g < 3 || tekrar ? 1 : (r.i || 0) >= 3 ? 6 : 3, v: i == null ? 9e15 : gunBas(Date.now()) + i * GUN });
}
function vadeli(key) {
  const r = R.o[key]; if (!r || !r.v) return false;
  const e = dersE(key.split('/')[0]); if (!e || gecti(e)) return false;
  return r.v <= Date.now() || (r.g < 3 && gunFark(T(e)) <= 2 && r.t < gunBas(Date.now()));
}
/* desteden çıkmış kart (kamp.json dersler[].esk: {d5: "k1 k2"}): kaydı durur ama vadesi sayılmaz */
const eskiMi = key => { const [d, dk, id] = key.split('/'), e = dersE(d), L = e && e.esk && e.esk[dk]; return !!L && (' ' + L + ' ').includes(' ' + id + ' '); };
const vadeliler = d => Object.keys(R.o).filter(k => R.o[k].v && !ekMi(k) && !eskiMi(k) && !/~a$/.test(k) && (!d || k.startsWith(d + '/')) && vadeli(k)).sort((a, b) => R.o[a].v - R.o[b].v);

/* ================= PROGRAMA GÖRE PLAN =================
   D.program: { 'YYYY-AA-GG': [[ders, dk, tür], …] }; tür: c çalış, k kısa blok, t son tekrar, s son okuma, b son bakış.
   Her bloğa o dersin sıradaki durakları düşer; yapılmayan durak dersin sonraki bloğuna kayar. */
const gunKey = t => { const d = new Date(t), p = x => String(x).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };
const programGun = t => (D.program || {})[gunKey(t)];
const klkBugun = (d, yap) => Object.keys(R.o).some(k => k.startsWith(d + '/klasik/') && yap(k));
const iskBugun = (d, yap) => Object.keys(R.o).filter(k => k.startsWith(d + '/~isk/') && yap(k)).length;
const programVar = () => !U.oto && !!programGun(Date.now());
/* sınava kadar programda bu derse ayrılmış çalışma ve tekrar süresi (dk) */
function kapasite(d) { const bugun = gunKey(Date.now()); let n = 0; for (const g in D.program || {}) if (g >= bugun) D.program[g].forEach(b => { if (b[0] === d && (b[2] === 'c' || b[2] === 't' || b[2] === 's' && sadeMi(d))) n += b[1]; }); return n; }
/* kalan durakları programındaki süreye sığmayan dersler (plan en çok 1,6 kat sıkıştırır) */
const geride = () => programVar() ? D.dersler.filter(e => e.hazir && !gecti(e) && gunFark(T(e)) > 0 && e.duraklar.reduce((s, k) => s + (durakN(e.id, k.id) === 5 ? 0 : k.dk), 0) > 1.6 * kapasite(e.id)) : [];
/* yetişme planı: önce ağırlığı yüksek duraklar tam, sığmayanlar yalnız hızlı tekrar + hap (HZ dk); o ikisi önceden bittiyse durak düşer */
const HZ = 20, hzT = (d, k) => adimBitti(d, k, 2) && adimBitti(d, k, 3) ? Math.max(R.o[`${d}/${k}/~2`].t, R.o[`${d}/${k}/~3`].t) : 0;
function yetisme(d, L, kap, bas) {
  const S = L.map((k, i) => [k, i]).sort((a, b) => b[0].agirlik - a[0].agirlik || a[1] - b[1]).map(x => x[0]); let kal = kap;
  return S.map((k, i) => { const art = HZ * (S.length - i - 1); if (kal - k.dk >= art) { kal -= k.dk; return k; } const t = hzT(d, k.id); if (t && t < bas) return null; kal -= HZ; return Object.assign({}, k, { hz: 1, dk: HZ }); }).filter(Boolean);
}
function programPlan() {
  const bas = gunBas(Date.now()), G = [], Q = {}, tek = {};
  const yap = k => ((R.o[k] || {}).t || 0) >= bas, ilk = (k, g) => { if (tek[k]) return false; tek[k] = 1; G.push(g); return true; };
  const v = vadeliler(); if (v.length) G.push({ tip: 'kart', n: v.length, dk: Math.max(2, Math.round(v.length * .6)) });
  const hazirla = e => {   // dersin gün başındaki kuyruğu ve sınava kadarki temposu
    if (Q[e.id]) return Q[e.id];
    const L = e.duraklar.filter(k => { const t = durakBitT(e.id, k.id); return !t || t >= bas; });
    const kap = kapasite(e.id);
    if (U.hz && !sadeMi(e.id) && L.reduce((s, k) => s + k.dk, 0) > kap) { const H = yetisme(e.id, L, kap, bas); return (Q[e.id] = { L: H, hiz: Math.min(1.6, Math.max(1, H.reduce((s, k) => s + k.dk, 0) / Math.max(45, kap))) }); }
    return (Q[e.id] = { L, hiz: Math.min(1.6, Math.max(1, L.reduce((s, k) => s + k.dk, 0) / Math.max(45, kap))) });
  };
  const son = e => {   // duraklar bittiyse sınava dönük iş: deneme, test, yanlışlar, sınav sabahı
    const sd = sadeMi(e.id), y = k => Object.keys(R.o).filter(x => x.startsWith(e.id + '/' + k + '/')), yz = y('yazili'), ts = y('test').filter(k => !k.includes('.'));
    if (!sd && (!yz.length || yz.some(yap)) && ilk(e.id + 'y', { tip: 'yazili', d: e.id, dk: 45, ok: yz.some(yap) })) return;
    if (e.klasik && ilk(e.id + 'klasik', { tip: 'klasik', d: e.id, dk: 15, ok: klkBugun(e.id, yap) })) return;
    if (e.test && (!ts.length || ts.some(yap)) && ilk(e.id + 't', { tip: 'test', d: e.id, dk: 30, ok: ts.some(yap) })) return;
    const n = defterKeys(e.id).length; if (n && ilk(e.id + 'd', { tip: 'defter', d: e.id, n, dk: Math.max(3, n) })) return;
    ilk(e.id + 's', { tip: 'sabah', d: e.id, dk: 25, ok: yap(e.id + '/sabah/~') });
  };
  /* tekrar bloğunda kalan süre: tekrar günü önce kapat–anlat, son tekrar günü önce karışık prova; dolu günde blok başına bir tane */
  const bl = programGun(Date.now()), ek = (d, tur, kal) => {
    const L = sadeMi(d) ? [['klasik', 15, () => klkBugun(d, yap)], ['prova', 20, () => yap(d + '/prova/~')]] : (dersE(d) || {}).klasik ? [['iskelet', 10, () => iskBugun(d, yap) >= 2], ['anlat', 10, () => say(k => k.startsWith(d + '/') && /~a$/.test(k) && yap(k), Object.keys(R.o)) >= 3], ['klasik', 15, () => klkBugun(d, yap)]] : [['anlat', 10, () => say(k => k.startsWith(d + '/') && /~a$/.test(k) && yap(k), Object.keys(R.o)) >= 3], ['prova', 20, () => yap(d + '/prova/~')]]; if (tur === 's') L.reverse(); if ((dersE(d) || {}).cikmis) L.unshift(['cikmis', 15, () => Object.keys(R.o).filter(k => k.startsWith(d + '/cikmis/') && yap(k)).length >= 5]);
    for (const [tip, dk, ok] of L) if (kal >= dk && ilk(d + tip, { tip, d, dk, ok: ok() })) { kal -= dk; if (bl.length > 3) break; }
  };
  for (const [d, dk, tur] of bl) {
    const e = dersE(d); if (!e || gecti(e)) continue;
    if (!e.hazir) { ilk(d + 'b', { tip: 'bekle', d, dk }); continue; }
    const q = hazirla(e);
    if (tur === 'b') { ilk(d + 's', { tip: 'sabah', d, dk: 25, ok: yap(d + '/sabah/~') }); const n = defterKeys(d).length; if (n) ilk(d + 'd', { tip: 'defter', d, n, dk: Math.max(3, n) }); continue; }
    const n0 = G.length, bitir = () => { if (tur === 't' || tur === 's') ek(d, tur, dk - G.slice(n0).reduce((t, g) => t + g.dk, 0)); };
    if (!q.L.length) { son(e); bitir(); continue; }
    const hedef = tur === 'k' ? 1 : dk * q.hiz;
    for (let t = 0; q.L.length && t < hedef - 20 || !t;) { const k = q.L.shift(); if (!k) break; t += k.dk; G.push({ tip: 'durak', d, k, dk: k.dk, ok: k.hz ? !!hzT(d, k.id) : durakN(d, k.id) === 5 }); }
    bitir();
  }
  const y = programGun(bas + GUN * 1.5);
  return { G, program: true, yarin: y ? [...new Set(y.map(b => b[0]))].filter(d => dersE(d) && T(dersE(d)) > bas + GUN).map(kisa) : [] };
}

/* ================= GÜNLÜK PLAN =================
   Yalnız sınav tarihleri ve ilerleme. Gün başındaki duruma göre kurulur; bugün bitenler listede tikli kalır. */
function plan() {
  if (programVar()) return programPlan();
  const bas = gunBas(Date.now()), G = [];
  const L = D.dersler.filter(e => e.hazir && !gecti(e)).map(e => ({ e, g: gunFark(T(e)), kal: e.duraklar.filter(k => { const t = durakBitT(e.id, k.id); return !t || t >= bas; }) }));
  const v = vadeliler(); if (v.length) G.push({ tip: 'kart', n: v.length, dk: Math.max(2, Math.round(v.length * .6)) });
  const yakin = L.filter(x => x.g <= 1);
  if (yakin.length) {
    for (const x of yakin) G.push({ tip: 'sabah', d: x.e.id, dk: 25, ok: ((R.o[x.e.id + '/sabah/~'] || {}).t || 0) >= bas });
    for (const x of yakin) { const n = defterKeys(x.e.id).length; if (n) G.push({ tip: 'defter', d: x.e.id, n, dk: Math.max(3, n) }); }
    for (const x of yakin) { const r = Object.keys(R.o).some(k => k.startsWith(x.e.id + '/yazili/')); G.push({ tip: 'yazili', d: x.e.id, dk: 45, ok: r }); }
    return { G, yakin: true };
  }
  /* gereken tempo: her sınava kadar birikmiş durak / gün (sınavdan önceki gün tekrara ayrılır) */
  let top = 0, tempo = 0;
  L.forEach(x => { top += x.kal.length; tempo = Math.max(tempo, top / Math.max(1, x.g - 1)); });
  const kota = Math.max(2, Math.min(v.length ? 3 : 4, Math.ceil(tempo))), sec = [], say2 = {};
  const hav = L.map(x => ({ x, L: x.kal.slice() })).filter(h => h.L.length);
  while (sec.length < kota && hav.some(h => h.L.length)) {
    const aday = hav.filter(h => h.L.length), puan = h => (h.L.length + .5) / Math.max(1, h.x.g - 1);
    aday.sort((a, b) => puan(b) - puan(a) || T(a.x.e) - T(b.x.e));
    let h = aday[0];
    if (sec.length === kota - 1 && new Set(sec.map(s => s.d)).size === 1) h = aday.find(a => a.x.e.id !== sec[0].d) || h;   // aynı güne en az iki ders
    const k = h.L.shift(); say2[h.x.e.id] = 1;
    sec.push({ tip: 'durak', d: h.x.e.id, k, dk: k.dk, ok: durakN(h.x.e.id, k.id) === 5 });
  }
  G.push(...sec);
  L.filter(x => !x.kal.length && G.length < 4 && !Object.keys(R.o).some(k => k.startsWith(x.e.id + '/yazili/'))).slice(0, 1).forEach(x => G.push({ tip: 'yazili', d: x.e.id, dk: 45 }));
  return { G, tempo };
}
function gorevAd(g) {
  if (g.tip === 'kart') return { a: `Vadesi gelen kartlar`, x: `${g.n} kart`, act: 'data-act="km-vade"' };
  const a = kisa(g.d);
  if (g.tip === 'sabah') return { a: a + ': Sınav sabahı', x: 'Sayılar, maddeler, karıştırılanlar', href: `#kamp-${g.d}-sabah` };
  if (g.tip === 'defter') return { a: a + ': yanlışların', x: g.n + ' soru', act: `data-act="km-defter-coz" data-d="${g.d}"` };
  if (g.tip === 'test') return { a: a + ': test denemesi', x: 'Süreli, her şıkkın gerekçesiyle', href: `#kamp-${g.d}-test` };
  if (g.tip === 'anlat') return { a: a + ': Kapat–anlat', x: '6 bölümü kendi cümlelerinle anlat', href: `#kamp-${g.d}-anlat` };
  if (g.tip === 'prova') return { a: a + ': karışık prova', x: '20 dakika, bütün duraklardan', href: `#kamp-${g.d}-prova` };
  if (g.tip === 'bekle') return { a, x: 'Kampı hazırlanıyor; şimdilik Dersler’deki konulardan çalış', href: `#ders-${g.d}` };
  if (g.tip === 'klasik') return { a: a + ': klasik soru', x: 'İskeletini kur, yaz, ölçütle puanla', href: `#kamp-${g.d}-klasik` };
  if (g.tip === 'cikmis') return { a: `${a}: ${(((P[g.d] || {}).cikmis || {}).ad || (dersE(g.d) || {}).cikAd || 'çıkmışlar').toLocaleLowerCase('tr')}`, x: 'Beş kart, tam puan listesiyle', href: `#kamp-${g.d}-cikmis` };
  if (g.tip === 'iskelet') return { a: a + ': iskelet antrenmanı', x: 'İki soru, beşer dakika: yalnız cevabın başlıkları', act: `data-act="km-i-sor" data-d="${g.d}"` };
  if (g.tip === 'yazili') return { a: a + ': yazılı deneme', x: 'Süreli, ölçütle puanlanır', href: `#kamp-${g.d}-yazili` };
  if (g.k.hz) return { a: `${a} ${g.k.no}. durak · hızlı`, x: 'Yalnız hızlı tekrar ve hap: ' + g.k.ad, act: `data-act="km-hizli" data-k="${g.d}/${g.k.id}"` };
  const n = durakN(g.d, g.k.id), u = U.d[g.d + '/' + g.k.id];
  return { a: `${a} ${g.k.no}. durak`, x: g.k.ad, href: `#kamp-${g.d}-${g.k.id}`, sur: n > 0 && n < 5 || !!(u && u.wi) };
}

/* ================= LÜGAT =================
   paket/lugat.json: { t: [{ id, ad, es: [öteki yazımlar], ne, ise, or, kar: [id, fark], m, d: [ders], tam }] }.
   Çizimden sonra metindeki terimler bölüm başına bir kez altı çizili olur; dokununca pencere açılır. Desen arac/kamp/lugat.py ile aynı. */
let LG = null, lgYuk = false, lgRe = [];
const lgKey = id => '~lg/' + id, lgR = id => R.o[lgKey(id)] || {}, lgK = s => s.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase();
const lgN = () => Object.keys(R.o).filter(k => k.startsWith('~lg/') && R.o[k].n), lgDers = d => LG.t.filter(t => t.d.includes(d)), lgBas = s => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);
function lgYukle() {
  if (LG || lgYuk) return; lgYuk = true;
  loadJSON('paket/lugat.json').then(x => {
    const ek = "(?:['’]?(?:lar|ler|(?:n|y|s)?[ıiuü](?:n|m)?|n?[ıiuü]n|[ny]?[ae]|[dt][ae]n?|y?l[ae]|n?c[ae]|l[ıiuü]k?|l[ıiuü]ğ|s[ıiuü]z|[dt][ıiuü]r|ki|n|m)){0,4}", M = {};
    x.m = {}; x.t.forEach(t => { M[t.id] = t; [lgK(t.ad)].concat(arr(t.es)).forEach(y => { if (!x.m[y]) x.m[y] = t.id; }); }); x.id = M;
    lgRe = [0, 1].map(tam => { const L = Object.keys(x.m).filter(y => !!M[x.m[y]].tam === !!tam).sort((a, b) => b.length - a.length); return L.length ? new RegExp(`(?<![\\p{L}\\p{N}_’'])(${L.map(y => y.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+')).join('|')})${tam ? '' : ek}(?![\\p{L}\\p{N}_])`, 'gu') : null; }).filter(Boolean);
    LG = x; if (ekran()) renderSoon();
  }).catch(() => { lgYuk = false; });
}
const LG_YOK = 'svg,a,button:not([data-act="km-c-is"]),summary,nav,h1,h2,h3,th,header,figcaption,.km-bar,.km-roz,.pill,.km-et,.km-ilr,.km-lg,.km-lug,.km-anl,.km-kagitlik,.km-sayi,.km-md,input';
function lgIsle(kok) {
  if (!LG || !lgRe.length || !kok) return;
  const w = document.createTreeWalker(kok, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.length > 3 && n.parentElement && !n.parentElement.closest(LG_YOK) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT }), D2 = new Map(), ns = [];
  while (w.nextNode()) ns.push(w.currentNode);
  for (const n of ns) {
    const t = lgK(n.nodeValue); if (t.length !== n.nodeValue.length) continue;
    const yer = n.parentElement.closest('.km-b,.km-cy,.km-dene,.km-hap,article,section') || kok, gor = D2.get(yer) || D2.set(yer, new Set()).get(yer), H = [];
    for (const re of lgRe) { re.lastIndex = 0; let m; while ((m = re.exec(t))) { const id = LG.m[m[1].replace(/\s+/g, ' ')]; if (id && !gor.has(id) && !(LG.id[id].yal && Y.ders && !LG.id[id].d.includes(Y.ders)) && !H.some(h => m.index < h[1] && m.index + m[0].length > h[0])) { gor.add(id); H.push([m.index, m.index + m[0].length, id]); } } }
    if (!H.length) continue;
    H.sort((a, b) => a[0] - b[0]); const f = document.createDocumentFragment(), x = n.nodeValue; let i = 0;
    for (const [a, b, id] of H) { if (a > i) f.append(x.slice(i, a)); const s = document.createElement('span'); s.className = 'km-lg'; s.dataset.lg = id; s.setAttribute('role', 'button'); s.tabIndex = 0; s.textContent = x.slice(a, b); f.append(s); i = b; }
    if (i < x.length) f.append(x.slice(i)); n.replaceWith(f);
  }
}
/* ================= MADDE PANELİ =================
   paket/kamp-madde.json (arac/kamp/madde.py kur): kan kanun adları, yalin/yalindk yalın "m. 4"ün kanunu, m maddeler, on dersin en çok sorulan maddeleri.
   Atıf deseni madde.py'deki ANA, DEV ve atif() ile aynıdır; biri değişirse öteki de değişir. Emin olunmayan atıf işaretlenmez. */
let MD = null, mdYuk = false;
const mdKey = a => '~md/' + a, mdNo = n => parseInt(n, 10);
const mdAd = a => { const i = a.indexOf(' '), k = MD.kan[a.slice(0, i)] || [a.slice(0, i)]; return k[0] + (/\d$/.test(k[0]) ? ' m. ' : ' ') + a.slice(i + 1); };
function mdYukle() {   // boşta: açılışı ve ilk çizimi bekletmez
  if (MD || mdYuk) return; mdYuk = true;
  const al = () => loadJSON('paket/kamp-madde.json').then(x => { MD = x; if (!ekran()) return; if (!Y.alt || Y.alt === 'lugat' || Y.alt === 'bak' || Y.alt === 'gece') renderSoon(); else mdIsle(document.querySelector('.km')); }).catch(() => { mdYuk = false; });
  if (window.requestIdleCallback) requestIdleCallback(al, { timeout: 2500 }); else setTimeout(al, 700);
}
const MD_ESK = { Anayasa: 'AY', 'BM Şartı': 'BM', 'Viyana 1961': 'VK61', 'Viyana 1963': 'VK63', Viyana: 'VAHS', 'Roma Statüsü': 'RS', 'UAD Statüsü': 'UADS', 'UHK 2001': 'UHK', Montrö: 'MONTRÖ' };
const MD_NUM = '(\\d{1,4}(?:/[A-HJ-UYZ](?![A-Za-zÇĞİÖŞÜçğıöşü]))?)', MD_W = '\\p{L}\\p{N}_';   // 20/A var; 1/I fıkradır
const MD_ANA = new RegExp(`(?<![${MD_W}/])(Roma Statüsü|UAD Statüsü|UHK 2001|Montrö|AY|Anayasa|TMK|TBK|TCK|İYUK|CMK|TTK|KTK|PVSK|MÖHUK|BMDHS|BM Şartı|BM|5393|5216|5442|2911|2674|Viyana 1961|Viyana 1963|Viyana)(?:[’'][${MD_W}]+)?(?:\\s*s\\.\\s*K\\.)?\\s*(?:md?\\.|madde)?\\s*${MD_NUM}(?![\\d.:%])|(?<![${MD_W}.])md?\\.\\s*${MD_NUM}(?![\\d.:])`, 'gu');
const MD_DEV = /(?:\/[\da-zçğıöşü](?:[-–,.][\da-zçğıöşü])*)?(\s*(?:,|ve|ile|veya|ya da|–|-)\s*)(\d{1,4})(?![\d.:%/]?\d|\s*(?:yıl|ay|gün|saat|kişi|yaş|TL|mil|metre|soru|puan|hafta|dakika))/uy;
const MD_DIS = /(s\.\s*K|Kanun|Sözleşme|Statü|Viyana|UHK|Montrö|Şart|taslağ|KKK|TİHV|İHAS|AİHS|Tüzük|Yönetmelik|TTK|HMK|İçtüzük|CMK|DMK|Mecelle|[A-ZÇĞİÖŞÜ]{2,})(?:\.\s*|[^.;]{0,14})$/u;
/* yalın "md. 12" önündeki cümlede en son anılan anayasa yabancı ya da mülga ise bizim madde değildir (madde.py yabanci ile aynı) */
const MD_YAB = new RegExp(`(?<![${MD_W}])(?:Fransa|Fransız|İspanya|İtalya|Almanya|Alman|Weimar|Belçika|Portekiz|İrlanda|Romanya|İsviçre|Avusturya|ABD|GG|Any\\.|[${MD_W}]*Bildirge|1787|1789|1876|1909|1921|1924|1958|1961)|(?<![${MD_W}])(Türkiye|1982|1995|2001|2004|2007|2010|2017|TBMM|AYM|AY|[Bb]izde|[Bb]izim)(?!\\d)`, 'gu');
const MD_CUM = new RegExp(`(?<!(?<![${MD_W}])(?:md|m|Any|s|f))[.!?;]\\s+`, 'gu');
const mdYabanci = (s, i) => { const o = s.slice(Math.max(0, i - 200), i), k = [...o.matchAll(MD_CUM)].pop(), L = [...(k ? o.slice(k.index + k[0].length) : o).matchAll(MD_YAB)].pop(); return !!L && !L[1]; };
/* s içindeki atıflar: [[madde, baş, son], …] */
function atif(s, ders, dk) {
  const C = []; let m; MD_ANA.lastIndex = 0;
  while ((m = MD_ANA.exec(s))) {
    const ad = m[1], n = m[2] || m[3]; let k = ad ? MD_ESK[ad] || ad : MD.yalindk[ders + '/' + dk] || MD.yalin[ders];
    if (!ad && MD_DIS.test(s.slice(Math.max(0, m.index - 28), m.index))) continue;
    if (!k || !ad && k === 'BMDHS' && s.includes('Montrö')) continue;
    if (!ad && k === 'AY' && mdYabanci(s, m.index)) continue;
    if (k === 'BMDHS' && mdNo(n) > 320) k = 'TTK';
    if (k === 'MONTRÖ' && mdNo(n) > 29) k = 'BMDHS';
    let e = m.index + m[0].length, on = mdNo(n), d; C.push([k + ' ' + n, m.index, e]);
    for (;;) { MD_DEV.lastIndex = e; d = MD_DEV.exec(s); if (!d || +d[2] <= on) break; on = +d[2]; e = MD_DEV.lastIndex; C.push([k + ' ' + d[2], e - d[2].length, e]); }
  }
  return C;
}
/* ekrandaki metnin dersi ve durağı: yalın "m. 4" bununla çözülür */
function mdBag() {
  const B = OT && otEkranda() && OT.q[OT.i] && bul(OT.q[OT.i]); if (B) return [B.d, String(B.b || B.dk).split('/')[0]];
  const d = Y.ders || '', p = P[d], u = U.d[d + '/' + Y.alt] || {}; if (/^d\d/.test(Y.alt || '')) return [d, Y.alt]; if (!p) return [d, ''];
  const id = u.y === 'isk' ? u.iq : arr(u.q)[u.i || 0], T2 = /^(test|prova)$/.test(Y.alt || '') && testKur(p, u);
  if (Y.alt === 'sinav') { const t = arr(p.sinav).find(z => z.id === u.y), n = t && arr(u.n && u.n[u.y] && u.n[u.y].q)[u.n[u.y].i || 0]; return [d, t && n ? (t.sorular.find(z => z.id === n) || { dk: '' }).dk.split('/')[0] : '']; }
  const b = T2 ? (T2.L[u.i || 0] || {}).b : ((Y.alt === 'cikmis' && p.cikmis ? p.cikmis.kartlar : Y.alt === 'klasik' ? arr(p.klasik) : []).find(z => z.id === id) || {}).dk;
  return [d, String(b || '').split('/')[0]];
}
/* cevabı bekleyen soru (.bek, .km-yq) ve süreli deneme işaretlenmez: madde metni cevabı verir */
const MD_YOK = LG_YOK + ',.km-lg,.km-w.bek,.km-snv.bek,.km-yq,.km-mc', MD_IC = 'strong,em,.madde,.km-lg,.km-hata', MD_KAP = '.km-mx,.km-b,.km-cy,.km-dene,.km-hap,article,section';
function mdIsle(kok, bag) {
  if (!MD || !kok || !bag && kok.querySelector('[data-sure]')) return;
  const [d, dk] = bag || mdBag(), w = document.createTreeWalker(kok, NodeFilter.SHOW_TEXT), G = [], D2 = new Map(); let son = null;
  while (w.nextNode()) { const n = w.currentNode; let g = n.parentElement; while (g !== kok && g.matches(MD_IC)) g = g.parentElement; if (son && son.g === g) { son.L.push(n); son.s += n.nodeValue; } else G.push(son = { g, L: [n], s: n.nodeValue }); }
  for (const { L, s } of G) {
    if (!/\d/.test(s)) continue; const A = atif(s, d, dk); if (!A.length) continue;
    const yer = L[0].parentElement.closest(MD_KAP) || kok, gor = D2.get(yer) || D2.set(yer, new Set()).get(yer), H = []; let o = 0; const N = L.map(n => { const z = [n, o, o + n.nodeValue.length, !!n.parentElement.closest(MD_YOK)]; o = z[2]; return z; });
    for (const [a, i, j] of A) if (MD.m[a] && !gor.has(a) && !(H.length && i < H[H.length - 1][2]) && !N.some(z => z[3] && z[1] < j && z[2] > i)) { gor.add(a); H.push([a, i, j, 0]); }
    if (H.length) for (const [n, b0, b1] of N) {
      const K2 = H.filter(h => h[1] < b1 && h[2] > b0); if (!K2.length) continue; const f = document.createDocumentFragment(), x = n.nodeValue; let i = 0;
      for (const h of K2) { const a = Math.max(0, h[1] - b0), b = Math.min(x.length, h[2] - b0), z = document.createElement('span'); if (a > i) f.append(x.slice(i, a)); z.className = 'km-md'; z.dataset.md = h[0]; if (!h[3]++) { z.setAttribute('role', 'button'); z.tabIndex = 0; } z.textContent = x.slice(a, b); f.append(z); i = b; }
      if (i < x.length) f.append(x.slice(i)); n.replaceWith(f);
    }
  }
}
/* ---------- panel: lügat terimi (lg), madde (md), iki terim yan yana (yan). lgY: panel içi geçiş yığını ---------- */
let lgP = null, lgY = [];
const lgGov = (t, kart) => `${kart ? '' : `<p class="km-lgd">${t.d.map(d => esc(kisa(d))).join(' · ')}${t.m ? ` · ${esc(t.m)}` : ''}</p>`}<p class="km-lgn">${mt(t.ne)}</p><div class="km-lgi"><span class="km-et">Ne işe yarar?</span><p>${mt(t.ise)}</p></div><div><span class="km-et">Örnek</span><p>${mt(t.or)}</p></div>${t.kar && LG.id[t.kar[0]] ? `<div class="km-kr1"><span class="km-et">Karıştırma: ${esc(LG.id[t.kar[0]].ad)}</span><p>${mt(t.kar[1])}</p>${kart ? '' : `<p class="km-lgk2"><button class="btn sm" data-lgyan="${t.id}">Yan yana gör</button><button class="km-link" data-lgac="${t.kar[0]}">${esc(lgBas(LG.id[t.kar[0]].ad))} ne demek?</button></p>`}</div>` : ''}${kart ? '' : kpV(kpL('lg', t.id))}`;
/* yan yana: fark, kıyas tablosu (LG.ky["a|b"].t: [ölçüt, a, b]) ve "Hangisi?" mini olayı (v: {s, d: doğru id, n}) */
const lgKy = (t, k) => { const a = [t.id, k.id].sort(), y = (LG.ky || {})[a.join('|')]; return y && { t: y.t.map(z => a[0] === t.id ? z : [z[0], z[2], z[1]]), v: y.v }; };
const lgTab = (t, k, y) => y ? `<div class="km-kars" role="table"><div class="km-kr km-kb" role="row"><span role="columnheader"></span><b role="columnheader">${esc(lgBas(t.ad))}</b><b role="columnheader">${esc(lgBas(k.ad))}</b></div>${y.t.map(z => `<div class="km-kr" role="row"><span class="km-ko" role="rowheader">${mt(z[0])}</span><span role="cell">${mt(z[1])}</span><span role="cell">${mt(z[2])}</span></div>`).join('')}</div>` : '';
const lgHng = (t, k, y) => y && y.v ? `<div class="km-hng"><span class="km-et">Hangisi?</span><p>${mt(y.v.s)}</p><p class="km-hgb">${[t, k].map(z => `<button class="btn" data-lghng="${z.id === y.v.d ? 1 : 0}">${esc(lgBas(z.ad))}</button>`).join('')}</p><p class="km-hgs" aria-live="polite" data-ad="${esc(lgBas(LG.id[y.v.d].ad))}" data-n="${esc(y.v.n)}"></p></div>` : '';
const lgYan = (t, k) => { const y = lgKy(t, k); return `<div class="km-kr1"><span class="km-et">Fark</span><p>${mt(t.kar[1])}</p></div>${lgTab(t, k, y)}${lgHng(t, k, y)}<div class="km-yan${Math.max(t.ne.length, k.ne.length) > 125 ? ' uz' : ''}">${[t, k].map(z => `<section><h3>${esc(lgBas(z.ad))}</h3><p>${mt(z.ne)}</p><div><span class="km-et">Örnek</span><p>${mt(z.or)}</p></div></section>`).join('')}</div>`; };
/* dersler arası köprü (LG.kp: {id, ad, a: {d, k, t}, b: {d, k, t}, ort, fark, kul, lg: [], md: []}) */
const kpL = (t, id) => LG ? arr(LG.kp).filter(x => t === 'd' ? x.a.d === id || x.b.d === id : arr(x[t]).includes(id)) : [];
const kpSat = (x, d, act) => { const S = [x.a, x.b].sort((p, q) => (q.d === d) - (p.d === d)); return `<details class="km-pd km-kp"><summary><span><b>${esc(x.ad)}</b><small>${S.map(z => esc(kisa(z.d))).join(' ve ')}</small></span>${ik('asagi')}</summary><div class="km-kpi"><p><b>Ortak:</b> ${mt(x.ort)}</p><p><b>Fark:</b> ${mt(x.fark)}</p><p><b>Sınavda:</b> ${mt(x.kul)}</p><p class="km-kpg">${S.map(z => `<button class="btn sm" ${act ? `data-act="km-bolum" data-k` : 'data-mdgit'}="${z.d}/${z.k}"><span><b>${esc(kisa(z.d))}</b> ${mt(z.t)}</span></button>`).join('')}</p></div></details>`; };
const kpV = L => L.length ? `<div class="km-kpr"><span class="km-et">Aynı kurum, başka ders</span>${L.map(x => kpSat(x, mdBag()[0])).join('')}</div>` : '';
function mdGov(a) {
  const m = MD.m[a], kn = MD.kan[a.slice(0, a.indexOf(' '))] || [], acik = mdBag()[0], pd = (ad, alt, ic, o) => `<details class="km-pd"${o ? ' open' : ''}><summary><span><b>${ad}</b>${alt ? `<small>${alt}</small>` : ''}</span>${ik('asagi')}</summary>${ic}</details>`;
  const S2 = arr(m.s).filter(x => dersE(x[0])).sort((x, y) => (y[0] === acik) - (x[0] === acik)), sat = L => `<ul>${L.map(x => `<li><button data-mdkart="${x[0]}/${x[1]}"><span>${mt(x[2])}${x[0] === acik ? '' : `<small>${esc(kisa(x[0]))}</small>`}</span>${IC('ileri')}</button></li>`).join('')}</ul>`;
  const yol = Object.keys(m.d || {}).filter(d => d !== acik && dersE(d)).map(d => { const y = arr(m.d[d]).find(z => arr(dersE(d).duraklar).some(o => o.id === z.split('/')[0])); return y && [d + '/' + y, `${kisa(d)}, ${dersE(d).duraklar.find(o => o.id === y.split('/')[0]).no}. durak`]; }).filter(Boolean);
  return `${m.x ? `<div><span class="km-et">Ne diyor?</span><p class="km-lgn">${mt(m.x)}</p></div>` : ''}${m.p ? `<div class="km-lgi"><span class="km-et">Püf noktası</span><p>${mt(m.p)}</p></div>` : ''}
    <div class="km-pds">${arr(m.t).length ? pd('Madde metni', '', `<div class="km-pt">${m.t.map(x => `<p>${esc(x)}</p>`).join('')}<small>${esc(kn[1] || '')}${kn[2] ? ' · güncel metin' : ''}</small></div>`, !m.x) : ''}
    ${m.k && MD.m[m.k[0]] ? pd('Karışan madde', `${esc(mdAd(m.k[0]))} · ${esc(MD.m[m.k[0]].b)}`, `<div class="km-pk"><p>${[a, m.k[0]].map(z => `<b>${esc(mdAd(z))}<small>${esc(MD.m[z].b)}</small></b>`).join('')}</p>${m.k[1].map(r => `<p><span>${mt(r[0])}</span><span>${mt(r[1])}</span></p>`).join('')}</div><button class="km-link" data-mdac="${m.k[0]}">${esc(mdAd(m.k[0]))} maddesini aç</button>`) : ''}
    ${S2.length ? pd('Nerede soruldu?', S2.length > 13 ? 'en az 14 kartta' : S2.length + ' kartta', sat(S2.slice(0, 5)) + (S2.length > 5 ? `<details class="km-pf"><summary>+${S2.length - 5} kart${ik('asagi')}</summary>${sat(S2.slice(5))}</details>` : '')) : ''}</div>
    ${arr(m.y).length ? `<div class="km-py"><span class="km-et">Sık birlikte geçen</span><p>${m.y.filter(y => MD.m[y[0]]).map(y => `<button class="btn sm" data-mdac="${y[0]}">${esc(mdAd(y[0]))}</button>`).join('')}</p></div>` : ''}
    ${yol.length ? `<div class="km-pb"><span class="km-et">${acik ? 'Başka derste' : 'Anlatıldığı yer'}</span><p>${yol.map(([k, ad]) => `<button class="km-link" data-mdgit="${k}">${esc(ad)}</button>`).join('')}</p></div>` : ''}${kpV(kpL('md', a))}`;
}
const pnlAd = z => z.t === 'md' ? mdAd(z.id) : z.t === 'yan' ? 'Yan yana' : lgBas(LG.id[z.id].ad), pnlKey = z => z.t === 'md' ? mdKey(z.id) : lgKey(z.id);
function pnlAc(t, id, ic) {   // ic: panelin içinden geçildi, geri dönülebilir
  if (t === 'md' ? !MD || !MD.m[id] : !LG || !LG.id[id]) return;
  if (ic && lgY.length) { const s = lgY[lgY.length - 1]; s.y = lgP.scrollTop; s.a = [...lgP.querySelectorAll('details')].map(z => z.open); } else lgY = [];
  const z = { t, id }; lgY.push(z); if (t !== 'yan') yaz(pnlKey(z), { n: ((R.o[pnlKey(z)] || {}).n || 0) + 1, bt: Date.now() });
  pnlCiz();
}
const lgAc = (id, ic) => pnlAc('lg', id, ic), mdAc = (a, ic) => pnlAc('md', a, ic);
function pnlCiz() {
  const z = lgY[lgY.length - 1], on = lgY[lgY.length - 2], md = z.t === 'md', t = !md && LG.id[z.id], k2 = z.t === 'yan' && LG.id[t.kar[0]];
  if (!lgP) { lgP = document.createElement('div'); lgP.className = 'km-lgp'; lgP.setAttribute('role', 'dialog'); document.body.appendChild(lgP); }
  lgP.setAttribute('aria-label', md ? 'Madde' : 'Hukuk lügati'); lgP.classList.toggle('genis', !!k2);
  const bas = md ? `${esc(mdAd(z.id))}${MD.m[z.id].b ? `<span class="km-pa2">${esc(MD.m[z.id].b)}</span>` : ''}` : k2 ? `${esc(lgBas(t.ad))} <span>ile</span> ${esc(k2.ad)}` : esc(lgBas(t.ad));
  lgP.innerHTML = `${on ? `<button class="km-lgg" data-lggeri>${IC('geri')}${esc(pnlAd(on))}</button>` : ''}<div class="km-lgh"><h2>${bas}</h2><button class="btn sm" data-lgkapat aria-label="Kapat">${ik('carpi')}</button></div>${md ? mdGov(z.id) : k2 ? lgYan(t, k2) : lgGov(t)}${k2 || md ? '' : '<div class="km-lgb"><a class="btn" href="#kamp-lugat">Lügati aç</a></div>'}`;
  mdIsle(lgP, ['', '']); if (md) lgP.querySelectorAll('.km-md').forEach(x => { if (x.dataset.md === z.id) x.replaceWith(x.textContent); });
  if (z.a) [...lgP.querySelectorAll('details')].forEach((x, i) => { x.open = !!z.a[i]; });
  lgP.hidden = false; lgP.scrollTop = z.y || 0; document.body.classList.add('km-lg-acik');
}
function lgKapat() { if (lgP && !lgP.hidden) { lgP.hidden = true; document.body.classList.remove('km-lg-acik'); return true; } return false; }
document.addEventListener('click', e => {
  const x = e.target; if (!x.closest || document.body.classList.contains('oki-acik')) return;
  const s = x.closest('.km-lg,.km-md'), dur = () => { e.preventDefault(); e.stopPropagation(); }, ic = !!x.closest('.km-lgp');
  if (s && !(s.closest('.km-metin[data-perde="1"] strong') && !s.closest('strong.ac'))) { dur(); return s.dataset.md ? mdAc(s.dataset.md, ic) : lgAc(s.dataset.lg, ic); }
  if (!lgP || lgP.hidden) return;
  if (!ic || x.closest('[data-lgkapat]')) { dur(); return lgKapat(); }
  const b = x.closest('button'), v = b && b.dataset;
  if (v) {
    dur();
    if (v.lgac) return lgAc(v.lgac, 1); if (v.mdac) return mdAc(v.mdac, 1); if (v.lgyan) return pnlAc('yan', v.lgyan, 1);
    if (v.lggeri != null) { lgY.pop(); return pnlCiz(); }
    if (v.lghng != null) {
      const g = b.closest('.km-hng'), h = g.querySelector('.km-hgs'), ok = v.lghng === '1'; g.querySelectorAll('[data-lghng]').forEach(z => { z.classList.remove('km-ok', 'km-no'); if (z.dataset.lghng === '1') z.classList.add('km-ok'); else if (z === b) z.classList.add('km-no'); });
      h.innerHTML = `<b>${ok ? 'Doğru.' : esc(h.dataset.ad) + '.'}</b> ${mt(h.dataset.n)}`; return;
    }
    if (v.mdgit) { lgKapat(); return bolumeGit(v.mdgit); }
    if (v.mdkart) { const [d, id] = v.mdkart.split('/'); return kartAc(d, id, MD.m[lgY[lgY.length - 1].id].s.filter(z => z[0] === d).map(z => z[1])); }
    return;
  }
  if (x.closest('a')) lgKapat();
}, true);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lgKapat()) { e.stopPropagation(); return; }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.km-lg,.km-md')) { e.preventDefault(); e.stopPropagation(); e.target.click(); }
}, true);
/* karta git ve bulunduğun yere dön: destenin önceki hâli, kaydırma ve yarım tur saklanır */
let donOT = null;
function kartAc(d, id, q) {
  const u = ui(d + '/cikmis'), h = `#kamp-${d}-cikmis`, es = {}; ['q', 'i', 'n', 'c', 'son', 'don'].forEach(k => { es[k] = u[k]; });
  const don = { h: location.hash || '#kamp', y: Math.round(window.scrollY), u: es }; for (let k = don, n = 0; k && k.u; k = k.u.don) if (++n > 6) k.u = { q: null, don: 0 };
  Object.assign(u, { q, i: Math.max(0, q.indexOf(id)), n: 0, c: {}, son: {}, don }); if (OT) donOT = OT;
  lgKapat(); if (location.hash === h) ciz(true); else { uiYaz(); location.hash = h; }
}
function kartDon(u, k) {
  Object.assign(u, k.u); if (donOT && k.h === '#kamp-' + donOT.yer.replace('/', '-')) OT = donOT; donOT = null; uiYaz();
  const git = () => setTimeout(() => window.scrollTo({ top: k.y }), 80);
  if (location.hash === k.h) { render(); git(); } else { Y.gy = { h: k.h, git }; location.hash = k.h; }
}
/* Baktıkların: son 3 günde dokunulan, bugün henüz bakılmamış terim ve maddeler; "Biliyorum" 7 gün susturur */
function bakL(d) {
  const g0 = gunBas(Date.now()), L = [];
  for (const k in R.o) {
    const t = k.startsWith('~lg/') ? 'lg' : k.startsWith('~md/') ? 'md' : ''; if (!t) continue;
    const r = R.o[k], id = k.slice(4), z = r.bt || r.t, x = t === 'lg' ? LG && LG.id[id] : MD && MD.m[id]; if (!x || !r.n || r.o || z >= g0 || z < g0 - 3 * GUN || r.bk && Date.now() - r.bk < 7 * GUN) continue;
    const ds = t === 'lg' ? x.d : Object.keys(x.d || {}); if (d && !ds.includes(d) || !ds.some(y => dersE(y) && !gecti(dersE(y)))) continue;
    L.push({ t, id, z, ad: t === 'lg' ? lgBas(x.ad) : mdAd(id) });
  }
  return L.sort((a, b) => b.z - a.z);
}
const bakBas = L => `${L.every(x => x.z >= gunBas(Date.now()) - GUN) ? 'Dün' : 'Son 3 günde'} ${L.length} şeye baktın`;
function bakV(d) {
  const L = bakL(d); if (!L.length) return '';
  return `<details class="km-str km-bak"${U.bko ? ' open' : ''}><summary>${esc(bakBas(L))}${ik('asagi')}</summary><p class="muted small">Ne olduğunu aklından söyle, sonra dokunup bak.</p><ul>${L.slice(0, 8).map(x => `<li><button data-act="km-bk-ac" data-t="${x.t}" data-v="${esc(x.id)}">${esc(x.ad)}</button><button class="btn sm" data-act="km-bk-bil" data-t="${x.t}" data-v="${esc(x.id)}" aria-label="${esc(x.ad)}: biliyorum">Biliyorum</button></li>`).join('')}</ul></details>`;
}
document.addEventListener('toggle', e => { if (e.target.classList && e.target.classList.contains('km-bak')) { U.bko = e.target.open ? 1 : 0; uiYaz(); } }, true);
/* Sınavdan önce bak (#kamp-<ders>-bak): dersin en çok sorulan maddeleri ve kırmızı kalem (kartların "puan kırdıran eksik" satırları) */
const kirmizi = p => !p.cikmis ? [] : asil(p).map(o => ({ o, L: ckL(p).filter(x => x.dk.startsWith(o.id + '/')).flatMap(x => arr(x.eksik).map((s, i) => ({ s, i, x }))).sort((a, b) => a.i - b.i || (SORT[turK(a.x)] ?? 3) - (SORT[turK(b.x)] ?? 3) || (b.x.kac || 1) - (a.x.kac || 1)) })).filter(g => g.L.length);
const onM = d => MD ? arr(MD.on[d]).filter(x => MD.m[x[0]]) : [];
function vBak(e, p) {
  const O = onM(e.id), G = kirmizi(p), K2 = LG ? lgCift(lgDers(e.id)).sort((a, b) => LG.id[b.kar[0]].d.includes(e.id) - LG.id[a.kar[0]].d.includes(e.id) || a.ad.localeCompare(b.ad, 'tr')) : [], ks = t => `<li><button data-act="km-ks" data-v="${t.id}"><span><b>${esc(lgBas(t.ad))} <i>ile</i> ${esc(LG.id[t.kar[0]].ad)}</b><span>${mt(t.kar[1])}</span></span>${IC('ileri')}</button></li>`, sat = z => `<li><button data-act="km-kk" data-v="${z.x.id}"><span><b>${mt(z.s)}</b><span>${mt(z.x.ad)}</span></span>${IC('ileri')}</button></li>`;
  return `<section class="km col km-onc2">${geri('#kamp-' + e.id, p.kisa)}<h1 class="title">Sınavdan önce bak</h1>${!O.length && !G.length && !K2.length ? `<p class="lead">${MD ? 'Bu derste gösterilecek bir şey yok.' : 'Hazırlanıyor…'}</p>` : ''}
    ${O.length ? `<h2>Dersin ${O.length} maddesi</h2><p class="muted small">En çok soruda geçenler. Dokun: ne diyor, püf noktası, metni.</p><ol class="km-ylist km-onm">${O.map(([a, n], i) => `<li><button data-act="km-md-ac" data-v="${esc(a)}"><i class="tnum">${i + 1}</i><span><b>${esc(mdAd(a))}</b> ${esc(MD.m[a].b)}</span><small class="tnum">${n} soruda</small></button></li>`).join('')}</ol>` : ''}
    ${K2.length ? `<h2>Karışanlar</h2><p class="muted small">Birbirine karışan terimler. Dokun: yan yana, ölçüt ölçüt.</p><p class="km-kst"><button class="btn" data-act="km-ks-tur">Hangisi? ${Math.min(10, K2.length)} soru</button></p><ul class="km-ylist km-ksl">${K2.slice(0, 5).map(ks).join('')}</ul>${K2.length > 5 ? `<details class="km-pf"><summary>+${K2.length - 5} çift${ik('asagi')}</summary><ul class="km-ylist km-ksl">${K2.slice(5).map(ks).join('')}</ul></details>` : ''}` : ''}
    ${(L => L.length ? `<h2>Öbür derslerle köprü</h2><p class="muted small">Aynı kurum iki derste. Bir kez öğren, ikisinde kullan; farkı karıştırma.</p><div class="km-kpl">${L.slice(0, 5).map(x => kpSat(x, e.id, 1)).join('')}${L.length > 5 ? `<details class="km-pf"><summary>+${L.length - 5} köprü${ik('asagi')}</summary>${L.slice(5).map(x => kpSat(x, e.id, 1)).join('')}</details>` : ''}</div>` : '')(kpL('d', e.id))}
    ${G.length ? `<h2 class="km-kkb">${ik('kalem')}Kırmızı kalem</h2><p class="muted small">Kâğıtta puan kırdıran eksikler, durak durak. Satıra dokun, kartı açılsın.</p>${G.map(({ o, L }) => `<h3>${o.no}. ${mt(o.ad)}</h3><ul class="km-ylist km-kk">${L.slice(0, 5).map(sat).join('')}</ul>${L.length > 5 ? `<details class="km-pf"><summary>+${L.length - 5} satır${ik('asagi')}</summary><ul class="km-ylist km-kk">${L.slice(5).map(sat).join('')}</ul></details>` : ''}`).join('')}` : ''}</section>`;
}
/* Şöyle olsaydı? (kart alanı ya: [{d değişen olgu, e cevap değişir mi, c gerekçe, m madde}]); kayıt "<ders>/~olsa/<kart>-<n>" d 1/0.
   Bu olay ne soruyor? (kart alanı kur: {d: [doğru], y: [çeldirici]}); kayıt "<ders>/~ne/<kart>" d 1/0, e atlanan kurumlar */
const yaKey = (d, id, n) => `${d}/~olsa/${id}-${n}`, neKey = (d, id) => `${d}/~ne/${id}`;
const yaL = (p, d) => !p.cikmis ? [] : kap(p, p.cikmis.kartlar).filter(x => x.tur !== 'cikabilir').flatMap(x => arr(x.ya).map((z, n) => ({ x, z, n, k: yaKey(d, x.id, n) }))), neL = p => !p.cikmis ? [] : kap(p, p.cikmis.kartlar).filter(x => x.kur && x.olay && x.tur !== 'cikabilir');
const cozS = (L, f) => shuffle(L, Date.now()).map(z => ({ z, r: R.o[f(z)] })).sort((a, b) => (a.r ? a.r.d ? 2 : 0 : 1) - (b.r ? b.r.d ? 2 : 0 : 1) || (a.r ? a.r.t : 0) - (b.r ? b.r.t : 0)).map(a => a.z);
function yaV(x, z, n, s) {   // s: verilen cevap (1/0) ya da undefined
  const b = v => s == null ? '' : v === z.e ? ' km-ok' : v === s ? ' km-no' : '';
  return `<div class="km-hng km-ya"><span class="km-et">Şöyle olsaydı?</span><p>${mt(z.d)}</p><p class="km-hgb">${[[1, 'Cevap değişir'], [0, 'Değişmez']].map(([v, a]) => `<button class="btn${b(v)}" data-act="km-ya" data-k="${x.id}" data-n="${n}" data-v="${v}"${s == null ? '' : ' disabled'}>${a}</button>`).join('')}</p>${s == null ? '' : `<p class="km-hgs" role="status"><b>${s === z.e ? 'Doğru.' : 'Olmadı.'} ${z.e ? 'Değişir.' : 'Değişmez.'}</b> ${mt(z.c)}${z.m ? ` <span class="km-izm muted${z.m.length < 13 ? ' nw' : ''}">${esc(z.m)}</span>` : ''}</p>`}</div>`;
}
const yaK = (x, u) => arr(x.ya).map((z, n) => yaV(x, z, n, (u.ya || {})[x.id + '-' + n])).join('');
const turUst = (u, geriH, ad) => `${geriH}<div class="km-ilr"><span class="tnum">${u.i + 1}/${u.q.length}</span><span class="pbar" aria-hidden="true"><i style="width:${u.i / u.q.length * 100}%"></i></span><span class="pill">${ad}</span></div>`;
const turSon = (u, geriH, bas, alt, act) => `<section class="km col">${geriH}<div class="km-sonuc"><p class="km-buyuk tnum">${u.d || 0}<span>/${u.q.length}</span></p><h2>${bas}</h2><p class="muted">${alt}</p></div>${bar(`<button class="btn" data-act="${act}">10 soru daha</button><a class="btn pri" href="#kamp-${Y.ders}-cikmis">Listeye dön</a>`)}</section>`;
function vOlsa(e, p) {
  const u = ui(e.id + '/olsa'), g = geri(`#kamp-${e.id}-cikmis`, p.cikmis ? p.cikmis.ad || 'Çıkmışlar' : p.kisa), L = yaL(p, e.id);
  if (!L.length) return `<section class="km col">${g}<h1 class="title">Şöyle olsaydı?</h1><p class="lead">Bu dersin soruları hazırlanıyor.</p></section>`;
  if (!arr(u.q).length) { u.q = cozS(L, z => z.k).slice(0, 10).map(z => z.x.id + '-' + z.n); u.i = 0; u.d = 0; u.ya = {}; uiYaz(); }
  const h = u.q[u.i]; if (!h) return turSon(u, g, 'soruyu bildin', 'Yanıldıkların sınav gecesi sayfana yazıldı, tura da önce onlar gelir.', 'km-olsa-yeni');
  const m = /^(.+)-(\d+)$/.exec(h), y = L.find(z => z.x.id === m[1] && z.n === +m[2]); if (!y) { u.q = u.q.filter(z => z !== h); return vOlsa(e, p); }
  const x = y.x, s = (u.ya || {})[h];
  return `<section class="km col km-ck">${turUst(u, g, 'Şöyle olsaydı?')}<article class="ck-kart km-cy"><p class="km-roz"><span>${mt(x.ad)}</span></p>${olayV(x.olay || x.s)}<details class="km-cne"><summary>Asıl cevap neydi?${ik('asagi')}</summary><ul class="km-chp">${arr(x.hap).map(z => `<li>${mt(z)}</li>`).join('')}</ul></details>${yaV(x, y.z, y.n, s)}</article>${bar(s == null ? '' : `<button class="btn" data-act="km-g-kart" data-v="${x.id}">Kartı aç</button><button class="btn pri" data-act="km-olsa-git">Sıradaki</button>`)}</section>`;
}
function vNe(e, p) {
  const u = ui(e.id + '/ne'), g = geri(`#kamp-${e.id}-cikmis`, p.cikmis ? p.cikmis.ad || 'Çıkmışlar' : p.kisa), L = neL(p);
  if (!L.length) return `<section class="km col">${g}<h1 class="title">Bu olay ne soruyor?</h1><p class="lead">Bu dersin soruları hazırlanıyor.</p></section>`;
  if (!arr(u.q).length) { u.q = cozS(L, x => neKey(e.id, x.id)).slice(0, 10).map(x => x.id); u.i = 0; u.d = 0; u.c = {}; u.n = 0; uiYaz(); }
  const id = u.q[u.i]; if (!id) return turSon(u, g, 'olayı tam okudun', 'Atladığın kurumlar sınav gecesi sayfana yazıldı.', 'km-ne-yeni');
  const x = L.find(z => z.id === id); if (!x) { u.q = u.q.filter(z => z !== id); return vNe(e, p); }
  const S3 = shuffle(x.kur.d.map(a => [a, 1]).concat(x.kur.y.map(a => [a, 0])), id), c = u.c || {}, sec = say(z => c[z[0]], S3), at = x.kur.d.filter(a => !c[a]), fz = x.kur.y.filter(a => c[a]);
  return `<section class="km col km-ck">${turUst(u, g, 'Bu olay ne soruyor?')}<article class="ck-kart km-cy">${olayV(x.olay)}
    <p class="km-nes"><b>Bu olaydan hangi konular sorulur?</b> <span class="muted">${u.n ? '' : `${x.kur.d.length} tane var.`}</span></p>
    <div class="km-ne">${S3.map(([a, d]) => `<button class="btn${u.n ? d ? c[a] ? ' km-ok' : ' km-at' : c[a] ? ' km-no' : '' : c[a] ? ' km-sc' : ''}" aria-pressed="${!!c[a]}" data-act="km-ne-s" data-v="${esc(a)}"${u.n ? ' disabled' : ''}>${esc(a)}${u.n && d && !c[a] ? ' <small>atladın</small>' : ''}</button>`).join('')}</div>
    ${u.n ? `${geriB(!at.length && !fz.length, !at.length && !fz.length ? 'Tam okudun' : at.length ? `${at.length} konuyu atladın` : 'Fazladan konu seçtin', '')}<div class="km-nq"><span class="km-et">Sorulan</span>${x.s.split('\n').map(z => `<p class="km-csoru">${mt(z)}</p>`).join('')}</div>` : ''}</article>${bar(u.n ? `<button class="btn" data-act="km-g-kart" data-v="${x.id}">Kartı aç</button><button class="btn pri" data-act="km-ne-git">Sıradaki</button>` : `<button class="btn pri" data-act="km-ne-bak"${sec ? '' : ' disabled'}>Bak</button>`)}</section>`;
}
/* Sınav gecesi (#kamp-<ders>-gece): yalnız öğrencinin kendi takıldıkları, tek sayfa */
const govK = q => { const s = q.s || q.q || q.o1 || q.ad || ''; return plain(Array.isArray(s) ? s.join(' ') : s).split('\n')[0]; };
function geceL(d, p) {
  const G = { d: defterKeys(d).map(k => ({ k, B: bul(k) })).filter(z => z.B).sort((a, b) => R.o[b.k].t - R.o[a.k].t) };
  G.a = !p.cikmis ? [] : kap(p, p.cikmis.kartlar).map(x => ({ x, e: cikEk(d, x.id).filter(i => x.adim[i]) })).filter(z => z.e.length).sort((a, b) => b.e.length / b.x.adim.length - a.e.length / a.x.adim.length);
  G.t = LG ? lgDers(d).filter(t => lgR(t.id).b === 0) : [];
  G.m = MD ? Object.keys(MD.m).filter(a => { const r = R.o['~md/' + a] || {}, x = MD.m[a]; return (x.d || {})[d] && !r.o && !r.bk && r.n > 1; }).sort((a, b) => R.o['~md/' + b].n - R.o['~md/' + a].n) : [];
  G.o = yaL(p, d).filter(z => (R.o[z.k] || {}).d === 0);
  G.n = neL(p).map(x => ({ x, e: String((R.o[neKey(d, x.id)] || {}).e || '').split('|').filter(Boolean) })).filter(z => z.e.length);
  return G;
}
const geceN = (d, p) => { const G = geceL(d, p); return Object.values(G).reduce((s, L) => s + L.length, 0); };
function vGece(e, p) {
  const G = geceL(e.id, p), N = Object.values(G).reduce((s, L) => s + L.length, 0), g = geri('#kamp-' + e.id, p.kisa);
  const bol = (ad, alt, L, f, dug) => { if (!L.length) return ''; const H = L.map(f); return `<section class="km-gb"><h2>${ad} <span class="tnum muted">${L.length}</span></h2><p class="muted small">${alt}</p>${dug || ''}<ul class="km-ylist">${H.slice(0, 6).join('')}</ul>${H.length > 6 ? `<details class="km-pf"><summary>+${H.length - 6} satır${ik('asagi')}</summary><ul class="km-ylist">${H.slice(6).join('')}</ul></details>` : ''}</section>`; };
  const sat = (act, v, b, s) => `<li><button data-act="${act}" ${v}><span><b>${b}</b>${s ? `<span>${s}</span>` : ''}</span>${IC('ileri')}</button></li>`;
  return `<section class="km col km-gece">${g}<h1 class="title">Sınav gecesi</h1><p class="lead">${N ? 'Yalnız senin takıldıkların. Yukarıdan aşağı bir kez geç, sonra uyu.' : 'Henüz takıldığın bir yer yok. Kart çözdükçe, test yaptıkça ve terimlere baktıkça yanlışların bu sayfada toplanır.'}</p>
    ${N ? '<div class="km-arac"><button class="btn sm" data-act="km-yazdir">' + ik('yazdir') + 'Yazdır</button></div>' : `<p class="km-klb">${p.cikmis ? `<a class="btn pri" href="#kamp-${e.id}-cikmis">Kart çöz</a>` : ''}<a class="btn" href="#kamp-${e.id}-prova">Karışık prova</a></p>`}
    ${bol('Kâğıtta atladığın adımlar', 'Kartı çevirince işaretlemediklerin.', G.a, z => sat('km-g-kart', `data-v="${z.x.id}"`, mt(z.x.ad), z.e.slice(0, 3).map(i => mt(z.x.adim[i].b)).join(' · ') + (z.e.length > 3 ? ` · +${z.e.length - 3}` : '')))}
    ${bol('Olay değişince şaştıkların', 'Tek olgu değişti, sonucu yanlış söyledin.', G.o, z => sat('km-g-kart', `data-v="${z.x.id}"`, mt(z.z.d), `${z.z.e ? 'Değişir' : 'Değişmez'}: ${mt(z.z.c)}`))}
    ${bol('Olayda görmediğin konular', 'Olayı okurken aklına gelmeyenler.', G.n, z => sat('km-g-kart', `data-v="${z.x.id}"`, z.e.map(esc).join(', '), mt(z.x.ad)))}
    ${bol('Bilemediğin terimler', 'Lügat turlarında kaçırdıkların.', G.t, t => t.kar && LG.id[t.kar[0]] ? sat('km-ks', `data-v="${t.id}"`, `${esc(lgBas(t.ad))} <i>ile</i> ${esc(LG.id[t.kar[0]].ad)}`, mt(t.kar[1])) : sat('km-l-ac', `data-v="${t.id}"`, esc(lgBas(t.ad)), mt(t.ne)))}
    ${bol('Dönüp dönüp baktığın maddeler', 'En az iki kez açtıkların.', G.m, a => sat('km-md-ac', `data-v="${esc(a)}"`, esc(mdAd(a)), esc(MD.m[a].b)))}
    ${bol('Yanlış defterindekiler', 'Konusuna gitmek için dokun ya da hepsini çöz.', G.d, z => sat('km-bolum', `data-k="${e.id}/${z.B.b}"`, esc(govK(z.B.x)) || 'Soru', ''), `<p class="km-kst"><button class="btn" data-act="km-defter-coz" data-d="${e.id}">Yanlışlarımı çöz</button></p>`)}</section>`;
}
document.addEventListener('input', e => { if (e.target.id === 'km-lgara') { ui('~lugat').ara = e.target.value; lgSuz(); } });
/* lügat sayfası: arama, baktıkların, karıştırılan çiftler, kart çalışması */
function lgSuz() {
  const q = lgK(ui('~lugat').ara || '').trim(); let n = 0;
  document.querySelectorAll('.km-lgl li').forEach(l => { const v = !q || l.dataset.s.includes(q); l.hidden = !v; n += v ? 1 : 0; });
  const y = document.querySelector('.km-lgyok'); if (y) y.hidden = n > 0;
}
const lgCift = L => { const g = new Set(), C = []; L.forEach(t => { const k = t.kar && LG.id[t.kar[0]] && [t.id, t.kar[0]].sort().join('|'); if (k && !g.has(k)) { g.add(k); C.push(t); } }); return C; };
function vLugat() {
  const u = ui('~lugat'), e = Y.ders && dersE(Y.ders), g0 = geri(e ? '#kamp-' + e.id : '#kamp', e ? kisa(e.id) : 'Vize Kampı');
  if (!LG) { lgYukle(); return bekle(g0, 'Lügat açılıyor…'); }
  const L = e ? lgDers(e.id) : LG.t, bak = L.filter(t => lgR(t.id).n).sort((a, b) => lgR(b.id).t - lgR(a.id).t), C = lgCift(L), og = say(t => lgR(t.id).o, L);
  if (arr(u.q).length) {
    const h = u.q[u.i], cf = h && h[0] === '!', t = h && LG.id[cf ? h.slice(1) : h], g1 = `<a class="back" href="${location.hash}" data-act="km-l-cik">${IC('geri')}${u.don ? 'Sınavdan önce bak' : 'Lügat'}</a>`;
    if (!t) return `<section class="km col km-lug">${g1}<div class="km-sonuc"><p class="km-buyuk tnum">${u.d || 0}<span>/${u.q.length}</span></p><h2>terimi bildin</h2><p class="muted">İki kez üst üste bildiğin terim çalışma destesinden çıkar; altı metinde hep çizili kalır.</p></div>${bar(`<button class="btn pri" data-act="km-l-cik">${u.don ? 'Listeye' : 'Lügate'} dön</button>`)}</section>`;
    const k2 = cf && LG.id[t.kar[0]], y = cf && lgKy(t, k2);
    if (y && y.v) {
      const ok = u.sc === y.v.d, dg = LG.id[y.v.d];
      return `<section class="km col km-lug km-ck">${g1}<div class="km-ilr"><span class="tnum">${u.i + 1}/${u.q.length}</span><span class="pbar" aria-hidden="true"><i style="width:${u.i / u.q.length * 100}%"></i></span></div><article class="ck-kart km-cy"><span class="km-et">Hangisi?</span><p class="km-lgs">${mt(y.v.s)}</p>${u.n ? `<div class="km-lgk"><div class="${ok ? 'km-si1' : 'km-kr1'}" role="status"><span class="km-et">${ok ? 'Doğru' : 'Olmadı'}: ${esc(dg.ad)}</span><p>${mt(y.v.n)}</p></div><div><span class="km-et">Fark</span><p>${mt(t.kar[1])}</p></div>${lgTab(t, k2, y)}</div>` : ''}</article>${bar(u.n ? `<button class="btn pri" data-act="km-l-not" data-v="${ok ? 1 : 0}">Sıradaki</button>` : [t, k2].map(z => `<button class="btn" data-act="km-l-hng" data-v="${z.id}">${esc(lgBas(z.ad))}</button>`).join(''))}</section>`;
    }
    return `<section class="km col km-lug km-ck">${g1}<div class="km-ilr"><span class="tnum">${u.i + 1}/${u.q.length}</span><span class="pbar" aria-hidden="true"><i style="width:${u.i / u.q.length * 100}%"></i></span></div><article class="ck-kart km-cy"><p class="km-lgs">${cf ? `${esc(lgBas(t.ad))} ile ${esc(k2.ad)}: farkı ne?` : `${esc(lgBas(t.ad))} ne demek, ne işe yarar?`}</p>${u.n ? `<div class="km-lgk">${cf ? `<div class="km-kr1"><span class="km-et">Fark</span><p>${mt(t.kar[1])}</p></div><div><span class="km-et">${esc(lgBas(t.ad))}</span><p>${mt(t.ne)}</p></div><div><span class="km-et">${esc(lgBas(k2.ad))}</span><p>${mt(k2.ne)}</p></div>` : lgGov(t, 1)}</div>` : '<p class="km-cn">Bir cümleyle söyle, sonra çevir.</p>'}</article>${bar(u.n ? '<button class="btn km-no" data-act="km-l-not" data-v="0">Bilemedim</button><button class="btn km-ok" data-act="km-l-not" data-v="1">Bildim</button>' : '<button class="btn pri" data-act="km-l-cevir">Kartı çevir</button>')}</section>`;
  }
  const sec = ['hepsi', 'bak', 'cift'].includes(u.s) ? u.s : 'hepsi', X = sec === 'bak' ? bak : sec === 'cift' ? C : L.slice().sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
  const sat = t => `<li data-s="${esc(lgK([t.ad].concat(arr(t.es), sec === 'cift' ? [LG.id[t.kar[0]].ad] : []).join(' ')))}"><button data-act="km-l-ac" data-v="${t.id}"><span><b>${esc(lgBas(t.ad))}${sec === 'cift' ? ` <i>ile</i> ${esc(LG.id[t.kar[0]].ad)}` : ''}</b><span>${mt(sec === 'cift' ? t.kar[1] : t.ne)}</span></span>${lgR(t.id).o ? `<span class="km-ct" aria-label="Öğrendin">${ik('tik')}</span>` : IC('ileri')}</button></li>`;
  return `<section class="km col km-lug">${g0}<h1 class="title">Hukuk lügati${e ? ` · ${esc(kisa(e.id))}` : ''}</h1><p class="lead">Kampta altı noktalı çizili terime ya da düz çizgili maddeye dokun, ne demek gör. Baktığın terimler burada birikir.</p>${bakV(e && e.id)}
    <input id="km-lgara" class="km-lga" type="search" placeholder="Terim ara: defi, şufa, butlan" aria-label="Terim ara" autocomplete="off" value="${esc(u.ara || '')}">
    <div class="km-klb">${bak.length ? `<button class="btn pri" data-act="km-l-tur" data-v="bak">Baktıklarımı çalış <span class="tnum">${say(t => !lgR(t.id).o, bak)}</span></button>` : ''}<button class="btn${bak.length ? '' : ' pri'}" data-act="km-l-tur" data-v="cift">Hangisi? Karışanlar</button><button class="btn" data-act="km-l-tur" data-v="hepsi">10 terim çalış</button></div>
    <nav class="km-sek uc" aria-label="Lügat bölümleri">${[['hepsi', 'Hepsi', L.length], ['bak', 'Baktıklarım', bak.length], ['cift', 'Karıştırılanlar', C.length]].map(([v, a, n]) => `<button data-act="km-l-sec" data-v="${v}"${v === sec ? ' aria-current="page"' : ''}>${a} <span class="tnum">${n}</span></button>`).join('')}</nav>
    <ul class="km-ylist km-lgl">${X.map(sat).join('')}</ul><p class="muted km-lgyok"${X.length ? ' hidden' : ''}>${sec === 'bak' && !X.length ? 'Henüz bir terime dokunmadın.' : 'Bu adla terim yok.'}</p>
    ${og ? `<p class="km-lgalt"><span class="muted small tnum">${og} terimi çalışırken bildin</span></p>` : ''}</section>`;
}
/* ================= ŞEMALAR ================= */
const devam = s => /^devam\.?$/i.test(String(s).trim());
function sema(m, bi) {
  const A = `<figure class="km-sema km-s-${esc(m.tip)}"${bi != null ? ` data-bi="${bi}"` : ''}><figcaption>${mt(m.ad)}</figcaption>`, x = s => s ? `<span class="km-sx">${mt(s)}</span>` : '';
  let h = '';
  if (m.tip === 'akis') h = `<ol class="km-akis" data-n="${m.adim.length}">${m.adim.map((a, i) => `<li><span class="km-sn">${i + 1}</span><span class="km-sg"><b>${mt(a.b)}</b>${x(a.x)}</span></li>`).join('')}</ol>`;
  else if (m.tip === 'agac') h = `<div class="km-agac" style="--n:${m.dal.length}"><p class="km-kok">${mt(m.kok)}</p><ul>${m.dal.map(d => `<li><div class="km-dal"><b>${mt(d.b)}</b>${x(d.x)}${arr(d.alt).length ? `<ul>${d.alt.map(z => `<li>${mt(z)}</li>`).join('')}</ul>` : ''}</div></li>`).join('')}</ul></div>`;
  else if (m.tip === 'kars') h = `<div class="km-kars" role="table"><div class="km-kr km-kb" role="row"><span role="columnheader"></span><b role="columnheader">${mt(m.sol)}</b><b role="columnheader">${mt(m.sag)}</b></div>${m.sat.map(r => `<div class="km-kr" role="row"><span class="km-ko" role="rowheader">${mt(r[0])}</span><span role="cell">${mt(r[1])}</span><span role="cell">${mt(r[2])}</span></div>`).join('')}</div>`;
  else if (m.tip === 'zaman') h = `<ol class="km-zaman">${m.nokta.map(n => `<li><span class="km-z">${mt(n.z)}</span><span class="km-sg"><b>${mt(n.b)}</b>${x(n.x)}</span></li>`).join('')}</ol>`;
  else if (m.tip === 'karar') h = `<ol class="km-karar">${m.adim.map((a, i) => {
    const son = i === m.adim.length - 1, dal = (ad, v, c) => devam(v) ? (son ? '' : `<span class="km-kd km-kd-d"><i>${ad}</i><span>sıradaki soruya geç</span></span>`) : `<span class="km-kd ${c}"><i>${ad}</i><span>${mt(v)}</span></span>`;
    return `<li><span class="km-sn">${i + 1}</span><div class="km-kq"><b>${mt(a.s)}</b><div class="km-kds">${dal('Evet', a.e, 'e')}${dal('Hayır', a.h, 'h')}</div></div></li>`; }).join('')}</ol>`;
  else if (m.tip === 'harita') h = `<div class="km-harita"><p class="km-kok">${mt(m.merkez)}</p><ul>${m.kol.map(k => `<li><b>${mt(k.b)}</b>${x(k.x)}</li>`).join('')}</ul></div>`;
  else if (m.tip === 'olcek') { const mx = Math.max(100 * (m.sat.every(s => /%/.test(s.x || '')) ? 1 : 0), ...m.sat.map(s => +s.n || 0)) || 1; h = `<ul class="km-olcek">${m.sat.map(s => `<li><span>${mt(s.b)}</span><span class="km-cubuk"><i style="width:${Math.max(1, (+s.n || 0) / mx * 100).toFixed(1)}%"></i></span><span class="tnum">${mt(s.x || s.n)}</span></li>`).join('')}</ul>`; }
  else if (m.tip === 'cizim') h = cizim(m);
  return A + h + '</figure>';
}
/* çizim: satır içi SVG. adim[i] ↔ svg içindeki data-k="i+1" kümeleri; adıma dokununca ötekiler soluklaşır */
function cizim(m) {
  const L = arr(m.adim);
  return `<div class="km-czk${L.length ? ' adimli' : ''}"><div class="km-cz">${m.svg}</div>${L.length ? `<div><p class="km-czi">Bir satıra dokun, çizimde yalnız o kalsın.</p><ol class="km-cza">${L.map((a, i) => `<li><button data-act="km-cz" data-i="${i + 1}" aria-pressed="false"><span class="km-czn">${i + 1}</span><span class="km-sg"><b>${mt(a.b)}</b><span class="km-sx">${mt(a.x)}</span></span></button></li>`).join('')}</ol></div>` : ''}</div>`
    + (m.not ? `<p class="km-czy">${mt(m.not)}</p>` : '') + (m.pratik ? `<div class="km-czp"><a href="#konu-${esc(m.pratik.p)}">${mt(m.pratik.ad)}</a><p>${mt(m.pratik.x)}</p></div>` : '');
}
const cizimBul = (d, id) => { for (const o of (P[d] || {}).duraklar || []) for (const b of o.tekrar) for (const x of b.blocks.concat(arr(b.ayrinti))) if (x.cz === id) return x; return null; };
function blok(b, i) {
  const bi = `data-bi="${i}"`;
  if (b.t === 'p') return `<p class="km-p" ${bi}>${mt(b.x)}</p>`;
  if (b.t === 'ul' || b.t === 'ol') return `<${b.t} class="km-l" ${bi}>${b.items.map(x => `<li>${mt(x)}</li>`).join('')}</${b.t}>`;
  if (b.t === 'ornek') return `<div class="km-ornek" ${bi}><span class="km-et">Örnek</span><p>${mt(b.x)}</p></div>`;
  if (b.t === 'tablo') return `<div class="tbl-wrap km-tbl${b.bas.length > 2 ? ' yigin' : ''}" ${bi}><table><thead><tr>${b.bas.map(x => `<th>${mt(x)}</th>`).join('')}</tr></thead><tbody>${b.sat.map(r => `<tr>${r.map((c, j) => `<td data-l="${esc(plain(b.bas[j]))}">${mt(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if (b.t === 'sema') return sema(b, i);
  if (b.t === 'fig') return `<figure class="km-sema km-fig" ${bi} data-kfig="${esc(b.p)}|${esc(b.id)}">${b.cap ? `<figcaption>${mt(b.cap)}</figcaption>` : ''}${figIc(b.p, b.id, b.cap)}</figure>`;
  return '';
}
function figIc(p, id, cap) {
  const m = K.FIG.url[p];
  if (m && m[id]) return `<button class="fig-btn" data-act="km-fig" data-p="${esc(p)}" data-i="${esc(id)}" data-cap="${esc(plain(cap))}" aria-label="Şemayı büyüt"><img src="${m[id]}" alt="${esc(plain(cap) || 'Şema')}" decoding="async"></button>`;
  if (m || K.FIG.hata[p]) return '<div class="fig-not">Bu şema şu an gösterilemiyor.</div>';
  return '<div class="fig-ph" role="status" aria-label="Şema yükleniyor"></div>';
}

/* ================= ÖĞELER =================
   Her öğe { g: gövde, b: alt düğmeler } döndürür. Durum st: c seçim, v cevaplandı, ok, k kararsız, n açılan cevap sayısı */
function durum(key) {
  if (OT && OT.q[OT.i] === key && otEkranda()) return OT.st[OT.i] || (OT.st[OT.i] = {});
  const [d, dk, id] = key.split('/'), u = ui(d + '/' + dk); return u.c[id] || (u.c[id] = {});
}
const tohum = key => { const [d, dk] = key.split('/'); return (OT && otEkranda() ? OT.r + OT.i : ui(d + '/' + dk).r) + key; };
function karis(L, key) { const s = shuffle(L.map((_, i) => i), tohum(key)); return s; }
const rozet = x => `<p class="km-roz">${x.tur ? `<span class="pill${x.tur === 'okul' || x.tur === 'cikmis' ? ' accent' : ''}">${TUR_AD[x.tur] || ''}</span>` : ''}<span>${esc(x.kaynak || '')}</span>${x.yeni ? '<span class="pill km-yeni">Yeni</span>' : ''}</p>`;
/* sonradan eklenip henüz çözülmemiş hap ve dene soruları */
const yeniKeys = (p, d) => [].concat(...asil(p).map(o => o.hap.concat(o.dene).filter(x => x.yeni && !R.o[`${d}/${o.id}/${x.id}`]).map(x => `${d}/${o.id}/${x.id}`)));
/* Olayın röntgeni: iz [{a: ad, k: olaydan kesit, x: tetiklediği kural, m: madde, t: 1 tuzak}]. Kapalıyken olay düz durur; açılınca kesitler numarayla boyanır, altında kural satırları gelir. */
const izAc = (x, u, on) => u.iz === x.id || !!on && u.iz !== '-' + x.id;
function olayV(x, iz, id, ac, sr) {   // sr: olay yok, soru kökünün röntgeni
  if (!x) return '';
  if (!arr(iz).length) return `<div class="km-olay"><span class="km-et">Olay</span><p>${mt(x)}</p></div>`;
  let i = 0, h = '';
  iz.forEach((z, n) => { const j = x.indexOf(z.k, i); if (j < 0) return; h += mt(x.slice(i, j)) + `<span class="km-iz${z.t ? ' tz' : ''}" data-act="km-iz-n" data-v="${n + 1}">${mt(z.k)}<sup>${n + 1}</sup></span>`; i = j + z.k.length; });
  return `<div class="km-olay" data-iz="${ac ? 1 : 0}"><div class="km-izb"><span class="km-et">${sr ? 'Soru' : 'Olay'}</span><button class="btn sm" data-act="km-iz" data-v="${id}" aria-pressed="${!!ac}">${ik('goz')}Röntgen</button></div>${(h + mt(x.slice(i))).split('\n').map(z => `<p${sr ? ' class="km-csoru"' : ''}>${z}</p>`).join('')}
    <ol class="km-izl">${iz.map((z, n) => `<li${z.t ? ' class="tz"' : ''} data-n="${n + 1}"><button data-act="km-iz-n" data-v="${n + 1}" aria-label="${n + 1}. ipucu"><span class="tnum">${n + 1}</span></button><p><b>${esc(lgBas(z.a))}.</b> ${mt(z.x)}${z.m ? ` <span class="km-izm muted${z.m.length < 13 ? " nw" : ""}">${esc(z.m)}</span>` : ''}</p></li>`).join('')}</ol></div>`;
}
/* gerekçe: satır sonundan sonrası ayrı satır (ne zaman doğru olur, yanlışa nasıl çevrilir) */
const nedenM = s => String(s == null ? '' : s).split('\n').map((z, i) => i ? `<span class="km-nz">${mt(z)}</span>` : mt(z)).join('');
const geriB = (ok, bas, x) => `<div class="km-geri ${ok ? 'ok' : 'no'}" role="status"><span class="km-gi">${ik(ok ? 'tik' : 'carpi')}</span><div><b>${bas}</b>${x ? `<p>${nedenM(x)}</p>` : ''}</div></div>`;

const W_AD = { dy: 'Doğru mu, yanlış mı?', sec: 'Birini seç', fazla: 'Farklı olanı bul', esle: 'Eşleştir', sira: 'Sırala', bosluk: 'Boşluğu doldur' };
function wV(key, q, st) {
  let g = '', b = '';
  const bas = `<p class="km-wt">${q.bas || W_AD[q.t]}</p>`;
  if (q.t === 'dy') g = `${bas}<p class="km-wq">${mt(q.s)}</p><div class="km-dy">${[[1, 'Doğru', 'tik'], [0, 'Yanlış', 'carpi']].map(([v, a, i]) => `<button class="km-sec${st.v ? (!!v === q.d ? ' d' : st.c === v ? ' y' : ' s') : ''}" data-act="km-w" data-k="${key}" data-v="${v}"${st.v ? ' disabled' : ''}>${ik(i)}${a}</button>`).join('')}</div>`;
  else if (q.t === 'sec' || q.t === 'fazla' || q.t === 'bosluk') {
    const dog = q.t === 'bosluk' ? q.o.indexOf(q.a) : q.a;
    const kok = q.t === 'bosluk' ? mt(q.s.replace(/_{3,}/, '\u0001')).replace('\u0001', `<span class="km-bos${st.v ? (st.ok ? ' d' : ' y') : ''}">${st.v ? esc(q.a) : '&nbsp;'}</span>`) : mt(q.s);
    g = `${bas}<p class="km-wq">${kok}</p><div class="km-secler">${karis(q.o, key).map((i, j) => `<button class="km-sec${st.v ? (i === dog ? ' d' : st.c === i ? ' y' : ' s') : ''}" data-act="km-w" data-k="${key}" data-v="${i}"${st.v ? ' disabled' : ''}><span class="km-harf">${'ABCDE'[j]}</span><span>${mt(q.o[i])}</span></button>`).join('')}</div>`;
  } else {   // esle ve sira: seçenekler boş yerlere yerleştirilir
    const sag = q.t === 'esle' ? q.c.map(c => c[1]) : q.o, sol = q.t === 'esle' ? q.c.map(c => c[0]) : q.o.map((_, i) => i + 1 + '.');
    const y = st.y || (st.y = sol.map(() => -1)), bos = y.indexOf(-1), akt = st.a != null && y[st.a] < 0 ? st.a : bos;
    let sr = karis(sag, key); if (sr.every((v, i) => v === i)) sr = sr.slice(1).concat(sr[0]);
    g = `${bas}<p class="km-wq">${mt(q.s)}</p><ol class="km-yer ${q.t}">${sol.map((l, i) => { const v = y[i], dr = v === i; return `<li><span class="km-yl">${mt(l)}</span><button class="km-yuva${v >= 0 ? ' dolu' : i === akt ? ' akt' : ''}${st.v ? (dr ? ' d' : ' y') : ''}" data-act="km-yuva" data-k="${key}" data-i="${i}"${st.v ? ' disabled' : ''} aria-label="${esc(plain(l))}: ${v >= 0 ? esc(plain(sag[v])) : 'boş'}">${v >= 0 ? mt(sag[v]) : i === akt ? 'aşağıdan seç' : ''}</button>${st.v && !dr ? `<span class="km-dgr">${ik('tik')}${mt(sag[i])}</span>` : ''}</li>`; }).join('')}</ol>
      ${st.v ? '' : `<div class="km-havuz">${sr.map(i => `<button class="km-tas" data-act="km-tas" data-k="${key}" data-v="${i}"${y.includes(i) ? ' disabled' : ''}>${mt(sag[i])}</button>`).join('')}</div>`}`;
    if (!st.v) b = `<button class="btn pri" data-act="km-w-kontrol" data-k="${key}"${bos >= 0 ? ' disabled' : ''}>Kontrol et</button>`;
  }
  if (st.v) g += geriB(st.ok, st.ok ? 'Doğru.' : q.t === 'dy' ? `Aslında ${q.d ? 'doğru' : 'yanlış'}.` : q.t === 'esle' || q.t === 'sira' ? 'Tam oturmadı.' : `Doğrusu: ${mt(q.t === 'bosluk' ? q.a : q.o[q.a])}`, q.x);
  return { g: `<div class="km-w${st.v ? '' : ' bek'}" data-oge="${key}">${g}</div>`, b };
}
function yoklaIc(key, b, st) {
  return `<p class="km-yq"><span class="km-et">Yokla</span>${mt(b.yokla.q)}</p>${!st.n ? `<button class="btn" data-act="km-yokla" data-k="${key}">Cevabı göster</button>`
    : `<p class="km-yc">${mt(b.yokla.c)}</p>${st.v ? `<p class="km-ys ${st.ok ? 'ok' : 'no'}">${ik(st.ok ? 'tik' : 'defter')}${st.ok ? 'Bildin.' : 'Yanlış defterine yazıldı.'}</p>` : `<div class="km-iki"><button class="btn km-no" data-act="km-bil" data-k="${key}" data-v="0">Bilemedim</button><button class="btn km-ok" data-act="km-bil" data-k="${key}" data-v="1">Bildim</button></div>`}`}`;
}
const yoklaV = (key, b, st) => `<div class="km-yokla" data-oge="${key}" data-bi="yk">${yoklaIc(key, b, st)}</div>`;
/* hap'ın sonunda olayın konusu: bölümün özü, ilk şeması ya da tablosu, karıştırılan yer. Aynı bölümün ikinci hap'ında kapalı gelir. */
function konuV(key, b, o, h, ck) {
  const sm = b.blocks.find(x => x.t === 'sema' && x.tip !== 'cizim') || b.blocks.find(x => x.t === 'tablo'), [d, dk] = key.split('/'), ilk = kisaO(o, ui(d + '/' + dk)).hap.find(x => x.b === b.id) === h, L = arr(b.karistirma).slice(0, 2);
  return `<details class="km-kon km-konu"${ilk ? ' open' : ''}><summary><span><small>Bu olayın konusu</small><b>${mt(b.ad)}</b></span>${ik('asagi')}</summary><p>${mt(b.oz)}</p>${sm ? blok(sm, 'kon') : ''}${L.length ? `<div class="km-kr1"><span class="km-et">Karıştırma</span>${L.length > 1 ? `<ul>${L.map(x => `<li>${mt(x)}</li>`).join('')}</ul>` : `<p>${mt(L[0])}</p>`}</div>` : ''}<p class="km-konb"><button class="km-link" data-act="km-bolum" data-k="${d}/${dk}/${b.id}">Konusuna dön</button>${ck ? ` <button class="km-link" data-act="km-bs" data-v="${ck.id}">Tam puanlık cevabı gör</button>` : ''}</p></details>`;
}
function hapV(key, h, st) {
  const n = st.n || 0, S2 = h.sorular, tb = s => s.tablo ? `<div class="km-htb"><table><thead><tr>${s.tablo.bas.map(x => `<th>${mt(x)}</th>`).join('')}</tr></thead><tbody>${s.tablo.sat.map(z => `<tr>${z.map(x => `<td>${mt(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '', cv = s => tb(s) + (s.cevap ? `<ul class="km-hc">${s.cevap.map(x => `<li>${mt(x)}</li>`).join('')}</ul>` : `<dl class="km-kus"><div class="k"><dt>Kural</dt><dd>${mt(s.kural)}</dd></div><div class="u"><dt>Uygula</dt><dd>${mt(s.uygula)}</dd></div><div class="s"><dt>Sonuç</dt><dd>${mt(s.sonuc)}</dd></div></dl>`);
  const hepsi = n >= S2.length, B = bul(key), kb = B && B.o && B.o.tekrar.find(z => z.id === h.b), ck = h.ck && ((P[key.split('/')[0]].cikmis || {}).kartlar || []).find(z => z.id === h.ck);
  const g = `<article class="km-hap${h.olay ? ' iki' : ''}"><div class="km-sol">${rozet(h)}<h2>${mt(h.baslik)}</h2>${olayV(h.olay)}${kb && !hepsi ? `<details class="km-kon"><summary>Önce konuyu hatırla${ik('asagi')}</summary><p>${mt(kb.oz)}</p></details>` : ''}</div>
    <div class="km-sag">${S2.map((s, i) => `<section class="km-hs${i < n ? ' acik' : ''}"><p class="km-hq">${S2.length > 1 ? `<span class="km-sn">${i + 1}</span>` : ''}<span>${mt(s.s)}</span></p>${i < n ? cv(s) + (s.dikkat ? `<p class="km-dik"><b>Dikkat</b> ${mt(s.dikkat)}</p>` : '') : i === n ? '<p class="km-kur">Önce cevabı kafanda kur: hangi kural, hangi şart, ne sonuç?</p>' : ''}</section>`).join('')}
    ${hepsi && h.akil ? `<p class="km-akil"><span class="km-et">Akılda tut</span>${mt(h.akil)}</p>` : ''}${hepsi && kb ? konuV(key, kb, B.o, h, ck) : ''}${hepsi && h.cz ? (z => z ? sema(z) : '')(cizimBul(key.split('/')[0], h.cz)) : ''}${st.v ? `<p class="km-ys ${st.ok ? 'ok' : 'no'}">${ik(st.ok ? 'tik' : 'defter')}${st.ok ? 'Bildin.' : 'Yanlış defterine yazıldı; tekrar gelecek.'}</p>` : ''}</div></article>`;
  return { g, b: !hepsi ? `<button class="btn pri" data-act="km-goster" data-k="${key}">${S2.length > 1 ? `${n + 1}. cevabı göster` : 'Cevabı göster'}</button>` : st.v ? '' : `<button class="btn km-no" data-act="km-bil" data-k="${key}" data-v="0">Tekrar bak</button><button class="btn km-ok" data-act="km-bil" data-k="${key}" data-v="1">Bildim</button>` };
}
const hatali = (s, ac) => ac ? mt(s).replace(/\[\[(.+?)\]\]/g, '<span class="km-hata">$1</span>') : mt(s.replace(/\[\[|\]\]/g, ''));
/* dene türleri: (yok) üç kâğıt · 'hata' cevaptaki yanlış cümle · 'degis' olay değişseydi · 'test' öncüllü/şıklı */
const onculV = L => arr(L).length ? `<ol class="km-onc">${L.map(x => `<li>${mt(x)}</li>`).join('')}</ol>` : '';
function deneAlt(key, st, t, ys) {
  return st.v ? '' : `<button class="btn" data-act="km-t-kontrol" data-k="${key}" data-v="1"${ys ? '' : ' disabled'}>Kararsızım</button><button class="btn pri" data-act="km-t-kontrol" data-k="${key}"${ys ? '' : ' disabled'}>Eminim, kontrol et</button>`;
}
function deneSon(key, st) {
  const B = bul(key); return !st.v ? '' : `<p class="km-ys ${st.ok && !st.k ? 'ok' : 'no'}">${ik(st.ok && !st.k ? 'tik' : 'defter')}${st.ok ? (st.k ? 'Doğru ama kararsızdın; deftere yazıldı.' : 'Doğru.') : 'Yanlış defterine yazıldı.'}${B && B.x.b ? ` <button class="km-link" data-act="km-bolum" data-k="${B.d}/${B.b}">Konusuna dön</button>` : ''}</p>`;
}
function deneTur(key, t, st) {
  const YON = { hata: 'Cevapta tek cümle yanlış. Ona dokun.', degis: 'Her değişiklikte sonuç aynı mı kalır?', test: '' }[t.tip];
  const sol = `<div class="km-sol">${rozet(t)}${olayV(t.olay)}<p class="km-dq">${mt(t.s)}</p>${onculV(t.on)}${YON && !st.v ? `<p class="muted small">${YON}</p>` : ''}</div>`;
  let sag, ys = st.c != null;
  if (t.tip === 'hata') sag = `<div class="km-hb" role="radiogroup" aria-label="Cevabın cümleleri">${t.c.map((c, i) => `<button role="radio" aria-checked="${st.c === i}" class="${st.v ? (c.d ? 'y' : st.c === i ? 's' : '') : st.c === i ? 'sec' : ''}" data-act="km-t" data-k="${key}" data-v="${i}"${st.v ? ' disabled' : ''}>${mt(c.x)}</button>`).join('')}</div>${st.v ? `<div class="km-hbd"><p class="km-et">Doğrusu</p><p>${mt(t.c.find(c => c.d).n)}</p></div>` : ''}`;
  else if (t.tip === 'degis') {
    const m = st.m || {}; ys = t.c.every((_, i) => m[i] != null);
    sag = `<ul class="km-dg">${t.c.map((c, i) => { const v = m[i], ok = st.v && !!v === !!c.d; return `<li class="${st.v ? (ok ? 'd' : 'y') : ''}"><p>${mt(c.x)}</p><div class="seg" role="radiogroup" aria-label="Sonuç">${[[0, 'Aynı kalır'], [1, 'Değişir']].map(([z, a]) => `<button role="radio" aria-checked="${v === z}" data-act="km-t-dg" data-k="${key}" data-i="${i}" data-v="${z}"${st.v ? ' disabled' : ''}>${a}</button>`).join('')}</div>${st.v ? `<p class="km-kn"><b>${c.d ? 'Değişir.' : 'Aynı kalır.'}</b> ${mt(c.n)}</p>` : ''}</li>`; }).join('')}</ul>`;
  } else sag = `<div class="km-secler">${(t.on ? t.c.map((_, i) => i) : karis(t.c, key)).map((i, j) => { const c = t.c[i]; return `<button class="km-sec${st.v ? (c.d ? ' d' : st.c === i ? ' y' : ' s') : st.c === i ? ' sec' : ''}" aria-pressed="${st.c === i}" data-act="km-t" data-k="${key}" data-v="${i}"${st.v ? ' disabled' : ''}><span class="km-harf">${'ABCDE'[j]}</span><span>${mt(c.x)}${st.v && c.n ? `<span class="km-kn">${mt(c.n)}</span>` : ''}</span></button>`; }).join('')}</div>`;
  return { g: `<div class="km-dene km-test km-dt">${sol}<div class="km-sag">${sag}${deneSon(key, st)}</div></div>`, b: deneAlt(key, st, t, ys) };
}
function deneV(key, t, st) {
  if (t.tip) return deneTur(key, t, st);
  const sr = karis(t.c, key), B = bul(key);
  const g = `<div class="km-dene"><div class="km-sol">${rozet(t)}${olayV(t.olay)}<p class="km-dq">${mt(t.s)}</p>${st.v ? '' : '<p class="muted small">Üç öğrencinin kâğıdı. Tam puanı hangisi alır?</p>'}</div>
    <div class="km-sag" role="radiogroup" aria-label="Üç cevap">${sr.map((i, j) => { const c = t.c[i], sec = st.c === i; return `<button class="km-kagit${st.v ? (c.d ? ' d' : sec ? ' y' : ' s') : sec ? ' sec' : ''}" role="radio" aria-checked="${sec}" data-act="km-t" data-k="${key}" data-v="${i}"${st.v ? ' disabled' : ''}><span class="km-kh">${'ABC'[j]}</span><span class="km-kx">${st.v ? `<span class="km-kv">${ik(c.d ? 'tik' : 'carpi')}${c.d ? 'Tam puan' : 'Hatalı'}${sec ? ' · senin seçimin' : ''}</span>` : ''}<span class="km-ky">${hatali(c.x, st.v)}</span>${st.v ? `<span class="km-kn">${mt(c.n)}</span>` : ''}</span></button>`; }).join('')}
    ${st.v ? `<p class="km-ys ${st.ok && !st.k ? 'ok' : 'no'}">${ik(st.ok && !st.k ? 'tik' : 'defter')}${st.ok ? (st.k ? 'Doğru ama kararsızdın; deftere yazıldı.' : 'Doğru kâğıdı seçtin.') : 'Yanlış defterine yazıldı.'}${B && B.x.b ? ` <button class="km-link" data-act="km-bolum" data-k="${B.d}/${B.b}">Konusuna dön</button>` : ''}</p>` : ''}</div></div>`;
  return { g, b: st.v ? '' : `<button class="btn" data-act="km-t-kontrol" data-k="${key}" data-v="1"${st.c == null ? ' disabled' : ''}>Kararsızım</button><button class="btn pri" data-act="km-t-kontrol" data-k="${key}"${st.c == null ? ' disabled' : ''}>Eminim, kontrol et</button>` };
}
/* İskelet kartı (tur "iskelet", k.sema): ön yüzde şemanın kutuları kapalıdır; dokunulan kutu açılır, hepsi açılınca kart döner. Öteki kartta k.sema arkada katlı durur. */
const BOS_K = '.km-dal,.km-sg,.km-harita li,.km-kr [role="cell"],.km-kd:not(.km-kd-d),.km-olcek li';
const kartSn = (key, k) => { const o = bul(key).o, i = o.kartlar.filter(x => x.tur === 'iskelet'); return k.tur === 'iskelet' ? `İskelet ${i.indexOf(k) + 1}/${i.length}` : ''; };
function kartV(key, k, st) {
  const isk = k.tur === 'iskelet', B = bul(key), bl = B.o.tekrar.find(x => x.id === k.b);
  const u = `${isk ? `<p class="km-roz"><span class="pill accent">${kartSn(key, k)}</span>${OT && OT.yer === 'tur' ? `<span>${esc(B.o.ad)}</span>` : ''}</p>` : rozet(Object.assign({}, k, { yeni: 0 }))}<p class="${st.n ? 'ck-soru-k' : 'ck-soru'}">${mt(k.on)}</p>`, tk = OT && OT.tek && OT.tek[key];
  const ad = g => { if (tk) return g === 1 ? 'yine gelir' : 'yarın'; const i = aralik(key, g); return g === 1 ? 'birazdan' : i == null ? 'tamam' : gunAd(i); };
  const kon = bl ? `<p class="km-kyer"><span>Konusu</span><button class="km-link" data-act="km-bolum" data-k="${B.d}/${B.b}">${mt(bl.ad)}</button></p>` : '';
  const arka = isk ? `<div class="km-iska">${sema(k.sema)}${arr(k.arka).map(x => `<p class="km-tn">${mt(x)}</p>`).join('')}</div>`
    : `<p class="km-tc">${mt(k.arka[0])}</p>${k.arka.slice(1).map(x => `<p class="km-tn">${mt(x)}</p>`).join('')}${k.sema ? `<details class="km-ksm"><summary>Şemayla gör${ik('asagi')}</summary>${sema(k.sema)}</details>` : ''}`;
  const g = `<article class="ck-kart km-kart${isk ? ' km-isk' : ''}" data-yuz="${st.n ? 'arka' : 'on'}" data-k="${key}">${st.n ? `<div class="ck-on-k">${u}</div><div class="ck-arka">${isk ? '' : '<p class="ck-baslik">Hap cevap</p>'}${arka}${k.hatirla ? `<div class="ck-hatirla"><span class="eyebrow">Akılda tut</span><p>${mt(k.hatirla)}</p></div>` : ''}${kon}</div>`
    : isk ? `<div class="km-isko">${u}<div class="km-kpk" data-k="${key}">${sema(k.sema)}</div><p class="ck-dokun">Kutuda ne var, önce söyle; sonra dokunup aç</p></div>`
    : `<button class="ck-flip" data-act="km-cevir" data-k="${key}" aria-label="Kartı çevir: cevabı göster"><span class="ck-flip-ic">${u.replace(/<p /g, '<span ').replace(/<\/p>/g, '</span>')}</span><span class="ck-dokun">Cevabı aklından söyle, sonra dokun</span></button>`}</article>`;
  return { g, b: !st.n ? `<button class="btn pri" data-act="km-cevir" data-k="${key}">${isk ? 'Hepsini göster' : 'Cevabı göster'}</button>` : `<div class="km-not">${[[1, 'Bilemedim', 'bad'], [2, 'Zor', ''], [3, 'Bildim', 'ok']].map(([v, a, c]) => `<button class="ck-r ${c}" data-act="km-not" data-k="${key}" data-g="${v}"><span>${a}</span><small>${ad(v)}</small></button>`).join('')}</div>` };
}
document.addEventListener('click', e => {
  const m = e.target.closest && e.target.closest('.km-kpk'); if (!m) return;
  const z = e.target.closest(BOS_K); if (!z || !m.contains(z) || z.classList.contains('ac')) return;
  z.classList.add('ac'); const L = [...m.querySelectorAll(BOS_K)];
  if (L.every(x => x.classList.contains('ac'))) setTimeout(() => { if (m.isConnected) ACT['km-cevir'](m); }, 900);
});
function testV(key, q, st, sinav, sr) {   // sinav: süre işlerken anında açıklama yok · sr: şıkların sırası
  const ac = st.v && !sinav;
  return { g: `<div class="km-test${q.olay ? ' iki' : ''}"><div class="km-sol">${q.kaynak ? rozet({ kaynak: q.kaynak }) : ''}${olayV(q.olay)}<p class="km-dq">${mt(q.s)}</p>${onculV(q.on)}</div><div class="km-sag"><div class="km-secler">${(sr || q.o.map((_, i) => i)).map((i, j) => `<button class="km-sec${ac ? (i === q.a ? ' d' : st.c === i ? ' y' : ' s') : st.c === i ? ' sec' : ''}" data-act="${sinav ? 'km-s-sec' : 'km-w'}" data-k="${key}" data-v="${i}" aria-pressed="${st.c === i}"${ac ? ' disabled' : ''}><span class="km-harf">${'ABCDE'[j]}</span><span>${hatali(q.o[i], ac)}${ac && q.n ? `<span class="km-kn">${nedenM(q.n[i])}</span>` : ''}</span></button>`).join('')}</div>${ac && q.x ? `<p class="km-tx">${mt(q.x)}</p>` : ''}</div></div>`, b: '' };
}
/* kapat–anlat: önce yalnız ad, sonra öz ve kontrol listesi */
function anlatV(key, b, st) {
  const L = kavramlar(b), i = OT ? OT.i : 0, B = bul(key), n = say(x => x, Object.values(st.ol || {})), o = yuzde(n / L.length);
  if (!st.n) return { g: `<div class="km-anl km-gir"><h2>${mt(b.ad)}</h2><p class="km-anx">Bir dakika kendi cümlelerinle anlat (sesli ya da kâğıda).</p>${st.bit ? `<p class="km-sure tnum" data-sure="${st.bit}">${mmss(Math.max(0, st.bit - Date.now()))}</p>` : `<button class="btn" data-act="km-a-sure" data-k="${key}">${ik('saat')}60 saniye tut</button>`}</div>`, b: `<button class="btn pri" data-act="km-a-ac" data-k="${key}">Kontrol et</button>` };
  const g = `<div class="km-anl acik"><h2>${mt(b.ad)}</h2><p class="km-oz">${mt(b.oz)}</p>
    <div class="km-olcut"><p class="km-et">${st.v ? 'Söylediklerin' : 'Söylediklerini işaretle'} <span class="tnum">${n}/${L.length}</span></p>${L.map((z, m) => `<button role="checkbox" aria-checked="${!!(st.ol || {})[m]}" data-act="km-a-isaret" data-k="${key}" data-v="${m}"${st.v ? ' disabled' : ''}><span class="km-kutu">${ik('tik')}</span><span class="km-kvr"><b>${mt(z.k)}</b>${z.c ? `<span>${mt(z.c)}</span>` : ''}</span></button>`).join('')}</div>
    ${st.v ? geriB(st.ok, st.ok ? `Tamam: %${o}` : `Tekrar bak: %${o}`, st.ok ? 'Sınavdan önce uygun günde yeniden gelecek.' : 'Yanlış defterine yazıldı; yarın yeniden gelecek.') : ''}</div>`;
  const don = `<button class="btn${OT && OT.q.length === 1 ? ' pri' : ''}" data-act="km-bolum" data-k="${B.d}/${B.b}">Bölüme dön</button>`;
  return { g, b: !st.v ? `<button class="btn pri" data-act="km-a-bitir" data-k="${key}">${n ? `Kaydet: %${o}` : 'Hiçbirini söylemedim'}</button>` : OT && OT.q.length === 1 ? don : `${don}<button class="btn pri" data-act="km-ot-ileri">${i + 1 < OT.q.length ? 'Devam' : 'Bitir'}</button>` };
}
function oge(key) {
  const B = bul(key); if (!B) return { g: '<p class="muted">Bu soru artık yok.</p>', b: '' };
  const st = durum(key);
  if (B.tip === 'b') { return { g: `<div class="km-tekyokla"><p class="km-roz"><span class="pill">${esc(B.x.ad)}</span></p>${yoklaV(key, B.x, st)}</div>`, b: '' }; }
  if (B.tip === 'm') { const E = wV(key, B.x, st); if (st.v && B.b) E.g += `<p class="km-ys"><button class="km-link" data-act="km-bolum" data-k="${B.d}/${B.b}">Konusuna dön</button></p>`; return E; }
  return { w: wV, h: hapV, t: deneV, k: kartV, q: testV, a: anlatV }[B.tip](key, B.x, st);
}

/* ================= VERİDEN ÜRETİLENLER (kapat–anlat, madde ve sayı, prova) ================= */
const duz = s => plain(s).toLocaleLowerCase('tr').trim();
const cumleler = s => { const L = String(s).replace(/([\p{L}\d)”"’'*]{3,}[.!?])\s+(?=[\p{Lu}“"*])/gu, '$1\u0001').split('\u0001'); return L.every(x => (x.match(/\*\*/g) || []).length % 2 === 0) ? L : [s]; };
/* bölümün kalın kavramları, geçtiği cümleyle; her satırdan önce birer tane, en çok 8 */
function kavramlar(b) {
  const M = [], gor = new Set(), H = [];
  b.blocks.forEach(x => { if (x.x && x.t !== 'sema') M.push(...cumleler(x.x)); else if (x.items) M.push(...x.items.flatMap(cumleler)); else if (x.t === 'tablo') M.push(...x.sat.map(r => r[0] + ': ' + r.slice(1).filter(h => /[\p{L}\d]/u.test(h)).join(' · '))); });
  if (!M.some(x => /\*\*/.test(x))) M.push(b.oz);
  M.forEach((c, i) => { let j = 0; (c.match(/\*\*(.+?)\*\*/g) || []).forEach(z => {
    const k = plain(z).replace(/[:.,;]+$/, '').trim(), d = duz(k); if (k.length < 2 || gor.has(d)) return; gor.add(d);
    let t = plain(c).trim(); if (t.length > 170) { const y = Math.max(0, t.indexOf(k)), a = y < 90 ? 0 : t.indexOf(' ', y - 70) + 1, e = a + 165 >= t.length ? t.length : t.lastIndexOf(' ', a + 165); t = (a ? '… ' : '') + t.slice(a, e) + (e < t.length ? ' …' : ''); }
    H.push({ k, c: duz(t).replace(/[.:]$/, '') === d ? '' : t.startsWith(k + ': ') ? t.slice(k.length + 2) : t, i, s: (/\p{L}{3}/u.test(k) ? 0 : 5) + j++ });
  }); });
  return H.map((x, n) => [x, n]).sort((a, z) => a[0].s - z[0].s || a[1] - z[1]).slice(0, 8).sort((a, z) => a[1] - z[1]).map(x => x[0]);
}
/* madde ve sayı öğeleri: id içeriğe bağlıdır, sıraya değil. yon: sorulabildiği yönler */
const KOD = /^(.*?[^\d\s\/.,–-]\.?)\s*(?:md?\.)?\s*(\d[\dIVX\/.,–\s-]*(?:-[a-z])?(?:(?:ve|ile)\s*[\dIVX\/.,–-]+(?:-[a-z])?)*)$/, MS = {};
const sayilari = s => (String(s).match(/\d+/g) || []).map(Number), kesisir = (a, b) => a.some(x => b.some(y => x[0] <= y[1] && y[0] <= x[1]));
const anar = (s, ar) => sayilari(s).some(n => ar.some(a => n >= a[0] && n <= a[1])), parca = n => n.split(/[·\/+]/).length, bicim = n => n.replace(/[\d.,]+/g, '#');
function maddeler(d) {
  if (MS[d]) return MS[d];
  const p = P[d], K2 = [], S2 = [], gor = new Set(), ekle = (L, x) => { if (!gor.has(x.id)) { gor.add(x.id); L.push(x); } };
  asil(p).forEach(o => o.tekrar.forEach(b => arr(b.kanun).forEach(m => {
    const r = KOD.exec(m.m.trim()); if (!r || !m.b || !m.x) return;
    const ar = r[2].split(/,|ve|ile/).map(z => (/^\s*(\d+)[^–]*(?:–\s*(\d+))?/.exec(z) || []).slice(1).map(Number)).filter(z => z.length).map(([a, c]) => [a, c > a ? c : a]);
    ekle(K2, { id: 'm.' + m.m.replace(/[^\p{L}\d]+/gu, '.'), b: o.id + '/' + b.id, m: m.m, ad: m.b, x: m.x.replace(/^Madde özü:\s*(.)/, (_, c) => c.toLocaleUpperCase('tr')), kod: r[1], ar, onem: b.onem });
  })));
  arr((p.sabah || {}).sayilar).forEach(z => { let h = 7; for (const c of z.n + z.x) h = (h * 31 + c.codePointAt(0)) >>> 0; ekle(S2, { id: 's.' + h.toString(36), n: String(z.n), x: z.x.replace(/\s*\(TAMAMLAMA\)/, ''), onem: 3 }); });
  K2.forEach(k => {
    const es = K2.filter(z => z !== k && z.kod === k.kod && !kesisir(z.ar, k.ar)); k.yon = [];
    if (!anar(k.x, k.ar)) k.yon.push({ y: 'm', es });
    const adl = new Set([duz(k.ad)]), ea = es.filter(z => { const a = duz(z.ad); return !anar(z.ad, k.ar) && !adl.has(a) && adl.add(a); });
    if (!anar(k.ad, k.ar)) k.yon.push({ y: 'h', es: ea });
  });
  S2.forEach(k => { const gn = new Set([duz(k.n)]), xs = sayilari(k.x); k.yon = sayilari(k.n).some(n => xs.includes(n)) ? [] : [{ y: 's', es: S2.filter(z => parca(z.n) === parca(k.n) && !gn.has(duz(z.n)) && gn.add(duz(z.n))) }]; });
  return (MS[d] = K2.concat(S2).filter(k => (k.yon = k.yon.filter(y => y.es.length >= 3)).length));
}
const maddeVar = d => maddeler(d).length >= 6;
function maddeSoru(d, k, t) {
  const Yn = shuffle(k.yon.slice(), t)[0], fark = z => Yn.y === 's' ? (bicim(z.n) === bicim(k.n) ? 0 : 10) + Math.abs(z.n.length - k.n.length) : z.b.split('/')[0] === k.b.split('/')[0] ? 0 : 1;
  const al = z => Yn.y === 'm' ? z.m : Yn.y === 'h' ? z.ad : z.n, o = [k].concat(shuffle(Yn.es.slice(), t).sort((a, b) => fark(a) - fark(b)).slice(0, 3)).map(al);
  return { t: 'sec', bas: Yn.y === 'm' ? 'Hangi madde?' : Yn.y === 'h' ? 'Hangi hüküm?' : 'Hangi sayı ya da tarih?', s: Yn.y === 'h' ? `**${k.m}** neyi düzenler?` : k.x, o, a: 0, x: Yn.y === 'm' ? k.ad : Yn.y === 'h' ? k.x : '' };
}
const maddeTur = d => shuffle(maddeler(d).slice(), Date.now()).map(k => [`${d}/madde/${k.id}`, k]).map(([key, k]) => [key, k, R.o[key] || {}])
  .sort((a, b) => (b[2].y || 0) - (a[2].y || 0) || (a[2].t ? 1 : 0) - (b[2].t ? 1 : 0) || gunBas(a[2].t || 0) - gunBas(b[2].t || 0) || b[1].onem - a[1].onem).slice(0, 10).map(x => x[0]);
/* vadesi gelen, sonra zayıf, sonra uzun süredir bakılmayan bölümler */
function anlatTur(d) {
  const p = P[d], M = bolumler(d), bit = asil(p).filter(o => durakN(d, o.id) === 5), L = [];
  (bit.length ? bit : asil(p)).forEach(o => o.tekrar.forEach(b => { const key = `${d}/${o.id}/${b.id}~a`, m = M[o.id + '/' + b.id] || { n: 0, k: 0, t: 0 }, r = R.o[key]; L.push({ key, s: r && r.v ? (vadeli(key) ? 0 : 2) : 1, z: m.n ? m.k / m.n : .5, t: gunBas(m.t || 0), o: b.onem }); }));
  return L.sort((a, b) => a.s - b.s || a.z - b.z || a.t - b.t || b.o - a.o).slice(0, 6).map(x => x.key);
}
const PROVA = [10, 20, 40], provaN = dk => Math.round(dk / 1.5);
function provaSec(d, n) {
  const p = P[d], M = bolumler(d), L = [], say3 = {}, al = (key, b, sec) => {
    const m = M[b], r = R.o[key] || {}, w = (.15 + (m ? 1 - m.k / m.n : .5)) * (r.d === 1 ? .5 : r.d === 0 ? 1.4 : 1) * (durakN(d, b.split('/')[0]) ? 1 : .25);
    L.push({ key, b, sec, dk: b.split('/')[0], w: Math.pow(Math.random(), 1 / w) });
  };
  asil(p).forEach(o => { o.dene.filter(t => !t.tip || t.tip === 'test').forEach(t => al(`${d}/${o.id}/${t.id}`, o.id + '/' + t.b)); o.isinma.sorular.forEach(q => { if (q.t === 'sec') al(`${d}/${o.id}/${q.id}`, o.id + '/' + q.b, 1); }); });
  kap(p, p.test).filter(x => !x.istege).forEach(x => kap(p, x.sorular).forEach(q => al(`${d}/test/${x.id}.${q.id}`, q.dk)));
  L.sort((a, b) => b.w - a.w); const S3 = []; let sc = 0;
  for (const kat of [1, 9]) for (const x of L) { if (S3.length >= n) break; if (S3.includes(x) || (say3[x.b] || 0) >= 2 * kat || x.sec && sc >= n / 3 * kat) continue; say3[x.b] = (say3[x.b] || 0) + 1; sc += x.sec ? 1 : 0; S3.push(x); }
  const o = []; shuffle(S3, Date.now()); while (S3.length) { const kal = x => say(z => z.dk === x.dk, S3), son = o.length && o[o.length - 1].dk; const x = S3.slice().sort((a, b) => (a.dk === son) - (b.dk === son) || kal(b) - kal(a))[0]; o.push(S3.splice(S3.indexOf(x), 1)[0]); }   // art arda aynı durak gelmesin
  return o.map(x => x.key);
}

/* ================= OTURUM (kart destesi ve karışık tur) ================= */
const otEkranda = () => !!OT && (Y.alt === 'tur' ? OT.yer === 'tur' : OT.yer === Y.ders + '/' + Y.alt && (/^(anlat|madde)$/.test(Y.alt) || ui(OT.yer).a === 4));
function otKur(yer, ad, geri, keys) { OT = { yer, ad, geri, q: keys, i: 0, st: [], r: Math.random().toString(36).slice(2, 7), ilk: keys.length, son: {}, tek: {} }; }
function turBasla(ad, geri, keys) {
  if (!keys.length) { toast('Şu an sorulacak bir şey yok.'); return; }
  otKur('tur', ad, geri, keys);
  Promise.all([...new Set(keys.map(k => k.split('/')[0]))].map(paket)).then(() => {
    if (!OT) return; OT.q = OT.q.filter(bul); OT.ilk = OT.q.length;
    if (location.hash === '#kamp-tur') { render(); window.scrollTo({ top: 0 }); } else location.hash = '#kamp-tur';
  });
}
function otBit(key, ok) { if (OT.son[key] == null) OT.son[key] = ok ? 1 : 0; }
function otV() {
  const o = OT, key = o.q[o.i];
  if (!key) return null;
  const E = oge(key), st = durum(key), B = bul(key), n = o.q.length;
  const ust = `<div class="km-ilr"><span class="tnum">${o.i + 1}/${n}</span><span class="pbar" aria-hidden="true"><i style="width:${o.i / n * 100}%"></i></span>${o.yer === 'tur' && B ? `<span class="pill">${esc(kisa(B.d))}</span>` : ''}${o.tek[key] ? '<span class="pill warn">yeniden</span>' : ''}</div>`;
  const b = E.b || (st.v ? `<button class="btn pri" data-act="km-ot-ileri">${o.i + 1 < n ? 'Devam' : 'Bitir'}</button>` : '');
  return { g: ust + E.g, b };
}
function otSon(baslik, alt) {
  const v = Object.values(OT.son), d = say(x => x, v), y = Object.keys(OT.son).filter(k => !OT.son[k]);
  return `<div class="km-sonuc"><p class="km-buyuk tnum">${d}<span>/${v.length}</span></p><h2>${baslik}</h2><p class="muted">${alt || (y.length ? `${y.length} tanesi yanlış defterinde; iki kez üst üste bilince çıkar.` : 'Hepsini bildin.')}</p></div>`;
}

/* ================= EKRANLAR ================= */
const bar = (h, sinif) => h ? `<div class="km-bar${sinif ? ' ' + sinif : ''}">${h}</div>` : '';
const geri = (href, ad) => `<a class="back" href="${href}">${IC('geri')}${esc(ad)}</a>`;
const bekle = (geriH, m) => `<section class="km">${geriH || ''}<p class="muted" role="status">${m || 'Hazırlanıyor…'}</p></section>`;
const agirlik = n => `<span class="km-ag" title="Sınav ağırlığı ${n}/3" aria-label="Sınav ağırlığı ${n}/3">${[1, 2, 3].map(i => `<i${i <= n ? ' class="on"' : ''}></i>`).join('')}</span>`;

function gorunum() {
  if (!D) { if (!dHata) dizinYukle(); return dHata ? `<section class="km col"><h1 class="title">Vize Kampı</h1><p class="lead">Kamp dizini yüklenemedi. Bağlantını kontrol edip yeniden dene.</p><p class="km-bosluk"><button class="btn pri" data-act="km-yeniden">Yeniden dene</button></p></section>` : bekle(); }
  if (Y.alt === 'tur') return vTur();
  if (Y.alt === 'defter') return vDefter();
  if (Y.alt === 'lugat') return vLugat();
  if (!Y.ders) return vAna();
  const e = dersE(Y.ders);
  if (!e || !e.hazir) return `<section class="km col">${geri('#kamp', 'Vize Kampı')}<h1 class="title">${esc(e ? e.ad : 'Ders bulunamadı')}</h1><p class="lead">${e ? 'Bu dersin kampı henüz hazır değil. Şimdilik ders sayfasından çalışabilirsin.' : ''}</p>${e ? `<p class="km-bosluk"><a class="btn" href="#ders-${e.id}">Ders sayfasını aç</a></p>` : ''}</section>`;
  if (pHata[Y.ders]) return `<section class="km col">${geri('#kamp', 'Vize Kampı')}<p class="lead">Kamp paketi yüklenemedi. Bağlantını kontrol et.</p><p class="km-bosluk"><button class="btn pri" data-act="km-yeniden">Yeniden dene</button></p></section>`;
  const p = P[Y.ders]; if (!p) { paket(Y.ders); return bekle(geri('#kamp', 'Vize Kampı')); }
  if (!Y.alt) return p.sade ? vSade(e, p) : vDers(e, p);
  if (Y.alt === 'tez' && arr(p.tez).length) return vTez(e, p);
  if (Y.alt === 'sabah') return vSabah(e, p);
  if (Y.alt === 'yazili' || Y.alt === 'klasik') return vYazili(e, p);
  if (Y.alt === 'test') return vTest(e, p);
  if (Y.alt === 'prova') return vTest(e, p);
  if (Y.alt === 'sinav' && arr(p.sinav).length) return vSinav(e, p);
  if (Y.alt === 'anlat' || Y.alt === 'madde') return vDersTur(e, p);
  if (Y.alt === 'kartlar') return vKartlar(e, p);
  if (Y.alt === 'cikmis' && p.cikmis) return vCikmis(e, p);
  if (Y.alt === 'bak') return vBak(e, p);
  if (Y.alt === 'gece') return vGece(e, p);
  if (Y.alt === 'olsa') return vOlsa(e, p);
  if (Y.alt === 'ne') return vNe(e, p);
  const o = p.duraklar.find(x => x.id === Y.alt);
  return o ? vDurak(e, p, o) : p.sade ? vSade(e, p) : vDers(e, p);
}

function vAna() {
  const gel = D.dersler.filter(e => !gecti(e)), gec = D.dersler.filter(gecti), ilk = gel[0];
  const pl = plan(), kalan = pl.G.filter(g => !g.ok), dk = kalan.reduce((s, g) => s + g.dk, 0), nx = kalan[0], na = nx && gorevAd(nx), nd = defterKeys().length, gd = geride();
  const ayni = ilk ? gel.filter(e => gunFark(T(e)) === gunFark(T(ilk))) : [];
  const satir = e => {
    const n = e.hazir ? e.duraklar.length : 0, b = e.hazir ? say(k => durakN(e.id, k.id) === 5, e.duraklar) : 0, ad = e.hazir ? e.duraklar.reduce((s, k) => s + durakN(e.id, k.id), 0) / (n * 5) : 0, bs = e.hazir ? basari(e.id) : null, g = gunFark(T(e));
    return `<li class="${gecti(e) ? 'gecti' : ''}${e.hazir ? '' : ' yok'}"><a href="#kamp-${e.id}"><span class="km-dt"><b class="tnum">${new Date(e.sinav).getDate()}</b><span>${fmtDate(new Date(e.sinav), { month: 'short' })}</span></span>
      <span class="km-dm"><b>${esc(e.ad)}</b><span class="km-da">${gecti(e) ? 'Sınav geçti' : `${g <= 1 ? gunAd(g) : g + ' gün kaldı'} · ${esc(e.not || e.sinav.slice(11, 16))}`}</span>${e.hazir ? `<span class="pbar" aria-hidden="true"><i style="width:${yuzde(ad)}%"></i></span>` : ''}</span>
      <span class="km-ds">${e.hazir ? `<span class="tnum">${b}/${n} durak</span>${bs != null ? `<span class="tnum muted">%${bs} doğru</span>` : ''}` : gecti(e) ? '' : '<span class="muted">Hazırlanıyor</span>'}</span></a></li>`;
  };
  return `<section class="km km-ana"><header class="km-ust"><h1 class="eyebrow">Vize Kampı</h1>${ilk ? `<p class="km-say"><span data-kalan="${T(ilk)}" class="tnum">${kalanAd(T(ilk))}</span></p><p class="km-sayx">${ayni.map(e => `<b>${esc(kisa(e.id))}</b> ${e.sinav.slice(11, 16)}`).join(', ')} · ${fmtDate(new Date(ilk.sinav), { day: 'numeric', month: 'long', weekday: 'long' })}</p>` : '<p class="km-say">Vizeler bitti</p><p class="km-sayx">Kamp burada durur; finalde tekrar için açabilirsin.</p>'}</header>
    <div class="km-iki-s"><div>
    ${pl.G.length ? `<section class="card km-plan" aria-label="Bugünün planı"><div class="km-ph"><h2>Bugün${pl.program ? '<span class="km-pet">programına göre</span>' : ''}</h2><span class="muted small tnum">${kalan.length ? 'yaklaşık ' + (dk >= 60 ? Math.floor(dk / 60) + ' sa ' + (dk % 60 ? dk % 60 + ' dk' : '') : dk + ' dk') : 'tamamlandı'}</span></div>
      <ol>${pl.G.map(g => { const a = gorevAd(g), ic = `<span class="km-gt${g.ok ? ' ok' : g === nx ? ' akt' : ''}">${g.ok ? ik('tik') : ''}</span><span class="km-gm"><b>${esc(a.a)}</b><span>${esc(a.x)}</span></span><span class="tnum muted small">${g.dk} dk</span>`; return `<li${g.ok ? ' class="ok"' : ''}>${a.href ? `<a href="${a.href}">${ic}</a>` : `<button ${a.act}>${ic}</button>`}</li>`; }).join('')}</ol>
      ${nx ? (na.href ? `<a class="btn pri km-gen" href="${na.href}">${na.sur ? 'Devam et' : 'Başla'}</a>` : `<button class="btn pri km-gen" ${na.act}>Başla</button>`) : '<p class="km-bitti">Bugünün planı bitti. Dinlenmek de çalışmanın parçası.</p>'}
      ${pl.program && pl.yarin.length ? `<p class="small muted km-yarin">Yarın: ${pl.yarin.map(esc).join(', ')}</p>` : ''}
      ${programGun(Date.now()) ? `<button class="km-link small" data-act="km-oto">${U.oto ? 'Çalışma programıma göre sırala' : 'Yalnız sınav tarihine göre sırala'}</button>` : ''}
      ${gd.length || U.hz && programVar() ? `<div class="km-hz"><p>${U.hz ? '<b>Yetişme planı açık.</b> Süreye sığmayan derslerde önemli duraklar tam, ötekiler yalnız hızlı tekrar ve hap.' : `<b>${gd.map(e => esc(kisa(e.id))).join(', ')}:</b> kalan duraklar programındaki süreye sığmıyor.`}</p><button class="btn sm" data-act="km-hz">${U.hz ? 'Normal plana dön' : 'Yetişme planına geç'}</button></div>` : ''}
      ${pl.tempo > 4 ? `<p class="small muted">Bütün duraklara yetişmek için günde ${Math.ceil(pl.tempo)} durak gerekiyor. Önce ağırlığı yüksek (üç noktalı) durakları bitir.</p>` : ''}</section>` : ''}
    <div class="km-hiz"><button data-act="km-bes">${ik('simsek')}<span><b>5 dakikam var</b><span>8 soruluk karışık tur</span></span></button><a href="#kamp-defter">${ik('defter')}<span><b>Yanlış defterim</b><span class="tnum">${nd ? nd + ' soru' : 'boş'}</span></span></a><a class="gen" href="#kamp-lugat">${ik('lugat')}<span><b>Hukuk lügati</b><span>${lgN().length ? `${lgN().length} terime baktın` : 'Defi, şufa, butlan… ne demek?'}</span></span></a></div>${bakV()}
    </div><section class="km-dersler" aria-label="Dersler"><h2>Sınav sırasıyla dersler</h2><ul>${gel.concat(gec).map(satir).join('')}</ul>${K.offSatir()}</section></div></section>`;
}
function bugunKart() {
  if (!D) { if (!dHata) dizinYukle(); return ''; }
  const e = D.dersler.find(x => !gecti(x)); if (!e || !D.dersler.some(x => x.hazir)) return '';
  const pl = plan(), k = pl.G.filter(g => !g.ok), a = k[0] && gorevAd(k[0]);
  return `<a class="card km-bugun" href="#kamp"><span class="km-bi">${IC('kamp')}</span><span class="km-bm"><b>Vize Kampı</b><span>${esc(kisa(e.id))} sınavına <span class="tnum" data-kalan="${T(e)}">${kalanAd(T(e))}</span></span>${a ? `<span>Sırada: ${esc(a.a)}</span>` : ''}</span>${IC('ileri')}</a>`;
}

/* Hocanın üzerinde durduğu maddeler (genel.json › hoca): ders sayfasında kapalı kutu, sınav sabahında açık liste; satır bölüme götürür */
const hocaL = (e, p) => `<p class="muted small">${mt(p.hoca.not)}</p><ol class="km-ylist km-hocl">${p.hoca.sat.map((x, i) => `<li><button data-act="km-bolum" data-k="${e.id}/${x.dk}"><span><b>${i + 1}. ${mt(x.ad)}</b><span class="km-hocmd">${esc(x.m)}</span><span>${mt(x.sor)}</span><small>${mt(x.neden)}</small></span>${IC('ileri')}</button></li>`).join('')}</ol>${p.hoca.son ? `<p class="km-hocs">${mt(p.hoca.son)}</p>` : ''}`;
const hocaV = (e, p) => p.hoca ? `<details class="km-str km-hock"><summary><span><b>Hocanın durduğu maddeler</b><small>${p.hoca.sat.length} başlık, en olasıdan başlayarak</small></span>${ik('asagi')}</summary><div>${hocaL(e, p)}</div></details>` : '';
function vDers(e, p) {
  const nd = defterKeys(e.id).length, nk = asil(p).reduce((s, o) => s + o.kartlar.length, 0), nv = vadeliler(e.id).length, sr = asil(p).find(o => durakN(e.id, o.id) < 5), yz = kap(p, p.deneme).length;
  const yr = kap(p, p.deneme).map(x => (R.o[`${e.id}/yazili/${x.id}`] || {}).p).filter(x => x != null), tr = kap(p, p.test).map(x => (R.o[`${e.id}/test/${x.id}`] || {}).p).filter(x => x != null);
  const kp = (href, i, a, x) => `<a href="${href}">${ik(i)}<span><b>${a}</b><span class="tnum">${x}</span></span></a>`;
  const pr = (R.o[e.id + '/prova/~'] || {}).p, zy = zayiflar(e.id), bolAd = b => { const [dk, bb] = b.split('/'), o = p.duraklar.find(z => z.id === dk); return [o.tekrar.find(z => z.id === bb).ad, o.no]; };
  const bkO = onM(e.id).length, bkN = kirmizi(p).reduce((s, g) => s + g.L.length, 0), bkA = bkO && bkN ? 'madde ve eksikler' : bkO ? bkO + ' madde' : bkN ? 'kırmızı kalem' : '';
  const klL = kap(p, p.klasik), klO = klL.map(q => klkP(e.id, q.id)).filter(x => x != null);
  const tl = [klL.length && ['klasik', 'kalem', 'Klasik sorular', null, klO.length + '/' + klL.length + ' yazıldı'], ['anlat', 'ses', 'Kapat–anlat'], maddeVar(e.id) && ['madde', 'liste', 'Madde ve sayı'], ['prova', 'saat', 'Karışık prova', pr], arr(p.test).length && ['test', 'test', 'Test denemesi', tr.length ? Math.max(...tr) : null]].filter(Boolean);
  const tur = `<section class="km-turlar"><h2>Çalışma turları</h2><nav aria-label="Çalışma turları" style="--n:${tl.filter(z => z[0] !== 'klasik').length}">${tl.map(([a, i, ad, x, y]) => `<a href="#kamp-${e.id}-${a}"${a === 'klasik' ? ' class="gen"' : ''}>${ik(i)}<b>${ad}</b>${x != null ? `<span class="tnum">${x} puan</span>` : y ? `<span class="tnum">${y}</span>` : ''}</a>`).join('')}</nav>${(n => n ? `<button class="btn km-ynb" data-act="km-yeni-tur">Yeni eklenen sorular <span class="tnum">${n}</span></button>` : '')(yeniKeys(p, e.id).length)}</section>`;
  const zk = zy.length ? `<section class="km-zyf"><h2>En zayıf ${zy.length > 1 ? zy.length + ' bölüm' : 'bölüm'}</h2><ul class="km-ylist">${zy.map(z => { const [ad, no] = bolAd(z.b); return `<li><button data-act="km-bolum" data-k="${e.id}/${z.b}"><span><b>${mt(ad)}</b><span>${no}. durak · ${z.n} sorudan %${z.o} doğru</span></span>${IC('ileri')}</button></li>`; }).join('')}</ul></section>` : '';
  return `<section class="km">${geri('#kamp', 'Vize Kampı')}<header class="km-dh"><h1 class="title">${esc(p.ad)}</h1><p class="lead">${tarih(e)}${gecti(e) ? '' : ` · <span data-kalan="${T(e)}" class="tnum">${kalanAd(T(e))}</span>`}</p></header>${cikSekme(e, p, 0)}${p.uyari && !gecti(e) ? `<p class="km-ekn km-uyr" role="note">${mt(p.uyari)}</p>` : ''}
    <div class="km-iki-s ders"><div>${hocaV(e, p)}<ol class="km-yol">${asil(p).map(o => { const n = durakN(e.id, o.id), akt = o === sr; return `<li class="${n === 5 ? 'bitti' : akt ? 'akt' : ''}"><a href="#kamp-${e.id}-${o.id}"><span class="km-dn tnum">${n === 5 ? ik('tik') : o.no}</span><span class="km-dm"><b>${mt(o.ad)}</b><span class="km-da">${mt(o.alt)}</span><span class="km-dalt"><span class="km-bes" aria-label="${n}/5 adım bitti">${[1, 2, 3, 4, 5].map(i => `<i${adimBitti(e.id, o.id, i) ? ' class="on"' : ''}></i>`).join('')}</span><span class="tnum">${o.dk} dk</span>${agirlik(o.agirlik)}${o.uyari ? '<span class="pill warn">Kesin değil</span>' : ''}</span></span>${akt ? `<span class="btn sm pri">${n || (U.d[e.id + '/' + o.id] || {}).wi ? 'Devam' : 'Başla'}</span>` : IC('ileri')}</a></li>`; }).join('')}</ol>${ekV(e, p)}</div>
    <aside><details class="km-str"${p.duraklar.some(o => durakN(e.id, o.id)) ? '' : ' open'}><summary>Bu sınav neye puan verir?${ik('asagi')}</summary><ul>${p.strateji.map(x => `<li>${mt(x)}</li>`).join('')}</ul></details>
      ${zk}${tur}<nav class="km-kapi" aria-label="Sınava hazırlık">${kp(`#kamp-${e.id}-sabah`, 'gunes', 'Sınav sabahı', 'son bakış')}${bkA ? kp(`#kamp-${e.id}-bak`, 'goz', 'Sınavdan önce bak', bkA) : ''}${kp(`#kamp-${e.id}-gece`, 'ay', 'Sınav gecesi', (n => n ? n + ' takıldığın yer' : 'yanlışların toplanır')(geceN(e.id, p)))}${yz ? kp(`#kamp-${e.id}-yazili`, 'kalem', 'Yazılı deneme', yr.length ? 'en iyi ' + Math.max(...yr) : yz + ' deneme') : ''}${kp(`#kamp-${e.id}-kartlar`, 'kart', 'Bütün kartlar', nv ? nv + ' vadesi gelen' : nk + ' kart')}${kp(`#kamp-${e.id}-lugat`, 'lugat', 'Lügat', LG ? lgDers(e.id).length + ' terim' : 'terimler')}${kp(`#kamp-${e.id}-defter`, 'defter', 'Yanlışların', nd ? nd + ' soru' : 'boş')}</nav></aside></div></section>`;
}

/* ---------- sade ders: kısa konu + kısa deste (sade.json) ---------- */
const sdListe = L => `<ul>${L.map(x => `<li>${mt(x)}</li>`).join('')}</ul>`;
function vSade(e, p) {
  const L = asil(p), d = e.id, sr = L.find(o => durakN(d, o.id) < 5), K = p.sade.kapsam, bit = say(o => durakN(d, o.id) === 5, L), kal = L.reduce((s, o) => s + (durakN(d, o.id) === 5 ? 0 : o.dk), 0), nv = vadeliler(d).length, nd = defterKeys(d).length, F = ckF(p), klL = kap(p, p.klasik), klO = say(q => klkP(d, q.id) != null, klL);
  const kp = (href, i, a, x) => `<a href="${href}">${ik(i)}<span><b>${a}</b><span class="tnum">${x}</span></span></a>`, git = (alt, a, x) => `<li><a href="#kamp-${d}-${alt}"><span><b>${a}</b><span>${x}</span></span>${IC('ileri')}</a></li>`;
  const satir = o => { const n = durakN(d, o.id), akt = o === sr; return `<li class="${n === 5 ? 'bitti' : akt ? 'akt' : ''}"><a href="#kamp-${d}-${o.id}"><span class="km-dn tnum">${n === 5 ? ik('tik') : o.no}</span><span class="km-dm"><b>${mt(o.ad)}</b><span class="km-dalt"><span class="km-bes" aria-label="${n}/5 adım bitti">${[1, 2, 3, 4, 5].map(i => `<i${adimBitti(d, o.id, i) ? ' class="on"' : ''}></i>`).join('')}</span><span class="tnum">${o.sade.sayfa.length} kısa konu</span><span class="tnum">${o.dk} dk</span></span></span>${akt ? `<span class="btn sm pri">${n || (U.d[d + '/' + o.id] || {}).wi ? 'Devam' : 'Başla'}</span>` : IC('ileri')}</a></li>`; };
  return `<section class="km km-sade">${geri('#kamp', 'Vize Kampı')}<header class="km-dh"><h1 class="title">${esc(p.ad)}</h1><p class="lead">${tarih(e)}${gecti(e) ? '' : ` · <span data-kalan="${T(e)}" class="tnum">${kalanAd(T(e))}</span>`}</p></header>
    <div class="km-iki-s ders"><div>
      <section class="km-kps" aria-label="Vizenin kapsamı"><div class="var"><h2>${ik('tik')}Vizede var</h2>${sdListe(K.var)}</div><div class="yok"><h2><span aria-hidden="true">✕</span>Vizede yok</h2>${sdListe(K.yok)}</div><p class="small muted">${mt(K.not)}</p></section>
      <p class="km-cil"><span class="pbar" aria-hidden="true"><i style="width:${yuzde(bit / L.length)}%"></i></span><span class="tnum">${bit}/${L.length} durak bitti${kal ? ` · kalan ${kal >= 60 ? Math.floor(kal / 60) + ' sa ' + (kal % 60 ? kal % 60 + ' dk' : '') : kal + ' dk'}` : ''}</span></p>
      ${p.sade.kisim.map((k, i) => `<section class="km-kbl"><header><h2>${esc(k.ad)}</h2><p class="muted small">${esc(k.alt)}</p></header>${i === 0 && arr(p.tez).length ? `<a class="km-tzl" href="#kamp-${d}-tez">${ik('liste')}<span><b>Hocanın ${p.tez.length} tezi tek sayfada</b><span>Ne savunuyor, neden, kime karşı?</span></span>${IC('ileri')}</a>` : ''}<ol class="km-yol">${k.d.map(i2 => satir(L.find(o => o.id === i2))).join('')}</ol></section>`).join('')}</div>
    <aside><nav class="km-kapi" aria-label="Sınava hazırlık">${nv ? `<a href="#kamp-${d}-kartlar">${ik('kart')}<span><b>Tekrar kartları</b><span class="tnum">${nv} vadesi gelen</span></span></a>` : ''}${klL.length ? kp(`#kamp-${d}-klasik`, 'kalem', 'Klasik sorular', `${klO}/${klL.length} yazıldı`) : ''}${kp(`#kamp-${d}-cikmis`, 'liste', esc(p.cikmis.ad), ckL(p).length + ' soru')}${kp(`#kamp-${d}-test`, 'test', 'Testler', 'her şıkkın gerekçesiyle')}${nd ? kp(`#kamp-${d}-defter`, 'defter', 'Yanlışların', nd + ' soru') : ''}${kp(`#kamp-${d}-sabah`, 'gunes', 'Sınav sabahı', 'son bakış')}</nav>
      <details class="km-str km-ekl"><summary>Bu sınavda neye bakılır?${ik('asagi')}</summary>${sdListe(p.strateji)}</details>
      <details class="km-str km-ekl"><summary>İsteğe bağlı: daha fazlası${ik('asagi')}</summary><p class="muted small">Ana yolda yok, silinmedi. Ayrıntılı anlatım her durağın altında.</p><ul class="km-ylist">${F.length ? git('cikmis', 'Farazi olaylar', F.length + ' kurgu olay, sayfanın en altında') : ''}${git('yazili', 'Yazılı denemeler', kap(p, p.deneme).length + ' deneme')}${git('prova', 'Karışık prova', 'bütün duraklardan')}${git('anlat', 'Kapat–anlat', 'kendi cümlelerinle')}${maddeVar(d) ? git('madde', 'Madde ve sayı', 'kısa tur') : ''}${git('kartlar', 'Bütün kartlar', L.reduce((s, o) => s + o.kartlar.length, 0) + ' kart')}${git('bak', 'Sınavdan önce bak', 'sık yapılan eksikler')}${git('gece', 'Sınav gecesi', 'takıldığın yerler')}${git('lugat', 'Lügat', 'terimler')}</ul></details>
      ${(M => M.length ? `<details class="km-str km-ekl"><summary>Kapsam dışı: bu vizede yok${ik('asagi')}</summary><ul class="km-ylist">${M.map(o => git(o.id, mt(o.ad), esc(o.alt))).join('')}</ul></details>` : '')(p.duraklar.filter(o => o.ek))}</aside></div></section>`;
}
const sdBlok = (b, i) => b.t === 'h' ? `<h3 class="km-sdh" data-bi="${i}">${mt(b.x)}</h3>` : blok(b, i);
const tezKutu = (d, t) => `<div class="km-tez" data-bi="tz${t.no}"><span class="km-et">Hocanın tezi · ${t.no}</span><p class="km-tzi">${mt(t.iddia)}</p><dl><dt>Neden?</dt><dd>${mt(t.neden)}</dd>${t.karsi ? `<dt>Kime karşı?</dt><dd>${mt(t.karsi)}</dd>` : ''}<dt>Anahtar</dt><dd>${mt(t.kavram)}</dd></dl></div>`;
/* sade dersin Tekrar adımı: kısa konu sayfaları */
function aKonu(e, p, o, k, u) {
  if (hhMi(o, u)) return aHizli(e, p, o, k, u);
  const d = e.id, S2 = o.sade, kac = s => o.isinma.sorular.some(q => s.b.split(' ').includes(q.b) && (R.o[k + '/' + q.id] || {}).d === 0);
  const tz = n => arr(p.tez).find(t => t.no === n), C = ckL(p).filter(x => x.dk.startsWith(o.id + '/')).map(x => ({ t: turK(x) in TUR_AD ? turK(x) : 'not', ad: x.ad, k: kisaK(x.kaynak), id: x.id })).sort((a, b) => (b.t === 'okul') - (a.t === 'okul'));
  const syf = (s, i) => `<article class="sec km-b km-sd" id="sec-${s.id}"><header><p class="km-bu"><span class="km-sn">${i + 1}</span>${agirlik(s.onem)}${s.onem === 3 ? '<span>Öncelikli</span>' : ''}${kac(s) ? '<span class="pill warn">Isınmada kaçırdın</span>' : ''}</p><h2>${mt(s.ad)}</h2></header><p class="km-oz" data-bi="oz">${mt(s.oz)}</p>
    <div class="sec-body"><div class="km-ned" data-bi="nd"><span class="km-et">Mantığı</span><p>${mt(s.neden)}</p></div>${arr(s.tez).map(tz).map(t => tezKutu(d, t)).join('')}${s.blocks.map(sdBlok).join('')}
    ${arr(s.karistirma).length ? `<div class="km-kr1" data-bi="kr"><span class="km-et">Karıştırma</span>${s.karistirma.length > 1 ? sdListe(s.karistirma) : `<p>${mt(s.karistirma[0])}</p>`}</div>` : ''}
    ${s.kanca ? `<div class="km-ka1" data-bi="ka"><span class="km-et">Kanca</span><p>${mt(s.kanca)}</p></div>` : ''}
    ${arr(s.madde).map((m, j) => `<details class="km-str km-sdm"><summary><span><b>Madde madde: ${esc(m.no)}</b><small>${mt(m.ad)}</small></span>${ik('asagi')}</summary><div class="km-sdmi">${m.blocks.map((b, n) => sdBlok(b, 'm' + j + '_' + n)).join('')}</div></details>`).join('')}</div></article>`;
  return { g: `<div class="km-arac">${hhDug(o, u)}<button class="btn sm" data-act="km-perde" aria-pressed="${!!U.perde}">${ik('perde')}Perde</button>${sesVar ? `<button class="btn sm" data-act="km-dinle" aria-pressed="false">${ik('ses')}Dinle</button>` : ''}<button class="btn sm quiet km-pa" data-act="km-perde-ac"${U.perde ? '' : ' hidden'}>Hepsini aç</button></div>
    <div class="km-metin" data-perde="${U.perde ? 1 : 0}">${o.isinma.kanca.c ? `<div class="km-cvp"><span class="km-et">Merak sorusunun cevabı</span><p>${mt(o.isinma.kanca.c)}</p></div>` : ''}${S2.resim ? `<div class="km-sdr">${sema(o.isinma.resim)}</div>` : ''}${S2.sayfa.map(syf).join('')}</div>${sorKutu(C.some(x => x.t === 'okul') ? 'Okul pratiğinde ve notunda böyle soruldu' : 'Bu konudan böyle sorulabilir', C)}
    <div class="km-sdf"><p class="muted small">Takıldığın yer olursa: uzun anlatım, bütün ısınma, hap ve dene soruları, bu durağın ${o.kartlar.length} kartı.</p><button class="btn sm" data-act="km-sd-tam" data-v="1">Ayrıntılı anlatımı aç</button></div>`, b: '<button class="btn pri" data-act="km-adim-bitir" data-n="2">Okudum, haplara geç</button>', bs: 'gec' };
}
function vTez(e, p) {
  const no = id => p.duraklar.find(x => x.id === id).no;
  return `<section class="km col km-tzs">${geri('#kamp-' + e.id, p.kisa)}<h1 class="title">Hocanın ${p.tez.length} tezi</h1><p class="lead">Makaleler ve Uluslararası Hukukun Şafağı. Önce tezin adını oku, iddiayı kendin söyle, sonra bak.</p>
    <p class="km-sdz"><span class="km-et">Hepsini bağlayan zincir</span>Toplum değil <b>topluluk</b> → üstte <b>egemen yok</b> → sonuç <b>iradeye</b> bağlı → hukuk muhakkak değil <b>muhtemel</b></p>
    <div class="km-arac"><button class="btn sm" data-act="km-perde" aria-pressed="${!!U.perde}">${ik('perde')}Perde</button><button class="btn sm quiet km-pa" data-act="km-perde-ac"${U.perde ? '' : ' hidden'}>Hepsini aç</button><a class="btn sm" href="#kamp-${e.id}-cikmis">${ik('kart')}Soru olarak çöz</a></div>
    <div class="km-metin" data-perde="${U.perde ? 1 : 0}">${p.tez.map(t => `<article class="km-tza" id="tez-${t.no}"><h2><span class="km-sn">${t.no}</span>${mt(t.ad)}</h2><p class="km-tzi">${mt(t.iddia)}</p><dl><dt>Neden?</dt><dd>${mt(t.neden)}</dd>${t.karsi ? `<dt>Kime karşı?</dt><dd>${mt(t.karsi)}</dd>` : ''}<dt>Anahtar</dt><dd>${mt(t.kavram)}</dd><dt>Bağı</dt><dd>${mt(t.bag)}</dd></dl><a class="km-link" href="#kamp-${e.id}-${t.dk}">${no(t.dk)}. durağa git</a></article>`).join('')}</div></section>`;
}

/* ---------- durak ---------- */
function vDurak(e, p, o) {
  const k = e.id + '/' + o.id, u = ui(k), a = u.a, sd = o.sade && !u.tam;
  const E = a === 4 ? aKart(e, p, o, k) : [aIsinma, sd ? aKonu : aTekrar, aHap, aDene][a](e, p, kisaO(o, u), k, u);
  return `<section class="km km-durak a${a}${sd && a === 1 ? ' km-sadd' : ''}">${geri('#kamp-' + e.id, p.kisa || p.ad)}<header class="km-kh1"><h1>${o.no}. ${mt(o.ad)}</h1></header>${o.sade && !sd ? `<p class="km-ekn km-sdn">Ayrıntılı anlatım: isteğe bağlı. <button class="km-link" data-act="km-sd-tam" data-v="0">Kısa konuya dön</button></p>` : ''}${o.ek ? `<p class="km-ekn">${p.sade ? 'Kapsam dışı' : esc(o.ek) + ' konusu'}: bu vizede yok.</p>` : ''}${o.uyari ? `<p class="km-ekn" role="note">${mt(o.uyari)}</p>` : ''}
    <nav class="km-adim" aria-label="Durağın adımları">${ADIM.map((x, i) => `<button data-act="km-adim" data-i="${i}"${i === a ? ' aria-current="step"' : ''} class="${adimBitti(e.id, o.id, i + 1) ? 'ok' : ''}" aria-label="${x[0]}${adimBitti(e.id, o.id, i + 1) ? ', bitti' : ''}"><span class="n">${adimBitti(e.id, o.id, i + 1) ? ik('tik') : i + 1}</span><span class="a">${x[1]}</span></button>`).join('')}</nav>
    ${E.g}${bar(E.b, E.bs)}</section>`;
}
function aIsinma(e, p, o, k, u) {
  const I = o.isinma, n = I.sorular.length, i = Math.min(u.wi, n + 2);
  const cub = `<div class="km-par" role="progressbar" aria-valuemin="0" aria-valuemax="${n + 2}" aria-valuenow="${i}" aria-label="Isınma">${Array.from({ length: n + 2 }, (_, j) => { const s = j > 1 && u.c[I.sorular[j - 2].id]; return `<i class="${j < i ? (s && s.v && !s.ok ? 'y' : 'on') : j === i ? 'akt' : ''}"></i>`; }).join('')}</div>`;
  const gz = i ? '<button class="btn km-onc" data-act="km-w-geri" aria-label="Önceki">' + IC('geri') + '</button>' : '';
  if (i === 0) return { g: `${cub}<div class="km-kanca km-gir"><p class="km-hedef">${mt(o.alt)}</p><h2>${mt(I.kanca.b)}</h2><p class="km-kancax">${mt(I.kanca.x)}</p>${u.kc ? `<div class="km-cvp"><span class="km-et">Cevap</span><p>${mt(I.kanca.c)}</p></div>` : `<p class="muted small">Aklında bir tahmin tut; cevabını tekrarda göreceksin. <button class="km-link" data-act="km-kanca">Şimdi aç</button></p>`}</div>`, b: '<button class="btn pri" data-act="km-w-ileri">Büyük resme bak</button>' };
  if (i === 1) return { g: `${cub}<div class="km-gir"><p class="km-wt">Büyük resim</p>${sema(I.resim)}</div>`, b: gz + '<button class="btn pri" data-act="km-w-ileri">Isınmaya başla</button>' };
  if (i < n + 2) {
    const q = I.sorular[i - 2], key = k + '/' + q.id, E = wV(key, q, durum(key)), st = durum(key);
    return { g: `${cub}<div class="${st.v ? '' : 'km-gir'}">${E.g}</div>`, b: gz + (st.v ? `<button class="btn pri" data-act="km-w-ileri">${i === n + 1 ? 'Sonucu gör' : 'Devam'}</button>` : E.b || `<button class="btn" data-act="km-w-pas" data-k="${key}">Bilmiyorum</button>`) };
  }
  const yn = I.sorular.filter(q => !(u.c[q.id] || {}).ok), T2 = o.sade && !u.tam ? o.sade.sayfa : o.tekrar, su = (b, q) => (b.b ? b.b.split(' ').includes(q.b) : q.b === b.id), bol = T2.filter(b => yn.some(q => su(b, q))), iyi = T2.filter(b => !bol.includes(b) && I.sorular.some(q => su(b, q)));
  return { g: `<div class="km-sonuc km-gir"><p class="km-buyuk tnum">${n - yn.length}<span>/${n}</span></p><h2>${yn.length > n / 2 ? 'Isındın. Şimdi asıl konu.' : 'Güzel başlangıç.'}</h2><p class="muted">Isınma ölçmek için değil, merak uyandırmak için. Kaçırdıkların tekrarda işaretli gelecek.</p></div>
    <div class="km-ikili">${bol.length ? `<section><h3>Tekrarda dikkat et</h3><ul>${bol.map(b => `<li>${ik('goz')}<span>${mt(b.ad)}</span></li>`).join('')}</ul></section>` : ''}${iyi.length ? `<section class="ok"><h3>Bildiklerin</h3><ul>${iyi.map(b => `<li>${ik('tik')}<span>${mt(b.ad)}</span></li>`).join('')}</ul></section>` : ''}</div>`,
    b: '<button class="btn" data-act="km-w-bastan">Yeniden</button><button class="btn pri" data-act="km-adim" data-i="1">Tekrara geç</button>' };
}
const kelime = o => JSON.stringify(o, (k, v) => k === 'svg' ? undefined : v).split(/\s+/).length;
/* bölümün altındaki açılır ayrıntı: ayrıntılı notlardan gelenler ve asıl notun bağlantısı */
/* Böyle soruldu: bölüme bağlı çıkmış ve pratik kartları; kart yoksa o bölümün pratik hap'ları. En çok 3 satır, çıkmış önce */
const SORT = { cikmis: 0, okul: 1, kitap: 2 }, turK = x => x.tur || 'cikmis', kisaK = s => String(s).replace(/ \([^)]*\)/g, '').replace(/^Çıkmış /, '').split(/ · |; /).slice(0, 2).join(' · ');
function soruldu(p, o, b) {
  const K = p.cikmis ? p.cikmis.kartlar.filter(x => x.dk === o.id + '/' + b.id && !x.as && !x.dis && turK(x) in SORT).map(x => ({ t: turK(x), ad: x.ad, k: x.kac > 1 ? x.kac + ' kez' : kisaK(x.kaynak), id: x.id })) : [];
  const H = K.length ? [] : arr(o.hap).filter(h => h.b === b.id && h.tur in SORT).map(h => ({ t: h.tur, ad: h.baslik, k: kisaK(h.kaynak) }));
  return K.concat(H).sort((x, y) => SORT[x.t] - SORT[y.t]);
}
/* Çıkabilir (bizim yazdığımız) olaylar ayrı kutuda: "soruldu" denmez */
const sorulabilir = (p, o, b) => p.cikmis ? p.cikmis.kartlar.filter(x => x.dk === o.id + '/' + b.id && x.tur === 'cikabilir').map(x => ({ t: x.tur, ad: x.ad, k: kisaK(x.kaynak.replace(/^Çıkabilir · /, '')).split(' · ')[0], id: x.id })) : [];
const sorulduV = (p, o, b) => sorKutu('Böyle soruldu', soruldu(p, o, b)) + sorKutu('Böyle sorulabilir', sorulabilir(p, o, b));
function sorKutu(bas, L) {
  if (!L.length) return '';
  const sat = x => { const ic = `<span><b>${TUR_AD[x.t]}</b> ${mt(x.ad)}</span><small>${esc(x.k)}</small>`; return `<li>${x.id ? `<button data-act="km-bs" data-v="${x.id}">${ic}${IC('ileri')}</button>` : `<p>${ic}</p>`}</li>`; };
  return `<div class="km-bs"><span class="km-et">${bas}</span><ul>${L.slice(0, 3).map(sat).join('')}</ul>${L.length > 3 ? `<details><summary>${L.length - 3} soru daha${ik('asagi')}</summary><ul>${L.slice(3).map(sat).join('')}</ul></details>` : ''}</div>`;
}
function ayrintiV(b) {
  const A = arr(b.ayrinti), N = arr(b.notlar); if (!A.length && !N.length) return '';
  const bag = N.length ? `<p class="km-anot"><span class="km-et">Ayrıntılı notun</span>${N.map(x => `<a href="#konu-${esc(x.p)}"><span>${mt(x.ad)}</span></a>`).join('')}</p>` : '';
  if (!A.length) return bag;
  return `<details class="km-ay"${U.ay ? ' open' : ''}><summary>${ik('liste')}<span><b>Ayrıntı</b><small>${Math.max(1, Math.round(kelime(A) / 150))} dk, notunun geri kalanı</small></span>${ik('asagi')}</summary><div class="km-ayi">${A.map((x, i) => blok(x, 'a' + i)).join('')}${bag}</div></details>`;
}
/* Hızlı tekrar (o.hizli, arac/kamp/<ders>/hizli.txt): durağın baştan sona kısa okuması; şemalar duraktan gösterilir (t: 'ref') */
function refAl(p, o, r) {
  if (r === 'resim') return o.isinma.resim;
  if (r.startsWith('p:')) { const k = ((p.cikmis || {}).kartlar || []).find(x => x.id === r.slice(2)); return k && arr(k.gor).find(z => z.t === 'sema'); }
  const m = /^(t:)?(b\d+)\.(\d+)$/.exec(r), b = m && o.tekrar.find(x => x.id === m[2]); return b && b.blocks.filter(x => x.t === (m[1] ? 'tablo' : 'sema'))[+m[3]];
}
const hhMi = (o, u) => !!(o.hizli && u.hh), hhDk = o => Math.max(1, Math.round(kelime(o.hizli.map(s => [s.ad, s.x.map(x => x.t === 'ref' ? 'x '.repeat(25) : x)])) / 170));
const hhDug = (o, u) => o.hizli ? `<button class="btn sm km-hhd" data-act="km-hh" aria-pressed="${hhMi(o, u)}">${ik('simsek')}Hızlı tekrar</button>` : '';
function aHizli(e, p, o, k, u) {
  const liste = (x, c, ad, i) => `<div class="${c}" data-bi="${i}"><span class="km-et">${ad}</span>${x.items.length > 1 ? `<ul>${x.items.map(z => `<li>${mt(z)}</li>`).join('')}</ul>` : `<p>${mt(x.items[0])}</p>`}</div>`;
  const ic = (x, i) => x.t === 'ref' ? (z => z ? blok(z, i) : '')(refAl(p, o, x.r)) : x.t === 'kr' ? liste(x, 'km-kr1', 'Karıştırma', i) : x.t === 'so' ? liste(x, 'km-si1', 'Böyle soruluyor', i) : blok(x, i);
  const sy = s => s.b.split(' '), bol = (s, i) => `<article class="sec km-b km-hh" id="sec-hh${i}"><header><h2><span class="km-sn">${i + 1}</span>${mt(s.ad)}</h2></header><div class="sec-body">${s.x.map(ic).join('')}<p class="km-hhb"><button class="km-link" data-act="km-hh-git" data-k="${k}/${sy(s)[0]}">Ayrıntısını oku</button></p></div></article>`;
  return { g: `<div class="km-arac">${hhDug(o, u)}<button class="btn sm" data-act="km-perde" aria-pressed="${!!U.perde}">${ik('perde')}Perde</button>${sesVar ? `<button class="btn sm" data-act="km-dinle" aria-pressed="false">${ik('ses')}Dinle</button>` : ''}<button class="btn sm quiet km-pa" data-act="km-perde-ac"${U.perde ? '' : ' hidden'}>Hepsini aç</button><span class="muted small tnum">${hhDk(o)} dk okuma</span></div>
    <div class="km-metin km-hhm" data-perde="${U.perde ? 1 : 0}">${o.hizli.map(bol).join('')}</div>`,
    b: '<button class="btn" data-act="km-hh">Tam anlatım</button><button class="btn pri" data-act="km-adim-bitir" data-n="2">Haplara geç</button>', bs: 'gec' };
}
function aTekrar(e, p, o, k, u) {
  if (hhMi(o, u)) return aHizli(e, p, o, k, u);
  const onm = !!u.on, L = o.tekrar.filter(b => !onm || b.onem === 3), kac = id => o.isinma.sorular.some(q => q.b === id && (R.o[k + '/' + q.id] || {}).d === 0);
  const dk = Math.max(2, Math.round(L.reduce((s, b) => s + kelime([b.oz, b.blocks, b.kanun, b.karistirma]), 0) / 150));
  const nav = L.map(b => `<button data-act="jump" data-sec="${esc(b.id)}" data-nav="${esc(b.id)}"><span class="tnum">${o.tekrar.indexOf(b) + 1}</span><span>${mt(b.ad)}</span>${kac(b.id) ? '<i class="km-nk" title="Isınmada kaçırdın"></i>' : ''}</button>`).join('');
  const bol = b => {
    const key = k + '/' + b.id;
    return `<article class="sec km-b" id="sec-${esc(b.id)}"><header><p class="km-bu"><span class="km-sn">${o.tekrar.indexOf(b) + 1}</span>${agirlik(b.onem)}${b.onem === 3 ? '<span>Öncelikli</span>' : ''}${kac(b.id) ? '<span class="pill warn">Isınmada kaçırdın</span>' : ''}</p><h2>${mt(b.ad)}</h2>${b.et === 'tamamlama' ? '<p class="km-tam">Notunda yok, genel bilgi</p>' : ''}</header>
      ${b.hoca ? `<p class="km-hocm">${ik('goz')}<span><b>Hoca bunun üzerinde duruyor:</b> ${mt(b.hoca)}</span></p>` : ''}<p class="km-oz" data-bi="oz">${mt(b.oz)}</p>${sorulduV(p, o, b)}<div class="sec-body">${b.blocks.map(blok).join('')}
      ${arr(b.kanun).length ? `<div class="km-kanun" data-bi="kn"><span class="km-et">Kanun</span><div class="km-mc">${b.kanun.map((m, i) => `<button data-act="km-madde" aria-expanded="false" data-i="${i}">${esc(m.m)}</button>`).join('')}</div>${b.kanun.map(m => `<div class="km-mx" hidden><b>${esc(m.m)} · ${mt(m.b)}</b><p>${mt(m.x)}</p></div>`).join('')}</div>` : ''}
      ${arr(b.karistirma).length ? `<div class="km-kr1" data-bi="kr"><span class="km-et">Karıştırma</span>${b.karistirma.length > 1 ? `<ul>${b.karistirma.map(x => `<li>${mt(x)}</li>`).join('')}</ul>` : `<p>${mt(b.karistirma[0])}</p>`}</div>` : ''}
      ${b.kanca ? `<div class="km-ka1" data-bi="ka"><span class="km-et">Kanca</span><p>${mt(b.kanca)}</p></div>` : ''}
      ${b.sinav ? `<div class="km-si1" data-bi="si"><span class="km-et">Sınavda böyle sorulabilir</span><p>${mt(b.sinav)}</p></div>` : ''}
      ${yoklaV(key, b, durum(key))}
      ${ayrintiV(b)}
      <button class="btn sm km-anb" data-act="km-anlat-tek" data-k="${key}~a">${ik('ses')}Kapat ve anlat</button></div></article>`;
  };
  return { g: `<div class="km-tk"><aside class="km-bl"><div>${nav}</div></aside><div class="km-tm">
      <div class="km-arac">${hhDug(o, u)}<button class="btn sm" data-act="km-perde" aria-pressed="${!!U.perde}">${ik('perde')}Perde</button>${sesVar ? `<button class="btn sm" data-act="km-dinle" aria-pressed="false">${ik('ses')}Dinle</button>` : ''}<button class="btn sm" data-act="km-onemli" aria-pressed="${onm}">${agirlik(3)}Önemliler</button>${L.some(b => arr(b.ayrinti).length) ? `<button class="btn sm" data-act="km-ayr" aria-pressed="${!!U.ay}">${ik('liste')}Ayrıntılar</button>` : ''}<button class="btn sm quiet km-pa" data-act="km-perde-ac"${U.perde ? '' : ' hidden'}>Hepsini aç</button><span class="muted small tnum">${dk} dk okuma</span></div>
      <details class="km-lt"><summary>${ik('liste')}Bölümler (${L.length})${ik('asagi')}</summary>${nav}</details>
      <div class="km-metin" data-perde="${U.perde ? 1 : 0}">${o.isinma.kanca.c && !onm ? `<div class="km-cvp"><span class="km-et">Merak sorusunun cevabı</span><p>${mt(o.isinma.kanca.c)}</p></div>` : ''}${L.map(bol).join('') || '<p class="muted">Bu durakta üç noktalı bölüm yok.</p>'}</div></div></div>`,
    b: `<button class="btn pri" data-act="km-adim-bitir" data-n="2">Okudum, haplara geç</button>`, bs: 'gec' };
}
function sirali(tip, L, i, k, u, son) {   // hap ve dene: tek tek
  const x = L[i], key = k + '/' + x.id, E = oge(key), st = durum(key);
  const nk = `<div class="km-nokta">${L.map((y, j) => { const s = u.c[y.id] || {}; return `<button data-act="km-git" data-t="${tip}" data-i="${j}" class="${s.v ? (s.ok ? 'd' : 'y') : ''}"${j === i ? ' aria-current="true"' : ''} aria-label="${j + 1}. soru">${j + 1}</button>`; }).join('')}</div>`;
  const ileri = i + 1 < L.length ? `<button class="btn pri" data-act="km-git" data-t="${tip}" data-i="${i + 1}">Sonraki</button>` : `<button class="btn pri" data-act="km-git" data-t="${tip}" data-i="${L.length}">${son}</button>`;
  return { g: nk + E.g, b: E.b || ileri };
}
function aHap(e, p, o, k, u) {
  if (u.hi < o.hap.length) return sirali('hi', o.hap, u.hi, k, u, 'Bitir');
  const y = o.hap.filter(h => !(u.c[h.id] || {}).ok);
  return { g: `<div class="km-sonuc km-gir"><p class="km-buyuk tnum">${o.hap.length - y.length}<span>/${o.hap.length}</span></p><h2>Haplar bitti</h2><p class="muted">${y.length ? 'Tekrar bakman gerekenler: ' : 'Hepsini bildin. Şimdi üç kâğıttan doğrusunu seç.'}</p></div>${y.length ? `<ul class="km-ylist">${y.map(h => `<li><button data-act="km-git" data-t="hi" data-i="${o.hap.indexOf(h)}"><span><b>${mt(h.baslik)}</b><span>${esc(h.kaynak)}</span></span>${IC('ileri')}</button></li>`).join('')}</ul>` : ''}`,
    b: '<button class="btn" data-act="km-git" data-t="hi" data-i="0">Başa dön</button><button class="btn pri" data-act="km-adim" data-i="3">Kendini dene</button>' };
}
/* Kendini dene: ayrı turlar. test (şıklı; test sorulan derste önce), olsa (bir olgusu değişen olay), hata (yanlış cümle), uc (üç kâğıt), hap (hap'taki olayı yeniden soranlar, isteğe bağlı: t.hy) */
const DT = { test: ['Test', 'Şıklı soru. Gerekçeleri de oku: şıkkın ne zaman doğru olacağı yazıyor.'], olsa: ['Şöyle olsaydı', 'Olayın bir olgusu değişiyor. Sonuç yine aynı mı?'], hata: ['Hatayı bul', 'Bir öğrencinin cevabı. Yanlış cümleyi yakala.'], uc: ['Üç kâğıt', 'Üç cevap aynı sonuca benzer; tam puanı hangisi alır?'], hap: ['Hap olayları', 'Hap\'taki olayların soruları. İsteğe bağlı, ölçmek için değil pekiştirmek için.'] };
function deneL(d, p, o, k, u) {
  const sd = o.sade && !u.tam, G = { test: [], olsa: [], hata: [], uc: [], hap: [] }, koy = (g, t) => G[g].push({ g, id: t.id, key: k + '/' + t.id, x: t, st: () => u.c[t.id] || {} });
  if (p.dt && !sd) arr(p[p.dt]).forEach(z => z.sorular.forEach(q => { if (q.dk.split('/')[0] === o.id && !q.ek && !q.istege) { const key = `${d}/${p.dt}/${z.id}.${q.id}`; G.test.push({ g: 'test', id: z.id + '.' + q.id, key, x: q, q: 1, st: () => ui(`${d}/${p.dt}`).c[z.id + '.' + q.id] || {} }); } }));
  o.dene.forEach(t => koy(t.tip === 'test' ? 'test' : t.tip === 'hata' ? 'hata' : t.tip === 'degis' ? 'olsa' : t.hy ? 'hap' : 'uc', t));
  if (sd) p.duraklar.find(z => z.id === o.id).dene.forEach(t => { if (!t.tip && !t.hy && G.uc.length < 4 && !G.uc.some(z => z.id === t.id)) koy('uc', t); });   // kısa derste de üç kâğıt turu dolu olsun
  const Y2 = yaL(p, d).filter(z => z.x.dk.split('/')[0] === o.id).sort((a, b) => a.n - b.n).slice(0, sd ? 3 : 6);
  Y2.forEach(z => { const h = z.x.id + '-' + z.n; G.olsa.push({ g: 'olsa', id: h, key: z.k, x: z.z, ya: z, st: () => { const c = (u.ya || {})[h]; return c == null ? {} : { v: 1, ok: c === z.z.e }; } }); });
  return [].concat(...(p.dt ? ['uc', 'test', 'olsa', 'hata', 'hap'] : ['uc', 'olsa', 'hata', 'test', 'hap']).map(g => G[g]));
}
const deneAna = L => L.filter(z => z.g !== 'hap');
/* adım, asıl soruların hepsi ya da en az 15'i çözülünce biter */
const deneBitti = L => { const A = deneAna(L), n = say(z => z.st().v, A); return A.length ? n >= Math.min(A.length, 15) : L.every(z => z.st().v); };
function deneOge(z, u) {
  if (!z.ya) { const E = oge(z.key), st = z.st(); if (z.q && st.v) E.g += `<p class="km-ys ${st.ok ? 'ok' : 'no'}">${ik(st.ok ? 'tik' : 'defter')}${st.ok ? 'Doğru.' : 'Yanlış defterine yazıldı.'} <button class="km-link" data-act="km-bolum" data-k="${Y.ders}/${z.x.dk}">Konusuna dön</button></p>`; return E; }
  const x = z.ya.x, s = (u.ya || {})[z.id];
  return { g: `<div class="km-dene"><div class="km-sol"><p class="km-roz"><span>${mt(x.ad)}</span></p>${olayV(x.olay || x.s)}<details class="km-cne"><summary>Asıl cevap neydi?${ik('asagi')}</summary><ul class="km-chp">${arr(x.hap).map(h => `<li>${mt(h)}</li>`).join('')}</ul></details></div><div class="km-sag">${yaV(x, z.x, z.ya.n, s)}${s == null ? '' : `<p class="km-ys"><button class="km-link" data-act="km-bolum" data-k="${Y.ders}/${x.dk}">Konusuna dön</button></p>`}</div></div>`, b: '' };
}
function aDene(e, p, o, k, u) {
  const L = deneL(e.id, p, o, k, u), i = u.di, dg = g => `<button data-act="km-git" data-t="di" data-i="${L.findIndex(z => z.g === g)}" aria-pressed="${!!(L[i] && L[i].g === g)}"><b>${DT[g][0]}</b><span class="tnum">${say(z => z.g === g && z.st().v, L)}/${say(z => z.g === g, L)}</span></button>`;
  const tur = [...new Set(L.map(z => z.g))], ust = `<nav class="km-dtr" aria-label="Turlar">${tur.map(dg).join('')}</nav>`;
  if (i < L.length) {
    const z = L[i], ilk = L.findIndex(y => y.g === z.g), E = deneOge(z, u), son = i + 1 >= L.length || (L[i + 1].g === 'hap' && z.g !== 'hap');
    const nk = `<div class="km-nokta">${L.map((y, j) => { if (y.g !== z.g) return ''; const s = y.st(); return `<button data-act="km-git" data-t="di" data-i="${j}" class="${s.v ? (s.ok ? 'd' : 'y') : ''}"${j === i ? ' aria-current="true"' : ''} aria-label="${j - ilk + 1}. soru">${j - ilk + 1}</button>`; }).join('')}</div>`;
    const il = son ? `<button class="btn pri" data-act="km-git" data-t="di" data-i="${L.length}">Sonucu gör</button>` : `<button class="btn pri" data-act="km-git" data-t="di" data-i="${i + 1}">${L[i + 1].g !== z.g ? 'Sıradaki tur: ' + DT[L[i + 1].g][0] : 'Sonraki'}</button>`;
    return { g: `${ust}<p class="muted small km-dta">${DT[z.g][1]}</p>${nk}${E.g}`, b: E.b || il };
  }
  const A = deneAna(L), C = L.filter(z => z.st().v), y = C.filter(z => !z.st().ok || z.st().k), d = say(z => z.st().ok, C), ad = z => z.ya ? z.x.d : z.x.s, bd = z => { const b = (z.ya ? z.ya.x.dk : z.q ? z.x.dk : o.id + '/' + z.x.b).split('/')[1], t = o.sade && !u.tam ? o.sade.sayfa.find(q => q.b.split(' ').includes(b)) : o.tekrar.find(q => q.id === b); return [b, t ? t.ad : '']; };
  const kal = tur.filter(g => L.some(z => z.g === g && !z.st().v));
  return { g: `${ust}<div class="km-sonuc km-gir"><p class="km-buyuk tnum">${d}<span>/${C.length}</span></p><h2>${!C.length ? 'Henüz soru çözmedin' : d === C.length ? 'Hatayı görebiliyorsun' : d >= C.length / 2 ? 'Çoğunu yakaladın' : 'Bu durağa bir daha dön'}</h2><p class="muted">${kal.length ? 'Kalan turlar: ' + kal.map(g => DT[g][0]).join(', ') + '. Yukarıdan seçebilirsin.' : y.length ? 'Yanlış ve kararsız kaldıkların; bölümüne dönüp yeniden çöz.' : 'Kartlarla durağı kapat.'}</p></div>${y.length ? `<ul class="km-ylist">${y.map(z => { const [b, t] = bd(z); return `<li><button data-act="km-bolum" data-k="${k}/${b}"><span><b>${mt(ad(z))}</b><span>Bölüm: ${mt(t)}</span></span>${IC('ileri')}</button></li>`; }).join('')}</ul>` : ''}${o.sade && !u.tam ? '' : klkDurak(e, p, o)}`,
    b: `${y.some(z => !z.ya) ? '<button class="btn" data-act="km-yeniden-dene">Yanlışları yeniden çöz</button>' : '<button class="btn" data-act="km-dene-bastan">Yeniden çöz</button>'}<button class="btn pri" data-act="km-adim" data-i="4">Kartlara geç</button>` };
}
function kartSira(k, o) { const d = k.split('/')[0], L = deste0(d, o).map(x => k + '/' + x.id); return L.filter(vadeli).concat(ilkD(d, o).map(x => k + '/' + x.id).filter(x => !(R.o[x] || {}).v)); }
function aKart(e, p, o, k) {
  if (!OT || OT.yer !== k) { const L = kartSira(k, o); if (L.length) otKur(k, '', '', L); else OT = null; }
  const v = OT && otV(); if (v) return v;
  const N = o.ek ? 0 : asil(p)[asil(p).indexOf(o) + 1], bit = durakN(e.id, o.id) === 5, eks = [1, 2, 3, 4, 5].filter(i => !adimBitti(e.id, o.id, i)).map(i => ADIM[i - 1][0]);
  const bas = bit ? 'Durak tamam' : 'Kartlar bitti';
  const s = OT ? otSon(bas, bit ? 'Kartların sınavdan önce uygun günde yeniden gelecek.' : '') : `<div class="km-sonuc"><h2>${bas}</h2><p class="muted">Bu durağın bütün kartlarına baktın. Sıradakiler vadesi gelince günlük plana düşer.</p></div>`;
  const tkN = say(x => x.tk, deste0(e.id, o));
  return { g: `<div class="km-gir">${s}</div>${tkN && !o.ek ? `<p class="km-orta muted">Hap'ta ya da Dene'de gördüğün ${tkN} soru bu turda yoktu; yarın tekrar kartı olarak gelecek.</p>` : ''}${!bit && eks.length ? `<p class="km-orta muted">Durağın bitmesi için kalan: ${eks.join(', ')}</p>` : ''}${klkDurak(e, p, o)}`, b: `<button class="btn" data-act="km-kart-hepsi">Bütün kartlar (${deste0(e.id, o).length})</button><a class="btn pri" href="#kamp-${e.id}${bit && N ? '-' + N.id : ''}">${bit && N ? N.no + '. durağa geç' : 'Derse dön'}</a>` };
}

/* ---------- tur ve defter ---------- */
function vTur() {
  if (!OT || OT.yer !== 'tur') return `<section class="km col">${geri('#kamp', 'Vize Kampı')}<h1 class="title">Karışık tur</h1><p class="lead">Yarım kalan bir tur yok.</p><p class="km-bosluk"><button class="btn pri" data-act="km-bes">5 dakikalık tur başlat</button></p></section>`;
  const v = otV(), g = geri(OT.geri, 'Çık'), h = `<header class="km-kh1"><h1>${esc(OT.ad)}</h1></header>`;
  if (v) return `<section class="km km-durak km-tur">${g}${h}${v.g}${bar(v.b)}</section>`;
  return `<section class="km km-durak km-tur">${g}${otSon('Tur bitti')}${bar(`<button class="btn" data-act="km-bes">Bir tur daha</button><a class="btn pri" href="${OT.geri}">Tamam</a>`)}</section>`;
}
/* dersin turu (#kamp-<ders>-anlat, -madde): yarım kalan tur aynı gün yenileyince sürer */
function ekV(e, p) {
  const L = p.duraklar.filter(o => o.ek); if (!L.length) return '';
  return `<details class="km-str km-ekl"><summary>${esc(L[0].ek)} konuları (vizede yok)${ik('asagi')}</summary><p class="muted small">Hazırladıkların duruyor; günlük plana ve provaya girmez.</p><ul class="km-ylist">${L.map(o => `<li><a href="#kamp-${e.id}-${o.id}"><span><b>${o.no}. ${mt(o.ad)}</b></span>${IC('ileri')}</a></li>`).join('')}</ul></details>`;
}
function vDersTur(e, p) {
  const an = Y.alt === 'anlat', yer = e.id + '/' + Y.alt, u = ui(yer), don = '#kamp-' + e.id, ad = an ? 'Kapat–anlat' : 'Madde ve sayı';
  if (!OT || OT.yer !== yer) {
    const o = u.ot;
    if (o && o.i < o.q.length && (o.i || o.st[0]) && gunBas(o.t) === gunBas(Date.now()) && o.q.every(bul)) OT = o;
    else { const L = an ? anlatTur(e.id) : maddeVar(e.id) ? maddeTur(e.id) : []; if (!L.length) return `<section class="km col">${geri(don, p.kisa)}<h1 class="title">${ad}</h1><p class="lead">Bu derste bu tur için yeterli veri yok.</p></section>`; otKur(yer, ad, don, L); OT.t = Date.now(); u.ot = OT; }
  }
  const v = otV(), g = geri(don, p.kisa);
  if (v) return `<section class="km km-durak km-tur">${g}<header class="km-kh1"><h1>${ad}</h1></header>${v.g}${bar(v.b)}</section>`;
  const y = Object.keys(OT.son).filter(k => !OT.son[k]).map(bul).filter(B => B && B.b);
  return `<section class="km km-durak km-tur">${g}${otSon('Tur bitti', an ? (y.length ? 'Aşağıdaki bölümlere bir daha bak; yarın yeniden gelecekler.' : 'Hepsini anlattın. Sınavdan önce uygun günde yeniden gelecekler.') : '')}${y.length ? `<ul class="km-ylist">${y.map(B => `<li><button data-act="km-bolum" data-k="${B.d}/${B.b}"><span><b>${mt(an ? B.x.ad : B.it.m + ' · ' + B.it.ad)}</b><span>${an ? `%${(R.o[`${B.d}/${B.b}~a`] || {}).p || 0} anlattın` : 'Bölümüne dön'}</span></span>${IC('ileri')}</button></li>`).join('')}</ul>` : ''}${bar(`<button class="btn" data-act="km-tur-yeni">Bir tur daha</button><a class="btn pri" href="${don}">Tamam</a>`)}</section>`;
}
function besTur() {
  const v = vadeliler(), df = defterKeys().filter(k => { const e = dersE(k.split('/')[0]); return e && !gecti(e) && !v.includes(k); }), L = [];
  shuffle(df, Date.now()); while (L.length < 8 && (v.length || df.length)) { if (v.length) L.push(v.shift()); if (df.length && L.length < 8) L.push(df.shift()); }
  if (L.length >= 8) { turBasla('5 dakikalık tur', '#kamp', L); return; }
  /* yetmiyorsa: üstünde çalışılan ya da sıradaki durağın ısınma ve yokla soruları */
  const el = D.dersler.filter(e => e.hazir && !gecti(e)), bas = el.filter(e => e.duraklar.some(k => durakN(e.id, k.id))), sec = (bas.length ? bas : el).slice(0, 2);
  Promise.all(sec.map(e => paket(e.id))).then(() => {
    const H = [];
    sec.forEach(e => { const p = P[e.id]; if (!p) return; let ds = asil(p).filter(o => durakN(e.id, o.id)); if (!ds.length) ds = asil(p).slice(0, 1); ds.forEach(o => o.isinma.sorular.map(q => q.id).concat(o.tekrar.filter(b => adimBitti(e.id, o.id, 2)).map(b => b.id)).forEach(i => H.push(`${e.id}/${o.id}/${i}`))); });
    shuffle(H, Date.now()); for (const x of H) { if (L.length >= 8) break; if (!L.includes(x)) L.push(x); }
    turBasla('5 dakikalık tur', '#kamp', L);
  });
}
const ogeAd = B => B.tip === 'a' ? B.x.ad : B.tip === 'm' ? (B.it.m ? B.it.m + ' · ' + B.it.ad : B.it.x) : B.tip === 'b' ? B.x.yokla.q : B.tip === 'h' ? B.x.baslik : B.tip === 'k' ? B.x.on : B.dk === 'sinav' ? snvAd(B.x) : B.x.s;
/* listede soruyu tanıtan satır: olay varsa ilk cümlesi (kökü çoğunda "Hangisi doğrudur?") */
const snvAd = q => q.olay ? cumleler(q.olay)[0] : q.s;
function vDefter() {
  const ds = Y.ders || DF.ders, hep = defterKeys(), dl = D.dersler.filter(e => hep.some(k => k.startsWith(e.id + '/')));
  const L = hep.filter(k => !ds || k.startsWith(ds + '/')), eks = [...new Set(L.map(k => k.split('/')[0]))].filter(d => !P[d] && !pHata[d]);
  eks.forEach(paket);
  const gr = {}; L.forEach(k => { const B = bul(k); if (B) (gr[B.d + '/' + B.dk] || (gr[B.d + '/' + B.dk] = [])).push([k, B]); });
  const ad = g => { const [d, dk] = g.split('/'), o = P[d].duraklar.find(x => x.id === dk); return `${esc(kisa(d))} · ${o ? o.no + '. ' + mt(o.ad) : dk === 'madde' ? 'Madde ve sayı' : dk === 'sinav' ? 'Sınav testleri' : 'Test denemesi'}`; };
  return `<section class="km col">${Y.ders ? geri('#kamp-' + Y.ders, kisa(Y.ders)) : geri('#kamp', 'Vize Kampı')}<h1 class="title">Yanlış defterim</h1><p class="lead">${L.length ? 'Yanlış yaptıkların ve kararsız kaldıkların. Bir soruyu iki kez üst üste bilirsen defterden çıkar.' : 'Defter boş. Isınmada, haplarda, denemelerde, turlarda ve kartlarda kaçırdıkların burada birikir.'}</p>
    ${!Y.ders && dl.length > 1 ? `<div class="chips km-bosluk" role="group" aria-label="Derse göre süz">${[['', 'Hepsi']].concat(dl.map(e => [e.id, kisa(e.id)])).map(([v, a]) => `<button class="chip${DF.ders === v ? ' on' : ''}" data-act="km-df" data-v="${v}" aria-pressed="${DF.ders === v}">${esc(a)}</button>`).join('')}</div>` : ''}
    ${L.length ? `<p class="km-bosluk"><button class="btn pri" data-act="km-defter-coz" data-d="${esc(ds)}">${L.length > 15 ? 'İlk 15 tanesini çöz' : L.length + ' soruyu çöz'}</button></p>` : ''}${eks.length ? '<p class="muted" role="status">Sorular yükleniyor…</p>' : ''}
    ${Object.keys(gr).sort((a, b) => a.localeCompare(b, 'tr', { numeric: true })).map(g => `<section class="km-dfg"><h2>${ad(g)}</h2><ul class="km-ylist">${gr[g].map(([k, B]) => `<li><button data-act="km-tek" data-k="${k}"><span><span class="km-tipi">${TIP_AD[B.tip]}${R.o[k].s ? ' · bir doğru daha' : ''}</span><b>${mt(ogeAd(B).replace(/_{3,}/, '…'))}</b></span>${IC('ileri')}</button></li>`).join('')}</ul></section>`).join('')}</section>`;
}
/* kişi ve makam kartları: ön yüzü bu kalıplardan biriyle başlar (THT); en az 10 tane varsa ayrı satır açılır */
const kimK = k => /^(Kim kimdir|Makamı anlat|Bu iş kime gider|Kim yargılar|Eser–yazar)/.test(k.on);
function vKartlar(e, p) {
  const hep = asil(p).flatMap(o => o.kartlar.map(k => [`${e.id}/${o.id}/${k.id}`, k])), v = vadeliler(e.id), z = hep.filter(([k]) => (R.o[k] || {}).g < 3), yn = hep.filter(([k]) => !(R.o[k] || {}).v), ok = hep.filter(([, k]) => k.tur === 'okul' || k.tur === 'cikmis'), isk = hep.filter(([, k]) => k.tur === 'iskelet'), km = hep.filter(([, k]) => kimK(k));
  const s = (id, a, x, n) => `<li><button data-act="km-deste" data-v="${id}"${n ? '' : ' disabled'}><span><b>${a}</b><span>${x}</span></span><span class="tnum km-des">${n}</span></button></li>`;
  return `<section class="km col">${geri('#kamp-' + e.id, p.kisa)}<h1 class="title">Bütün kartlar</h1><p class="lead">${hep.length} kart. Oturumlar en çok 25 kart; vadesi gelenler önce.</p><ul class="km-ylist km-bosluk">${p.sade ? (n => s('ana', 'Ana kartlar', 'Konuların kısa destesi; önce bunlar', n))(asil(p).reduce((t, o) => t + sadeKart(o).length, 0)) : ''}${isk.length ? s('isk', 'Dersin iskeleti', 'Yalnız şema kartları, konu sırasıyla', isk.length) : ''}${km.length > 9 ? s('kim', 'Kim kimdir?', 'Kişi, makam ve eser kartları', km.length) : ''}${s('vade', 'Vadesi gelenler', 'Bugün tekrar edilecekler', v.length)}${s('zor', 'Zorlandıkların', 'Son notu “Bilemedim” ya da “Zor” olanlar', z.length)}${s('sinav', 'Okul pratiği ve çıkmışlar', 'Sınava en yakın sorular', ok.length)}${s('yeni', 'Hiç bakmadıkların', 'Durakta henüz gelmeyenler', yn.length)}${s('hep', 'Hepsi, karışık', 'Bütün duraklardan', hep.length)}</ul></section>`;
}
function deste(v) {
  const e = dersE(Y.ders), p = P[Y.ders], hep = asil(p).flatMap(o => o.kartlar.map(k => [`${e.id}/${o.id}/${k.id}`, k])), r = k => R.o[k] || {};
  let L = v === 'ana' ? asil(p).flatMap(o => sadeKart(o).map(x => `${e.id}/${o.id}/${x.id}`)) : v === 'vade' ? vadeliler(e.id) : hep.filter(([k, x]) => v === 'zor' ? r(k).g < 3 : v === 'isk' ? x.tur === 'iskelet' : v === 'sinav' ? x.tur === 'okul' || x.tur === 'cikmis' : v === 'kim' ? kimK(x) : v === 'yeni' ? !r(k).v : true).map(x => x[0]);
  if (v === 'isk') L = L.filter(k => !r(k).v).concat(L.filter(k => r(k).v));   // konu sırası korunur, görülmeyen önce
  else if (v !== 'vade') { shuffle(L, Date.now()); L.sort((a, b) => (vadeli(b) ? 1 : 0) - (vadeli(a) ? 1 : 0) || gunBas(r(a).t || 0) - gunBas(r(b).t || 0)); }   // en uzun süredir görülmeyen önce
  turBasla(p.kisa + ' kartları', `#kamp-${e.id}-kartlar`, L.slice(0, 25));
}

/* ---------- sınav sabahı ---------- */
function vSabah(e, p) {
  const s = p.sabah, bol = (id, ad, h) => h ? `<section class="km-sb" id="ksb-${id}"><h2>${ad}</h2>${h}</section>` : '';
  return `<section class="km km-sabah">${geri('#kamp-' + e.id, p.kisa)}<header class="km-dh"><h1 class="title">Sınav sabahı</h1><p class="lead">${esc(p.ad)} · ${tarih(e)}. Yeni konu yok; yalnız son bakış.</p></header>
    <div class="km-arac"><button class="btn sm" data-act="km-perde" aria-pressed="${!!U.perde}">${ik('perde')}Perde</button>${sesVar ? `<button class="btn sm" data-act="km-dinle" aria-pressed="false">${ik('ses')}Dinle</button>` : ''}<button class="btn sm" data-act="km-yazdir">${ik('yazdir')}Yazdır</button><button class="btn sm quiet km-pa" data-act="km-perde-ac"${U.perde ? '' : ' hidden'}>Hepsini aç</button></div>
    <div class="km-metin" data-perde="${U.perde ? 1 : 0}">
    ${bol('hoca', 'Hocanın durduğu maddeler', p.hoca ? hocaL(e, p) : '')}
    ${bol('sira', 'Olay çözme sırası', arr(s.sira).length ? `<ol class="km-sira">${s.sira.map((x, i) => `<li><span class="km-sn">${i + 1}</span><span>${mt(x)}</span></li>`).join('')}</ol>` : '')}
    ${bol('say', 'Sayılar', arr(s.sayilar).length ? `<ul class="km-sayi">${s.sayilar.map(x => `<li><strong class="tnum${String(x.n).length > 9 ? ' uz' : ''}">${esc(x.n)}</strong><span>${mt(x.x)}</span></li>`).join('')}</ul>` : '')}
    ${bol('mad', 'Numarasını yazacağın maddeler', arr(s.maddeler).length ? `<ul class="km-mad">${s.maddeler.map(x => `<li><strong>${esc(x.m)}</strong><span>${mt(x.x)}</span></li>`).join('')}</ul>` : '')}
    ${bol('kar', 'Karıştırma', arr(s.karistirma).length ? `<ul class="km-kar">${s.karistirma.map(x => `<li>${mt(x)}</li>`).join('')}</ul>` : '')}
    ${bol('kan', 'Kancalar', arr(s.kancalar).length ? `<ul class="km-kan">${s.kancalar.map(x => `<li>${mt(x)}</li>`).join('')}</ul>` : '')}${s.ek ? ekKutu(p, 'notlar', `<ul class="km-kar">${[].concat(arr(s.ek.sayilar).map(x => `**${x.n}**: ${x.x}`), arr(s.ek.maddeler).map(x => `**${x.m}**: ${x.x}`), arr(s.ek.karistirma), arr(s.ek.kancalar), arr(s.ek.sira)).map(x => `<li>${mt(x)}</li>`).join('')}</ul>`) : ''}${s.fazla ? `<details class="km-str km-ekl"><summary>İsteğe bağlı: kalan sayılar, maddeler ve ayrımlar${ik('asagi')}</summary><ul class="km-kar">${[].concat(arr(s.fazla.sayilar).map(x => `**${x.n}**: ${x.x}`), arr(s.fazla.maddeler).map(x => `**${x.m}**: ${x.x}`), arr(s.fazla.karistirma), arr(s.fazla.kancalar)).map(x => `<li>${mt(x)}</li>`).join('')}</ul></details>` : ''}</div>
    ${bar(`<button class="btn pri" data-act="km-sabah-ok">Okudum, hazırım</button>`, 'gec')}</section>`;
}

/* ---------- yazılı deneme ---------- */
const sureV = u => `<span class="km-sure tnum" data-sure="${u.bit}">${mmss(Math.max(0, u.bit - Date.now()))}</span>`;
/* Klasik soru bankası (genel.json › klasik): tek soru ya da 5 soruluk sınav; kayıt "<ders>/klasik/<id>" (p: 0–100), son sınav "~" */
const klkKey = (d, id) => `${d}/klasik/${id}`, klkP = (d, id) => (R.o[klkKey(d, id)] || {}).p;
const klkPuan = (d, id) => { const v = klkP(d, id); return v == null ? '' : `${Math.round(v / 5)}/20`; };
/* sıradaki: başlanan durağın yazılmamış sorusu (çıkmış önce), sonra en düşük puanlı ve en eski */
function klkSira(p, d) {
  return kap(p, p.klasik).map((q, i) => { const r = R.o[klkKey(d, q.id)]; return { q, v: r ? 1 : 0, b: durakN(d, q.dk.split('/')[0]) ? 0 : 1, g: q.g ? 0 : 1, p: r ? r.p : 0, t: r ? r.t : 0, i }; })
    .sort((a, b) => a.v - b.v || (a.v ? (a.p >= 70) - (b.p >= 70) || a.t - b.t : a.b - b.b || a.g - b.g || a.i - b.i)).map(x => x.q);
}
/* gerçek sınav gibi 5 soru: ayrı duraklardan, kalıplar olabildiğince farklı, yazılmamış ve zayıf olan öne */
function klkSinav(p, d) {
  const L = kap(p, p.klasik).map(q => { const v = klkP(d, q.id); return { q, w: Math.random() + (v == null ? .6 : v < 70 ? .4 : 0) }; }).sort((a, b) => b.w - a.w).map(x => x.q), S3 = [], dk = q => q.dk.split('/')[0];
  for (const sert of [2, 1, 0]) for (const q of L) if (S3.length < 5 && !S3.includes(q) && (!sert || !S3.some(z => dk(z) === dk(q))) && (sert < 2 || S3.filter(z => z.k === q.k).length < 1)) S3.push(q);
  return S3.sort((a, b) => dk(a).localeCompare(dk(b))).map(q => q.id);
}
const klkSatir = (d, q) => { const v = klkPuan(d, q.id); return `<li><button data-act="km-k-sor" data-v="${q.id}"><span><b>${mt(q.s)}</b>${q.g ? `<span>${esc(q.kaynak)}</span>` : ''}</span>${v ? `<span class="tnum km-do ${klkP(d, q.id) >= 70 ? 'ok' : 'no'}">${v}</span>` : IC('ileri')}</button></li>`; };
const klkDurak = (e, p, o) => { const L = arr(p.klasik).filter(q => q.dk.startsWith(o.id + '/')); return L.length ? `<section class="km-klk"><h2>Bu durağın klasik soruları</h2><p class="muted small">Sınav böyle soruyor. Birini seç, iskeletini kur, yaz.</p><ul class="km-ylist">${L.map(q => klkSatir(e.id, q)).join('')}</ul></section>` : ''; };
function vKlasik(e, p, g0) {
  const L = kap(p, p.klasik), n = say(q => klkP(e.id, q.id) != null, L), s = klkSira(p, e.id)[0], son = klkP(e.id, '~'), ni = say(q => !!R.o[iskKey(e.id, q.id)], L);
  if (!L.length) return `<section class="km col">${g0}<h1 class="title">Klasik sorular</h1><p class="lead">Bu derste klasik soru bankası yok.</p></section>`;
  return `<section class="km col km-klasik">${g0}<h1 class="title">Klasik sorular</h1>${cikSekme(e, p, 1)}<p class="lead">Önce iskeletini kur, sonra gerçekten yaz. Ardından tam cevapla karşılaştırıp puanını ver.</p>
    <p class="muted small tnum">${n}/${L.length} soru yazıldı${son != null ? ` · son sınavın ${son} puan` : ''}</p>
    <div class="km-klb"><button class="btn pri" data-act="km-k-sor" data-v="${s.id}">Sıradaki soru · 15 dk</button><button class="btn" data-act="km-k-sinav">Sınav gibi: 5 soru · 75 dk</button></div>
    <button class="km-iskb" data-act="km-i-sor" data-d="${e.id}"><span><b>İskelet antrenmanı · 5 dk</b><span>Tam yazmadan, yalnız cevabın başlıklarını kur. ${ni ? ni + '/' + L.length + ' soru yapıldı' : 'Olay sorularıyla başlar'}</span></span>${IC('ileri')}</button>
    ${arr(p.kaliplar).length ? `<details class="km-str"><summary>${arr(p.kaliplar).length} soru kalıbı ve iskeleti${ik('asagi')}</summary><div class="km-klp">${p.kaliplar.map(x => `<div><h3>${esc(x.ad)}</h3><p class="muted small">Sınavda: ${esc(x.or)}</p><ol>${x.isk.map(z => `<li>${mt(z)}</li>`).join('')}</ol></div>`).join('')}</div></details>` : ''}
    ${p.duraklar.map(o => { const M = L.filter(q => q.dk.startsWith(o.id + '/')); return M.length ? `<h2 class="km-ah">${o.no}. ${mt(o.ad)}</h2><ul class="km-ylist">${M.map(q => klkSatir(e.id, q)).join('')}</ul>` : ''; }).join('')}${(M => ekKutu(p, M.length + ' klasik soru', M.length && `<ul class="km-ylist">${M.map(q => klkSatir(e.id, q)).join('')}</ul>`))(kapD(p, p.klasik))}</section>`;
}
/* Çıkmışlar (cikmis.json): konu sırasıyla kart; arkada tam puan listesi. Söylenmeyen adım kayda geçer, sonraki turda işaretli gelir */
/* katman (cikmis.katman: Anayasa): çalışma listesi yalnız temel kartlar; bz = temel kartın kimliği (benzer soru, onun altında kapalı); okul pratikleri kendi bölümünde.
   ayr = [{b, x, k}]: benzer kartta olup temelde olmayan puan öğeleri, temel kartın arkasında ayrı kutu. */
const katT = (p, x) => !p.cikmis.katman || (!x.bz && x.tur !== 'okul'), ckT = p => ckL(p).filter(x => katT(p, x)), opNo = x => (/Okul Pratiği ([IVX]+)/.exec(x.kaynak) || [])[1] || '', opL = p => [...new Set(ckL(p).filter(x => x.tur === 'okul').map(opNo))].filter(Boolean).sort((a, b) => ROMA.indexOf(a) - ROMA.indexOf(b));
const ROMA = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const cikKey = (d, id) => `${d}/cikmis/${id}`, cikR = (d, id) => R.o[cikKey(d, id)], cikEk = (d, id) => String((cikR(d, id) || {}).e || '').split(',').filter(Boolean).map(Number);
/* ikinci sekme: kart destesi varsa o; test beklenen derste testler; yoksa klasik sorular */
const sekmeT = (e, p) => p.cikmis ? ['cikmis', p.cikmis.ad || 'Çıkmışlar', ckT(p).length] : p.sekme === 'test' ? ['test', 'Testler', arr(p.test).length] : arr(p.klasik).length ? ['klasik', 'Klasik sorular', p.klasik.length] : null;
const cikSekme = (e, p, i) => {   // sınav testleri olan derste üçüncü sekme
  const L = [sekmeT(e, p), arr(p.sinav).length && ['sinav', 'Sınav testleri', p.sinav.length]].filter(Boolean); if (!L.length || i && !L.some(t => t[0] === Y.alt)) return '';
  return `<nav class="km-sek${L.length > 1 ? ' uc' : ''}" aria-label="${esc(p.kisa)} bölümleri"><a href="#kamp-${e.id}"${i ? '' : ' aria-current="page"'}>Konular</a>${L.map(t => `<a href="#kamp-${e.id}-${t[0]}"${i && t[0] === Y.alt ? ' aria-current="page"' : ''}>${esc(t[1])} <span class="tnum">${t[2]}</span></a>`).join('')}</nav>`;
};
const cikEt = x => x.dis ? 'Bu yıl işlenmedi' : x.as ? 'Aşama kartı' : x.kac > 1 ? `${x.kac} sınavda çıktı` : x.tur ? TUR_AD[x.tur] : 'Çıkmış';
const cikDeste = (e, p, v) => {
  const L = ckL(p), r = x => cikR(e.id, x.id), id = x => x.id;
  if (v === 'eksik') return L.filter(x => r(x) && r(x).p < 100).sort((a, b) => r(a).t - r(b).t).map(id);
  if (v === 'cok') return p.cikmis.katman ? [] : L.filter(x => x.kac >= 4).map(id);
  if (v === 'asama') return L.filter(x => x.as).map(id);
  if (v === 'okul') return p.cikmis.ad === 'Pratikler' ? [] : L.filter(x => x.tur === 'okul').map(id);
  if (v === 'cikabilir') return ckF(p).map(id);
  if (v === 'yeni') return ckT(p).filter(x => !r(x)).map(id);
  if (/^op-/.test(v)) return L.filter(x => x.tur === 'okul' && opNo(x) === v.slice(3)).map(id);
  if (/^yil\d$/.test(v)) return (arr(p.cikmis.yil)[+v[3]] || { k: [] }).k;   // geçen yılın sınavı, soru sırasıyla
  return p.cikmis.kartlar.filter(x => x.ko === v && !x.dis && katT(p, x) && !(x.tur === 'cikabilir' && !ekDk(p, x.dk))).map(id);
};
function vCikmis(e, p) {
  const u = ui(e.id + '/cikmis'), C = p.cikmis, d = e.id;
  if (arr(u.q).length) return vCikKart(e, p, u);
  const A = ckT(p), F = ckF(p), tam = say(x => (cikR(d, x.id) || {}).p === 100, A), top = A.length, N = v => cikDeste(e, p, v).length, yn = N('yeni'), ek = N('eksik');
  const satir = x => { const r = cikR(d, x.id), n = x.adim.length; return `<li><button data-act="km-c-ac" data-v="${x.id}"><span><b>${mt(x.ad)}</b><span>${x.dis || x.as || !x.tur || x.kac > 1 ? cikEt(x) : esc(x.kaynak)}${x.puan ? ` · ${x.puan} puan` : ''} · ${n} adım</span></span>${r ? r.p === 100 ? `<span class="km-ct" aria-label="Tam puan">${ik('tik')}</span>` : `<span class="tnum km-do no">${n - cikEk(d, x.id).length}/${n}</span>` : IC('ileri')}</button></li>`; };
  const sec = (v, a, n) => n ? `<button class="btn" data-act="km-c-tur" data-v="${v}">${a} <span class="tnum">${n}</span></button>` : '';
  return `<section class="km col km-cikmis">${geri('#kamp', 'Vize Kampı')}<h1 class="title">${esc(p.ad)}</h1>${cikSekme(e, p, 1)}
    <p class="lead">${esc(C.alt || 'Olaylar ve sınav soruları, ilk konudan son konuya.')} Önce cevabı say. “Hap cevap” soruyu bir bakışta özetler, “Kartı çevir” bütün adımları sırayla açar.</p>
    <p class="km-cil"><span class="pbar" aria-hidden="true"><i style="width:${yuzde(tam / top)}%"></i></span><span class="tnum">${tam}/${top} kart tam puan</span></p>
    <div class="km-klb">${yn ? `<button class="btn pri" data-act="km-c-tur" data-v="yeni">${yn === top ? 'Baştan başla' : 'Kaldığın yerden sürdür'}</button>` : ''}${ek ? `<button class="btn${yn ? '' : ' pri'}" data-act="km-c-tur" data-v="eksik">Eksik kaldıklarım <span class="tnum">${ek}</span></button>` : ''}${arr(C.yil).map((z, i) => sec('yil' + i, z.ad, z.k.length)).join('')}${sec('okul', 'Okul pratikleri', N('okul'))}${p.sade ? '' : sec('cikabilir', 'Çıkabilir olaylar', N('cikabilir'))}${sec('cok', 'En çok çıkanlar', N('cok'))}${sec('asama', 'Aşama kartları', N('asama'))}</div>${arr(C.yil).map(z => `<p class="muted small">${esc(z.ad)}: ${esc(z.alt)}</p>`).join('')}${(o => o.length && !p.sade ? `<nav class="km-ikit" aria-label="Olay turları">${o.map(([a, i, b, c]) => `<a href="#kamp-${d}-${a}">${ik(i)}<span><b>${b}</b><span>${c}</span></span></a>`).join('')}</nav>` : '')([neL(p).length && ['ne', 'goz', 'Bu olay ne soruyor?', 'Olaydan konuyu bul'], yaL(p, d).length && ['olsa', 'ayir', 'Şöyle olsaydı?', 'Tek olgu değişir']].filter(Boolean))}
    ${C.katman ? vKatman(p, u, satir, A, x => (cikR(d, x.id) || {}).p === 100) : kap(p, C.konular).filter(k => !p.sade || A.some(x => x.ko === k.id)).map((k, i) => { const L = (p.sade ? A : C.kartlar.filter(x => x.tur !== 'cikabilir')).filter(x => x.ko === k.id); return L.length ? `<section class="km-cko"><header><h2>${i + 1}. ${esc(k.ad)}</h2><button class="btn sm" data-act="km-c-tur" data-v="${k.id}" aria-label="${esc(k.ad)}: konuyu çalış">Konuyu çalış</button></header><ul class="km-ylist">${L.map(satir).join('')}</ul></section>` : ''; }).join('')}${F.length ? `<details class="km-str km-ekl"><summary>${p.sade ? `İsteğe bağlı: ${F.length} farazi olay` : `Çıkabilir olaylar: ${F.length} kurgu olay`}${ik('asagi')}</summary><p class="muted small">Bizim yazdığımız kurgu olaylar, çıkmış soru değil. Konuları bitirdikten sonra istersen çöz; sayılara girmez.</p><p><button class="btn sm" data-act="km-c-tur" data-v="cikabilir">Sırayla çöz</button></p><ul class="km-ylist">${F.map(satir).join('')}</ul></details>` : ''}${(M => ekKutu(p, M.length + ' kart', M.length && `<p class="muted small">Hazırladıkların duruyor; turlara ve sayılara girmez.</p><ul class="km-ylist">${M.map(satir).join('')}</ul>`))(kapD(p, C.kartlar))}</section>`;
}
function vKatman(p, u, satir, A, tam) {
  const kutu = (v, ad, alt, L, ic) => `<details class="km-str km-ekl km-kat"${u.ak === v ? ' open' : ''}><summary><span><b>${ad}</b><span class="tnum">${alt}</span></span>${ik('asagi')}</summary><p><button class="btn sm" data-act="km-c-tur" data-v="${v}">Sırayla çöz</button></p><ul class="km-ylist">${ic}</ul></details>`, say1 = L => `${L.length} kart${say(tam, L) ? ` · ${say(tam, L)} tam puan` : ''}`;
  const aile = x => { const B = p.cikmis.kartlar.filter(z => z.bz === x.id); return B.length ? satir(x).replace(/<\/li>$/, '') + `<details class="km-bnz"${u.ab === x.id ? ' open' : ''}><summary>Benzer ${B.length} soru${ik('asagi')}</summary><ul class="km-ylist">${B.map(satir).join('')}</ul></details></li>` : satir(x); };
  return `<h2 class="km-kath">Önce bunlar</h2><div class="km-cko km-katl">${p.cikmis.konular.map((k, i) => { const L = A.filter(x => x.ko === k.id); return L.length ? kutu(k.id, `${i + 1}. ${esc(k.ad)}`, say1(L), L, L.map(aile).join('')) : ''; }).join('')}</div>
    <h2 class="km-kath">Okul pratikleri</h2><div class="km-cko km-katl">${opL(p).map(n => { const L = ckL(p).filter(x => x.tur === 'okul' && opNo(x) === n); return kutu('op-' + n, `${n}. ${esc((p.cikmis.op || {})[n] || 'Okul pratiği')}`, say1(L), L, L.map(satir).join('')); }).join('')}</div>`;
}
function vCikKart(e, p, u) {
  const d = e.id, C = p.cikmis, g0 = u.don ? `<a class="back" href="${u.don.h || `#kamp-${d}-${u.don.split('/')[1]}`}" data-act="km-c-don">${IC('geri')}${u.don.h ? 'Kaldığın yere dön' : 'Konuya dön'}</a>` : `<a class="back" href="#kamp-${d}-cikmis" data-act="km-c-cik">${IC('geri')}${esc(C.ad || 'Çıkmışlar')}</a>`, x = C.kartlar.find(z => z.id === u.q[u.i]);
  if (!x) {
    const S2 = Object.values(u.son || {}), t = say(v => v === 100, S2), ek = cikDeste(e, p, 'eksik').length;
    return `<section class="km col">${g0}<div class="km-sonuc"><p class="km-buyuk tnum">${t}<span>/${S2.length}</span></p><h2>kart tam puan</h2><p class="muted">${S2.length > t ? 'Ötekilerde söylemediğin adımlar işaretlendi. “Eksik kaldıklarım” onları yeniden getirir.' : 'Hiçbir adımı atlamadın.'}</p></div>${bar(`${ek ? '<button class="btn" data-act="km-c-tur" data-v="eksik">Eksikleri çalış</button>' : ''}<button class="btn pri" data-act="km-c-${u.don && u.don.h ? 'don">Kaldığın yere dön' : 'cik">Listeye dön'}</button>`)}</section>`;
  }
  const n = x.adim.length, ko = C.konular.find(k => k.id === x.ko), I = u.c || {}, v = x.adim.filter((_, i) => I[i]).length, ek = cikEk(d, x.id);
  const ust = `<div class="km-ilr"><span class="tnum">${u.i + 1}/${u.q.length}</span><span class="pbar" aria-hidden="true"><i style="width:${u.i / u.q.length * 100}%"></i></span><span class="pill">${esc(ko.ad)}</span></div>`;
  const kun = `<p class="km-roz"><span class="pill accent">${cikEt(x)}</span><span>${esc(x.kaynak.replace(/^(?:Aşama kartı|Çıkabilir) · /, ''))}${x.puan ? ` · ${x.puan} puan` : ''}</span></p>`;
  const soru = !x.olay && arr(x.iz).length ? olayV(x.s, x.iz, x.id, izAc(x, u, u.n), 1) : x.s.split('\n').map(z => `<p class="km-csoru">${mt(z)}</p>`).join('');
  const neB = x.ne ? `<span class="km-et">Ne oluyor, ne soruluyor?</span><p>${mt(x.ne)}</p>` : '', grs = arr(x.gorus).length ? `<div class="km-cgr"><span class="km-et">Tartışmalı: iki görüşü de yaz</span><div>${x.gorus.slice(0, 2).map(g => `<section><h3>${mt(g.b)}</h3><p>${mt(g.x)}</p></section>`).join('')}</div><p class="km-cgs"><b>${mt(x.gorus[2].b)}:</b> ${mt(x.gorus[2].x)}</p></div>` : '';
  const gec = `<button class="btn km-cg" data-act="km-c-git" data-v="-1" aria-label="Önceki kart"${u.i ? '' : ' disabled'}>${ik('geri')}</button>`;
  if (!u.n) return `<section class="km col km-ck">${g0}${ust}<article class="ck-kart km-cy" data-yuz="on">${kun}${olayV(x.olay, x.iz, x.id, izAc(x, u))}${soru}${neB ? `<details class="km-cne"><summary>Ne oluyor, ne soruluyor?${ik('asagi')}</summary><p>${mt(x.ne)}</p></details>` : ''}<p class="km-cn"><b class="tnum">${n} adım</b> bekleniyor. Önce kendin say, sonra aç.</p></article>${bar(`${gec}<button class="btn" data-act="km-c-yuz" data-v="hap">Hap cevap</button><button class="btn pri" data-act="km-c-yuz" data-v="tam">Kartı çevir</button>`)}</section>`;
  const adim = x.adim.map((a, i) => `<li${a.o ? ' class="on"' : ''}><button role="checkbox" aria-checked="${!!I[i]}" data-act="km-c-is" data-v="${i}"><span class="km-kutu tnum">${I[i] ? ik('tik') : i + 1}</span><span><b>${mt(a.b.replace(new RegExp(`^${i + 1}[).] `), ''))}</b><span class="km-cx">${mt(a.x)}</span>${ek.includes(i) ? '<span class="km-ce"><span class="pill warn">Geçen sefer atladın</span></span>' : ''}</span></button></li>`).join('');
  const kutu = (c, a, L) => L.length ? `<div class="${c}"><span class="km-et">${a}</span>${L.length > 1 ? `<ul>${L.map(z => `<li>${mt(z)}</li>`).join('')}</ul>` : `<p>${mt(L[0])}</p>`}</div>` : '';
  const sek = `<div class="seg km-cyz" role="radiogroup" aria-label="Arka yüz">${[['hap', 'Hap cevap'], ['tam', 'Bütün adımlar']].map(([v, a]) => `<button role="radio" aria-checked="${(u.n === 'hap') === (v === 'hap')}" data-act="km-c-yuz" data-v="${v}">${a}</button>`).join('')}</div>`;
  const gor = `<div class="km-cgor">${arr(x.gor).map(blok).join('')}</div>`, eks = kutu('km-kr1', 'Puan kırdıran eksik', arr(x.eksik));
  if (u.n === 'hap') return `<section class="km col km-ck">${g0}${ust}<article class="ck-kart km-cy" data-yuz="hap">${kun}<details class="km-cs"><summary>${mt(x.ad)}${ik('asagi')}</summary>${olayV(x.olay, x.iz, x.id, izAc(x, u, 1))}${soru}</details>${sek}
    ${neB ? `<div class="km-cne">${neB}</div>` : ''}<ul class="km-chp">${(arr(x.hap).length ? x.hap : x.adim.filter(a => a.o).map(a => a.b)).map(z => { const m = /^([a-zı]|i{1,3}|iv|\d)\) (.+)$/.exec(z); return `<li${m ? ` data-n="${m[1]})"` : ''}>${mt(m ? m[2] : z)}</li>`; }).join('')}</ul>${grs}${gor}${eks}</article>${bar(`${gec}<button class="btn" data-act="km-c-gec">Sonraki kart</button><button class="btn pri" data-act="km-c-yuz" data-v="tam">Bütün adımlar</button>`)}</section>`;
  const arka = `<article class="ck-kart km-cy" data-yuz="arka">${kun}<details class="km-cs"><summary>${mt(x.ad)}${ik('asagi')}</summary>${olayV(x.olay, x.iz, x.id, izAc(x, u, 1))}${soru}</details>${sek}
    <p class="km-ch"><b>Tam puan listesi</b><span class="tnum">${v}/${n}</span></p><p class="muted small">Söylediğin adıma dokun. Boş kalan, kâğıtta puan kaybın olur.${x.adim.some(a => a.o) ? ` <span class="km-clj">Renkli numara: ${x.as ? 'en önemli basamak' : 'yanıt anahtarının öncelikle aradığı bilgi'}.</span>` : ''}</p>
    <ol class="km-cad">${adim}</ol>
    ${arr(x.ayr).length ? `<div class="km-ayr"><span class="km-et">Başka yıllarda ayrıca soruldu</span><ul>${x.ayr.map(a => `<li><b>${mt(a.b)}${/[?!]$/.test(a.b) ? "" : "."}</b> ${mt(a.x)}</li>`).join('')}</ul></div>` : ''}${grs}${eks}${yaK(x, u)}${gor}
    ${kutu('km-si1', 'Güncel hâli', x.guncel ? [x.guncel] : [])}${kutu('km-ka1', 'Akılda tut', arr(x.bilgi))}
    ${arr(x.kelime).length ? `<div class="km-ckl"><span class="km-et">Kâğıdında geçmeli</span><p>${x.kelime.map(z => `<span class="pill">${mt(z)}</span>`).join('')}</p></div>` : ''}
    <button class="km-link km-cbag" data-act="km-bolum" data-k="${d}/${x.dk}">Konunun anlatımını aç</button></article>`;
  return `<section class="km col km-ck">${g0}${ust}${arka}${bar(`${gec}${v < n ? `<button class="btn" data-act="km-c-hep">Hepsi tamam</button>` : ''}<button class="btn pri" data-act="km-c-git" data-v="1">Kaydet · ${v}/${n}</button>`)}</section>`;
}
/* İskelet antrenmanı: 5 dakikada yalnız cevabın başlıkları; kayıt "<ders>/~isk/<id>" (p: tutan başlık yüzdesi) */
const iskKey = (d, id) => `${d}/~isk/${id}`;
function iskSira(p, d) {   // olaylı ve hiç yapılmamış önce, sonra zayıf ve eski
  return kap(p, p.klasik).map((q, i) => { const r = R.o[iskKey(d, q.id)]; return { q, v: r ? 1 : 0, o: q.olay ? 0 : 1, b: durakN(d, q.dk.split('/')[0]) ? 0 : 1, p: r ? r.p : 0, t: r ? r.t : 0, i }; })
    .sort((a, b) => a.v - b.v || (a.v ? (a.p >= 70) - (b.p >= 70) || a.t - b.t : a.b - b.b || a.o - b.o || a.i - b.i)).map(x => x.q);
}
function vIskelet(e, p, u) {
  const q = p.klasik.find(z => z.id === u.iq) || iskSira(p, e.id)[0], C = u.ic || {}, n = q.cevap.length, v = q.cevap.filter((_, i) => C[i]).length, klp = arr(p.kaliplar).find(z => z.id === q.k);
  const g = `<a class="back" href="#kamp-${e.id}-klasik" data-act="km-y-cik">${IC('geri')}Klasik sorular</a>`, soru = `<div class="km-sol"><p class="km-roz"><span>${esc(q.kaynak)}</span></p>${olayV(q.olay, u.iac && q.iz, q.id, izAc(q, u, 1))}<p class="km-dq">${mt(q.s)}</p></div>`;
  if (!u.iac) return `<section class="km km-yaz">${g}<header class="km-kh1 km-sh"><h1>İskelet antrenmanı</h1>${sureV(u)}</header><div class="km-dene">${soru}<div class="km-sag"><div class="km-kagitlik"><p><b>Yalnız başlıkları yaz.</b> ${q.olay ? 'Kişileri ayır; her biri için sorun, madde ve sonucu birkaç sözcükle kur.' : 'Cevabı hangi sırayla kuracağını ve her başlıktaki anahtar sözcüğü yaz.'}</p><p class="muted small">${n} başlık bekleniyor${klp ? `. Soru kalıbı: ${esc(klp.ad)}` : ''}</p></div></div></div>${bar('<button class="btn pri" data-act="km-i-ac">İskeleti karşılaştır</button>')}</section>`;
  return `<section class="km km-yaz">${g}<header class="km-kh1 km-sh"><h1>İskeletini karşılaştır</h1><span class="km-sure tnum">${v}/${n}</span></header><div class="km-dene">${soru}<div class="km-sag"><div class="km-olcut km-ikl"><p class="km-et">Senin iskeletinde olanları işaretle</p>${q.cevap.map((z, i) => `<button role="checkbox" aria-checked="${!!C[i]}" data-act="km-i-is" data-v="${i}"><span class="km-kutu">${ik('tik')}</span><span><b>${mt(z.b)}</b><span class="km-ix">${mt(z.x)}</span></span></button>`).join('')}</div>
    <p class="km-ys"><button class="km-link" data-act="km-k-sor" data-v="${q.id}">Şimdi tam cevabını yaz</button></p></div></div>${bar('<button class="btn" data-act="km-i-kaydet">Kaydet ve bitir</button><button class="btn pri" data-act="km-i-kaydet" data-v="1">Kaydet, sıradaki</button>')}</section>`;
}
/* ekrandaki deneme: yazılı deneme (genel.deneme) ya da bankadan kurulan klasik */
function yzKur(p, u) {
  if (Y.alt !== 'klasik') return arr(p.deneme).find(z => z.id === u.y);
  if (!u.y) return null;
  const s = arr(u.q).map(id => arr(p.klasik).find(q => q.id === id)).filter(Boolean).map(q => Object.assign({ puan: 20, olay: '' }, q));
  return s.length ? { id: '~', ad: s.length > 1 ? 'Klasik sınav' : 'Klasik soru', sorular: s } : null;
}
function vYazili(e, p) {
  const kl = Y.alt === 'klasik', L = kap(p, p.deneme), k = e.id + '/' + Y.alt, u = ui(k), x = yzKur(p, u), g0 = geri('#kamp-' + e.id, p.kisa);
  if (kl && u.y === 'isk' && arr(p.klasik).length) return vIskelet(e, p, u);
  if (!x && kl) return vKlasik(e, p, g0);
  const yz = z => { const r = R.o[k + '/' + z.id]; return `<li><button data-act="km-y-basla" data-v="${z.id}"><span><b>${esc(z.ad)}</b><span>${z.sorular.length} soru · ${z.sure} dk${r ? ` · son puanın ${r.p}` : ''}</span></span><span class="btn sm pri">${r ? 'Yeniden' : 'Başla'}</span></button></li>`; };
  if (!x) return `<section class="km col">${g0}<h1 class="title">Yazılı deneme</h1><p class="lead">Süre tut, cevabı gerçekten yaz. Sonra örnek cevapla karşılaştırıp ölçütleri işaretle; puanın çıkar.</p><ul class="km-ylist km-bosluk">${L.map(yz).join('') || '<li class="muted">Bu derste yazılı deneme yok.</li>'}</ul>${(M => ekKutu(p, 'eski denemeler', M.length && `<p class="muted small">Soruların bir kısmı 2. dönem konusundan.</p><ul class="km-ylist">${M.map(yz).join('')}</ul>`))(kapD(p, p.deneme))}</section>`;
  const g1 = kl && x.sorular.length < 2 ? `<a class="back" href="#kamp-${e.id}-klasik" data-act="km-y-cik">${IC('geri')}Klasik sorular</a>` : g0;
  const i = Math.min(u.i || 0, x.sorular.length - 1), q = x.sorular[i], n = x.sorular.length, ol = u.o || {}, tam = x.sorular.reduce((s, z) => s + z.puan, 0);
  const puan = j => x.sorular[j].olcut.reduce((s, z, m) => s + (ol[j + '.' + m] ? z.p : 0), 0), top = x.sorular.reduce((s, _, j) => s + puan(j), 0);
  const nk = n > 1 ? `<div class="km-nokta">${x.sorular.map((_, j) => `<button data-act="km-y-git" data-i="${j}"${j === i ? ' aria-current="true"' : ''} aria-label="${j + 1}. soru">${j + 1}</button>`).join('')}</div>` : '';
  const klp = kl && arr(p.kaliplar).find(z => z.id === q.k), isk = !kl ? '' : (u.isk || {})[q.id]
    ? `<div class="km-isk"><p class="km-et">Cevap iskeleti</p><ol>${q.cevap.map(z => `<li>${mt(z.b)}</li>`).join('')}</ol></div>`
    : `<div class="km-isk"><p>${q.cevap.length} başlık bekleniyor. Önce kendin kur${klp ? `; kalıp: <b>${esc(klp.ad)}</b>` : ''}.</p><button class="btn sm" data-act="km-k-isk" data-v="${q.id}">İskeleti göster</button></div>`;
  const soru = `<div class="km-sol"><p class="km-roz"><span class="pill accent tnum">${q.puan} puan</span><span>${esc(q.kaynak)}</span></p>${olayV(q.olay, u.oku && q.iz, q.id, izAc(q, u, 1))}<p class="km-dq">${mt(q.s)}</p>${u.oku ? '' : isk}</div>`;
  const yer = `<div class="seg km-yk" role="radiogroup" aria-label="Nereye yazıyorsun?">${[['', 'Kâğıda yazıyorum'], ['k', 'Burada, kalemle']].map(([v, a]) => `<button role="radio" aria-checked="${(u.kl || '') === v}" data-act="km-y-kalem" data-v="${v}">${a}</button>`).join('')}</div>${u.kl ? '<div id="klm-yer" class="klm-yer"><p class="muted small" role="status">Yazma alanı hazırlanıyor…</p></div>' : ''}`;
  if (!u.oku) return `<section class="km km-yaz">${g1}<header class="km-kh1 km-sh"><h1>${esc(x.ad)}</h1>${sureV(u)}</header>${nk}<div class="km-dene${u.kl ? ' tek' : ''}">${soru}<div class="km-sag">${yer}${u.kl ? '' : `<div class="km-kagitlik"><p>${kl ? 'Kâğıdını al. İki dakika iskelet, on dakika yazı, kalanında kontrol. Her başlığa kısa bir paragraf.' : 'Kâğıdını al. Sırayla yaz: sorun, kural ve madde, olaya uygulama, sonuç.'}</p><p class="muted small">Bitince “${kl && n < 2 ? 'Cevabı aç' : 'Cevapları aç'}” ile karşılaştır.</p></div>`}${n > 1 ? `<p class="km-ys"><button class="km-link" data-act="km-y-cik">Bırak, listeye dön</button></p>` : ''}</div></div>
    ${bar(i + 1 < n ? `<button class="btn" data-act="km-y-oku">Cevapları aç</button><button class="btn pri" data-act="km-y-git" data-i="${i + 1}">Sonraki soru</button>` : `<button class="btn pri" data-act="km-y-oku">${kl && n < 2 ? 'Yazdım, cevabı aç' : 'Bitirdim, cevapları aç'}</button>`)}</section>`;
  const cv = q.cevap.map(z => typeof z === 'string' ? `<p>${mt(z)}</p>` : `<h3>${mt(z.b)}</h3><p>${mt(z.x)}</p>`).join('');
  return `<section class="km km-yaz">${g1}<header class="km-kh1 km-sh"><h1>${esc(x.ad)}: puanla</h1><span class="km-sure tnum">${top}/${tam}</span></header>${nk}<div class="km-dene">${soru}<div class="km-sag"><div class="km-ornekc"><span class="km-et">${kl ? 'Tam puanlık cevap' : 'Örnek cevap'}</span>${cv}</div>
      <div class="km-olcut"><p class="km-et">Senin kâğıdında var mı? <span class="tnum">${puan(i)}/${q.puan}</span></p>${q.olcut.map((z, m) => `<button role="checkbox" aria-checked="${!!ol[i + '.' + m]}" data-act="km-y-olcut" data-v="${i}.${m}"><span class="km-kutu">${ik('tik')}</span><span>${mt(z.x)}</span><span class="tnum">${z.p}</span></button>`).join('')}</div>
      ${kl ? `<p class="km-ys"><button class="km-link" data-act="km-bolum" data-k="${e.id}/${q.dk}">Konusuna dön</button></p>` : ''}
      ${u.kl ? '<details class="km-str"><summary>Yazdığımı göster' + ik('asagi') + '</summary><div id="klm-yer" class="klm-yer"></div></details>' : ''}</div></div>
    ${bar(i + 1 < n ? `<button class="btn pri" data-act="km-y-git" data-i="${i + 1}">Sonraki soru</button>` : `<button class="btn pri" data-act="km-y-kaydet">Kaydet: ${top} puan</button>`)}</section>`;
}

/* ---------- test denemesi ve karışık prova: süreli, cevaplar sonda ---------- */
/* L: { key kayıt anahtarı, id ekran durumu (u.c), q soru, b durak/bölüm } */
const testQ = (p, x) => p.sade ? kap(p, x.sorular) : x.sorular;
function testKur(p, u) {
  if (!u.y) return null;
  if (Y.alt === 'test') { const x = arr(p.test).find(z => z.id === u.y); return x && { id: x.id, ad: x.ad, not: x.not, L: testQ(p, x).map(q => ({ key: `${Y.ders}/test/${x.id}.${q.id}`, id: x.id + '.' + q.id, q, b: q.dk })) }; }
  const L = arr(u.q).map(key => { const B = bul(key); if (!B) return null; const x = B.x; return { key, id: key, b: B.b, q: B.tip === 't' ? { kaynak: x.kaynak, olay: x.olay, on: x.on, s: x.s, o: x.c.map(c => c.x), a: x.c.findIndex(c => c.d), n: x.c.map(c => c.n) } : x }; }).filter(Boolean);
  return L.length ? { id: '~', ad: 'Karışık prova', L, prova: 1 } : null;
}
function vTest(e, p) {
  const pv = Y.alt === 'prova', L = kap(p, p.test).filter(z => !z.istege), IB = arr(p.test).filter(z => z.istege), k = e.id + '/' + Y.alt, u = ui(k), x = testKur(p, u), g0 = geri('#kamp-' + e.id, p.kisa);
  const sat = (act, v, ad, alt, not, r) => `<li><button data-act="${act}" data-v="${v}"><span><b>${ad}</b><span>${alt}</span>${not ? `<span>${esc(not)}</span>` : ''}</span><span class="btn sm pri">${r ? 'Yeniden' : 'Başla'}</span></button></li>`;
  const ts = z => { const r = R.o[k + '/' + z.id]; return sat('km-s-basla', z.id, esc(z.ad), `${testQ(p, z).length} soru · ${z.sure} dk${r ? ` · son puanın ${r.p}` : ''}`, z.not, r); };
  if (!x && pv) { const r = R.o[k + '/~']; return `<section class="km col">${g0}<h1 class="title">Karışık prova</h1><p class="lead">Bütün duraklardan karışık sorular; zayıf bölümlerin daha çok gelir. Süre işler, cevaplar sonda açılır.${r ? ` Son puanın ${r.p}.` : ''}</p><ul class="km-ylist km-bosluk">${PROVA.map(m => sat('km-p-basla', m, m + ' dakika', 'yaklaşık ' + provaN(m) + ' soru')).join('')}</ul></section>`; }
  if (!x) return `<section class="km col">${g0}<h1 class="title">Test denemesi</h1>${cikSekme(e, p, 1)}<p class="lead">Gerçek sınav gibi: süre işler, cevaplar sonda açılır.</p><ul class="km-ylist km-bosluk">${L.map(ts).join('') || '<li class="muted">Bu derste test denemesi yok.</li>'}</ul>${IB.length ? `<details class="km-str km-ekl"><summary>İsteğe bağlı: farazi olay testi${ik('asagi')}</summary><ul class="km-ylist">${IB.map(ts).join('')}</ul></details>` : ''}${(M => ekKutu(p, M.length > 1 ? M.length + ' test' : 'test soruları', M.length && `<ul class="km-ylist">${M.map(ts).join('')}</ul>`))(kapD(p, p.test))}</section>`;
  const n = x.L.length, c = z => (u.c[z.id] || {}).c, dogru = z => c(z) === z.q.a, dol = say(z => c(z) != null, x.L), i = Math.min(u.i || 0, n - 1), z = x.L[i], sr = pv ? shuffle(z.q.o.map((_, j) => j), u.r + z.key) : null;
  const nk = son => `<div class="km-nokta cok">${x.L.map((w, j) => `<button data-act="km-s-git" data-i="${j}" class="${son ? (dogru(w) ? 'd' : c(w) == null ? '' : 'y') : c(w) != null ? 'dolu' : ''}"${j === i && !u.ozet ? ' aria-current="true"' : ''} aria-label="${j + 1}. soru${son ? '' : c(w) != null ? ', işaretli' : ', boş'}">${j + 1}</button>`).join('')}</div>`;
  if (!u.oku) return `<section class="km km-tst">${g0}<header class="km-kh1 km-sh"><h1>${esc(x.ad)}</h1>${sureV(u)}</header>${nk()}<p class="muted small tnum">${dol}/${n} işaretli</p>${testV(z.key, z.q, u.c[z.id] || {}, true, sr).g}
    ${bar(u.onay ? `<span class="km-onay">${n - dol ? n - dol + ' soru boş. ' : ''}Gönderilsin mi?</span><button class="btn" data-act="km-s-onay" data-v="0">Dön</button><button class="btn pri" data-act="km-s-gonder">Gönder</button>` : `${i ? `<button class="btn km-onc" data-act="km-s-git" data-i="${i - 1}" aria-label="Önceki soru">${IC('geri')}</button>` : ''}<button class="btn" data-act="km-s-onay" data-v="1">Bitir</button>${i + 1 < n ? `<button class="btn pri" data-act="km-s-git" data-i="${i + 1}">${c(z) == null ? 'Boş geç' : 'Sonraki'}</button>` : ''}`)}</section>`;
  const d = say(dogru, x.L), b = say(w => c(w) == null, x.L), yn = n - d - b, y = x.L.filter(w => !dogru(w));
  const bol = bb => { const [dk, id] = bb.split('/'), o = p.duraklar.find(w => w.id === dk), t = o && o.tekrar.find(w => w.id === id); return { ad: t ? t.ad : '', no: o ? o.no + '. durak' : '' }; };
  if (u.ozet) {
    const gr = {}; if (pv) x.L.forEach(w => { const m = gr[w.b] || (gr[w.b] = { n: 0, d: 0 }); m.n++; if (dogru(w)) m.d++; });
    const alt = pv ? `<h2 class="km-ah">Bölüm bölüm</h2><p class="muted small">Numaraya dokun: sorunun gerekçesi. Bölüme dokun: konusu.</p><ul class="km-ylist km-dok">${Object.keys(gr).sort((a, w) => gr[a].d / gr[a].n - gr[w].d / gr[w].n || a.localeCompare(w, 'tr', { numeric: true })).map(g => { const B = bol(g), m = gr[g]; return `<li><button data-act="km-bolum" data-k="${e.id}/${g}"><span><b>${mt(B.ad)}</b><span>${B.no}</span></span><span class="tnum km-do ${m.d === m.n ? 'ok' : 'no'}">${m.d}/${m.n}</span></button></li>`; }).join('')}</ul>`
      : y.length ? `<h2 class="km-ah">Kaçırdıkların ve konuları</h2><ul class="km-ylist">${y.map(w => { const B = bol(w.b); return `<li><button data-act="km-s-git" data-i="${x.L.indexOf(w)}"><span><b>${x.L.indexOf(w) + 1}. ${mt(w.q.s)}</b><span>${B.no ? B.no + ' · ' + mt(B.ad) : ''}</span></span>${IC('ileri')}</button></li>`; }).join('')}</ul>` : '';
    return `<section class="km km-tst">${g0}<div class="km-sonuc"><p class="km-buyuk tnum">${Math.round(d / n * 100)}<span>/100</span></p><h2>${esc(x.ad)}</h2><p class="muted tnum">${d} doğru · ${yn} yanlış · ${b} boş</p>${pv ? `<p class="muted small tnum">Net ${String(Math.round((d - yn / 4) * 100) / 100).replace('.', ',').replace('-', '−')} (dört yanlış bir doğruyu götürürse)</p>` : ''}${x.not ? `<p class="muted small">${esc(x.not)}</p>` : ''}</div>${nk(true)}
    ${alt}
    ${bar(`<button class="btn" data-act="km-s-git" data-i="0">Çözümlere bak</button><button class="btn pri" data-act="km-s-kapat">Bitir</button>`)}</section>`;
  }
  return `<section class="km km-tst">${g0}<header class="km-kh1 km-sh"><h1>${i + 1}. sorunun çözümü</h1></header>${nk(true)}${testV(z.key, z.q, { c: c(z), v: 1 }, false, sr).g}<p class="km-ys ${dogru(z) ? 'ok' : 'no'}">${ik(dogru(z) ? 'tik' : 'defter')}${dogru(z) ? 'Doğru.' : c(z) == null ? 'Boş bıraktın; deftere yazıldı.' : 'Yanlış defterine yazıldı.'} <button class="km-link" data-act="km-bolum" data-k="${e.id}/${z.b}">Konusuna dön</button></p>
    ${bar(`<button class="btn" data-act="km-s-ozet">Sonuç</button>${i + 1 < n ? `<button class="btn pri" data-act="km-s-git" data-i="${i + 1}">Sonraki</button>` : ''}`)}</section>`;
}
function testGonder() {
  const u = uD(), x = testKur(P[Y.ders], u); let d = 0;
  x.L.forEach(z => { const ok = (u.c[z.id] || {}).c === z.q.a; d += ok; sonuc(z.key, ok); });
  yaz(`${Y.ders}/${Y.alt}/${x.id}`, { p: Math.round(d / x.L.length * 100) });
  Object.assign(u, { oku: 1, ozet: 1, onay: 0 });
}

/* ---------- sınav testleri: süresiz, tek tek; şıkka dokununca doğru cevap hemen altta açılır ---------- */
/* u.y açık test · u.n[test] { q sıradaki sorular, i yer, c { soru: işaretlenen şık, -1 bilmiyorum }, y yalnız yanlışlar turu, s sonuç ekranı } */
function vSinav(e, p) {
  const k = e.id + '/sinav', u = ui(k), x = p.sinav.find(z => z.id === u.y), N = u.n || {}, t = x && N[x.id];
  if (!t) return `<section class="km col">${geri('#kamp', 'Vize Kampı')}<h1 class="title">Sınav testleri</h1>${cikSekme(e, p, 1)}<p class="lead">${esc(p.sinavNot || 'Dört şıklı, karışık sorular; ilk konular daha ağırlıklı. Bir şıkka dokununca doğru cevap ve gerekçesi hemen altında açılır.')}</p><ul class="km-ylist km-bosluk">${p.sinav.map(z => {
    const r = R.o[k + '/' + z.id], w = N[z.id], c = w ? Object.keys(w.c).length : 0, yar = w && !w.s && c, top = z.sorular.length;
    return `<li><button data-act="km-n-ac" data-v="${z.id}"><span><b>${esc(z.ad)}</b><span class="tnum">${top} soru: ${esc(z.not)}</span>${yar ? `<span class="tnum">${w.y ? 'Yanlışların: ' : ''}${c}/${w.q.length} çözüldü</span>` : r ? `<span class="tnum">Son sonucun ${Math.round(r.p * top / 100)}/${top}</span>` : ''}</span><span class="btn sm pri">${yar ? 'Devam' : r ? 'Yeniden' : 'Başla'}</span></button></li>`; }).join('')}</ul></section>`;
  const g0 = `<a class="back" href="#kamp-${k.replace('/', '-')}" data-act="km-n-cik">${IC('geri')}Sınav testleri</a>`, Q = t.q.map(id => x.sorular.find(q => q.id === id)).filter(Boolean), n = Q.length, dog = q => t.c[q.id] === q.a, d = say(dog, Q);
  const yer = q => { const [dk, id] = q.dk.split('/'), o = p.duraklar.find(z => z.id === dk), b = o && o.tekrar.find(z => z.id === id); return { o, ad: b ? b.ad : '', no: o ? o.no + '. durak' : '' }; };
  if (t.s) {
    const gr = p.duraklar.map(o => [o, Q.filter(q => q.dk.startsWith(o.id + '/'))]).filter(z => z[1].length), y = Q.filter(q => !dog(q));
    return `<section class="km km-tst">${g0}<div class="km-sonuc"><p class="km-buyuk tnum">${d}<span>/${n}</span></p><h2>${esc(x.ad)}${t.y ? ': yanlışların' : ''}</h2><p class="muted">${y.length ? 'Kaçırdıkların yanlış defterine de yazıldı.' : 'Hepsini bildin.'}</p></div>
    ${y.length ? `<h2 class="km-ah">Kaçırdıkların</h2><ul class="km-ylist">${y.map(q => `<li><button data-act="km-n-git" data-i="${Q.indexOf(q)}"><span><b>${Q.indexOf(q) + 1}. ${mt(snvAd(q))}</b><span>${yer(q).no} · ${mt(yer(q).ad)}</span></span>${IC('ileri')}</button></li>`).join('')}</ul>` : ''}
    <h2 class="km-ah">Durak durak</h2><ul class="km-ylist km-dok">${gr.map(([o, L]) => `<li><a href="#kamp-${e.id}-${o.id}"><span><b>${o.no}. ${mt(o.ad)}</b></span><span class="tnum km-do ${L.every(dog) ? 'ok' : 'no'}">${say(dog, L)}/${L.length}</span></a></li>`).join('')}</ul>
    ${bar(`${y.length ? '<button class="btn" data-act="km-n-yan">Yanlışları yeniden çöz</button>' : ''}<button class="btn pri" data-act="km-n-cik">Testlere dön</button>`)}</section>`;
  }
  const i = Math.min(t.i || 0, n - 1), q = Q[i], c = t.c[q.id], v = c != null, H = 'ABCD', bit = Object.keys(t.c).length >= n;
  const cub = `<div class="km-par" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i + 1}" aria-label="${esc(x.ad)}">${Q.map((z, j) => `<i class="${j === i ? 'akt' : t.c[z.id] == null ? '' : dog(z) ? 'on' : 'y'}"></i>`).join('')}</div>`;
  const sec = q.o.map((o, j) => `<button class="km-sec${v ? (j === q.a ? ' d' : j === c ? ' y' : ' s') : ''}" data-act="km-n-sec" data-v="${j}" aria-pressed="${j === c}"${v ? ' disabled' : ''}><span class="km-harf">${H[j]}</span><span>${mt(o)}${v && j === c && j !== q.a ? `<span class="km-kn">${nedenM(q.n[j])}</span>` : ''}</span></button>`).join('');
  const ote = q.o.map((o, j) => j).filter(j => j !== q.a && j !== c);
  const alt = !v ? '' : `${geriB(c === q.a, c === q.a ? 'Doğru' : `Doğru cevap ${H[q.a]}: ${mt(q.o[q.a])}`, q.n[q.a])}
      <details class="km-str km-ote" open><summary>Öteki şıklar neden yanlış?${ik('asagi')}</summary><ul>${ote.map(j => `<li><b>${H[j]}:</b> ${nedenM(q.n[j])}</li>`).join('')}</ul></details>
      <p class="km-ys"><button class="km-link" data-act="km-bolum" data-k="${e.id}/${q.dk}">Konusuna dön: ${mt(yer(q).ad)}</button></p>`;
  return `<section class="km km-tst km-snv${v ? '' : ' bek'}">${g0}<header class="km-kh1 km-sh"><h1>${esc(x.ad)}</h1><span class="km-sure tnum">${i + 1}/${n}</span></header>${cub}
    <div class="km-test${q.olay ? ' iki' : ''}"><div class="km-sol">${rozet({ kaynak: q.kaynak })}${olayV(q.olay)}<p class="km-dq">${mt(q.s)}</p></div><div class="km-sag"><div class="km-secler">${sec}</div>${alt}</div></div>
    ${bar(`${i ? `<button class="btn km-onc" data-act="km-n-git" data-i="${i - 1}" aria-label="Önceki soru">${IC('geri')}</button>` : ''}${!v ? '<button class="btn" data-act="km-n-sec" data-v="-1">Bilmiyorum</button>' : i + 1 < n ? `<button class="btn pri" data-act="km-n-git" data-i="${i + 1}">Sonraki soru</button>` : `<button class="btn pri" data-act="km-n-son">${bit ? 'Sonucu gör' : 'Boş kalan soruya dön'}</button>`}`)}</section>`;
}
const nT = () => { const u = uD(); return (u.n || {})[u.y]; }, nBas = (u, id, q, y) => { u.y = id; (u.n = u.n || {})[id] = { q, i: 0, c: {}, y: y ? 1 : 0, s: 0 }; };

/* ================= DİNLE (tarayıcının Türkçe sesi) ================= */
const sesVar = typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance === 'function';
const SES = { ac: false, dur: false, L: [], bi: 0, ci: 0, el: null, n: 0 };
const HIZ = [1, 1.2, 1.4, .85];
const okun = s => plain(s).replace(/\bT?MK\b/g, 'Medeni Kanun').replace(/\bT?BK\b/g, 'Borçlar Kanunu').replace(/\bTCK\b/g, 'Türk Ceza Kanunu').replace(/\bAY\b/g, 'Anayasa').replace(/\bm\.\s?(?=\d)/g, 'madde ').replace(/\bs\. K\./g, 'sayılı Kanun')
  .replace(/(\d+)\/(I{1,3}|IV|VI{0,3}|V)\b/g, (_, a, r) => `${a}, fıkra ${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'].indexOf(r) + 1}`).replace(/≠/g, 'ile aynı değil:').replace(/→/g, ', ').replace(/_/g, ' ');
const semaMetin = m => [m.ad].concat(m.tip === 'kars' ? m.sat.map(r => `${r[0]}: ${m.sol}, ${r[1]}; ${m.sag}, ${r[2]}`) : m.tip === 'karar' ? m.adim.map(a => `${a.s} Evetse: ${a.e}. Hayırsa: ${a.h}`) : m.tip === 'agac' ? m.dal.map(d => [d.b, d.x].concat(arr(d.alt)).filter(Boolean).join(', ')) : arr(m.adim || m.nokta || m.kol || m.sat).map(a => [a.z, a.b, a.x].filter(Boolean).join(', ')), m.not || [], m.pratik ? m.pratik.ad + '. ' + m.pratik.x : []);
function bolumMetin(b) {
  const L = [b.ad, b.oz];
  const bl = X => X.forEach(x => { if (x.t === 'p' || x.t === 'ornek' || x.t === 'h') L.push(x.x); else if (x.items) L.push(...x.items); else if (x.t === 'tablo') x.sat.forEach(r => L.push(r.map((c, i) => i ? x.bas[i] + ': ' + c : c).join(', '))); else if (x.t === 'sema') L.push(...semaMetin(x)); });
  bl(b.blocks);
  arr(b.kanun).forEach(m => L.push(m.m + ', ' + m.b + '. ' + m.x));
  if (arr(b.karistirma).length) L.push('Karıştırma.', ...b.karistirma);
  if (b.kanca) L.push('Kanca: ' + b.kanca); if (b.sinav) L.push('Sınavda böyle sorulabilir: ' + b.sinav);
  if (U.ay && arr(b.ayrinti).length) { L.push('Ayrıntı.'); bl(b.ayrinti); }
  return L;
}
/* uzun metin tarayıcıda kesilir: cümle cümle, en çok ~200 harf */
const parcala = L => L.flatMap(s => { const o = []; (okun(s).match(/[^.;!?]+[.;!?]*\s*/g) || []).forEach(c => { if (o.length && (o[o.length - 1] + c).length < 200) o[o.length - 1] += c; else o.push(c); }); return o; }).map(s => s.trim()).filter(s => /[\p{L}\d]/u.test(s));
function sesBasla() {
  const p = P[Y.ders]; SES.L = [];
  if (Y.alt === 'sabah') { const s = p.sabah; [['sira', 'Olay çözme sırası', s.sira], ['say', 'Sayılar', arr(s.sayilar).map(x => x.n + ': ' + x.x)], ['mad', 'Maddeler', arr(s.maddeler).map(x => x.m + ': ' + x.x)], ['kar', 'Karıştırma', s.karistirma], ['kan', 'Kancalar', s.kancalar]].forEach(([id, a, L]) => { if (arr(L).length) SES.L.push({ id: 'ksb-' + id, ad: a, L: parcala([a + '.'].concat(L)) }); }); }
  else { const o = p.duraklar.find(x => x.id === Y.alt), u = ui(Y.ders + '/' + Y.alt); (o.sade && !u.tam ? o.sade.sayfa : o.tekrar.filter(b => !u.on || b.onem === 3)).forEach(b => SES.L.push({ id: 'sec-' + b.id, ad: plain(b.ad), L: parcala(bolumMetin(b)) })); }
  if (!SES.L.length) return;
  let bi = 0; SES.L.forEach((x, i) => { const el = document.getElementById(x.id); if (el && el.getBoundingClientRect().top < innerHeight * .5) bi = i; });
  Object.assign(SES, { ac: true, dur: false, bi, ci: 0 }); K.okiAc(false); sesOku(true); sesCiz();
}
function sesOku(kay) {
  const n = ++SES.n; try { speechSynthesis.cancel(); } catch (e) { /* yok */ }
  const b = SES.L[SES.bi]; if (!b) { sesKapat(); return; }
  document.querySelectorAll('.km-okunan').forEach(x => x.classList.remove('km-okunan'));
  const el = document.getElementById(b.id); if (el) { el.classList.add('km-okunan'); if (kay) el.scrollIntoView({ block: 'start' }); }
  const u = new SpeechSynthesisUtterance(b.L[SES.ci]); u.lang = 'tr-TR'; u.rate = U.hiz || 1;
  const v = speechSynthesis.getVoices().find(x => /^tr/i.test(x.lang)); if (v) u.voice = v;
  u.onend = () => { if (n !== SES.n || !SES.ac || SES.dur) return; if (++SES.ci >= b.L.length) { SES.ci = 0; SES.bi++; sesOku(true); sesCiz(); } else sesOku(); };
  u.onerror = ev => { if (n === SES.n && !SES.dur && !/interrupted|canceled/.test(ev.error || '')) { sesKapat(); toast('Bu cihazda Türkçe ses okunamadı.'); } };
  SES.u = u; speechSynthesis.speak(u);
}
function sesKapat() { SES.ac = false; SES.n++; try { speechSynthesis.cancel(); } catch (e) { /* yok */ } document.querySelectorAll('.km-okunan').forEach(x => x.classList.remove('km-okunan')); sesCiz(); }
function sesCiz() {
  document.querySelectorAll('[data-act="km-dinle"]').forEach(b => b.setAttribute('aria-pressed', SES.ac)); document.body.classList.toggle('km-ses-acik', SES.ac);
  if (!SES.ac) { if (SES.el) { SES.el.remove(); SES.el = null; } return; }
  if (!SES.el) { SES.el = document.createElement('div'); SES.el.className = 'km-ses'; SES.el.setAttribute('role', 'group'); SES.el.setAttribute('aria-label', 'Dinle'); document.body.appendChild(SES.el); }
  const b = SES.L[SES.bi] || {};
  SES.el.innerHTML = `<button data-act="km-ses" data-v="dur" aria-label="${SES.dur ? 'Sürdür' : 'Durdur'}">${ik(SES.dur ? 'oynat' : 'dur')}</button><span class="km-sesa"><b>${esc(b.ad || '')}</b><span class="tnum">${SES.bi + 1}/${SES.L.length}</span></span><button data-act="km-ses" data-v="geri" aria-label="Önceki bölüm">${IC('geri')}</button><button data-act="km-ses" data-v="ileri" aria-label="Sonraki bölüm">${IC('ileri')}</button><button data-act="km-ses" data-v="hiz" class="tnum" aria-label="Okuma hızı">${String(U.hiz || 1).replace('.', ',')}×</button><button data-act="km-ses" data-v="kapat" aria-label="Kapat">${ik('carpi')}</button>`;
}

/* ================= EYLEMLER ================= */
const uD = () => ui(Y.ders + '/' + Y.alt), tepe = () => window.scrollTo({ top: 0 }), ciz = ust => { uiYaz(); render(); if (ust) tepe(); };
/* öğe cevaplandı: durum + kayıt + (oturumdaysa) tur sonucu */
function cevap(key, ok, kararsiz) { const st = durum(key); st.v = 1; st.ok = ok ? 1 : 0; st.k = kararsiz ? 1 : 0; sonuc(key, ok, kararsiz); if (OT && otEkranda()) otBit(key, ok && !kararsiz); }
/* geri bildirim alt çubuğun altında kalmasın */
function gorunsun() { const g = document.querySelector('.km-geri'), b = document.querySelector('.km-bar'); if (g && b) { const f = g.getBoundingClientRect().bottom + 14 - b.getBoundingClientRect().top; if (f > 0) window.scrollBy({ top: f }); } }
function adimGec(i) {
  const u = uD(), [d, dk] = [Y.ders, Y.alt];
  if (u.a === 0 && u.wi >= durakO().isinma.sorular.length + 2) adimBitir(d, dk, 1);
  u.a = i; if (SES.ac) sesKapat(); if (i === 4) OT = null; ciz(true);
}
function bolumeGit(k) {
  let [d, dk, b] = k.split('/'), u = ui(d + '/' + dk), o = P[d] && P[d].duraklar.find(x => x.id === dk), sy = o && o.sade && !u.tam && o.sade.sayfa.find(x => (' ' + x.b + ' ').includes(' ' + b + ' ')); u.a = 1; u.on = 0; u.hh = 0; uiYaz();
  if (sy) b = sy.id;   // sade derste bölüm yerine onu anlatan kısa sayfa
  const git = () => setTimeout(() => { const el = document.getElementById('sec-' + b); if (el) el.scrollIntoView({ block: 'start' }); }, 80), h = `#kamp-${d}-${dk}`;
  if (location.hash === h) { render(); git(); } else { Y.git = git; location.hash = h; }
}
function yerinde(key) { const el = document.querySelector(`.km-metin [data-oge="${key}"]`), B = bul(key); if (el && B) { el.innerHTML = yoklaIc(key, B.x, durum(key)); return true; } return false; }
Object.assign(ACT, {
  'km-yeniden': () => { dHata = false; for (const k in pHata) delete pHata[k]; render(); },
  'km-ayr': el => { U.ay = U.ay ? 0 : 1; uiYaz(); el.setAttribute('aria-pressed', !!U.ay); document.querySelectorAll('.km-ay').forEach(d => { d.open = !!U.ay; }); },
  'km-hz': () => { U.hz = U.hz ? 0 : 1; uiYaz(); render(); },
  'km-hizli': el => { const k = el.dataset.k, [d, dk] = k.split('/'); ui(k).a = adimBitti(d, dk, 2) && !adimBitti(d, dk, 3) ? 2 : 1; uiYaz(); location.hash = `#kamp-${d}-${dk}`; },
  'km-oto': () => { U.oto = U.oto ? 0 : 1; uiYaz(); render(); },
  'km-vade': () => turBasla('Vadesi gelen kartlar', '#kamp', vadeliler().slice(0, 40)),
  'km-bes': () => besTur(),
  'km-deste': el => deste(el.dataset.v),
  'km-df': el => { DF.ders = el.dataset.v; render(); },
  'km-defter-coz': el => { const L = defterKeys(el.dataset.d).sort((a, b) => R.o[a].t - R.o[b].t).slice(0, 15); turBasla('Yanlışlarım', Y.alt === 'defter' ? location.hash : '#kamp', L); },
  'km-tek': el => turBasla('Yanlışlarım', location.hash, [el.dataset.k]),
  'km-ot-ileri': () => { OT.i++; ciz(true); },
  'km-adim': el => adimGec(+el.dataset.i),
  'km-sd-tam': el => { const u = uD(); u.tam = +el.dataset.v; u.on = u.wi = u.hi = u.di = 0; u.a = 1; adimGec(1); },
  'km-adim-bitir': el => { adimBitir(Y.ders, Y.alt, +el.dataset.n); adimGec(+el.dataset.n); },
  'km-git': el => { const u = uD(), t = el.dataset.t, i = +el.dataset.i, o = durakO(); u[t] = i; if (t === 'hi' && i >= o.hap.length) adimBitir(Y.ders, Y.alt, 3); if (t === 'di' && deneBitti(deneL(Y.ders, P[Y.ders], o, Y.ders + '/' + Y.alt, u))) adimBitir(Y.ders, Y.alt, 4); ciz(true); },
  'km-kanca': () => { uD().kc = 1; ciz(); },
  'km-w-ileri': () => { const u = uD(), o = durakO(); u.wi++; if (u.wi >= o.isinma.sorular.length + 2) adimBitir(Y.ders, Y.alt, 1); ciz(true); },
  'km-w-geri': () => { const u = uD(); u.wi = Math.max(0, u.wi - 1); ciz(true); },
  'km-w-pas': el => { const st = durum(el.dataset.k); st.c = -1; cevap(el.dataset.k, false); ciz(); gorunsun(); },
  'km-w-bastan': () => { const u = uD(), o = durakO(); o.isinma.sorular.forEach(q => delete u.c[q.id]); u.wi = 2; u.r = Math.random().toString(36).slice(2, 7); ciz(true); },
  'km-w': el => { const key = el.dataset.k, B = bul(key), v = +el.dataset.v, st = durum(key), q = B.x; if (st.v) return; st.c = v; cevap(key, B.tip === 'q' ? v === q.a : q.t === 'dy' ? !!v === q.d : q.t === 'bosluk' ? q.o[v] === q.a : v === q.a); ciz(); gorunsun(); },
  'km-tas': el => { const st = durum(el.dataset.k), i = st.a != null && st.y[st.a] < 0 ? st.a : st.y.indexOf(-1); if (i < 0) return; st.y[i] = +el.dataset.v; st.a = null; ciz(); },
  'km-yuva': el => { const st = durum(el.dataset.k), i = +el.dataset.i; st.y[i] = -1; st.a = i; ciz(); },
  'km-w-kontrol': el => { const st = durum(el.dataset.k); cevap(el.dataset.k, st.y.every((v, i) => v === i)); ciz(); gorunsun(); },
  'km-yokla': el => { durum(el.dataset.k).n = 1; if (yerinde(el.dataset.k)) uiYaz(); else ciz(); },
  'km-bil': el => { const key = el.dataset.k; cevap(key, el.dataset.v === '1'); if (yerinde(key)) uiYaz(); else ciz(); },
  'km-goster': el => { const st = durum(el.dataset.k); st.n = (st.n || 0) + 1; ciz(); const a = document.querySelectorAll('.km-hs.acik'), s = a[a.length - 1]; if (s && s.getBoundingClientRect().bottom > innerHeight - 160) s.scrollIntoView({ block: 'center' }); },
  'km-t': el => { durum(el.dataset.k).c = +el.dataset.v; ciz(); },
  'km-t-dg': el => { const st = durum(el.dataset.k); st.m = Object.assign({}, st.m, { [el.dataset.i]: +el.dataset.v }); ciz(); },
  'km-t-kontrol': el => { const key = el.dataset.k, st = durum(key), t = bul(key).x; if (t.tip === 'degis' ? !t.c.every((_, i) => (st.m || {})[i] != null) : st.c == null) return; cevap(key, t.tip === 'degis' ? t.c.every((c, i) => !!st.m[i] === !!c.d) : !!t.c[st.c].d, el.dataset.v === '1'); ciz(); const d = document.querySelector('.km-kagit, .km-dt .km-sag'); if (d) { const r = d.getBoundingClientRect(); if (r.top < 60 || r.top > innerHeight * .6) window.scrollBy({ top: r.top - 90 }); } },
  'km-yeniden-dene': () => { const u = uD(), k = Y.ders + '/' + Y.alt, o = durakO(); turBasla('Yanlışları yeniden çöz', location.hash, deneL(Y.ders, P[Y.ders], o, k, u).filter(z => { const s = z.st(); return !z.ya && s.v && (!s.ok || s.k); }).map(z => z.key)); },
  'km-dene-bastan': () => { const u = uD(); deneL(Y.ders, P[Y.ders], durakO(), Y.ders + '/' + Y.alt, u).forEach(z => { if (z.ya) delete (u.ya || {})[z.id]; else if (z.q) delete ui(`${Y.ders}/${P[Y.ders].dt}`).c[z.id]; else delete u.c[z.id]; }); u.di = 0; u.r = Math.random().toString(36).slice(2, 7); ciz(true); },
  'km-bolum': el => bolumeGit(el.dataset.k),
  'km-cevir': el => { durum(el.dataset.k).n = 1; ciz(); if (window.scrollY > 120) tepe(); },
  'km-not': el => notVer(el.dataset.k, +el.dataset.g),
  'km-kart-hepsi': () => { const k = Y.ders + '/' + Y.alt; otKur(k, '', '', deste0(Y.ders, P[Y.ders].duraklar.find(x => x.id === Y.alt)).map(x => k + '/' + x.id)); ciz(true); },
  /* okuma: sayfa yeniden çizilmez (kalem katmanı ve kaydırma yerinde kalır) */
  'km-perde': () => { U.perde = U.perde ? 0 : 1; uiYaz(); document.querySelectorAll('.km-metin').forEach(m => { m.dataset.perde = U.perde ? 1 : 0; m.querySelectorAll('strong.ac').forEach(s => s.classList.remove('ac')); }); document.querySelectorAll('[data-act="km-perde"]').forEach(b => b.setAttribute('aria-pressed', !!U.perde)); document.querySelectorAll('.km-pa').forEach(b => { b.hidden = !U.perde; b.textContent = 'Hepsini aç'; }); perdeKur(); if (U.perde) toast('Kalın kavramlar kapandı. Aklından söyle, sonra dokunup aç.'); },
  'km-perde-ac': el => { const L = [...document.querySelectorAll('.km-metin strong')], ac = L.some(s => !s.classList.contains('ac')); L.forEach(s => s.classList.toggle('ac', ac)); el.textContent = ac ? 'Hepsini kapat' : 'Hepsini aç'; },
  'km-hh': () => { const u = uD(); u.hh = u.hh ? 0 : 1; if (SES.ac) sesKapat(); ciz(true); },
  'km-hh-git': el => { uD().hh = 0; if (SES.ac) sesKapat(); bolumeGit(el.dataset.k); },
  'km-onemli': () => { const u = uD(); u.on = u.on ? 0 : 1; if (SES.ac) sesKapat(); ciz(); },
  'km-madde': el => { const k = el.closest('.km-kanun'), i = +el.dataset.i, ac = el.getAttribute('aria-expanded') !== 'true'; k.querySelectorAll('[data-act="km-madde"]').forEach((b, j) => b.setAttribute('aria-expanded', ac && j === i)); k.querySelectorAll('.km-mx').forEach((x, j) => { x.hidden = !(ac && j === i); }); },
  'km-cz': el => {
    const ac = el.getAttribute('aria-pressed') !== 'true', f = el.closest('.km-sema'), n = el.dataset.i;
    f.querySelectorAll('[data-act="km-cz"]').forEach(b => b.setAttribute('aria-pressed', ac && b === el));
    f.querySelectorAll('.km-cz [data-k]').forEach(g => g.classList.toggle('soluk', ac && !g.dataset.k.split(' ').includes(n)));
  },
  'km-fig': el => K.figZoom(el.dataset.i, el, el.dataset.p, el.dataset.cap),
  'km-dinle': () => SES.ac ? sesKapat() : sesBasla(),
  'km-ses': el => { const v = el.dataset.v; if (v === 'kapat') return sesKapat(); if (v === 'dur') { SES.dur = !SES.dur; if (SES.dur) { SES.n++; speechSynthesis.cancel(); } else sesOku(); } else if (v === 'hiz') { U.hiz = HIZ[(HIZ.indexOf(U.hiz || 1) + 1) % HIZ.length]; uiYaz(); if (!SES.dur) sesOku(); } else { SES.bi = Math.max(0, Math.min(SES.L.length - 1, SES.bi + (v === 'ileri' ? 1 : -1))); SES.ci = 0; SES.dur = false; sesOku(true); } sesCiz(); },
  'km-yazdir': () => window.print(),
  'km-sabah-ok': () => { yaz(Y.ders + '/sabah/~', { d: 1 }); toast('Kaydedildi. Başarılar.'); location.hash = '#kamp-' + Y.ders; },
  'km-y-basla': el => { const x = P[Y.ders].deneme.find(z => z.id === el.dataset.v), u = ui(Y.ders + '/yazili'); Object.assign(u, { y: x.id, i: 0, o: {}, oku: 0, bit: Date.now() + x.sure * 6e4 }); ciz(true); },
  'km-i-sor': el => { const d = el.dataset.d || Y.ders, u = ui(d + '/klasik'); Object.assign(u, { y: 'isk', iq: el.dataset.v || '', ic: {}, iac: 0, bit: Date.now() + 5 * 6e4 }); if (P[d] && arr(P[d].klasik).length) u.iq = u.iq || iskSira(P[d], d)[0].id; if (Y.ders === d && Y.alt === 'klasik') ciz(true); else { uiYaz(); location.hash = `#kamp-${d}-klasik`; } },
  'km-i-ac': () => { const u = uD(); if (!u.iq) u.iq = iskSira(P[Y.ders], Y.ders)[0].id; u.iac = 1; ciz(true); },
  'km-i-is': el => { const u = uD(); u.ic = Object.assign({}, u.ic, { [el.dataset.v]: !(u.ic || {})[el.dataset.v] }); ciz(); },
  'km-i-kaydet': el => {
    const u = uD(), q = P[Y.ders].klasik.find(z => z.id === u.iq), n = q.cevap.filter((_, i) => (u.ic || {})[i]).length; yaz(iskKey(Y.ders, q.id), { p: yuzde(n / q.cevap.length) });
    if (el.dataset.v) Object.assign(u, { iq: (iskSira(P[Y.ders], Y.ders).find(z => z.id !== q.id) || q).id, ic: {}, iac: 0, bit: Date.now() + 5 * 6e4 }); else u.y = null;
    toast(`${n}/${q.cevap.length} başlık tuttu.`); ciz(true);
  },
  'km-l-ac': el => lgAc(el.dataset.v),
  'km-md-ac': el => mdAc(el.dataset.v),
  'km-kk': el => { const x = el.dataset.v, G = kirmizi(P[Y.ders]).find(g => g.L.some(z => z.x.id === x)); kartAc(Y.ders, x, [...new Set(G.L.map(z => z.x.id))]); },
  'km-bk-ac': el => pnlAc(el.dataset.t, el.dataset.v),
  'km-bk-bil': el => { yaz(pnlKey({ t: el.dataset.t, id: el.dataset.v }), { bk: Date.now() }); renderSoon(); },
  'km-l-sec': el => { ui('~lugat').s = el.dataset.v; ciz(); lgSuz(); },
  'km-l-cik': () => { const u = ui('~lugat'), d = u.don; u.q = null; u.don = 0; if (d) { uiYaz(); location.hash = `#kamp-${d}-bak`; } else ciz(true); },
  'km-l-cevir': () => { ui('~lugat').n = 1; ciz(); },
  'km-l-tur': el => {
    const L = Y.ders ? lgDers(Y.ders) : LG.t, v = el.dataset.v, a = v === 'bak' ? L.filter(t => lgR(t.id).n && !lgR(t.id).o).sort((x, y) => lgR(x.id).t - lgR(y.id).t).map(t => t.id) : v === 'cift' ? shuffle(lgCift(L).map(t => '!' + t.id), Date.now()) : shuffle(L.filter(t => !lgR(t.id).o).map(t => t.id), Date.now());
    if (!a.length) return toast('Bu listede çalışılacak terim kalmadı.'); Object.assign(ui('~lugat'), { q: a.slice(0, v === 'bak' ? 20 : 10), i: 0, n: 0, d: 0, don: 0 }); ciz(true);
  },
  'km-ks': el => pnlAc('yan', el.dataset.v),
  'km-ks-tur': () => { const d = Y.ders; Object.assign(ui('~lugat'), { q: shuffle(lgCift(lgDers(d)).map(t => '!' + t.id), Date.now()).slice(0, 10), i: 0, n: 0, d: 0, don: d }); uiYaz(); location.hash = `#kamp-${d}-lugat`; },
  'km-l-hng': el => { const u = ui('~lugat'); u.sc = el.dataset.v; u.n = 1; ciz(true); },
  'km-l-not': el => { const u = ui('~lugat'), id = u.q[u.i].replace('!', ''), ok = el.dataset.v === '1', b = ok ? (lgR(id).b || 0) + 1 : 0; yaz(lgKey(id), Object.assign({ b, n: lgR(id).n || 1 }, b >= 2 ? { o: 1 } : {}, ok ? {} : { bt: Date.now(), o: 0 })); u.d = (u.d || 0) + (ok ? 1 : 0); u.i++; u.n = 0; ciz(true); },
  'km-bs': el => { const d = Y.ders, L = P[d].cikmis.kartlar, x = L.find(z => z.id === el.dataset.v), q = L.filter(z => !z.dis && (P[d].sade && x.tur !== 'cikabilir' ? z.dk.split('/')[0] === x.dk.split('/')[0] && z.tur !== 'cikabilir' : z.dk === x.dk && !z.as && (z.tur === 'cikabilir') === (x.tur === 'cikabilir'))).map(z => z.id); Object.assign(ui(d + '/cikmis'), { q, i: q.indexOf(x.id), n: 0, c: {}, son: {}, don: d + '/' + x.dk }); uiYaz(); location.hash = `#kamp-${d}-cikmis`; },
  'km-ya': el => {
    const v = el.dataset, h = v.k + '-' + v.n, u = uD(), z = arr(P[Y.ders].cikmis.kartlar.find(x => x.id === v.k).ya)[+v.n], ok = +v.v === z.e ? 1 : 0; if ((u.ya || (u.ya = {}))[h] != null) return;
    u.ya[h] = +v.v; if (Y.alt === 'olsa') u.d = (u.d || 0) + ok; yaz(yaKey(Y.ders, v.k, v.n), { d: ok }); ciz();
  },
  'km-olsa-git': () => { uD().i++; ciz(true); },
  'km-olsa-yeni': () => { uD().q = null; ciz(true); },
  'km-ne-s': el => { const u = uD(), c = u.c || (u.c = {}), a = el.dataset.v; if (u.n) return; if (c[a]) delete c[a]; else c[a] = 1; ciz(); },
  'km-ne-bak': () => { const u = uD(), x = P[Y.ders].cikmis.kartlar.find(z => z.id === u.q[u.i]), c = u.c || {}, at = x.kur.d.filter(a => !c[a]), ok = !at.length && !x.kur.y.some(a => c[a]) ? 1 : 0; u.n = 1; u.d = (u.d || 0) + ok; yaz(neKey(Y.ders, x.id), { d: ok, e: at.join('|') }); ciz(); },
  'km-ne-git': () => { const u = uD(); u.i++; u.n = 0; u.c = {}; ciz(true); },
  'km-ne-yeni': () => { uD().q = null; ciz(true); },
  'km-g-kart': el => kartAc(Y.ders, el.dataset.v, [el.dataset.v]),
  'km-c-don': () => { const u = uD(), k = u.don; if (k.h) return kartDon(u, k); u.q = null; u.don = 0; bolumeGit(k); },
  'km-c-ac': el => { const L = P[Y.ders].cikmis.kartlar, x = L.find(z => z.id === el.dataset.v), pk = P[Y.ders], kt = pk.cikmis.katman, op = kt && x.tur === 'okul', q = L.filter(z => op ? z.tur === 'okul' && opNo(z) === opNo(x) : kt ? z.ko === x.ko && (x.bz ? z.bz === x.bz : katT(pk, z)) : z.ko === x.ko && (!z.dis || z === x) && (z.tur === 'cikabilir') === (x.tur === 'cikabilir')).map(z => z.id); Object.assign(uD(), { ak: op ? 'op-' + opNo(x) : x.ko, ab: x.bz || 0, don: 0, q, i: q.indexOf(x.id), n: 0, c: {}, son: {} }); ciz(true); },
  'km-c-tur': el => { const q = cikDeste(dersE(Y.ders), P[Y.ders], el.dataset.v); if (!q.length) return; Object.assign(uD(), { ...(/^(op-|c\d|d\d)/.test(el.dataset.v) ? { ak: el.dataset.v, ab: 0 } : {}), don: 0, q, i: 0, n: 0, c: {}, son: {} }); ciz(true); },
  'km-c-cik': () => { uD().q = null; uD().don = 0; ciz(true); },
  'km-iz': el => { const o = el.closest('.km-olay'), a = o.dataset.iz === '1' ? 0 : 1; uD().iz = (a ? '' : '-') + el.dataset.v; uiYaz(); o.dataset.iz = a; el.setAttribute('aria-pressed', !!a); },
  'km-iz-n': el => { const o = el.closest('.km-olay'), n = el.dataset.v; if (o.dataset.iz !== '1') return; o.querySelectorAll('.sec').forEach(z => z.classList.remove('sec')); o.querySelectorAll(`.km-iz[data-v="${n}"],li[data-n="${n}"]`).forEach(z => { z.classList.add('sec'); if (!z.contains(el)) z.scrollIntoView({ block: 'nearest' }); }); },
  'km-c-yuz': el => { const u = uD(); if (u.n === el.dataset.v) return; u.n = el.dataset.v; ciz(true); },
  'km-c-gec': () => { const u = uD(); Object.assign(u, { i: u.i + 1, n: 0, c: {} }); ciz(true); },
  'km-c-is': el => { const u = uD(); u.c = Object.assign({}, u.c, { [el.dataset.v]: !(u.c || {})[el.dataset.v] }); ciz(); },
  'km-c-hep': () => { const u = uD(), x = P[Y.ders].cikmis.kartlar.find(z => z.id === u.q[u.i]); u.c = Object.fromEntries(x.adim.map((_, i) => [i, true])); ciz(); },
  'km-c-git': el => {
    const u = uD(), v = +el.dataset.v, x = P[Y.ders].cikmis.kartlar.find(z => z.id === u.q[u.i]);
    if (v > 0 && x) { const ek = x.adim.map((_, i) => i).filter(i => !(u.c || {})[i]), p = ek.length ? Math.min(99, yuzde(1 - ek.length / x.adim.length)) : 100; yaz(cikKey(Y.ders, x.id), { p, e: ek.join(',') }); u.son = Object.assign({}, u.son, { [x.id]: p }); }
    Object.assign(u, { i: Math.max(0, u.i + v), n: 0, c: {} }); ciz(true);
  },
  'km-k-sor': el => { const u = ui(Y.ders + '/klasik'); Object.assign(u, { y: 'tek', q: [el.dataset.v], i: 0, o: {}, isk: {}, oku: 0, bit: Date.now() + 15 * 6e4 }); if (Y.alt === 'klasik') ciz(true); else { uiYaz(); location.hash = `#kamp-${Y.ders}-klasik`; } },
  'km-k-sinav': () => { const u = ui(Y.ders + '/klasik'); Object.assign(u, { y: 'sinav', q: klkSinav(P[Y.ders], Y.ders), i: 0, o: {}, isk: {}, oku: 0, bit: Date.now() + 75 * 6e4 }); ciz(true); },
  'km-y-cik': () => { uD().y = null; ciz(true); },
  'km-yeni-tur': () => { const p = P[Y.ders]; turBasla(p.kisa + ': yeni sorular', '#kamp-' + Y.ders, karis(yeniKeys(p, Y.ders), 'y' + Date.now()).map(i => yeniKeys(p, Y.ders)[i]).slice(0, 12)); },
  'km-k-isk': el => { const u = uD(); u.isk = Object.assign({}, u.isk, { [el.dataset.v]: 1 }); ciz(); },
  'km-y-git': el => { uD().i = +el.dataset.i; ciz(true); },
  'km-y-kalem': el => { uD().kl = el.dataset.v; ciz(); },
  'km-y-oku': () => { Object.assign(uD(), { oku: 1, i: 0 }); ciz(true); },
  'km-y-olcut': el => { const u = uD(), v = el.dataset.v; u.o = u.o || {}; u.o[v] = !u.o[v]; ciz(); },
  'km-y-kaydet': () => {
    const u = uD(), x = yzKur(P[Y.ders], u), pj = x.sorular.map((q, j) => q.olcut.reduce((t, z, m) => t + ((u.o || {})[j + '.' + m] ? z.p : 0), 0)), p = pj.reduce((a, b) => a + b, 0);
    if (Y.alt === 'klasik') { x.sorular.forEach((q, j) => yaz(klkKey(Y.ders, q.id), { p: pj[j] * 5 })); if (x.sorular.length > 1) yaz(klkKey(Y.ders, '~'), { p }); } else yaz(`${Y.ders}/yazili/${x.id}`, { p });
    u.y = null; toast(`${p} puan kaydedildi.`); ciz(true);
  },
  'km-s-basla': el => { const x = P[Y.ders].test.find(z => z.id === el.dataset.v), u = ui(Y.ders + '/test'); Object.assign(u, { y: x.id, i: 0, c: {}, oku: 0, ozet: 0, onay: 0, bit: Date.now() + x.sure * 6e4 }); ciz(true); },
  'km-p-basla': el => { const m = +el.dataset.v, u = ui(Y.ders + '/prova'); Object.assign(u, { y: '~', q: provaSec(Y.ders, provaN(m)), r: Math.random().toString(36).slice(2, 7), i: 0, c: {}, oku: 0, ozet: 0, onay: 0, bit: Date.now() + m * 6e4 }); ciz(true); },
  'km-tur-yeni': () => { OT = null; ciz(true); },
  'km-anlat-tek': el => turBasla('Kapat ve anlat', location.hash, [el.dataset.k]),
  'km-a-sure': el => { durum(el.dataset.k).bit = Date.now() + 6e4; ciz(); },
  'km-a-ac': el => { durum(el.dataset.k).n = 1; ciz(true); },
  'km-a-isaret': el => { const st = durum(el.dataset.k), v = el.dataset.v; st.ol = st.ol || {}; if (st.ol[v]) delete st.ol[v]; else st.ol[v] = 1; ciz(); },
  'km-a-bitir': el => { const key = el.dataset.k, st = durum(key), p = yuzde(Object.keys(st.ol || {}).length / kavramlar(bul(key).x).length); if (st.v) return; st.v = 1; st.ok = p >= 60 ? 1 : 0; kartNot(key, st.ok ? 3 : 1); yaz(key, { p }); otBit(key, st.ok); ciz(); gorunsun(); },
  'km-s-sec': el => { const u = uD(), id = Y.alt === 'prova' ? el.dataset.k : el.dataset.k.split('/')[2], v = +el.dataset.v; if ((u.c[id] || {}).c === v) delete u.c[id]; else u.c[id] = { c: v }; ciz(); },
  'km-s-git': el => { Object.assign(uD(), { i: +el.dataset.i, onay: 0, ozet: 0 }); ciz(true); },
  'km-s-onay': el => { uD().onay = +el.dataset.v; ciz(); },
  'km-s-gonder': () => { testGonder(); ciz(true); },
  'km-s-ozet': () => { uD().ozet = 1; ciz(true); },
  'km-s-kapat': () => { uD().y = null; ciz(true); },
  'km-n-ac': el => { const u = uD(), id = el.dataset.v, w = (u.n || {})[id], x = P[Y.ders].sinav.find(z => z.id === id); if (w && !w.s && Object.keys(w.c).length) u.y = id; else nBas(u, id, x.sorular.map(q => q.id)); ciz(true); },
  'km-n-sec': el => { const u = uD(), t = nT(), v = +el.dataset.v, id = t.q[t.i], q = P[Y.ders].sinav.find(z => z.id === u.y).sorular.find(z => z.id === id); if (t.c[id] != null) return; t.c[id] = v; sonuc(`${Y.ders}/sinav/${u.y}.${id}`, v === q.a); ciz(); gorunsun(); },
  'km-n-git': el => { Object.assign(nT(), { i: +el.dataset.i, s: 0 }); ciz(true); },
  'km-n-son': () => {
    const u = uD(), t = nT(), x = P[Y.ders].sinav.find(z => z.id === u.y), bos = t.q.findIndex(id => t.c[id] == null);
    if (bos >= 0) t.i = bos; else { t.s = 1; if (!t.y) yaz(`${Y.ders}/sinav/${x.id}`, { p: Math.round(say(q => t.c[q.id] === q.a, x.sorular) / x.sorular.length * 100) }); }
    ciz(true);
  },
  'km-n-yan': () => { const u = uD(), t = nT(), x = P[Y.ders].sinav.find(z => z.id === u.y); nBas(u, u.y, t.q.filter(id => t.c[id] !== x.sorular.find(q => q.id === id).a), 1); ciz(true); },
  'km-n-cik': (el, ev) => { if (ev && ev.preventDefault) ev.preventDefault(); uD().y = null; ciz(true); }
});
function notVer(key, g) {
  const o = OT; if (!o || o.q[o.i] !== key) return;
  kartNot(key, g, !!o.tek[key]); otBit(key, g > 1);
  if (g === 1) { o.tek[key] = 1; o.q.splice(Math.min(o.q.length, o.i + 4), 0, key); }   // aynı oturumda birkaç kart sonra yeniden
  o.i++;
  if (o.yer !== 'tur') { const z = P[Y.ders].duraklar.find(x => x.id === Y.alt); if (ilkD(Y.ders, z).every(k => (R.o[o.yer + '/' + k.id] || {}).v)) { adimBitir(Y.ders, Y.alt, 5); kartTur(Y.ders, z); } }
  ciz(true);
}
/* perdedeki kelime: dokun → aç/kapat */
function perdeKur() { const on = !!U.perde; document.querySelectorAll('.km-metin strong').forEach(s => { if (on) { s.tabIndex = 0; s.setAttribute('role', 'button'); s.setAttribute('aria-label', 'Kapalı kavram, aç'); } else ['tabindex', 'role', 'aria-label'].forEach(a => s.removeAttribute(a)); }); }
const perdeTik = s => { s.classList.toggle('ac'); if (s.classList.contains('ac')) s.removeAttribute('aria-label'); else s.setAttribute('aria-label', 'Kapalı kavram, aç'); };
document.addEventListener('click', e => { const s = e.target.closest && e.target.closest('.km-metin[data-perde="1"] strong'); if (s && !document.body.classList.contains('oki-acik')) perdeTik(s); });
document.addEventListener('keydown', e => {
  if (!ekran() || K.isTyping() || e.metaKey || e.ctrlKey || e.altKey) return;
  const s = e.target.closest && e.target.closest('.km-metin[data-perde="1"] strong');
  if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); perdeTik(s); return; }
  const k = document.querySelector('.km-kart'); if (!k || !OT) return;
  if (k.dataset.yuz === 'on' && (e.key === ' ' || e.key === 'Enter') && !e.target.closest('button,a')) { e.preventDefault(); ACT['km-cevir'](k); }
  else if (k.dataset.yuz === 'arka' && ['1', '2', '3'].includes(e.key)) { e.preventDefault(); notVer(k.dataset.k, +e.key); }
});
/* arka yüzde kaydırma: sola Bilemedim, sağa Bildim (çıkmış destesiyle aynı) */
let sw = null;
document.addEventListener('pointerdown', e => { const k = ekran() && !(e.button > 0) && e.target.closest && e.target.closest('.km-kart[data-yuz="arka"]'); if (k) sw = { k, x: e.clientX, y: e.clientY, dx: 0, yatay: null, id: e.pointerId }; }, { passive: true });
document.addEventListener('pointermove', e => {
  if (!sw || e.pointerId !== sw.id) return; const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
  if (sw.yatay === null && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) sw.yatay = Math.abs(dx) > Math.abs(dy) * 1.3;
  if (sw.yatay) { sw.dx = dx; sw.k.style.transform = `translateX(${dx}px)`; sw.k.dataset.yon = dx < -40 ? 'sol' : dx > 40 ? 'sag' : ''; }
}, { passive: true });
const swBit = e => { if (!sw || e.pointerId !== sw.id) return; const w = sw; sw = null; if (e.type === 'pointerup' && w.yatay && Math.abs(w.dx) > Math.min(110, w.k.offsetWidth * .28)) { notVer(w.k.dataset.k, w.dx < 0 ? 1 : 3); return; } w.k.style.transform = ''; w.k.dataset.yon = ''; };
document.addEventListener('pointerup', swBit); document.addEventListener('pointercancel', swBit);
setInterval(() => {
  document.querySelectorAll('[data-kalan]').forEach(el => { const s = kalanAd(+el.dataset.kalan); if (el.textContent !== s) el.textContent = s; });
  document.querySelectorAll('[data-sure]').forEach(el => { const k = +el.dataset.sure - Date.now(); el.textContent = k > 0 ? mmss(k) : 'Süre doldu'; el.classList.toggle('doldu', k <= 0); el.classList.toggle('az', k > 0 && k < 3e5); });
}, 1000);
/* bölüm listesinde bulunulan yer */
let kayR = 0;
window.addEventListener('scroll', () => { if (kayR || !ekran()) return; kayR = requestAnimationFrame(() => { kayR = 0; navIsaret(); }); }, { passive: true });
function navIsaret() {
  const L = document.querySelectorAll('.km-bl [data-nav]'); if (!L.length) return;
  let akt = null; document.querySelectorAll('.km-b').forEach(a => { if (!akt || a.getBoundingClientRect().top < 170) akt = a.id.slice(4); });
  L.forEach(b => { if (b.dataset.nav === akt) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
}

/* ================= DIŞARIYA ================= */
window.RATIO_KAMP_T = { dL: (d, dk) => { const o = P[d].duraklar.find(z => z.id === dk), u = ui(d + '/' + dk); return deneL(d, P[d], kisaO(o, u), d + '/' + dk, u); }, ilk: (d, dk) => ilkD(d, P[d].duraklar.find(z => z.id === dk)), R: () => R, U: () => U, D: () => D, plan: () => plan(), geride: () => geride().map(e => e.id), kartNot, yaz, aralik, vadeli, birlestir, temiz, P, bul, kavramlar, maddeler, maddeSoru, provaSec, zayiflar, LG: () => LG, MD: () => MD, atif, bakL, kirmizi };   // testler için (arac/kamp/test.js)
return {
  gorunum, bugunKart,
  sonra() {
    document.body.classList.toggle('km-acik', ekran());
    if (!ekran()) { if (SES.ac) sesKapat(); return; }
    lgYukle(); mdYukle(); mdIsle(document.querySelector('.km')); lgIsle(document.querySelector('.km'));
    if (U.perde) perdeKur();
    const crs = document.querySelector('.course'); if (crs) crs.textContent = 'Vize Kampı';
    document.querySelectorAll('[data-kfig]').forEach(f => {
      if (!f.querySelector('.fig-ph')) return; const [p, id] = f.dataset.kfig.split('|'), c = f.querySelector('figcaption');
      K.figYukle(p).then(() => { const ph = f.isConnected && f.querySelector('.fig-ph'); if (ph) ph.outerHTML = figIc(p, id, c ? c.textContent : ''); });
    });
    navIsaret();
    if (SES.ac) { if (!SES.L[SES.bi] || !document.getElementById(SES.L[SES.bi].id)) sesKapat(); else { document.getElementById(SES.L[SES.bi].id).classList.add('km-okunan'); sesCiz(); } }
    if (Y.gy && location.hash === Y.gy.h && (!Y.ders || P[Y.ders])) { const g = Y.gy.git; Y.gy = null; g(); }
    if (Y.git && P[Y.ders]) { const g = Y.git; Y.git = null; g(); }
  },
  yol(h) {
    const m = /^(?:(.+)-)?(d\d+|sabah|yazili|klasik|test|sinav|anlat|madde|prova|kartlar|cikmis|lugat|bak|gece|olsa|ne|tez|defter|tur)$/.exec(h || '');
    const ds = m ? m[1] || null : h || null, alt = m ? m[2] : null;
    if (SES.ac && (ds !== Y.ders || alt !== Y.alt)) sesKapat();
    if (ds !== Y.ders || alt !== Y.alt) lgKapat();
    if (OT && OT.yer !== 'tur' && OT.yer !== ds + '/' + alt) OT = null;
    Y.ders = ds; Y.alt = alt;
  },
  /* kalem kayıtlarının anahtarı: durakta bölüm notları, yazılı denemede soru başına sayfa */
  konu() {
    if (!Y.ders) return null;
    if (Y.alt === 'yazili') { const u = U.d[Y.ders + '/yazili']; return u && u.y ? `kamp-${Y.ders}-${u.y}s${u.i || 0}` : null; }
    if (Y.alt === 'klasik') { const u = U.d[Y.ders + '/klasik'], id = u && u.y && arr(u.q)[u.i || 0]; return id ? `kamp-${Y.ders}-k_${id}` : null; }
    return /^d\d/.test(Y.alt || '') ? `kamp-${Y.ders}-${Y.alt}` : null;
  },
  bagla() { KS.bind(DOC); },
  birak() { KS.stop(); KS.set('local'); },
  ice(v) { R = birlestir(R, temiz(v)); R.t = Date.now(); lsSet(LS, R); KS.schedule(0); },
  /* çevrimdışı indirme: kampların kullandığı şema dosyaları (paketler inmişken çağrılır) */
  async sekiller() {
    await dizinYukle(); if (!D) return [];
    const figs = new Set();
    for (const e of D.dersler) if (e.hazir) { await paket(e.id); if (P[e.id]) P[e.id].duraklar.forEach(o => o.tekrar.forEach(b => b.blocks.forEach(x => { if (x.t === 'fig') figs.add(x.p + '.fig.json'); }))); }
    return [...figs];
  }
};
};
