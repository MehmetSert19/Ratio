// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.085, mod: 'y', metin: `
Tek hareket var mı?
  Tek netice + birden fazla farklı|hüküm
    Fikri içtima: TCK 44, en ağır|ceza
  Birden fazla netice
    Aynı suç, farklı kişiler
      TCK 43/2 uygulanabilir
    Farklı suçlar
      Gerçek içtima: ayrı cezalar
` });
