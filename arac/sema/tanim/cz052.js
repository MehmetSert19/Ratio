// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.062, mod: 'l', metin: `
Koşullu salıverilme
  Şartlar
    Cezanın bir kısmının infazı
    Kurumda iyi hal
  Usul
    Kurum raporu ve mahkeme|kararı
    Denetim süresi
      Kalan sürenin yarısı
    Geri alma
      Kasıtlı suç
      Yükümlülüğe aykırılıkta ısrar
` });
