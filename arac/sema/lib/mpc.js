// Medeni pratik (mp***) zaman çizelgesi: krem zemin, sağa yaslı Plex Mono tarih, gri dikey çizgi, nokta (r dolu bordo | o boş bordo halka | g dolu altın),
// Literata metin; 'o' satırları italik bordo. Metinde **…** kalın bordo, ##…## kalın (renk değişmez), \n satır kırar; ys: satır y'leri. mpc.cizelge({ satirlar: [['07.01.2011', 'r', '**(A)**, …'], …], h?, w?, y0?, ara? })
const R = '#8E2C2C', G = '#B08433', GT = '#8A6A2A', Z = '#FAF4F0', Y = '#28201C', CZ = '#DCD5CF';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>').replace(/\*\*(.+?)\*\*/g, `<b style="font-weight:600;color:${R}">$1</b>`).replace(/##(.+?)##/g, '<b style="font-weight:600">$1</b>').replace(/ → /g, ' <span style="font:400 .7em Inter;vertical-align:.1em">→</span> ');
function cizelge(o) {
  const W = o.w || 1100, X = o.x || 154, NX = o.nx || 179, MX = o.mx || 202, y0 = o.y0 || 33, ara = o.ara || 36, n = o.satirlar.length;
  const H = o.h || Math.round(y0 + ara * (n - 1) + 33);
  let h = `<div style="position:relative;width:${W}px;height:${H}px;background:${Z}">`;
  h += `<div style="position:absolute;left:${NX - 1}px;top:${o.ust ?? 14}px;bottom:0;width:2px;background:${CZ}"></div>`;
  o.satirlar.forEach(([t, k, m], i) => {
    const y = o.ys ? o.ys[i] : y0 + i * ara, r = o.nr || 7.5;
    h += `<div style="position:absolute;right:${W - X}px;top:${y - 11}px;font:500 ${o.tf || 14.5}px/22px IBM Plex Mono;color:${k === 'g' ? GT : R};white-space:nowrap">${esc(t)}</div>`;
    h += `<div style="position:absolute;box-sizing:border-box;left:${NX - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;${k === 'o' ? `border:2.2px solid ${R};background:${Z}` : `background:${k === 'g' ? G : R}`}"></div>`;
    h += `<div style="position:absolute;left:${MX}px;top:${y - 14}px;font:${k === 'o' ? 'italic ' : ''}400 ${o.mf || 18.5}px/${o.ms || 27}px Literata;color:${k === 'o' ? R : Y};white-space:nowrap">${esc(m)}</div>`;
  });
  return h + '</div>';
}
module.exports = { cizelge };
