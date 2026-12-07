// tema: html
const { T, panel, sahne, RK } = require('../lib/dn.js');
module.exports = () => {
  let s = panel(39, 39, 495, 355, 'Daire kavisleri (pergel yöntemi)', RK.lac);
  const L = [[54, 313], [85, 308], [162, 289], [232, 316], [310, 282], [387, 305], [488, 293], [519, 298]], C = L.slice(1, 7), r = 90;
  s += `<defs><clipPath id="k1"><rect x="54" y="85" width="465" height="263"/></clipPath></defs><rect x="54" y="85" width="465" height="263" fill="${RK.gok}"/><g clip-path="url(#k1)">`;
  s += `<rect x="54" y="${L[0][1] - 0}" width="465" height="40" fill="${RK.gok}"/>`;
  for (const [x, y] of C) s += `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${RK.lac}" stroke-width="5"/>`;
  for (const [x, y] of C) s += `<circle cx="${x}" cy="${y}" r="${r - 1.5}" fill="${RK.gok}"/>`;
  for (const [x, y] of C) s += `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#3A4560" stroke-width="1" stroke-dasharray="3 3"/>`;
  s += `<path d="M${L.map(p => p.join(' ')).join('L')}V348H54Z" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1.2"/></g>`;
  for (const [x, y] of C) s += `<circle cx="${x}" cy="${y}" r="4" fill="#C9850F"/>`;
  s += T(286, 184, 'Dış sınır = yayların dış zarfı', { s: 13.5, w: 600, c: '#1F2A44' });
  s += T(286, 376, 'Her nokta esas hatta karasuları genişliği uzaklıkta (1958 m.6; 1982 m.4)', { s: 13 });
  s += panel(565, 39, 495, 355, 'Karşılıklı kıyılarda orta hat (eşit uzaklık)', RK.lac);
  s += `<rect x="580" y="85" width="465" height="263" fill="${RK.gok}"/>`;
  s += `<path d="M580 85H1045V133C980 140 940 145 880 140S700 140 650 150S600 145 580 140Z" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1.2"/>`;
  s += `<path d="M580 300C640 290 680 285 740 292S860 285 920 293S1000 290 1045 295V348H580Z" fill="${RK.kara}" stroke="${RK.karaK}" stroke-width="1.2"/>`;
  s += `<line x1="580" y1="216" x2="1045" y2="216" stroke="#C0574A" stroke-width="2.5" stroke-dasharray="8 5"/>`;
  for (const x of [673, 936]) s += `<line x1="${x}" y1="150" x2="${x}" y2="200" stroke="${RK.lac}" stroke-width="1.5"/><path d="M${x - 5} 199L${x + 5} 199L${x} 209Z" fill="${RK.lac}"/><line x1="${x}" y1="285" x2="${x}" y2="233" stroke="${RK.lac}" stroke-width="1.5"/><path d="M${x - 5} 234L${x + 5} 234L${x} 224Z" fill="${RK.lac}"/>`;
  s += T(812, 109, 'A DEVLETİ', { s: 14, w: 700, c: RK.kum }) + T(812, 331, 'B DEVLETİ', { s: 14, w: 700, c: RK.kum });
  s += T(812, 205, 'Orta hat', { s: 14, w: 600, c: RK.kir }) + T(707, 183, 'd', { s: 14, w: 600, c: '#2F4F86' }) + T(707, 257, 'd', { s: 14, w: 600, c: '#2F4F86' });
  s += T(812, 376, 'Aksine anlaşma, tarihi hak, özel durum yoksa (1958 m.12; 1982 m.15)', { s: 13 });
  return sahne(419, s);
};
