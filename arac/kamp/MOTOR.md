# Görev: Vize Kampı motoru

Önce `arac/DUZEN.md`, sonra `arac/kamp/KAMP.md` (veri sözleşmesi — değiştirme; eksik görürsen raporda yaz).
`index.html` 430 KB, tek IIFE; grep ile hedefli oku. Kamp motorunu **ayrı** `kamp.js` + `kamp.css` olarak yaz; IIFE içindeki yardımcıları (render, ACT, S, toast, esc, fmt, IC, lsGet/lsSet, syncer, figView/figCiz/figZoom, klm/oki bağlama, loadJSON) kampa açmak için index.html'de küçük, tek bir köprü nesnesi (`window.RATIO_KOPRU`) kur. index.html'e yalnız: köprü, rota dalı, sekme, Bugün kartı, script/link etiketi, yedek/senkron kancası. Var olan özellikler bozulmasın.
sw.js DOSYALAR listesine kamp.js/kamp.css ekle; `paket/kamp*.json` paket önbelleği mantığıyla çalışsın (paket/index.json'a girer); `kamp.json` kabuk paketine. `arac/yayinla.py` kabuk özetine kamp.js/kamp.css'i kat. "Çevrimdışı indir" kamp paketlerini de alsın.

## Ekranlar
1. **#kamp ana:** en üstte en yakın sınavın geri sayımı (gün + saat; 24 saatten azsa saat/dakika). "Bugün" kutusu: 3–4 görevlik uyarlanır plan (aşağıda) ve tek büyük düğme "Başla/Devam et". Altında dersler SINAV SIRASIYLA: tarih, kalan gün, ilerleme çubuğu (biten durak/toplam), başarı yüzdesi; geçmiş sınavlar alta iner ve soluk. "5 dakikam var" düğmesi (vadesi gelen kart + yanlış defterinden 8 öğelik karışık mini tur). "Yanlış defterim (n)".
2. **#kamp-<ders>:** strateji maddeleri (katlanır), durak yolu (numaralı, 5 küçük adım noktası, ağırlık işareti, dk), "Sınav sabahı" ve "Yazılı deneme" girişleri, bu dersin yanlışları, bu dersin bütün kartları.
3. **Durak:** üstte 5 adımlı ilerleme (Isınma · Hızlı tekrar · Hap · Kendini dene · Kartlar), adımlar arası serbest geçiş; bitince tik. Altta sabit "Sonraki" düğmesi, başparmak hizasında.
   - **Isınma:** tek tek kart akışı (sayfa sayfa, üstte ince ilerleme): 1. ekran merak olayı (kanca; "Cevabı tekrarda göreceksin" + istersen aç), 2. ekran büyük resim şeması, sonra sorular tek tek; anında yumuşak geri bildirim (doğru/yanlış + açıklama), hareketler sade (150–250 ms, prefers-reduced-motion'a uy). Sonuç ekranı: "Bildiklerin / Tekrarda dikkat et": yanlış yapılan soruların bölümleri Hızlı tekrar'da "Isınmada kaçırdın" işaretiyle vurgulanır. Güzel ve özenli olsun; oyun hissi ama çocukça değil.
   - **Hızlı tekrar:** bölümler `article.sec#sec-<bN>` olarak (kalemle işaretleme OKI burada da çalışmalı; anahtar `kamp-<ders>-<dN>/oku/<bN>`). Bölüm: numara + ad + önem (●●●) + etiket (TAMAMLAMA ise belirgin: "Notunda yok, genel bilgi"), ÖZ satırı, bloklar, şemalar, madde çipleri (dokununca altında açılır "madde özü"), KARIŞTIRMA (kırmızı ton), KANCA (sarı ton), "Sınavda böyle sorulabilir" (vurgu tonu), en sonda "Yokla" (soru → dokun → cevap → Bildim/Bilemedim; bilemedim → yanlış defteri). Üst çubuk: **Perde** (kalın kavramlar kapanır, dokununca açılır; "hepsini aç/kapat"), **Dinle** (speechSynthesis tr-TR, bölüm bölüm okur, durdur/hız), "Yalnız önemliler (●●●)" süzgeci, okuma süresi. iPad geniş ekranda sağda/solda bölüm listesi (yapışkan), telefonda açılır liste.
   - **Hap:** olay kartı: kaynak rozeti (Okul pratiği/Çıkmış/Pratik kitabı/Not), olay, soru; cevap önce kapalı: "Önce kafanda kur → Göster"; açılınca KURAL / UYGULA / SONUÇ satırları renkli etiketle, DİKKAT, AKILDA TUT. Ayrıca "Bildim / Tekrar bak".
   - **Kendini dene:** olay + soru; altında üç "sınav kâğıdı" görünümlü tam cevap (A/B/C; motor karıştırır). Seç → "Kontrol et". Sonra üçü birden açıklanır: doğru yeşil çerçeve + neden; yanlışlarda [[…]] kısmı kırmızı altı çizgili + hata cümlesi; cevaplanmadan önce [[ ]] işareti görünmez. "Neden bu?" için emin/kararsız seçimi (kararsız doğrular da deftere düşer). Sonuç: puan, yanlışların bölümlerine bağlantı, "Yanlışları yeniden çöz".
   - **Kartlar:** ters çevirmeli (var olan çıkmış kartı destesinin görünümüyle tutarlı). Bilemedim/Zor/Bildim. **Sınava göre aralık:** Bilemedim → aynı oturumda tekrar + ertesi gün; Zor → 1 gün; Bildim → 3, sonra 6 gün; ama her zaman sınavdan önceki güne sığar (kalan güne göre sıkıştır; son 2 günde bütün "zor" ve "bilemedim"ler gelir).
4. **Sınav sabahı:** sayılar (büyük rakamlı kutucuklar), maddeler, karıştırma, kancalar, olay sırası; Perde ve Dinle burada da. Yazdırılabilir (print css).
5. **Yazılı deneme:** süre sayacı, sorular; "Kâğıda yaz" ya da kalemle (varsa KLM boş sayfa) ; bitince örnek cevap + ölçüt kutucukları (işaretledikçe puan toplanır), sonuç kaydı.
5b. **Test denemesi** (genel.test; varsa): gerçek sınav gibi süreli 4–5 şıklı test; işaretle, soru atla, sonda gönder; sonuçta her seçeneğin gerekçesi (n), net/puan, yanlışların durak-bölüm bağlantısı (dk), yanlış defterine kayıt. Yol: `#kamp-<ders>-test`.
6. **Yanlış defterim:** ders/durak süzgeci; ısınma, yokla, hap, dene ve kartlardan düşenler; iki kez üst üste doğru yapınca çıkar.

## Uyarlanır günlük plan (motor hesaplar)
Sınavı en yakın ve en çok işi kalan ders önce; aynı güne en az 2 ders; sınavdan önceki gün yalnız o ders(ler)in Sınav sabahı + yanlışları + kartları + yazılı deneme; kalan durak sayısını kalan güne böl; vadesi gelen kartlar her zaman ilk görev. Plan verisi yalnız sınav tarihleri ve ilerlemeden çıkar.

## Kayıt ve eşlik
Tek belge `ratio.kamp.v1` (localStorage): öğe başına zaman damgalı kayıt; birleştirme öğe bazında en yeni kazanır (cihazlar arası çakışma güvenli). Var olan `syncer` ile `ratio-kamp` belgesi olarak eşitlenir (Firebase ayarlıysa), yedek dışa/içe aktarmaya girer. Firestore belge sınırı 1 MB: kayıtları kısa tut.

## Görünüm
Yalnız var olan :root belirteçleri (4 tema × açık/koyu). Telefon 360–430 px birinci; iPad 768–1180 px'te gerçekten iki sütunlu düzen (tekrar: bölüm listesi + metin; dene: olay solda yapışkan, cevaplar sağda; hap: olay/cevap yan yana). Dokunma hedefi ≥ 44 px. Metin 16 px altına inmesin (etiket ≥ 12,5 px). Tablo telefonda 3+ sütunsa kart satırlarına dönüşsün; harf harf bölünme olmasın. Şemalar HTML/CSS + satır içi SVG çizgi; metin seçilebilir ve ölçeklenir. Emoji yok; var olan ikon tarzı. Süsten kaçın, hiyerarşi net.

## Örnek veri
Geliştirme için `arac/kamp/ornek/` altında 1 durak + genel yaz (Medeni'den, her soru/blok/şema türü en az bir kez). `derle.py` hazır (yönetici yazdı; yalnız hata bulursan düzelt). `ornek` yayına girmez.

## Bitiş
- `arac/kamp/test.js` (Playwright): 390, 360 ve iPad 820×1180 + 1180×820; her ekran; ısınmanın bütün türlerini çöz; perde; madde çipi; dene; kart; yenileyince kalıcılık; koyu tema; yatay taşma yok; OKI ile bir çizgi. Ekran görüntülerine BAK ve düzelt.
- `node arac/smoke.js 390` ve `360` hata yok; `node arac/oyun_test.js` ve `node arac/kalem2_test.js` hâlâ geçiyor.
- Yayın/commit yok (yalnız `arac/kamp` altındaki kendi dosyalarını ara ara commit edebilirsin, push yok). 10 satırlık özet.

## Çalışma turları (22 Ara 2026; hepsi var olan veriden üretilir, içerik dosyası istemez)
- `#kamp-<ders>-anlat` kapat–anlat: 6 bölüm; sıra vadesi gelen → zayıf → uzun süredir bakılmayan; bitmiş durak varsa yalnız onlardan. Liste `kavramlar(b)`: `blocks`taki **kalın** kavramlardan en çok 8'i, cümlesiyle. %60 ve üstü “tamam”.
- `#kamp-<ders>-madde` madde ve sayı: `maddeler(d)` = tekrar `kanun` maddeleri + `sabah.sayilar`; `maddeSoru` 4 şıkkı aynı kanundan kurar. Numarası metninde geçen, 3 çeldiricisi olmayan öğe atlanır; 6 öğe yoksa düğme görünmez.
- `#kamp-<ders>-prova` karışık prova (10/20/40 dk): `provaSec` zayıf bölüme ağırlık verir; `dene` + `test` + ısınmanın `sec` soruları. Test denemesiyle aynı ekran (`testKur`, `vTest`, `testGonder`).
- Ders ekranı: “Çalışma turları” satırı ve `zayiflar(d)` ile “En zayıf 3 bölüm” (en az 3 kayıt; hepsi doğruysa listeye girmez).
- Kayıt: `<ders>/<dN>/<bN>~a` {d,p,g,i,v,y} · `<ders>/madde/m.<madde>` ve `s.<özet>` {d,y,s} · `<ders>/prova/~` {p}; provadaki sorular kendi anahtarına yazılır. `~a` vadeleri kart destesine karışmaz.
- `s.<özet>` sayının ve açıklamasının metninden çıkar: metin değişirse eski kayıt sahipsiz kalır ve defterde gösterilmez.
- Yarım kalan anlat/madde turu `ratio.kamp.ui`da (`ot`) durur, aynı gün yenileyince sürer; prova da `ui`da.
- Plan: programdaki `t` ve `s` bloklarında kalan süreye kapat–anlat (10 dk) ve prova (20 dk) eklenir; dört ve daha çok bloklu günde blok başına bir tane.
- Test: `test.js` içindeki `araclar()` (390 ve 820) ve `--gercek` gezisi bu yolları çözer.
