// tema: html
const c = require("../lib/cizelge.js"), M = x => `<b style="color:#2E4A86;font-weight:500">${x}</b>`;
module.exports = () => c({ h: 210, satirlar: [
  ['19.09.2014', 'g', `${M('(A)-(C)')} yenileme sözleşmesi: eski borç sona erer, ₺1.500'lük yeni borç (10 yıl)`],
  ['10.10.2016', 'g', `${M('(A)-(B)')} boya eser sözleşmesi; karşılıklı borçlar takas edilebilir hâle gelir`],
  ['15.10.2016', 'o', `${M('(A)')}'nın avukatlık ücreti alacağı zamanaşımına uğrar`],
  ['17.10.2016', 'm', `${M('(B)')} ücreti ister; ${M('(A)')} takas açıklar → geriye etkili, 10.10.2016'da sona erme`],
  ['27.10.2016', 'm', `${M('(A)')}, ${M('(C)')}'den ifa ister; zamanaşımı defi yerinde değil`],
] });
