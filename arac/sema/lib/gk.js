// Genel Kamu (gk***) şemaları: krem zemin, lacivert-kahve hap kök, pembe/sarı kartlar (Gloock başlık + Literata gövde),
// koyu kırmızı bağlayıcılar. Yerleşim CSS flex/grid ile (yükseklikler içerikten), bağlayıcılar sabit geometriyle.
// Kart: ['Başlık', 'gövde satırı\nikinci satır', renk?]  renk: p (pembe) | y (sarı) | w (beyaz) ; boş gövde ''.
//   Alt liste (gk017 türü): ['Başlık', 'gövde', 'w', [[alt kart], ...]]
// Tüm yerleşimlerde k: ölçek (CSS zoom; çıktı genişliği w kalır, yazı/kutu k kat büyür).
// gk.agac({ w, kok, kartlar, sutun: [3, 2] })   kök hap + otobüs çizgisi + kart satırları (renk her satırda p,y,p… yeniden başlar)
// gk.akis({ w, kartlar, sutun: 3 })             yatay oklu akış; satır sonunda dirsekli geçiş (renk kesintisiz p,y,p…)
// gk.dikey({ w, kartlar })                      alt alta kartlar, aşağı oklar
// gk.ikili({ w, kartlar })                      iki kart, arada soluk '/'
// gk.cizelge({ w, x, satirlar: [['M.Ö. 509', 'metin']] })   tarih | halka | metin
const C = {
  zemin: '#FAF7EF', koyu: '#28201C', kirmizi: '#8E2C2C', pembe: '#FBE5E3', pembeK: '#9A3B3B',
  sari: '#F5E3B7', sariK: '#B58A45', beyaz: '#FFFFFF', gri: '#D9D3CB',
  krem: '#F7EBC6', kremK: '#A27A2E', somon: '#FCE1D4', somonK: '#9A5B3D', altin: '#A57C25',
};
const M = 17;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');
// Gloock'un en-dash'i kıl inceliğinde; başlıklarda tire Literata ile (orijinaldeki görünüm)
const escB = s => esc(s).replace(/–/g, '<span style="font-family:Literata;font-weight:500">–</span>');
const RENK = { p: [C.pembe, C.pembeK], y: [C.sari, C.sariK], w: [C.beyaz, C.pembeK], k: [C.krem, C.kremK], s: [C.somon, C.somonK] };
// palet: varsayılan pembe/sarı + kırmızı çizgi; 'h' (Hak ve Özgürlükler kısmı) krem/somon + altın çizgi
let CZ = C.kirmizi, SIRA = 'py';
const palet = o => { CZ = o.palet === 'h' ? C.altin : C.kirmizi; SIRA = o.palet === 'h' ? 'ks' : 'py'; };
const opt = o => (palet(o), Object.assign({ bf: 24.5, gf: 19.4, gl: 25.2, pad: '14px 16px 15px' }, o));

