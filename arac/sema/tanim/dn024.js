// tema: html
const { T, sahne, RK } = require('../lib/dn.js');
module.exports = () => {
  const P = [[166, 122], [373, 91], [596, 86], [865, 143], [956, 289], [673, 360], [410, 348], [136, 295]];
  let s = `<rect x="39" y="38" width="1021" height="356" rx="10" fill="${RK.gok}" stroke="#DCE4EE" stroke-width="1.5"/>`;
  s += `<path d="M${P.map(p => p.join(' ')).join('L')}Z" fill="${RK.su}" stroke="#D9B970" stroke-width="2.5"/>`;
  for (const [x, y, a, b] of [[209, 131, 47, 28], [379, 108, 34, 18], [580, 116, 53, 31], [827, 155, 40, 25], [317, 208, 19, 12], [487, 216, 28, 15], [719, 224, 22, 14], [178, 286, 46, 31], [410, 324, 43, 23], [673, 332, 56, 28], [912, 286, 46, 27]])
    s += `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#F3E3C0" stroke="${RK.karaK}" stroke-width="1.3"/>`;
  for (const [x, y] of P) s += `<circle cx="${x}" cy="${y}" r="4.5" fill="#C9850F"/>`;
  s += T(487, 79, 'Takımada esas hatları: en dış adaların en dış noktaları', { s: 13.5, w: 600, c: RK.alt });
  s += T(131, 194, 'Su / kara', { s: 13.5, w: 600, c: '#1F2A44' }) + T(131, 212, 'oranı ≤ 9 : 1', { s: 13.5, w: 600, c: '#1F2A44' });
  s += T(997, 209, 'Hat ≤ 100 mil', { s: 13.5, w: 600, c: RK.alt, a: 'end' }) + T(910, 228, '(hatların en çok %3\'ü ≤ 125)', { s: 13.5 });
  s += T(541, 255, 'Takımada suları', { s: 17, w: 600, c: '#1F2A44' }) + T(541, 278, '(egemenlik; takımada deniz yolu geçişi)', { s: 13.5 });
  s += T(541, 383, 'Yalnız takımada devletleri (1982 m.46–47); Türkiye bu ilkenin Ege\'ye uygulanmasına karşı', { s: 13.5 });
  return sahne(419, s);
};
