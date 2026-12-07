// tema: html
const { T, sahne, RK } = require('../lib/dn.js');
module.exports = () => {
  let s = `<rect x="131" y="54" width="190" height="170" fill="#E9F0F8" stroke="#7D8AA6" stroke-width="1.2" stroke-dasharray="4 3"/>`;
  for (const [x, w, c] of [[140, 57, '#7EA9DA'], [197, 124, '#9DC0E6'], [321, 102, '#BBD3EE'], [423, 328, '#D5E4F3'], [751, 294, '#EAF1F9']]) s += `<rect x="${x}" y="224" width="${w}" height="321" fill="${c}"/>`;
  s += `<path d="M38 185H133L143 348L133 545H38Z" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1.2"/>`;
  s += `<line x1="197" y1="224" x2="197" y2="348" stroke="#C08A1E" stroke-width="2" stroke-dasharray="5 4"/>`;
  for (const [x, y1, y2] of [[321, 54, 398], [423, 224, 398], [751, 224, 398]]) s += `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${RK.lac}" stroke-width="1.4" stroke-dasharray="3 3"/>`;
  s += `<path d="M140 348L595 378C640 400 670 470 710 495C730 510 745 515 760 516L1045 533V545H133Z" fill="#D9CBA8" stroke="#A08A5A" stroke-width="1.2"/>`;
  const olcu = (x1, x2, y, c = RK.lac) => `<path d="M${x1} ${y}H${x2}M${x1} ${y - 6}V${y + 6}M${x2} ${y - 6}V${y + 6}" stroke="${c}" stroke-width="1.6" fill="none"/>`;
  s += olcu(197, 750, 131) + olcu(197, 423, 171) + olcu(197, 321, 211) + olcu(197, 750, 522, '#8A7448');
  s += T(226, 79, 'Ulusal hava sahası', { s: 13, w: 500, c: '#2F4F86' }) + T(1031, 79, 'Uluslararası hava sahası', { s: 13, a: 'end' });
  s += T(473, 122, '200 mil (esas hattan)', { s: 13.5, w: 600, c: RK.lac }) + T(310, 162, '24 mil', { s: 13.5, w: 600, c: RK.lac }) + T(258, 203, '12 mil', { s: 13.5, w: 600, c: RK.lac });
  s += T(162, 205, 'Esas hat', { s: 13.5, w: 600, c: RK.alt }) + T(85, 232, 'KARA', { s: 16, w: 700, c: RK.kum }) + T(85, 253, 'ÜLKESİ', { s: 13, w: 600, c: RK.kum });
  s += T(170, 293, 'İçsu', { s: 13, w: 600, c: '#fff' });
  for (const [x, a, b] of [[258, 'Karasuları', 'egemenlik'], [371, 'Bitişik', 'bölge'], [586, 'Münhasır Ekonomik Bölge', 'ekonomik egemen haklar'], [897, 'Açık deniz', 'serbesti, bayrak devleti']])
    s += T(x, 273, a, { s: 14.5, w: 600, c: '#1F2A44' }) + T(x, 296, b, { s: 13, c: '#3D5A8A' });
  s += T(394, 397, 'Kıta sahanlığı (jeolojik)', { s: 13.5, w: 500, c: '#5A4A30' }) + T(646, 441, 'Kıta yamacı', { s: 13.5, w: 500, c: '#5A4A30' });
  s += T(897, 456, 'Saha: insanlığın ortak mirası', { s: 13.5, w: 600, c: RK.kir }) + T(859, 522, 'Kıta yüksekliği', { s: 13.5, w: 500, c: '#5A4A30' });
  s += T(473, 515, 'Kıta sahanlığı (hukuki): en az 200 mil; yatak + toprak altı', { s: 13.5, w: 500, c: '#5A4A30' });
  s += T(1059, 570, 'Şematiktir, ölçeksizdir.', { s: 13, a: 'end' });
  return sahne(589, s);
};
