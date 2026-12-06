// tema: html
const c = require('../lib/cizelge.js'), M = x => `<b style="color:#2E4A86;font-weight:500">${x}</b>`;
module.exports = () => c({ h: 138, satirlar: [
  ['11.01.2016', 'm', "Tapuda 25 no'lu parselin satışı"],
  ['09.04.2016', 'g', `${M('(A)')} yanılmayı öğrenir → 1 yıllık süre başlar`],
  ['09.04.2017', 'o', 'Onamama (iptal) hakkı için son gün'],
] });
