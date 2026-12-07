// Anayasa (ao***) şemaları: açık mavi-gri zemin #F5F7FB, lacivert/altın vurgulu beş kalıp. Koordinatlar orijinal piksel uzayında (genişlik 1100).
// ao.adim({ satirlar: [['Başlık', 'metin', 'y'?], ...], ay?: 342 })            numaralı satırlar (yuvarlak numara + başlık|metin kutusu); 'y' = altın kenar
// ao.agac({ kok, satirlar: [[['Başlık','gövde','y'?], ...], [...]] })           kök hap + otobüs bağlayıcı + kart sıraları (her sıra tam genişliğe eşit bölünür)
// ao.kars({ sol, sag, satirlar: [['sol hücre', 'ORTA ETİKET', 'sağ hücre'], ...] })  iki sütun karşılaştırma (lacivert / altın başlık hapı, ortada mono etiket)
// ao.zaman({ noktalar: [['1808', 'm'|'a'], ...], xs: [93, ...] })               yatay zaman çizgisi (xs: nokta merkezleri; yoksa x0..x1 eşit aralık)
// ao.cubuk({ w, h, x0, x1, y0, ara, max, satirlar: [['etiket', 408], ...] })    yatay çubuk grafik (x0..x1 = gri alan; max değer x1'e ulaşır)
// Ortak: metinde '\n' satır kırar; o.ek ham HTML ekler; o.h verilirse yükseklik sabitlenir.
const C = { zemin: '#F5F7FB', koyu: '#161C2C', mavi: '#2E4A86', lac: '#23468A', kart: '#E1E9FB', sari: '#F6E7B9', altin: '#C9A766', altinB: '#C49A45',
  ab: '#7A5A1E', yazi: '#1C2333', gri: '#5F646B', ayr: '#B9C0DC', etk: '#E9EDF2', etkK: '#D3D9E2', etkY: '#3F4754', kenarM: '#B3C1E3', kenarS: '#D9BC7C' };
// tireli sözcükler orijinalde tireden kırılmıyor
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/[^\s<>]+-[^\s<>]+/g, m => `<span style="white-space:nowrap">${m}</span>`).replace(/\n/g, '<br>');
const kap = (o, ic, h) => `<div style="position:relative;width:${o.w || 1100}px;${h ? `height:${h}px;` : ''}background:${C.zemin};overflow:hidden">${ic}${o.ek || ''}</div>`;

function adim(o) {
  const ay = o.ay || 342, bx = o.bx || 82, cx = o.cx || 38, W = o.w || 1100;
  let h = `<div style="padding:${o.ust ?? 25}px 0 ${o.alt ?? 7}px;display:flex;flex-direction:column;gap:${o.gap || 15}px">`;
  o.satirlar.forEach((s, i) => {
    const y = s[2] === 'y', son = i === o.satirlar.length - 1;
    h += `<div style="position:relative;margin-left:${bx}px;width:${(o.bw || W - bx - 18)}px;display:flex">`
      + `<div style="position:absolute;left:${cx - bx - 20.5}px;top:50%;margin-top:-20.5px;width:41px;height:41px;border-radius:50%;background:${C.koyu};color:#fff;font:400 17px/41px Inter;text-align:center;z-index:2">${i + 1}</div>`
      + (son ? '' : `<div style="position:absolute;left:${cx - bx - 1}px;top:50%;bottom:-13px;width:2px;background:${C.gri}"></div>`)
      + `<div style="flex:1;display:flex;align-items:center;box-sizing:border-box;min-height:${o.mh || 65}px;background:${C.kart};border:2px solid ${y ? C.altin : C.mavi};border-radius:12px;padding:${o.pad ?? 7}px 0">`
      + `<div style="width:${ay - bx - 2}px;box-sizing:border-box;padding:10px 14px 10px 21px;font:400 ${o.bf || 23.6}px/27px Gloock;color:${C.mavi};letter-spacing:-.01em;flex:none">${esc(s[0])}</div>`
      + `<div style="align-self:stretch;width:2px;background:${C.ayr};margin:${o.am ?? 3}px 0;flex:none"></div>`
      + `<div style="flex:1;padding:${o.mp ?? 10}px ${o.sagP ?? 44}px ${o.mp ?? 10}px 20px;font:400 ${o.mf || 19.5}px/25px Literata;color:${C.yazi}">${esc(s[1])}</div></div></div>`;
  });
  return kap(o, h + '</div>', o.h);
}

