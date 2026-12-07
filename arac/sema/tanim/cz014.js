// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.065, mod: 'y', metin: `
İhmali suçlar
  Saf ihmali suçlar|gerçek ihmali
    Garantörlük aranmaz|ör. TCK 98, 116, 257/2
  Garantörsel ihmali suçlar|görünüşte ihmali
    İcrai tipin ihmalle işlenmesi|TCK 83, 88, 94/5
    Garantörlük kaynakları @l
      Kanun
      Sözleşme
      Öngelen tehlikeli eylem
` });
