// tema: html
const gk = require('../lib/gk.js');
module.exports = () => gk.dikey({
  palet: 'h',
  kartlar: [
    ['Tek yargıç', 'Açıkça kabul edilemez mi? Evetse kesin ret\nDeğilse Komite ya da Daireye'],
    ['Üç yargıçlı Komite', 'Oybirliğiyle ret\nYerleşik içtihat varsa esas kararı'],
    ['Yedi yargıçlı Daire', 'Kabul edilebilirlik\nDostane çözüm\nEsas kararı'],
    ['Büyük Daire (17)', 'Üç ay içinde itiraz\nBeş üyeli Alt Kurul süzgeci\nKesin karar'],
  ],
});