function kart(k, o, n) {
  const y = k[2] === 'y';
  return `<div style="flex:1;box-sizing:border-box;background:${y ? C.sari : C.kart};border:2px solid ${y ? C.altin : C.mavi};border-radius:12px;padding:${o.kp || (n > 3 ? '10px 16px 28px' : n > 2 ? '10px 8px 28px' : '10px 16px 28px')};text-align:center">`
    + `<div style="padding:0 ${o.tp ?? (n === 3 ? 20 : 0)}px;font:400 ${o.bf || 24.4}px/27px Gloock;color:${y ? C.ab : C.mavi};letter-spacing:-.01em">${esc(k[0])}</div>`
    + (k[1] ? `<div style="font:400 ${o.gf || 19.6}px/${o.gl || 25}px Literata;color:${C.yazi};margin-top:${o.gm ?? 6}px">${esc(k[1])}</div>` : '') + '</div>';
}

function agac(o) {
  const W = o.w || 1100, m = o.kenar ?? 18, gap = o.ara ?? 18, cz = o.cizgi || C.gri;
  let h = `<div style="display:flex;justify-content:center;padding-top:${o.kokY ?? 37}px"><div style="height:${o.kokH || 54}px;box-sizing:border-box;padding:0 ${o.kokPad ?? 36}px;min-width:${o.kokMin ?? 292}px;text-align:center;border-radius:999px;background:${C.koyu};color:#fff;font:400 ${o.kf || 22.2}px/${o.kokH || 54}px Gloock;white-space:nowrap;position:relative;z-index:2">${esc(o.kok)}</div></div>`;
  o.satirlar.forEach((sr, r) => {
    const n = sr.length, kw = (W - 2 * m - (n - 1) * gap) / n, xs = sr.map((_, i) => m + kw / 2 + i * (kw + gap));
    const ara = r ? (o.ara2 ?? 61) : (o.ara1 ?? 47), by = r ? ara - (o.bus2 ?? 24) : (o.bus1 ?? 24);
    let s = `<svg width="${W}" height="${ara}" style="display:block;overflow:visible">`;
    s += `<line x1="${W / 2}" y1="0" x2="${W / 2}" y2="${by}" stroke="${cz}" stroke-width="1.8"/>`;
    if (n > 1) s += `<line x1="${xs[0] - .9}" y1="${by}" x2="${xs[n - 1] + .9}" y2="${by}" stroke="${cz}" stroke-width="1.8"/>`;
    for (const x of xs) s += `<line x1="${x}" y1="${by}" x2="${x}" y2="${ara}" stroke="${cz}" stroke-width="1.8"/>`;
    h += `<div style="position:relative;z-index:${r ? 1 : 0}">${s}</svg></div>`;
    h += `<div style="display:flex;gap:${gap}px;padding:0 ${m}px;position:relative;z-index:2">` + sr.map(k => kart(k, o, n)).join('') + '</div>';
  });
  return kap(o, `<div style="padding-bottom:${o.alt ?? 9}px">${h}</div>`, o.h);
}

