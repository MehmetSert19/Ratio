# Görev: Şema görsellerini vektöre (SVG) çevir — Borçlar ile başla

Önce `arac/DUZEN.md`'yi oku. Kullanıcının isteği (verbatim): "Konu anlatımlarında bu görseller düşük kaliteler ve yaklaştırılınca netlikleri bozuluyor. Vektörel çizilmemiş bütün görselleri aynı şekilde tutarak büyütüp küçültülünce bozulmayacak şekilde güncelle genelde borçlarda var diğerlerinde de olabilir".

## Durum
- Şemalar `paket/*.fig.json` içinde `{id: "data:image/webp;base64,…"}` (yaklaşık 880 farklı id; raster, ≤1100 px). Hiçbiri vektör değil. Aynı id birden çok fig.json'da olabilir — hepsinde değiştir.
- Önek → belge: bs/bk/bp/b Borçlar (öncelik), ao/ag Anayasa, ik İdare, gk Genel Kamu, dn Deniz, cz Ceza, mp Medeni pratik, uh/us Umumi, rn/rc Roma, th THL.
- Motor (`index.html`, figView) `<img src=dataURI>` ile gösterir, dokununca büyütür (fig-zoom). Konu JSON'unda blok `{t:'fig', id, cap}`.
- Görseller düzenli şemalar: renkli kutular, ağaç/akış (dirsekli bağlayıcı, ok, kenar etiketi), numaralı adım satırları, zaman çizelgesi, kart sıraları, çubuk grafik. Yazı tipleri depodaki `fonts/` ile aynı aile: Gloock (başlık), Literata (gövde), Source Sans 3, IBM Plex Mono.

## Hedef
Her şema için aynı düzen, renk ve metinle (harfi harfine, Türkçe karakterler doğru) SVG; fig.json'daki değeri `data:image/svg+xml;base64,…` ile değiştir. İçine bitmap gömme YOK.
- `<img>` içindeki SVG dış font yükleyemez: metni yola çevir (opentype.js; fonts/*.woff2'yi açmak için wawoff2 vb. npm paketi) ya da alt kümelenmiş fontu göm. Şema başına hedef < 60 KB; fig.json toplam boyutunu önce/sonra raporla.
- Büyütme ekranında (fig-zoom) SVG keskin ve yeterince yakınlaştırılabilir olmalı; gerekirse motorda yalnız fig-zoom kısmını iyileştir.

## Yöntem
1. `arac/sema/` altında araç takımı: kutu, ölçümlü metin kaydırma, ok, dirsekli bağlayıcı, numara rozeti, çizelge satırı, çubuk + şema başına kısa tanım (`arac/sema/tanim/<id>.json|js`) → `node arac/sema/ciz.js <id|önek>` SVG üretir ve fig.json'lara yazar. Orijinal webp'leri önce `arac/sema/orijinal/<id>.webp` olarak çıkar (geri dönüş için; depoya commitlenecek).
2. Her görsele Read ile bak (küçük yazılar için büyütülmüş kırpıntı; tesseract yardımcı olabilir, son söz gözün). Eklemeden, atlamadan aktar.
3. `node arac/sema/karsilastir.js <id>`: SVG→PNG (Playwright) ile orijinali yan yana tek görselde göster; her şemayı buna bakarak onayla.
4. `arac/sema/DURUM.md`: id, durum (tamam / şüpheli: neden). Limit biterse kaldığın yer buradan anlaşılsın.

## Bu oturum
Araç takımı + Borçlar (bs, bk, bp, b ≈177). Sonra kalan önekler için kısa ajan brifi `arac/SEMA_KISA.md` yaz (araçların çağrılışı, stil kuralları, karşılaştırma, tipik hatalar).
Kısıt: başka bir ajan aynı anda `paket/anayasa-*.json` ve index.html'de 'guncel' kutu stilini değiştiriyor — anayasa paketlerine ve o kısma dokunma (Anayasa şemaları sonraki partide). Bitince `python3 arac/yayinla.py` + smoke 390/360 hata yok. Commit/yayın yapma. Sonunda 10 satırlık özet.
