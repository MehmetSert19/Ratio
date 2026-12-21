# Görev: Vize Kampı içerik denetimi — bir ders (yazan ajandan bağımsız)

Ders ve kaynaklar görevde verilir. Sözleşme: `arac/kamp/KAMP.md`. Amaç: sınav öncesi güvenle çalışılabilsin; YANLIŞ BİLGİ kalmasın.
Sırayla kontrol et, bulduğunu DOĞRUDAN dosyada düzelt (id'lere dokunma):
1. **Doğruluk (en önemli):** her `dene` doğru cevabı, her `hap` sonucu, her `test` cevabı (a) ve ısınma cevabı kaynağa uyuyor mu? Yanlış şıklar gerçekten yanlış mı, ikinci bir doğru şık var mı? Madde numarası, süre, sayı, tarih, isim kaynakla aynı mı? Şüphede kaynağı aç.
2. **Kapsam:** kaynaktaki her konu maddesini tekrar bölümleriyle karşılaştır; düşen kural/şart/ayrım/süre varsa ilgili bölüme kısa ekle.
3. **Kaynak dışı:** kaynakta olmayan hukuki bilgi varsa çıkar ya da `et:"tamamlama"` yap.
4. **Dil:** Türkçe yazım, tuhaf cümle, "siz" hitabı, gereksiz uzunluk.
5. Kartlar tek başına okununca anlaşılıyor mu; `dene` cevapları gerçek sınav kâğıdı gibi mi.
Yöntem: içeriği `python3` ile durak durak kompakt yazdırıp oku (JSON'u ham okuma); kaynağı bir kez oku, sonra grep.
Bitiş: `python3 arac/kamp/derle.py --kuru <ders>` 0 hata; `git add arac/kamp/<ders> && git commit -qm "kamp: <ders> denetim"` (push yok; başka dosya ekleme). Rapor (en çok 12 satır): düzeltilen hatalar (yer: eski → yeni, dayanak), eklenen eksikler, hâlâ emin olunmayanlar.
