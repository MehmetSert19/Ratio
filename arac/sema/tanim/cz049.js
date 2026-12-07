// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.017, mod: 'y', metin: `
Düşürme sebepleri TCK 64-75
  Ölüm @l
    Sanık
    Hükümlü
    Mağdur
  Af
    Genel af
    Özel af
  Zamanaşımı @l
    Dava zamanaşımı
    Ceza zamanaşımı
    Kabahatlerde
  Şikâyetten vazgeçme
  Ön ödeme
` });
