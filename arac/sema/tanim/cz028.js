// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.077, mod: 'y', metin: `
Amirin emri
  Hukuka uygun
    Yerine getirilir; hukuka|uygunluk
  Hukuka aykırı
    Memur amirine bildirir
      Amir vazgeçer
      Amir yazılı ısrar eder
        Yerine getirilir; sorumlu amir
  Konusu suç
    Hiçbir surette yerine|getirilmez
` });
