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
    + (mad ? `<div style="font:400 ${o.gf || 18.1}px/${o.gl || 24}px Literata;margin-top:${o.bm || 6}px">${mad}</div>` : '') + '</div>';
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

module.exports = { agac, cubuk, cerceve, kart, esc, C };
