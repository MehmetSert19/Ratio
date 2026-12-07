// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.072, mod: 'y', metin: `
Somut cezanın tayini
  Ceza çeşidinin seçilmesi
  Temel ceza miktarının tayini
    TCK 61/1 ölçütleri
    Mükerrer değerlendirme|yasağı
  Cezanın hesaplanması @l
    Ölçü birimi
    Alt ve üst sınırlar
    Hesaplama sırası
` });
