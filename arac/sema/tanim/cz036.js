// tema: html
const agac = require('../lib/agac.js');
module.exports = () => agac({ k: 1.07, mod: 'y', metin: `
Teşebbüse elverişsiz suçlar
  Kast aranmayan suçlar
    Taksirli suçlar
    Kast ve taksir kombinasyonlu|NSAS
  Yapısı gereği elverişsiz @l
    Neticesi harekete bitişik suçlar
    Saf ihmali suçlar
    Garantörsel ihmali: teşebbüs|mümkün
` });
