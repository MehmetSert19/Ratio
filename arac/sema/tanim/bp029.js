// tema: html
const c = require("../lib/cizelge.js"), M = x => `<b style="color:#2E4A86;font-weight:500">${x}</b>`;
module.exports = () => c({ h: 174, satirlar: [
  ['01.10.2016', 'm', `${M('(A)-(B)')} satış sözleşmesi kurulur (askıda)`],
  ['07.10.2016', 'g', `${M('(A)-(E)')} kira sözleşmesi; hemen hüküm doğurur`],
  ['05.11.2016', 'g', 'kredi onaylanır: satış sözleşmesi hüküm doğurur'],
  ['07.11.2016', 'o', 'ihale kaybedilir: kira sözleşmesi ileriye etkili sona erer; bir aylık kira borcu kalır'],
] });
