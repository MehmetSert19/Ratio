// Devletler Umumi (uh***) şemaları: krem zemin, koyu hap kök + gri otobüs bağlayıcı + beyaz kartlar (kırmızı/altın kenar,
// Gloock başlık sola yaslı + gri Literata gövde); dikey zaman çizelgesi (Plex Mono tarih, dolu nokta, Literata metin).
// uh.agac({ kok, kartlar: [['Başlık', 'gövde\nsatır'], ...], sutun?: [4, 3], w? })   renk sırası kırmızı, altın, kırmızı…; kart[2] = 'r'|'a'
// uh.cizelge({ w, x, satirlar: [['M.Ö. ~2800', 'metin'], ...], tc? })              x: tarih sütununun sağ kenarı
const C = { zemin: '#FAF7EF', koyu: '#241D19', r: '#9A3B3B', a: '#B58A45', gri: '#67645C', govde: '#6E655C', kart: '#FFFDF8',
  nr: '#9A2E2E', na: '#C08A3A', tarih: '#8E2C2C', cizgi: '#D9D3CB' };
// palet 'm' (us***): açık mavi zemin, lacivert-mavi kök, lacivert/altın kenar, beyazımsı kart, mavi tarih + halka nokta
const P = { r: { zemin: '#FAF7EF', kok: '#241D19', r: '#9A3B3B', a: '#B58A45', kart: '#FFFDF8', gri: '#67645C', govde: '#6E655C', tarih: '#8E2C2C', halka: false, tablo: '#F0EBE1', cizgi: '#D9D3CB', yazi: '#241D19' },
  m: { zemin: '#F5F7FB', kok: '#1F4785', r: '#26416A', a: '#C9A766', kart: '#F4F8FB', gri: '#5A6A8A', govde: '#3A4152', tarih: '#2E4A86', halka: true, tablo: '#E8EDF5', cizgi: '#DDE2EA', tw: 400, yazi: '#1C2333', kokY: 7, kokH: 48, kir4: [19, 24], gen: { 2: [522, 21], 3: [341, 21.5] } } };
