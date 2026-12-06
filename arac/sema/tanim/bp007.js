// tema: html
const c = require('../lib/cizelge.js'), M = x => `<b style="color:#2E4A86;font-weight:500">${x}</b>`;
module.exports = () => c({ h: 138, satirlar: [
  ['Satış günü', 'm', `Noterde satış; otomobil ${M('(C)')}'ye teslim`],
  ['Tatil dönüşü', 'g', 'Yetkili serviste aldatma öğrenilir → 1 yıllık süre başlar'],
  ['+1 yıl', 'o', 'Onamama (iptal) hakkı için son gün'],
] });
