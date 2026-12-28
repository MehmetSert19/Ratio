# Görev: hukuk lügati

Öğrenci kampta altı çizili bir terime dokununca küçük bir pencere açılacak. Sözü: "defi, şufa gibi pek çok kavramı karıştırıyorum; üstüne tıklayınca ne işe yaradığını öğreneyim."

## Seçim
Birinci sınıf bittikten sonra bile **karıştırılan ya da günlük dilde bilinmeyen** terimler: eski/Arapça kökenli sözler (şufa, ibra, izale, mütemerrit, külli halefiyet, butlan, mefhum-ı muhalif, zapt, ayıp), Latinceler, birbirine karışan çiftler (defi–itiraz, fesih–dönme–iptal, hak düşürücü süre–zamanaşımı, tam–nisbi butlan, ihtar–ihbar, kast–taksir…), teknik anlamı günlük anlamından farklı sözler (zilyet, ifa, temerrüt, karine, şerh). Herkesin bildiği sözü (mahkeme, kanun, sözleşme, hâkim) alma. Terim kampta gerçekten geçmeli (araç sayar; 0 geçen terimi ancak çok önemli eş ad ise al).

## İçerik (senin cümlelerin, sınıf arkadaşına anlatır gibi)
- `ne:` tek cümle tanım, ≤ 25 kelime; tanımın içinde bilinmeyen başka terim kullanma ya da hemen açıkla.
- `ise:` ne işe yarar / kim, neden kullanır / sonucu ne, ≤ 30 kelime. En önemli satır budur.
- `or:` günlük hayattan minik örnek, ≤ 25 kelime.
- `kar:` en çok karıştırıldığı terim ve **tek cümlelik fark** (varsa; karşı terim de lügatte olmalı).
- Kaynak: kampın metni ve notlar. Kural ve madde onlarla çelişmesin; emin olmadığın hükmü yazma. Anlam derse göre değişiyorsa (ör. “ihtar”, “tahvil”, “istihkak” Roma–Medeni) `ne:`yi genel kur, `ise:`de ayrımı söyle.
- Madde numarası en çok bir tane, `m:` satırında.

## Biçim
```
@t defi | def'i, defiler | medeni, borclar
ne: …
ise: …
or: …
kar: itiraz :: Defiyi borçlu ileri sürmelidir; itirazı hâkim kendiliğinden gözetir.
m: TBK 161
```
İlk alan ana terim (küçük harf, yalın), ikinci alan öteki yazımlar ve ünsüz değişen kökler (`akit | akd, akdi`), boşsa `-`; üçüncü alan dersler: medeni, borclar, maliye, umumi, idare, roma, ceza, genel-kamu, anayasa, deniz, hukuk-felsefesi, thl. Türkçe ekler otomatik tanınır, tek tek yazma. Kısa ya da başka anlama gelen sözde (`şart`, `rehin`, `kast`) yanlış eşleşme riski varsa ek satır: `tam: 1` (yalnız verilen yazımlar, ek almadan) ya da yalnız iki kelimelik hâlini terim yap.

Akış: `/tmp/lugat/<parça>.txt` → `python3 arac/kamp/lugat.py <dosya> --kuru` (biçim, uzunluk, geçiş sayısı, tekrar) → 0 hata → `--kuru` olmadan. Başka bir ajan da öteki dersleri yazıyor: aynı terimi o yazdıysa araç “var” der, atla (kendi dersini `ders:` ile eklemek gerekmez). Commit, push, web, alt ajan yok; başka dosyaya dokunma.