let K = P.r;
const pal = o => { K = P[o.palet || 'r']; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>').replace(/→/g, '<span style="font:400 .72em Inter;vertical-align:.1em">→</span>');
// orijinal üretici satırları karakter sayısıyla kırıyor (açgözlü): başlık 4'lüde 18, 3'lüde 24; gövde 25 / 36
// Gloock'un tireleri kıl inceliğinde: başlık/kökte Literata ile
const escB = s => esc(s).replace(/[–—]/g, m => `<span style="font-family:Literata;font-weight:500">${m}</span>`);
const kir = (t, n) => t.split('\n').map(p => { const o = []; let c = ''; for (const w of p.split(' ')) { if (c && (c + ' ' + w).length > n) { o.push(c); c = w; } else c = c ? c + ' ' + w : w; } o.push(c); return o.join('\n'); }).join('\n');
const KIR = { 1: [30, 52], 2: [30, 52], 3: [26, 34], 4: [19, 25], 5: [14, 18] };
const GEN = { 1: [520, 25], 2: [520, 25], 3: [338, 26], 4: [252, 19], 5: [198, 19] };

function kart(k, r, o, n) {
  r = K[r];
  const [tl, gl] = o.kir || (n === 4 && K.kir4) || KIR[n];
  return `<div style="box-sizing:border-box;flex:1;background:${K.kart};border:2px solid ${r};border-radius:10px;padding:${o.kp || '11px 14px 21px 13px'};color:${C.koyu};text-align:left;color:${K.yazi}">`
    + `<div style="font:400 ${o.bf || 22}px/${o.bl || 25.5}px Gloock;letter-spacing:-.01em;white-space:nowrap">${escB(kir(k[0], tl))}</div>`
    + (k[1] ? `<div style="font:400 ${o.gf || 17.8}px/${o.gl || 22}px Literata;color:${K.govde};margin-top:${o.gm || 8}px;white-space:nowrap">${esc(kir(k[1], gl))}</div>` : '') + '</div>';
}

function agac(o) {
  pal(o);
  const W = o.w || 1100, sut = o.sutun || [o.kartlar.length];
  let h = `<div style="display:flex;justify-content:center;padding-top:${o.kokY || K.kokY || 23}px"><div style="height:${K.kokH || 54}px;box-sizing:border-box;padding:0 ${o.kokPad || 68}px;border-radius:999px;background:${K.kok};color:#fff;font:400 ${o.kf || 22}px/${K.kokH || 54}px Gloock;white-space:nowrap;position:relative;z-index:2">${escB(o.kok)}</div></div>`;
  let i0 = 0;
  sut.forEach((n, r) => {
    const [kw, gap] = o.gen || (K.gen && K.gen[n]) || GEN[n], tw = n * kw + (n - 1) * gap, x0 = (W - tw) / 2;
    const xs = [...Array(n)].map((_, i) => x0 + kw / 2 + i * (kw + gap));
    const ara = r ? (o.ara2 || 40) : 55, by = r ? ara / 2 : 29;
    let svg = `<svg width="${W}" height="${ara}" style="display:block;overflow:visible">`;
    svg += `<line x1="${W / 2}" y1="${r ? -2000 : 0}" x2="${W / 2}" y2="${by}" stroke="${K.gri}" stroke-width="1.8"/>`;
    if (n > 1) svg += `<line x1="${xs[0] - .9}" y1="${by}" x2="${xs[n - 1] + .9}" y2="${by}" stroke="${K.gri}" stroke-width="1.8"/>`;
    for (const x of xs) svg += `<line x1="${x}" y1="${by}" x2="${x}" y2="${ara}" stroke="${K.gri}" stroke-width="1.8"/>`;
    h += `<div style="position:relative;z-index:${r ? 1 : 0}">${svg}</svg></div>`;
    h += `<div style="display:flex;gap:${gap}px;padding-left:${x0}px;position:relative;z-index:2">` + o.kartlar.slice(i0, i0 + n).map((k, i) =>
      `<div style="display:flex;width:${kw}px">${kart(k, k[2] || 'ra'[(o.renkSurer ? i0 + i : i) % 2], o, n)}</div>`).join('') + '</div>';
    i0 += n;
  });
  return `<div style="width:${W}px;background:${K.zemin};padding-bottom:${o.alt || 10}px;overflow:hidden">${h}${o.ek || ''}</div>`;
}

function cizelge(o) {
  pal(o);
  const X = o.x || 172, ara = o.ara || 44.4, n = o.satirlar.length, y0 = o.y0 || 40.5;
  const H = o.h || Math.round(y0 + ara * (n - 1) + 43.5);
  let h = `<div style="position:relative;width:${o.w}px;height:${H}px;background:${K.zemin}">`;
  h += `<div style="position:absolute;left:${X + 23.5}px;top:${y0 - 22}px;height:${ara * (n - 1) + 44}px;width:3px;background:${K.cizgi}"></div>`;
  o.satirlar.forEach(([t, m], i) => {
    const y = y0 + i * ara;
    h += `<div style="position:absolute;right:${o.w - X}px;top:${y - 12}px;font:${K.tw || 500} ${o.tf || 17.5}px/24px IBM Plex Mono;color:${o.tc || K.tarih};white-space:nowrap">${esc(t)}</div>`;
    h += `<div style="position:absolute;left:${X + 25 - (o.ns || 14) / 2}px;top:${y - (o.ns || 14) / 2}px;width:${o.ns || 14}px;height:${o.ns || 14}px;border-radius:50%;${K.halka ? `box-sizing:border-box;border:3px solid ${i % 2 ? '#C9A766' : '#2E4A86'};background:${K.zemin}` : `background:${i % 2 ? C.na : C.nr}`}"></div>`;
    h += `<div style="position:absolute;left:${X + (o.mx || 60)}px;top:${y - 13}px;font:400 ${o.mf || 19}px/26px Literata;color:${K.yazi};white-space:nowrap">${esc(m)}</div>`;
  });
  return h + '</div>';
}

// uh.liste({ palet, kok, kartlar }) — sol üstte kök hap, soldan inen çizgi, alt alta tam genişlik kartlar (us001, us012)
function liste(o) {
  pal(o); const W = o.w || 1100;
  let h = `<div style="padding:${o.kokY || 9}px 0 0 18px"><div style="display:inline-block;height:50px;box-sizing:border-box;padding:0 ${o.kokPad || 40}px;border-radius:25px;background:${K.kok};color:#fff;font:400 ${o.kf || 24.5}px/50px Gloock;white-space:nowrap">${escB(o.kok)}</div></div>`;
  h += `<div style="padding:${o.ust || 27}px 18px 0 97px;display:flex;flex-direction:column;gap:${o.gap || 14.5}px">`;
  o.kartlar.forEach((k, i) => {
    const r = K[k[2] || 'ra'[i % 2]], ust = i ? (o.gap || 14.5) : (o.ust || 27);
    h += `<div style="position:relative;min-height:${o.kh ?? 91}px;display:flex">`
      + `<div style="position:absolute;left:-39px;top:${-ust - 1}px;width:2px;${i < o.kartlar.length - 1 ? 'bottom:0' : `height:${ust + 30}px`};background:${K.gri}"></div>`
      + `<div style="position:absolute;left:-39px;top:27px;width:39px;height:2px;background:${K.gri}"></div>`
      + `<div style="flex:1;box-sizing:border-box;background:${K.kart};border:2px solid ${r};border-radius:10px;padding:${o.kp || '11px 16px 14px'};color:${K.yazi}">`
      + `<div style="font:400 ${o.bf || 22}px/26px Gloock;letter-spacing:-.01em">${escB(k[0])}</div>`
      + (k[1] ? `<div style="font:400 ${o.gf || 17.5}px/22px Literata;margin-top:7px">${esc(k[1])}</div>` : '') + '</div></div>';
  });
  return `<div style="width:${W}px;background:${K.zemin};padding-bottom:${o.alt || 9}px">${h}</div></div>`;
}

module.exports = { liste, agac, cizelge, kart, esc, C };
