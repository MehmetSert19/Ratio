// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.068, mod: 'y', metin: `
Ceza normları
  Bağımsız: asıl ceza normları -|özel hükümler ve özel ceza|kanunları
    Tam ceza normu: TCK 81 @g
    Eksik ceza normu: eski TCK|222, HUMK 493 @g
  Bağımlı: tamamlayıcı - genel|hükümler @l
    İlke belirleyen: TCK 1-4
    Tanım: TCK 6
    Yorum: TCK 2/3 son cümle
    Atıf: TCK 19
` });
