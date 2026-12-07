// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.041, mod: 'y', metin: `
Suç yolu iter criminis
  Karar: ceza yok
  Hazırlık hareketleri: kural|olarak ceza yok
    Gönüllü vazgeçme mümkün
  İcra hareketleri: teşebbüs
    Gönüllü vazgeçme mümkün
  Netice: tamamlanma
    Etkin pişmanlık
` });
