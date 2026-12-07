// tema: html
const { T, sahne, RK } = require('../lib/dn.js');
module.exports = () => {
  let s = `<rect x="147" y="118" width="898" height="338" fill="${RK.gok}"/><line x1="147" y1="118" x2="1045" y2="118" stroke="#A9C8E8" stroke-width="3"/>`;
  s += `<path d="M152 148L360 174C410 180 430 215 470 255C510 300 545 340 600 365C660 392 740 410 850 418L1045 426V456H147Z" fill="#D9CBA8" stroke="#A08A5A" stroke-width="1.2"/>`;
  s += `<rect x="54" y="93" width="95" height="363" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1.2"/>`;
  for (const y of [174, 379]) s += `<line x1="54" y1="${y}" x2="1045" y2="${y}" stroke="#8A8F98" stroke-width="1.2" stroke-dasharray="2 4"/>`;
  s += `<line x1="147" y1="93" x2="147" y2="174" stroke="#C08A1E" stroke-width="2" stroke-dasharray="5 4"/>`;
  for (const [x, c] of [[611, RK.lac], [855, RK.yes], [959, '#C0574A']]) s += `<line x1="${x}" y1="${x === 855 ? 109 : 101}" x2="${x}" y2="441" stroke="${c}" stroke-width="2" stroke-dasharray="${x === 855 ? '3 4' : '7 4'}"/>`;
  s += `<circle cx="623" cy="379" r="5" fill="${RK.lac}"/><line x1="623" y1="406" x2="843" y2="406" stroke="${RK.yes}" stroke-width="2"/><path d="M857 406L843 399V413Z" fill="${RK.lac}"/>`;
  s += T(147, 78, 'Esas hat', { s: 13.5, w: 600, c: RK.alt }) + T(97, 208, 'KARA', { s: 15, w: 700, c: RK.kum });
  s += T(611, 76, '200 mil', { s: 15, w: 600, c: RK.lac }) + T(611, 94, 'asgari (her durumda)', { s: 12.5, c: '#3A3F48' });
  s += T(959, 76, '350 mil', { s: 15, w: 600, c: RK.kir }) + T(959, 94, 'azami mesafe', { s: 12.5, c: RK.kir });
  s += T(1036, 170, '200 m', { s: 13, w: 500, c: '#2F4F86', a: 'end' }) + T(1036, 374, '2500 m', { s: 13, w: 500, c: '#2F4F86', a: 'end' });
  s += T(251, 209, 'Kıta sahanlığı', { s: 13.5, w: 500, c: RK.kum }) + T(491, 278, 'Kıta yamacı', { s: 13.5, w: 500, c: RK.kum }) + T(727, 372, 'Kıta yüksekliği', { s: 13.5, w: 500, c: RK.kum });
  s += T(739, 428, '2500 m\'den itibaren', { s: 13, w: 600, c: RK.yes }) + T(739, 446, 'en çok 100 mil', { s: 13, w: 600, c: RK.yes });
  s += T(550, 477, 'Doğal uzantı 200 milden genişse dış sınır: 350 mil VEYA 2500 m + 100 mil (1982 m.76). 1958: 200 m + işletilebilirlik.', { s: 12.8 });
  return sahne(497, s);
};