function kart(k, varsayilan, o, ek = '') {
  const [b, g, r] = k, [bg, bd] = RENK[r || varsayilan];
  return `<div style="box-sizing:border-box;background:${bg};border:2px solid ${bd};border-radius:12px;padding:${o.pad};text-align:center;color:${C.koyu};${ek}">`
    + `<div style="font:400 ${o.bf}px/1.2 Gloock;letter-spacing:-.005em">${escB(b)}</div>`
    + (g ? `<div style="font:400 ${o.gf}px/${o.gl}px Literata;margin-top:6px">${esc(g)}</div>` : '') + '</div>';
}
const sar = (w, ic, ek = '', k = 1) => `<div style="position:relative;width:${w}px;zoom:${k};background:${C.zemin};padding:${M}px ${M}px 8px;box-sizing:border-box;line-height:1.2;${ek}">${ic}</div>`;
const cizgi = (x1, y1, x2, y2, r = CZ, k = 2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${r}" stroke-width="${k}"/>`;

// Kart satırı (grid): eşit sütunlar; alt listeli kart varsa ikinci grid satırına yığılır
function satir(kartlar, n, gap, o, renkFn, ek = '') {
  let h = `<div style="display:grid;grid-template-columns:repeat(${n},1fr);column-gap:${gap}px;${ek}">`;
  kartlar.forEach((k, i) => {
    h += `<div style="grid-row:1;grid-column:${i + 1};display:flex">${kart(k, renkFn(i), o, 'flex:1')}</div>`;
    if (k[3]) h += `<div style="grid-row:2;grid-column:${i + 1};padding:0 11px">` + k[3].map((a, j) =>
      `<div style="margin:0 auto;width:1.5px;height:18px;background:${C.gri}"></div>` + kart(a, a[2] || SIRA[1], o)).join('') + '</div>';
  });
  return h + '</div>';
}

function agac(o) {
  o = opt(o); const W = (o.w || 1100) / (o.k || 1), ic = W - 2 * M;
  const sut = o.sutun || [o.kartlar.length], gap = o.gap || 21.5, kokH = 61, ara = 47;
  const cx = n => [...Array(n)].map((_, i) => M + (ic - (n - 1) * gap) / n * (i + .5) + gap * i);
  let h = `<div style="display:flex;justify-content:center"><div style="height:${kokH}px;box-sizing:border-box;padding:0 ${o.kokPad || 64}px;border-radius:999px;background:${C.koyu};color:#fff;font:400 ${o.kf || 23.5}px/${kokH}px Gloock;white-space:nowrap;position:relative;z-index:2">${escB(o.kok)}</div></div>`;
  h += '<div style="position:relative;overflow:hidden">';
  let i0 = 0; const satirlar = [];
  for (const n of sut) { satirlar.push(o.kartlar.slice(i0, i0 + n)); i0 += n; }
  satirlar.forEach((s, r) => {
    const xs = cx(s.length), by = Math.round(ara / 2);
    // otobüs: kökten/önceki satırdan inen dikey + yatay + kartlara inen kısa dikeyler
    let svg = `<svg width="${W}" height="${ara}" style="display:block;margin-left:-${M}px;overflow:visible">`;
    svg += cizgi(W / 2, r ? -2000 : 0, W / 2, by + 1);
    svg += cizgi(xs[0] - 1, by, xs[xs.length - 1] + 1, by);
    for (const x of xs) svg += cizgi(x, by, x, ara);
    svg += '</svg>';
    // ikinci satırın dikeyi, birinci satırın üstünden geçer (orijinaldeki gibi); kökün altında kalsın diye kırpılır
    h += `<div style="position:relative;${r ? 'z-index:1' : ''}">${svg}</div>`;
    h += satir(s, s.length, gap, o, i => SIRA[i % 2]);
  });
  return sar(W, h + '</div>', '', o.k);
}

function ok(w, h, yon) { // yatay (→) ya da dikey (↓) ok
  if (yon === 'd') return `<svg width="${w}" height="${h}" style="display:block;margin:0 auto">${cizgi(w / 2, 0, w / 2, h - 8)}<path d="M${w / 2 - 5} ${h - 10}L${w / 2 + 5} ${h - 10}L${w / 2} ${h}Z" fill="${CZ}"/></svg>`;
  return `<svg width="${w}" height="12" style="display:block">${cizgi(6, 6, w - 12, 6)}<path d="M${w - 14} 1L${w - 14} 11L${w - 4} 6Z" fill="${CZ}"/></svg>`;
}

function akis(o) {
  o = opt(o); const W = (o.w || 1100) / (o.k || 1), n = o.sutun || o.kartlar.length, gap = o.gap || 46.5, ic = W - 2 * M;
  const cw = (ic - (n - 1) * gap) / n, satirlar = [];
  for (let i = 0; i < o.kartlar.length; i += n) satirlar.push(o.kartlar.slice(i, i + n));
  let h = '', idx = 0;
  satirlar.forEach((s, r) => {
    if (r) { // dirsek: önceki satırın son kartının altından bu satırın ilk kartının üstüne
      const x1 = (n - 1) * (cw + gap) + cw / 2, x2 = cw / 2, H = o.satirAra || 40;
      h += `<svg width="${ic}" height="${H}" style="display:block">${cizgi(x1, 0, x1, H / 2 + 1)}${cizgi(x1 + 1, H / 2, x2 - 1, H / 2)}${cizgi(x2, H / 2 - 1, x2, H)}</svg>`;
    }
    h += `<div style="display:flex;align-items:stretch">`;
    s.forEach((k, i) => {
      if (i) h += `<div style="flex:0 0 ${gap}px;display:flex;align-items:center;justify-content:center">${ok(gap, 12)}</div>`;
      h += `<div style="flex:0 0 ${cw}px;display:flex">${kart(k, SIRA[idx++ % 2], o, 'flex:1')}</div>`;
    });
    h += '</div>';
  });
  return sar(W, h, '', o.k);
}

function dikey(o) {
  o = opt(Object.assign({ bf: 27, gf: 21.2, gl: 27.5, pad: '15px 40px 16px' }, o)); const W = (o.w || 983) / (o.k || 1), ara = o.ara || 40;
  return sar(W, o.kartlar.map((k, i) => (i ? `<div>${ok(14, ara, 'd')}</div>` : '') + kart(k, SIRA[i % 2], o)).join(''), 'padding-left:18px;padding-right:20px', o.k);
}

function ikili(o) {
  o = opt(o); const W = (o.w || 1100) / (o.k || 1);
  let h = `<div style="display:flex;align-items:stretch">${kart(o.kartlar[0], SIRA[0], o, 'flex:1')}`;
  h += `<div style="flex:0 0 35px;display:flex;align-items:center;justify-content:center;font:300 26px Literata;color:#C9C3BA">/</div>`;
  return sar(W, h + kart(o.kartlar[1], SIRA[1], o, 'flex:1') + '</div>', '', o.k);
}

function cizelge(o) {
  const W = o.w || 1055, X = o.x || 241, ara = o.ara || 51, ust = o.ust || 0;
  let h = `<div style="position:relative;width:${W}px;background:${C.zemin};padding:${M + ust}px 0 18px;box-sizing:border-box">`;
  h += `<div style="position:absolute;left:${X - 1.5}px;top:${M - 2}px;bottom:8px;width:3px;background:${C.gri}"></div>`;
  for (const [t, m] of o.satirlar) {
    h += `<div style="position:relative;display:flex;align-items:flex-start;min-height:${o.satirH || 34}px;margin-bottom:${ara - (o.satirH || 34)}px">`;
    h += `<div style="position:absolute;right:${W - X + 27}px;top:${o.tUst ?? -2}px;font:400 ${o.tf || 28.5}px/1.2 Gloock;color:${C.kirmizi};white-space:nowrap">${esc(t)}</div>`;
    h += `<div style="position:absolute;left:${X - 9}px;top:${o.nUst ?? 9}px;width:18px;height:18px;box-sizing:border-box;border-radius:50%;border:3px solid ${C.kirmizi};background:${C.zemin}"></div>`;
    h += `<div style="margin-left:${X + 32}px;margin-right:${o.sag || 12}px;font:400 ${o.mf || 21.8}px/${o.ml || 29}px Literata;color:${C.koyu}">${esc(m)}</div></div>`;
  }
  return h + '</div>';
}

module.exports = { agac, akis, dikey, ikili, cizelge, kart, C };
