// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.047, mod: 'y', metin: `
Yaptırımlar
  Ceza
    Hapis @l
      Ağırlaştırılmış müebbet
      Müebbet
      Süreli
    Adli para cezası
  Güvenlik tedbiri @l
    Belli hakları kullanmaktan|yoksun bırakma
    Eşya ve kazanç müsaderesi
    Çocuklara ve akıl hastalarına|özgü tedbirler
    Mükerrirler ve özel tehlikeli|suçlular
    Tüzel kişiler; alkol ve|uyuşturucu bağımlıları
` });
