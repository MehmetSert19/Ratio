// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.078, mod: 'y', metin: `
İade talebi
  Merkezi Makam|Adalet Bakanlığı – inceleme, ek|belge, ret
    Yetkili ağır ceza nezdindeki|Cumhuriyet başsavcılığı
      Ağır ceza mahkemesi|kişinin bulunduğu yer / belli|değilse Ankara @l
        {Kabul edilebilir}Dışişleri + İçişleri görüşü|Adalet Bakanı teklifi|Başbakan onayı – takdir
        {Ret}İade yapılamaz
        Temyiz – Yargıtay 3 ayda
` });
