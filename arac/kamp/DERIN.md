# Derinleştirme brifi (22 Ara 2026)

Kullanıcı: "Bazı yerler eksik kalmış, daha önce daha ayrıntılı notları yüklemiştim." Amaç: DERS'in Hızlı tekrar bölümlerini, ayrıntılı notlardaki (paket/<ders>-<konu>.json) sınavda işe yarar hiçbir bilgi dışarıda kalmayacak biçimde tamamlamak; ama hızlı tekrarın kendisi kısa kalacak.

1. Oku: KAMP.md (tekrar bölümü sözleşmesi; `ayrinti` ve `notlar`), arac/kamp/<ders>/d*.json (tekrar bölümleri), sonra konu konu ilgili paketler. `python3 arac/kamp/kapsama.py <ders>` tabloyu, `… <ders> <konu>` eksik terimleri verir. Terim listesi yalnız ipucudur: asıl işin paketi baştan sona okuyup neyin eksik olduğunu anlamak.
2. Her tekrar bölümüne:
   - `notlar`: ilgili ayrıntılı konu(lar): [{"p":"<ders>-<konu>","ad":"kısa ad"}] (her bölümde en az bir).
   - `ayrinti`: eksik tanım, unsur, istisna, karşı görüş, karar, tarih, örnek, karşılaştırma. Bölüm başına yaklaşık 100–300 kelime; düzenli bloklar (p, ul, ol, tablo, sema, ornek; fig YOK). Dağınık terim yığını yapma; öğreten, bağlantı kuran cümleler. Hızlı tekrarda zaten olanı yineleme. Alıntı, dipnot, yazar soyadı listesi, önemsiz ayrıntı alma.
   - Sınavda puan getirecek kadar önemli bir eksik bulursan onu ayrıntıya değil hızlı tekrarın `blocks`'una ekle (kısa) ve gerekirse bir hap/kart ekle (id'ler sona eklenir, eskiler değişmez).
3. Kapsam sabah özetidir; paketin vize dışı konularını alma. Kaynak yalnız kullanıcının belgeleri. Paketle kamp çelişirse kaynağa bak, düzelt, raporda yaz.
4. **kalın** kavramlar perdede gizlenir: ayrıntıda da bölüm başına 4–12 tane.
5. Bitince: `derle.py --kuru <ders>` 0 hata, 0 uyarı; kapsama yüzdesini önce/sonra raporla (alıntı ve önemsiz sözcükler yüzünden %100 beklenmez; hedef %75–85). Ara commit: `git add arac/kamp/<ders>`. index.html, kamp.js, derle.py, paket/ ve diğer derslere dokunma; push yok. WebFetch kullanma. Rapor en çok 8 satır.
