# Şema → SVG: kısa ajan brifi (kalan önekler)

Önce `arac/DUZEN.md`, sonra `arac/SEMA_GOREV.md`. Borçlar (bs, b, bk, bp) bitti; örnek tanımlar `arac/sema/tanim/`. İlerleme `arac/sema/DURUM.md`.

## Kurulum (çalışma alanı sıfırlanırsa)
- Fontları sisteme kur (dot ve Chromium metni bunlarla ölçer):
  `pip install brotli; mkdir -p ~/.fonts; for f in fonts/*.woff2; do python3 -c "from fontTools.ttLib import TTFont;import sys;t=TTFont(sys.argv[1]);t.flavor=None;t.save(sys.argv[2])" $f ~/.fonts/$(basename ${f%.woff2}).ttf; done; fc-cache -f`
- `npm i -g svgo@3` (pdftocairo, dot, playwright, tesseract hazır). Mermaid: `/opt/npm-tools/node_modules/mermaid/dist/mermaid.min.js` (v11; yoksa `MERMAID=` ile yol ver, vendor'daki 10.9 yedek).
- Orijinalleri çıkar: `python3 arac/sema/cikar.py ao ag` → `arac/sema/orijinal/`. Aynı id birden çok fig.json'da olabilir; ciz.js hepsine yazar.

## Boru hattı
`node arac/sema/ciz.js <id|önek>... [--yazma]` → tanım → Chromium (fonts.css) → PDF → `pdftocairo -svg` (metin glif yollarına döner) → svgo (`svgo.config.js`, hassasiyet 1) → `sikistir.py` → `data:image/svg+xml;base64` olarak tüm fig.json'lara. `--yazma`: yalnız `arac/sema/cikti/<id>.svg`.
`node arac/sema/karsilastir.js <id>...` → `cikti/kars-<id>.png` (birden çoksa `kars-toplu.png`), solda orijinal sağda SVG; `GEN=450` ile panel genişliği. Her şemayı buna bakarak onayla.
`python3 arac/sema/kutubul.py <id>`: kaba kutu ölçümü (yardımcı). OCR: `tesseract x.png out -l tur --psm 11` (2× büyütülmüş gri görüntüde); son söz gözün — küçük yazıları PIL ile kırpıp büyüterek oku.

## Tanım türleri (`arac/sema/tanim/<id>.<uzantı>`; tema ilk satırlarda `tema: x`)
1. `.mmd` + `%% tema: ratio` — Ders notu şemaları (lacivert hap kök, beyaz kutu mavi kenar, sarı yaprak, IBM Plex Mono BÜYÜK HARF kenar etiketi). Sınıflar `:::k` (kök, Gloock), `:::y` (sarı). Satır kırma kök için `<br>`; diğerleri `wrappingWidth` ile otomatik. `%% üst: …` = şemanın üstündeki kırpılmış madde satırı.
2. `.mmd` + `%% tema: harita` + `%% renk: #RRGGBB` — Inter yazılı pastel mermaid akışları (b10**); renk = kutu dolgusu, çizgi rengi otomatik türetilir. Karar düğümü `{…}`.
3. `.dot` + `// tema: bp` — pratik olay taraf şemaları (Graphviz LR). Kısaltmalar: `@k` koyu, `@a` açık, `@b` açık+mavi kenar, `@y` sarı düğüm; `@s` gri, `@m` lacivert, `@g` altın ok; `≪(A)|rol≫` iki satırlı taraf etiketi, `≪≪Metin≫≫` tek satır Gloock. `ranksep=0.35` tut; ölçek orijinal kutuya sığacak şekilde otomatik, genişlik orijinale doldurulur. Sıra için `{rank=same; X -> Y [style=invis]}`.
4. `.js` + `// tema: html` — elle yerleşim: `lib/kutu.js` (piksel koordinatlı kutular + dirsekli/oklu çizgiler + mono etiket; `yazi:` çarpanı), `lib/cizelge.js` (dikey zaman çizelgesi: tarih, nokta m/g/o, metin), `lib/cubuk.js` (yatay çubuk grafik, log eksen).
Yeni görsel tür (numaralı adımlar, kart sırası vb.) gerekirse `lib/` altına aynı tarzda yardımcı ekle; `.js` tanım ham HTML/SVG döndürür.

## Stil ve kurallar
- Metin harfi harfine; Türkçe karakter (İ ı ş ğ ç ö ü â) ve ₺, →, § doğru. Ekleme/atlama yok. Sayfa kırpıntıları (üst yatay çizgi, sonraki bölüm başlığı, tek başına "0") aktarılmaz → DURUM'da not.
- Renkler: zemin #F4F8FB (ratio) / #F4F6FA (bp) / #FFFFFF (harita); lacivert #161C2C, mavi #2E4A86, sarı #F3E4B7 kenar #D4AF63, gri çizgi #5F646B, altın #C4923D.
- Hedef < 60 KB/şema; büyükse ciz.js çıktısına bak (çok düğüm → kabul, DURUM'a "şüpheli: boyut").
- Bitmap gömme yok (ciz.js `<image` görürse hata verir). Çıktıda `<text>` olmamalı.

## Tipik hatalar
- Mermaid dalları ters sırada: kenar satırlarının sırasını değiştir (DFS sırası çoğu zaman orijinali verir).
- Kenar etiketi kaydırılıyor: ratio temasında etiketler `nowrap`; çok uzunsa orijinalde de iki satırsa `\n` yerine `<br>` kullan.
- dot'ta `\"` kaçışı: heredoc'ta tek ters bölü yaz.
- `font: … "IBM Plex Mono"` style özniteliğinde çift tırnak bozar → tırnaksız yaz.
- svgo `convertPathData` çökmesi: `curveSmoothShorthands:false` ayarı korunmalı.
- Sonda: `python3 arac/yayinla.py`, `node arac/smoke.js 390 && node arac/smoke.js 360` → "hata yok". Anayasa paketleri ayrı ajanla çakışabilir; o dosyalara dokunurken önce kontrol et.
