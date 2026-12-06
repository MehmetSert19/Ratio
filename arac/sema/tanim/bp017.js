// tema: html
const c = require("../lib/cizelge.js"), M = x => `<b style="color:#2E4A86;font-weight:500">${x}</b>`;
module.exports = () => c({ h: 133, satirlar: [
  ['25.10.2015', 'g', 'yangın; 10 yıllık süre başlar'],
  ['16.11.2015', 'm', `bina ${M('(C)')}'ye satılır ve tescil edilir`],
  ['18.01.2016', 'g', `${M('(B)')}, ${M('(A)')}'ya dava açar: süreler içinde`],
] });
