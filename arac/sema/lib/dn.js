// Deniz Hukuku (dn***) şemaları: beyaz zemin, açık mavi çerçeve; lacivert hap kök + yatay çizgi + renkli üst kenarlı kartlar
// (Inter kalın başlık + Literata madde), yatay çubuk grafik, serbest SVG çizimler için çerçeve.
// dn.agac({ kok, kartlar: [['Başlık', ['madde', ...]], ...], w? })   kart renkleri sırayla mavi, altın, yeşil, mavi…; renk: kart[2] = 'm'|'a'|'y'
// dn.cubuk({ baslik, satirlar: [['etiket', değer, renk?], ...] })     renk sırayla lacivert, altın, yeşil
// dn.cerceve(icHtml, { h })                                         düz çerçeve (çizimler için)
const C = {
  lac: '#1D3873', cer: "#BFD0E0", yazi: '#1C1F26',
  m: ['#3160AC', '#E4EEFA'], a: ['#B57A08', '#FDF2DA'], y: ['#287E4A', '#E3F6EA'],
  bar: { m: '#1D3873', a: '#B57A08', y: '#287E4A' },
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>').replace(/→/g, '<span style="font:400 .78em Inter;vertical-align:.08em">→</span>');
const SIRA = 'may';

function cerceve(ic, o = {}) {
  const w = o.w || 1100;
  return `<div style="width:${w}px;background:#fff;padding:4px;box-sizing:border-box;${o.h ? `height:${o.h}px;` : ''}">`
    + `<div style="box-sizing:border-box;height:100%;border:2px solid ${C.cer};border-radius:16px;background:#fff;position:relative;padding:${o.pad || '0'}">${ic}</div></div>`;
}

function kart(k, r, o) {
  const [bd, bg] = C[r];
  // madde '>' ile başlarsa alt madde (girintili, gri, küçük)
  const mad = (k[1] || []).map(m => { const alt = m[0] === '>'; if (alt) m = m.slice(1).trim();
    return `<div style="position:relative;padding-left:22px;margin-top:${o.ma || 3}px;${alt ? 'margin-left:18px;color:#5E636C;font-size:17.3px;line-height:23.5px' : ''}"><span style="position:absolute;left:0;top:${alt ? 8 : o.nokta || 9}px;width:${alt ? 5 : 6}px;height:${alt ? 5 : 6}px;border-radius:50%;background:#2F5AA0"></span>${esc(m)}</div>`; }).join('');
  return `<div style="box-sizing:border-box;flex:1;min-width:0;background:${bg};border:2px solid ${bd};border-top-width:6px;border-radius:9px;padding:${o.kp || '12px 16px 16px'};color:${C.yazi}">`
    + (o.numara && /^\d+\. /.test(k[0])
      ? `<div style="display:flex;gap:6px;padding-left:11px;margin-top:5px;font:700 ${o.bf || 19}px/${o.bl || 24}px Inter;letter-spacing:-.003em"><span style="color:#3160AC">${k[0].split(' ')[0]}</span><span>${esc(k[0].replace(/^\S+ /, ''))}</span></div>`
      : `<div style="font:700 ${o.bf || 19}px/${o.bl || 25}px Inter;letter-spacing:-.003em">${esc(k[0])}</div>`)
    + (mad ? `<div style="font:400 ${o.gf || 18.1}px/${o.gl || 24}px Literata;letter-spacing:-.007em;margin-top:${o.bm || 6}px">${mad}</div>` : '') + '</div>';
}

function agac(o) {
  const n = o.kartlar.length, gap = o.gap || 19;
  const kok = `<div style="display:flex;justify-content:center;padding-top:${o.kokY || 25}px"><div style="height:56px;box-sizing:border-box;padding:0 ${o.kokPad || 36}px;border-radius:999px;background:${C.lac};color:#fff;font:700 ${o.kf || 21.5}px/56px Inter;white-space:nowrap">${esc(o.kok)}</div></div>`;
  const cizgi = `<div style="position:relative;height:47px"><div style="position:absolute;left:545px;top:0;width:2px;height:25px;background:#294A78"></div><div style="position:absolute;left:25px;right:25px;top:24px;height:2px;background:#22406E"></div></div>`;
  // sutun: [4, 1] → satırlar; renk sırası satırlar boyunca sürer
  const sut = o.sutun || [n]; let i0 = 0, kartlar = '';
  sut.forEach((m, r) => {
    const w = o.kw || ({ 1: 367, 2: 367, 3: 334, 4: 245.5, 5: 192 }[m]);
    kartlar += `<div style="display:flex;justify-content:center;gap:${gap}px;padding:0 25px;${r ? `margin-top:${o.sara || 19}px` : ''}">` + o.kartlar.slice(i0, i0 + m).map((k, j) =>
      `<div style="display:flex;width:${w}px">${kart(k, k[2] || SIRA[(i0 + j) % 3], o)}</div>`).join('') + '</div>';
    i0 += m;
  });
  return cerceve(kok + cizgi + kartlar + `<div style="height:${o.alt || 24}px"></div>`, o);
}

function cubuk(o) {
  const max = Math.max(...o.satirlar.map(s => s[1])), x0 = 379, L = o.L || 557;
  let h = `<div style="padding:${o.ust || 22}px 0 0 25px;font:700 21px/30px Inter;color:${C.lac};letter-spacing:-.003em">${esc(o.baslik)}</div>`;
  h += `<div style="padding-top:${o.ara || 9}px">`;
  o.satirlar.forEach((s, i) => {
    const bw = Math.max(5, s[1] / max * L), r = s[2] || ['m', 'a', 'y'][i % 3];
    h += `<div style="position:relative;height:40.5px;font:400 19.5px/40.5px Inter;color:${C.yazi}">`
      + `<div style="position:absolute;left:10px;width:${363 - 10}px;display:flex;justify-content:flex-end;overflow:hidden;white-space:nowrap"><span>${esc(s[0])}</span></div>`
      + `<div style="position:absolute;left:${x0}px;top:7.5px;width:${bw}px;height:26px;border-radius:4px;background:${C.bar[r]}"></div>`
      + `<div style="position:absolute;left:${x0 + bw + 11}px;font-weight:600;white-space:nowrap">${esc(s[3] || String(s[1]))}</div></div>`;
  });
  return cerceve(h + `</div><div style="height:${o.alt || 34}px"></div>`, o);
}


// dn.akis({ h, kutular: [[x, y, w, h, 'Başlık', 'alt satır\nalt satır', stil]], oklar: [[x1, y1, x2, y2, egri?]], yazilar: [[x, y, 'metin', stil]] })
// kutu stilleri: u (üst: açık mavi), b (beyaz), y (yeşil), a (altın), k (kırmızı), l (altın liste: sola yaslı satırlar)
// yazı stilleri: n (gri dipnot), k (koyu lacivert kalın), g (gri küçük)
const KS = { u: ['#EBF1F8', '#1D3873', '#1D3873'], b: ['#fff', '#1D3873', '#1D3873'], y: ['#E7F2E9', '#4E9A6A', '#2E7D4F'],
  a: ['#FBF0DB', '#D9A94A', '#8A5A00'], k: ['#F6E4E0', '#C0574A', '#B0402F'], l: ['#FFF9EC', '#D9A94A', '#8A5A00'] };
const YS = { n: 'font:400 13.5px/20px Inter;color:#5F6670', k: 'font:600 14.5px/20px Inter;color:#1D3873', g: 'font:400 13px/18px Inter;color:#6B7280' };
function akis(o) {
  let h = `<div style="position:relative;height:${o.h - 8}px">`;
  let sv = `<svg width="1092" height="${o.h - 8}" style="position:absolute;left:-2px;top:-6px;overflow:visible">`;
  for (const [x1, y1, x2, y2, egri] of o.oklar || []) {
    const d = egri ? `M${x1} ${y1}C${x1} ${y1 + 22} ${x2} ${y1 + 14} ${x2} ${y2 - 9}` : `M${x1} ${y1}L${x2} ${y2 - 9}`;
    sv += `<path d="${d}" fill="none" stroke="#1D3873" stroke-width="2"/><path d="M${x2 - 6.5} ${y2 - 11}L${x2 + 6.5} ${y2 - 11}L${x2} ${y2}Z" fill="#1D3873"/>`;
  }
  h += sv + '</svg>';
  for (const [x, y, w, kh, t, a, st] of o.kutular) {
    const [bg, bd, c] = KS[st || 'b'];
    const liste = st === 'l';
    h += `<div style="position:absolute;left:${x - 6}px;top:${y - 6}px;width:${w}px;height:${kh}px;box-sizing:border-box;background:${bg};border:2px solid ${bd};border-radius:8px;display:flex;flex-direction:column;justify-content:center;${liste ? 'align-items:flex-start;padding:0 22px' : 'align-items:center;text-align:center;padding:0 8px'}">`
      + (t ? `<div style="font:600 ${o.tf || 15}px/${liste ? 23.5 : 20}px Inter;color:${c}">${esc(t)}</div>` : '')
      + (a ? `<div style="font:400 13.5px/20px Inter;color:#6B7280">${esc(a)}</div>` : '') + '</div>';
  }
  for (const [x, y, t, st] of o.yazilar || []) { const W = 2 * Math.min(x - 6, 1086 - x); h += `<div style="position:absolute;left:${x - 6 - W / 2}px;width:${W}px;top:${y - 16}px;text-align:center;${YS[st || 'n']}">${esc(t)}</div>`; }
  return cerceve(h + '</div>', { h: o.h });
}

// Serbest çizim (orijinal piksel koordinatları): dn.sahne(H, svgIc); dn.T(x, y, 'metin', { s, w, c, a }); dn.panel(x, y, w, h, 'başlık', renk)
const xe = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-family="Inter" font-size="${o.s || 13}" font-weight="${o.w || 400}" fill="${o.c || '#5F6670'}" text-anchor="${o.a || 'middle'}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${xe(t)}</text>`;
const panel = (x, y, w, h, t, c = '#1D3873') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#fff" stroke="#DCE4EE" stroke-width="1.5"/>` + T(x + w / 2, y + 31, t, { s: 16.5, w: 600, c });
const sahne = (H, ic) => cerceve(`<svg width="1100" height="${H}" viewBox="0 0 1100 ${H}" style="position:absolute;left:-6px;top:-6px">${ic}</svg>`, { h: H });
const RK = { gok: '#EDF3FA', su: '#A9C8E8', suK: '#7EA9DA', kara: '#EFE2C4', karaK: '#C9A86A', lac: '#1D3873', alt: '#B57A08', kir: '#B0402F', yes: '#2E7D4F', gri: '#5F6670', kum: '#A08A5A' };
// gemi (lacivert beşgen) ve kesikli ok
const gemi = (x, y, c = '#1D3873') => `<path d="M${x - 15} ${y - 6}H${x + 9}L${x + 16} ${y}L${x + 9} ${y + 6}H${x - 15}Z" fill="${c}"/>`;
const okK = (x1, y, x2, c = '#1D3873', d = '6 5') => `<line x1="${x1}" y1="${y}" x2="${x2 - 12 * Math.sign(x2 - x1)}" y2="${y}" stroke="${c}" stroke-width="2" stroke-dasharray="${d}"/><path d="M${x2} ${y}L${x2 - 14 * Math.sign(x2 - x1)} ${y - 7}V${y + 7}Z" fill="${c}"/>`;

module.exports = { gemi, okK, T, panel, sahne, RK, akis, agac, cubuk, cerceve, kart, esc, C };
