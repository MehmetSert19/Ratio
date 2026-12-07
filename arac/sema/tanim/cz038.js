// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.069, mod: 'y', metin: `
İştirakte vazgeçme
  Müşterek fail vazgeçerse @l
    İcraya başlamadan önce:|nedensel hareket yok, diğer|şerikler de sorumsuz
    İcraya başladıktan sonra:|kendisi gönüllü vazgeçmeden|yararlanır, diğerleri sorumlu
    İcra bittikten sonra: etkin|pişmanlığın etkisi olabilir
  Şerikler vazgeçerse
    Azmettiren: telkinin etkisini|tamamen kaldırmalı
    Yardım eden: hareketin|etkisini kaldırmalı
` });
