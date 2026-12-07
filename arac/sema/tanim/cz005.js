// tema: html
const agac = require('../lib/agac.js');
// hedefW: 885
module.exports = () => agac({ k: 0.945, mod: 'y', metin: `
Suç haberi
  Soruşturma: savcılık
    {Kovuşturmaya yer olmadığı kararı}Dosya kapanır
    {İddianame kabul}Kovuşturma: mahkeme,|duruşma
      Hüküm - 1. derece biter
        {Başvuru yok}Kesinleşme ve infaz
        {Üst mercie başvuru}2. derece muhakeme
          {Onama}Kesinleşme
          {Bozma}İlk mahkeme: uyar ya da ısrar
            {Israr}Ceza Genel Kurulu: kesin
` });
