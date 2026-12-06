// tema: html
const c = require("../lib/cizelge.js"), M = x => `<b style="color:#2E4A86;font-weight:500">${x}</b>`;
module.exports = () => c({ h: 175, satirlar: [
  ['27.08.2016', 'm', 'üç satış sözleşmesi'],
  ['30.09.2016', 'g', `${M('(A)')}'nın ${M('(C)')}'ye teslim borcu muaccel (Eylül'ün son günü)`],
  ['27.10.2016', 'o', `${M('(D)')}'nin iki aylık seçim süresinin sonu; temerrüt`],
  ['31.12.2016', 'm', `${M('(C)')}'nin bedel borcu muaccel (Aralık'ın son günü)`],
] });
