// tema: html
const gk = require('../lib/gk.js');
module.exports = () => gk.agac({
  palet: 'h', sutun: [3, 3],
  kok: 'Siyasal kanaat',
  kartlar: [
    ['Bireysel özellikler', 'Doğuştan fiziksel ve ruhsal özellikler\nHareket noktası'],
    ['Birincil gruplar', 'Aile\nOkul'],
    ['İkincil gruplar', 'İş yeri ve kurullar\nDernekler\nSiyasi partiler\nSendikalar'],
    ['Kitle iletişim araçları', 'Görüş ve tutumları yayar\nYeni davranış biçimlerine özendirir'],
    ['Kamuoyu önderleri', 'Öğretmen, muhtar, imam\nAğa, şeyh'],
    ['Propaganda', 'Kamuoyunun yapay yoldan oluşumu'],
  ],
});
