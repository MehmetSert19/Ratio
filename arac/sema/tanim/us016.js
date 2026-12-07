// tema: html
const uh = require('../lib/uh.js');
module.exports = () => {
  const b = t => `<b style="font-weight:600">${t}</b>`, td = 'position:absolute;top:52px;font:400 19.5px/25px Literata;color:#1C2333';
  const ek = `<div style="position:relative;height:110px;margin-top:22px">`
    + `<div style="position:absolute;left:17px;right:17px;top:0;height:44px;background:#E8EDF5;border-top:2px solid #26416A;border-bottom:1.5px solid #CED3DE"></div>`
    + ['Aşama:29', 'Temsilciler:134', 'Nitelik:273'].map(x => { const [t, l] = x.split(':'); return `<div style="position:absolute;left:${l}px;top:10px;font:400 21px/26px Gloock;color:#1C2333">${t}</div>`; }).join('')
    + `<div style="${td};left:29px">${b('Birinci<br>aşama')}</div><div style="${td};left:134px">${b('Vitoria ve<br>Suarez')}</div>`
    + `<div style="${td};left:273px">Teolog ve kanonist; skolastik felsefe; yazım metodu Orta Çağ tekniğine dayalı; ilahi<br>düzen ve kozmolojik ahlak yasaları; ama derin ve zaman zaman çok gerçekçi zihinler;</div></div>`;
  return uh.agac({ palet: 'm', kok: 'Yeni Çağ', kokPad: 130, gen: [250, 21], alt: 0, ek, kartlar: [
    ['Rönesans ve Hümanizma', 'düşünsel dönüşüm'], ['Keşifler, okyanus ticareti, sömürgecilik', 'dünyanın genişlemesi'],
    ['Güçlü monarşiler / ulus-devletler', 'egemenlik'], ['Reform', 'Hristiyanlığın birliğinin sonu'],
  ] });
};
