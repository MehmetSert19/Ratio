// tema: html
const { T, panel, sahne, RK } = require('../lib/dn.js');
module.exports = () => {
  let s = '';
  // 1: normal esas hat
  s += panel(39, 39, 495, 355, 'Normal esas hat', RK.lac);
  s += `<rect x="54" y="86" width="465" height="293" fill="${RK.gok}"/>`;
  s += `<path d="M54 281C120 270 180 262 250 272S400 262 519 270V379H54Z" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1.2"/>`;
  s += `<path d="M54 272C120 262 180 255 250 265S400 252 519 262" fill="none" stroke="#C08A1E" stroke-width="2.2" stroke-dasharray="8 5"/>`;
  s += `<path d="M54 180C120 172 180 190 250 182S400 168 519 176" fill="none" stroke="${RK.lac}" stroke-width="2"/>`;
  s += T(286, 160, 'Karasularının dış sınırı (kıyıya koşut)', { s: 14.6, w: 500, c: '#1F2A44' }) + T(286, 221, 'KARASULARI', { s: 14.6, w: 600, c: '#2F4F86' });
  s += T(286, 252, 'En düşük cezir hattı = esas hat', { s: 14.6, w: 500, c: RK.alt }) + T(286, 340, 'KARA', { s: 16, w: 700, c: RK.kum }) + T(286, 371, 'Düzgün kıyılar', { s: 14.6, c: '#7A6E58' });
  // 2: düz esas hat
  s += panel(565, 39, 495, 355, 'Düz esas hat', RK.lac);
  s += `<rect x="580" y="86" width="465" height="293" fill="${RK.gok}"/>`;
  s += `<path d="M580 255L697 222L843 229L1006 239L1045 255V357H580Z" fill="#A9C8E8"/>`;
  s += `<path d="M580 293L625 258L650 298L693 241L720 290L765 280L790 285L843 242L865 292L900 275L925 262L960 298L1005 260L1045 285V357H580Z" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1.2"/>`;
  s += `<rect x="580" y="357" width="465" height="22" fill="${RK.kara}"/><path d="M580 293V379H1045V285" fill="none" stroke="${RK.karaK}" stroke-width="1.2"/>`;
  s += `<path d="M580 165L697 131L1006 150L1045 166" fill="none" stroke="${RK.lac}" stroke-width="2"/>`;
  for (const [x, y] of [[697, 222], [843, 229], [1006, 239]]) s += `<ellipse cx="${x}" cy="${y}" rx="15" ry="10" fill="#F3DFB5" fill-opacity=".6" stroke="#C08A1E" stroke-width="1.2"/>`;
  s += `<path d="M580 255L697 222L843 229L1006 239L1045 255" fill="none" stroke="#C08A1E" stroke-width="2.5"/>`;
  for (const [x, y] of [[580, 255], [697, 222], [843, 229], [1006, 239], [1045, 255]]) s += `<circle cx="${x}" cy="${y}" r="4" fill="#C08A1E"/>`;
  s += T(812, 120, 'Karasularının dış sınırı', { s: 14.6, w: 500, c: '#1F2A44' }) + T(812, 194, 'KARASULARI', { s: 14.6, w: 600, c: '#2F4F86' });
  s += T(928, 215, 'Düz esas hatlar', { s: 14.6, w: 600, c: RK.alt }) + T(750, 259, 'içsular', { s: 14.6, w: 600, c: '#fff' });
  s += T(812, 340, 'KARA', { s: 16, w: 700, c: RK.kum }) + T(812, 371, 'Girintili kıyı, yakın adalar (UAD 1951 İngiltere–Norveç)', { s: 14.6, c: '#7A6E58' });
  return sahne(419, s);
};
