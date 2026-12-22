# Derinleştirme, az token'lı yol (22 Ara 2026)

Amaç DERIN.md ile aynı: ayrıntılı notlarda olup kampta olmayan, sınavda işe yarar her bilgi `ayrinti` kutusuna girsin; hızlı tekrar kısa kalsın. **Paketleri ve d*.json'ları baştan sona OKUMA.** Yol:

1. `python3 arac/kamp/eksik.py DERS dN` → o durağın bölümlerine düşen, kampta karşılığı zayıf cümleler. Başlığında bölüm id'si ve adı var. Eşleme yaklaşıktır: cümle başka bölüme aitse oraya yaz; anlamsız kırıntıyı, alıntıyı, dipnotu, kapsam dışını at.
2. Bir cümle tek başına anlaşılmıyorsa yalnız o yeri bul: `grep -o ".\{200\}ANAHTAR.\{300\}" paket/DERS-kX.json | head -3`. Bölümün hızlı tekrarında ne olduğunu bilmen gerekiyorsa yalnız o bölümü yazdır (python ile tek bölüm).
3. Durak başına bir düz metin dosyası yaz (biçim `arac/kamp/ekle.py` başında), sonra `python3 arac/kamp/ekle.py DERS dosya.txt`. JSON elle yazma.
4. HER bölüme ayrıntı + en az bir `notlar:` satırı. 80–250 kelime; öğreten, bağ kuran kısa cümleler (terim yığını değil); 3–10 **kalın** kavram. Karşılaştırma varsa tablo, istisna varsa liste, soyutsa `>` örnek. Hızlı tekrarda zaten olanı yineleme. Eksik listesi bir bölüm için boşsa: o bölümün konusundan bir örnek, gerekçe ya da karşı görüş yaz (kaynaktan).
5. Puan getirecek kadar önemli eksik → `++` (hızlı tekrara tek cümle) ya da `@kart`. Durak başına en çok 3 `++`, 4 `@kart`.
6. Kaynak dışı bilgi ekleme. Madde numarası, süre, sayı: kaynaktakiyle aynen; kampla çelişirse kaynağa bak, raporda yaz.
7. Her durak bitince `derle.py --kuru DERS` (0 hata, 0 uyarı) ve ara commit (yalnız arac/kamp/DERS). push yok, WebFetch yok, paket/ ve motor dosyalarına dokunma. Geçici dosyalar /tmp/DERS-w.
8. Rapor en çok 6 satır: kapsama önce/sonra (`kapsama.py DERS`), çelişkiler, emin olmadıkların.
