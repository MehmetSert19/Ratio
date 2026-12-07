// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.047, mod: 'y', metin: `
Zorunluluk halinin şartları TCK|25/2
  Tehlikeye ilişkin @l
    Ağır ve muhakkak tehlike
    Bir hakka yönelik olması
    Bilerek sebebiyet vermemek
    Karşı koyma yükümlülüğü yok
  Korunmaya ilişkin @l
    Başka korunma imkânı yok
    Tehlike ile konu ve vasıta|orantısı
    Hukuk düzeniyle uyuşabilirlik
` });