function kars(o) {
  const c1 = o.c1 || [18, 375], c2 = o.c2 || [393, 707], c3 = o.c3 || [725, 1082];
  const hap = (t, r, c) => `<div style="position:absolute;left:${c[0]}px;width:${c[1] - c[0]}px;top:${o.ust ?? 26}px;height:${o.hapH || 52}px;border-radius:999px;background:${r};color:#fff;font:400 ${o.hf || 23.2}px/${o.hapH || 52}px Gloock;text-align:center;white-space:nowrap;overflow:hidden;display:flex;justify-content:center"><span style="flex:none">${esc(t)}</span></div>`;
  let h = hap(o.sol, C.lac, c1) + hap(o.sag, C.altinB, c3);
  h += `<div style="position:relative;margin-left:${c1[0]}px;padding:${(o.ust ?? 26) + (o.hapH || 52) + (o.ara1 ?? 16)}px 0 ${o.alt ?? 8}px;display:grid;grid-template-columns:${c1[1] - c1[0]}px ${c2[1] - c2[0]}px ${c3[1] - c3[0]}px;column-gap:${c2[0] - c1[1]}px;row-gap:${o.gap ?? 8}px">`;
  const hc = (t, sari) => `<div style="box-sizing:border-box;min-height:${o.mh || 50}px;display:flex;align-items:center;justify-content:center;text-align:center;background:${sari ? C.sari : C.kart};border:1.5px solid ${sari ? C.kenarS : C.kenarM};border-radius:10px;padding:${o.pv ?? 11}px ${o.hp ?? 8}px;font:400 ${o.f || 19.9}px/${o.l || 25}px Literata;color:${C.yazi}"><div>${esc(t)}</div></div>`;
  for (const s of o.satirlar) {
    h += hc(s[0], 0) + `<div style="display:flex;align-items:center"><div style="flex:1;height:40px;box-sizing:border-box;border-radius:999px;background:${C.etk};border:1.5px solid ${C.etkK};font:400 ${o.ef || 15.2}px/37px IBM Plex Mono;letter-spacing:.05em;color:${C.etkY};text-align:center;white-space:nowrap">${esc(s[1])}</div></div>` + hc(s[2], 1);
  }
  return kap(o, h + '</div>', o.h);
}

function zaman(o) {
  const W = o.w || 1100, n = o.noktalar.length, x0 = o.x0 ?? 93, x1 = o.x1 ?? (W - 93), y = o.y ?? 67;
  const xs = o.xs || o.noktalar.map((_, i) => x0 + i * (x1 - x0) / (n - 1));
  let h = `<div style="position:absolute;left:${o.c0 ?? 18}px;right:${W - (o.c1 ?? 1082)}px;top:${y - 1.25}px;height:2.5px;background:${C.koyu}"></div>`;
  o.noktalar.forEach(([t, r], i) => {
    h += `<div style="position:absolute;left:${xs[i] - 9}px;top:${y - 9}px;width:18px;height:18px;border-radius:50%;background:${r === 'a' ? C.altinB : C.lac}"></div>`
      + `<div style="position:absolute;left:${xs[i] - 150}px;width:300px;top:${y - (o.ty ?? 39)}px;text-align:center;font:400 ${o.tf || 19}px/22px IBM Plex Mono;color:${C.mavi};white-space:nowrap">${esc(t)}</div>`;
  });
  return kap(o, h, o.h || 87);
}

function cubuk(o) {
  const { x0, x1 } = o, y0 = o.y0, ara = o.ara, max = o.max || Math.max(...o.satirlar.map(s => s[1]));
  const a0 = o.a0 ?? 12, a1 = o.a1 ?? o.h - 11;
  // izgara: n bölmeli dikey ızgara çizgileri (gri alan yerine)
  let h = o.izgara ? [...Array(o.izgara + 1)].map((_, k) => `<div style="position:absolute;left:${x0 + k * (x1 - x0) / o.izgara - .75}px;width:1.5px;top:${a0}px;height:${a1 - a0}px;background:#D3D9E2"></div>`).join('')
    : `<div style="position:absolute;left:${x0}px;width:${x1 - x0}px;top:${a0}px;height:${a1 - a0}px;background:${o.alan || '#D8DEE7'}"></div>`;
  o.satirlar.forEach(([t, v], i) => {
    const y = y0 + i * ara, bw = (x1 - x0) * v / max, bh = o.bh || 27;
    h += `<div style="position:absolute;right:${o.w - x0 + (o.ex ?? 15)}px;top:${y - 15}px;font:400 ${o.f || 20.6}px/30px Literata;color:${C.yazi};white-space:nowrap">${esc(t)}</div>`
      + (v ? `<div style="position:absolute;left:${x0}px;top:${y - bh / 2}px;width:${bw}px;height:${bh}px;border-radius:5px;background:${C.lac}"></div>` : '')
      + `<div style="position:absolute;left:${x0 + bw + (o.vx ?? 12)}px;top:${y - 12 + (o.vy ?? 2)}px;font:400 ${o.vf || 19}px/24px IBM Plex Mono;color:#6E7480;white-space:nowrap">${v}</div>`;
  });
  return kap(o, h, o.h);
}

module.exports = { adim, agac, kars, zaman, cubuk, kart, esc, C };
