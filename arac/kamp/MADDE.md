# Madde paneli yazım kuralı
Öğrenci metinde "TBK 66"ya dokunur; alttan küçük panel açılır. Senin yazdığın iki kısa parça panelin en üstünde durur, altında resmî metin vardır. **Metni tekrar etme, ne anlatmak istediğini söyle.**
## Biçim (düz metin; her madde)
```
@m TBK 66
ad: Adam çalıştıranın sorumluluğu
x: Çalışanın işini yaparken başkasına verdiği zararı, adam çalıştıran öder; kendi kusuru aranmaz.
p: Seçerken, talimat verirken ve gözetirken özen gösterdiğini ispatlarsa kurtulur. İşletmede çalışma düzeninin elverişliliği de ispatlanmalı.
kar: TBK 116 :: zarar görenle sözleşme yok | borç ilişkisi var || özenini ispatlarsa kurtulur | özen ispatı kurtarmaz
```
- `ad` 2–6 kelime; konuyu söyler, madde kenar başlığını kopyalama ("Genel olarak" olmaz).
- `x` = Ne diyor? 1–2 cümle, en çok 28 kelime. Konuşur gibi, ama hukuken doğru.
- `p` = Püf noktası, en çok 28 kelime: sınavda puan kırdıran şart, istisna, süre, ispat yükü ya da "bu madde neden var". `x`i tekrarlamaz. Söyleyecek özel bir şey yoksa satırı hiç yazma.
- `kar` yalnız gerçekten karıştırılan madde varsa (maddelerin en çok üçte biri). Karşı madde numarası gerçek olmalı. 1–2 satır fark; her hücre ≤8 kelime; sol = bu madde, sağ = karşı madde.
- Türkçe, sade; "—" kullanma; tam cümle. Kalın istersen `**...**` (madde başına en çok 1).
## Kaynak sırası
1. `metin` (resmî güncel metin) üstündür. 2. `kutu` = uygulamada zaten yazılı özler (öğrencinin ders notundan; dili kullan, ama metinle çelişirse metne uy). 3. `gecti` = maddenin kartlarda kullanıldığı yer; püf noktasını buradan çıkar. Bunların dışında bilgi ekleme. `metin` boşsa yalnız kutudan yaz.
## Teslim
Paketteki HER madde için bir kayıt. `kutu` ile resmî metin arasında hukuki çelişki görürsen çıktı dosyasının sonuna `#uyari TBK 66 | d5/b5 | sorun` satırı ekle.

# Olayın röntgeni (`iz`)
Kart ya da klasik soruda `iz: [{a, k, x, m?, t?}]`: k olay metninde aynen ve bir kez geçer. İşleme: `python3 arac/kamp/iz.py <ders> <dosya>`; biçim dosyanın başında.
