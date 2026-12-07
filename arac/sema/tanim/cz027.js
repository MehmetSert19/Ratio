// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.084, mod: 'y', metin: `
Alkol veya uyuşturucu
  İradi alınan
    Tasarlanmış, kasten, taksirle
      TCK 34/2: tam sorumluluk
  İrade dışı alınan
    TCK 34/1: ceza yok
  Bağımlılık
    TCK 57/7: güvenlik tedbiri
` });
