// tema: html
const c = require('../lib/cizelge.js'), M = x => `<b style="color:#2E4A86;font-weight:500">${x}</b>`;
module.exports = () => c({ h: 137, satirlar: [
  ['03.12.2015', 'g', `${M('(A)')} e-postayla yetkiyi geri alır (mesai içinde hesaba ulaşır)`],
  ['04.12.2015', 'm', `Habersiz ${M('(B)')}, ${M('(C)')} ile satış sözleşmesini imzalar`],
  ['05.12.2015', 'm', `${M('(A)')} fuarda sözleşmeyi öğrenir; ${M('(D)')}'nin yetkisini telefonla geri alır`],
] });
