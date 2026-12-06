// tema: html
const c = require('../lib/cizelge.js'), M = x => `<b style="color:#2E4A86;font-weight:500">${x}</b>`;
module.exports = () => c({ h: 174, satirlar: [
  ['04.02.2011', 'm', "6098 s. TBK Resmi Gazete'de yayımlandı"],
  ['08.06.2012', 'm', '3. sorudaki varsayım: sözleşme tarihi → 818 s. BK'],
  ['01.07.2012', 'g', 'TBK yürürlüğe girdi'],
  ['08.10.2012', 'm', `Olaydaki matbu sözleşme imzalandı → ${M('TBK m.20')} vd.`],
] });
