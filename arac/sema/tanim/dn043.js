// tema: html
const { T, panel, sahne, RK } = require('../lib/dn.js');
module.exports = () => {
  let s = '';
  const A = [[280, 131], [402, 139], [330, 186], [413, 186], [370, 224], [430, 232], [308, 255], [385, 294], [342, 340], [447, 340]];
  [[0, '6 mil (bugün)', RK.yes, 22, 'Açık deniz koridorları açık (Akdeniz\'e çıkış)'], [526, '12 mil (Yunan talebi)', RK.kir, 43, 'Koridorlar kapanır: Ege bir "Yunan gölü" olur (Türk tezi)']].forEach(([d, t, c, r, alt], i) => {
    s += panel(39 + d, 39, 495, 386, t, c);
    s += `<defs><clipPath id="d43${i}"><rect x="${110 + d}" y="85" width="${353}" height="309"/></clipPath></defs>`;
    s += `<rect x="${54 + d}" y="85" width="465" height="309" fill="${RK.gok}"/><g clip-path="url(#d43${i})">`;
    for (const [x, y] of A) s += `<circle cx="${x + d}" cy="${y}" r="${r}" fill="#A9C8E8" fill-opacity="${i ? .55 : .9}"/>`;
    s += '</g>';
    for (const [x, y] of A) s += `<ellipse cx="${x + d}" cy="${y}" rx="11" ry="7" fill="#F3E3C0" stroke="${RK.karaK}" stroke-width="1"/>`;
    s += `<rect x="${54 + d}" y="85" width="44" height="309" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1"/><rect x="${98 + d}" y="85" width="12" height="309" fill="#A9C8E8"/>`;
    s += `<rect x="${476 + d}" y="85" width="43" height="309" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1"/><rect x="${463 + d}" y="85" width="13" height="309" fill="#A9C8E8"/>`;
    s += T(76 + d, 240, 'YUN.', { s: 12.5, w: 600, c: RK.kum }) + T(497 + d, 240, 'TÜRK.', { s: 12.5, w: 600, c: RK.kum });
    s += T(286 + d, 410, alt, { s: 13, w: 600, c });
  });
  s += T(1056, 437, 'Şematiktir; adaların yeri ve sayısı temsilidir.', { s: 13, a: 'end' });
  return sahne(459, s);
};
