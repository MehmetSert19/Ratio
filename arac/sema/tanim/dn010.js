// tema: html
const { T, panel, sahne, RK } = require('../lib/dn.js');
module.exports = () => {
  let s = '';
  const zemin = x => `<rect x="${x}" y="87" width="308" height="69" fill="${RK.gok}"/><rect x="${x}" y="155" width="308" height="202" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1.2"/>`;
  // 1: körfez sayılır
  s += panel(39, 40, 333, 372, 'Körfez sayılır', RK.yes) + zemin(51);
  s += `<path d="M109 155C113 260 125 349 205 349C285 349 298 260 302 155Z" fill="#7FB1DB" stroke="${RK.karaK}" stroke-width="1.2"/>`;
  s += `<path d="M109 155A96.5 96.5 0 0 0 302 155" fill="none" stroke="#C0574A" stroke-width="2" stroke-dasharray="6 5"/>`;
  s += `<line x1="108" y1="155" x2="303" y2="155" stroke="#C08A1E" stroke-width="3"/>`;
  s += T(205, 147, 'kapatma hattı ≤ 24 mil', { s: 13.5, w: 600, c: RK.alt }) + T(205, 218, 'içsular', { s: 13.5, w: 600, c: '#fff' }) + T(205, 384, 'Su alanı ≥ yarım daire alanı', { s: 13.5, w: 500, c: RK.yes });
  // 2: körfez sayılmaz
  s += panel(387, 40, 333, 372, 'Körfez sayılmaz', RK.kir) + zemin(399);
  s += `<path d="M450 155Q554 222 658 155Z" fill="#F5DBD4" stroke="${RK.karaK}" stroke-width="1.2"/>`;
  s += `<path d="M450 155A104 104 0 0 0 658 155" fill="none" stroke="#C0574A" stroke-width="2" stroke-dasharray="6 5"/>`;
  s += `<line x1="450" y1="155" x2="658" y2="155" stroke="#C08A1E" stroke-width="2" stroke-dasharray="2 3"/>`;
  s += T(554, 147, 'ağız hattı = çap', { s: 13.5, w: 600, c: RK.alt }) + T(554, 343, 'yarım daire', { s: 13.5, w: 600, c: RK.kir }) + T(554, 384, 'Su alanı < yarım daire → girinti', { s: 13.5, w: 500, c: RK.kir });
  // 3: ağız 24 milden geniş
  s += panel(735, 40, 333, 372, 'Ağız 24 milden geniş', RK.lac);
  s += `<rect x="747" y="87" width="308" height="270" fill="${RK.gok}"/>`;
  s += `<path d="M747 133H763C800 250 840 340 900 340C960 340 1010 250 1055 133V357H747Z" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1.2"/>`;
  s += `<path d="M818 279C845 320 870 340 900 340C930 340 955 320 983 279Z" fill="#7FB1DB"/>`;
  s += `<line x1="763" y1="133" x2="1055" y2="133" stroke="${RK.lac}" stroke-width="1.5" stroke-dasharray="2 4"/>`;
  s += `<line x1="815" y1="279" x2="986" y2="279" stroke="#C08A1E" stroke-width="3"/>`;
  s += T(901, 123, 'ağız > 24 mil', { s: 13.5 }) + T(901, 271, '24 millik hat', { s: 13.5, w: 600, c: RK.alt }) + T(901, 314, 'içsular', { s: 13.5, w: 600, c: '#fff' });
  s += T(901, 384, 'En çok suyu kapatacak şekilde', { s: 13.5, w: 600, c: RK.lac }) + T(901, 402, '(1958 m.7; 1982 m.10)', { s: 12.5 });
  return sahne(435, s);
};
