# Vize Kampı — tasarım ve veri sözleşmesi (22 Ara 2026)

Kullanıcının isteği (özet, 22 Ara): Ratio içinde AYRI bir bölüm. Sınava az zaman kala en verimli yöntemle hızlı öğrenme; 2 hafta içinde en yüksek not.
Her ders sırasıyla. Her durakta: (1) ayrıntılı ve güzel bir ISINMA ile konuya giriş → (2) eksik yer kalmayan HIZLI TEKRAR (ilgili kanunlar içine yedirilmiş, şema/grafik destekli, çok uzun olmayan) →
(3) çıkmışlar ve pratikler konu konu HAP → (4) KENDİNİ DENE: şıklı, "sanki pratiğin 3 cevabı var da ben doğrusunu seçiyormuşum gibi" → (5) KARTLAR: çıkmış ve pratik çözümlerinin hap cevabı.
Telefon ve tablet eşliği. Dil Türkçe, sade, kısa cümle. "Siz" değil "sen".

## Sınavlar (paket/kamp.json içinde)
medeni 2027-01-04T09:00 · maliye 2027-01-04T13:00 · borclar 2027-01-05T11:00 · umumi 2027-01-06T18:30 · idare 2027-01-08T09:00 · roma 2027-01-08T15:00 ·
ceza 2027-01-11T17:00 · genel-kamu 2027-01-12T17:00 · anayasa 2027-01-13T13:00 · deniz 2027-01-13T15:00 · hukuk-felsefesi 2027-01-15T09:00 · thl 2027-01-15T15:00 (TEK 15:00 / ÇİFT 17:00)

## Kaynaklar (yerel, depoya KONMAZ): /home/claude/kaynak/*.txt (pdftotext -layout) ve *.pdf
- MALİYE istisnası: kaynaklar kullanıcının iki vize notu (not-maliye.txt = Not 1, konu 1–14; not-maliye-2.txt = Not 2 "Maliye Teorisi", konu 15–26) ve gerçek sınav (cikmis-maliye.txt, 20 test; cevaplar işaretli ve denetlendi).
- `sabah-<ders>`: Sınav Sabahı Özeti = VİZE KAPSAMININ TANIMI. Numaralı bütün konular kampta yer almalı.
- `tekrar-*`: son tekrar dosyaları (mantık anlatımı, şema, soru-cevap). `hap-*`: olay başına KURAL–UYGULA–SONUÇ hap kitapları. `okul-*`: okulda yapılan pratikler (sınava en yakın kaynak → ÖNCELİK).
- `/home/claude/ratio/paket/<ders>-<konu>.json`: `cikmis[]` (tur: cikmis/pratik/haftalik…; bazılarında `ckart` hap cevabı), `oku`, `kartlar`, şemalar (`paket/*.fig.json`, id'ler).
- Yalnız bu kaynaklar. Kaynakta TAMAMLAMA etiketli yerler kullanılabilir ama `et:"tamamlama"` ile işaretlenir. Kendi bilginden yeni hukuki bilgi ekleme; emin değilsen yazma ve raporda belirt.
- Okul pratiği ve gerçek çıkmışlarda cevap kaynaktaki çözümle AYNI sonuca varmalı.

## Dosyalar
- Kaynak: `arac/kamp/<ders>/genel.json` + `arac/kamp/<ders>/d1.json … dN.json`
- Varsa `arac/kamp/<ders>/sinav.json`: “Sınav testleri” sekmesi. `[{id, ad, not, sorular:[{id, olay?, s, o:[4 şık], a, n:[her şıkkın gerekçesi], dk:"d3/b5", kaynak:"Olay sorusu"|"Bilgi sorusu"}]}]`. Süresiz, tek tek çözülür; cevap hemen altta açılır. Karışık prova bu sorulardan seçmez. Kendi sorumuza “çıkmış” denmez.
- `python3 arac/kamp/derle.py [ders…]` → doğrular (0 hata şart) → `paket/kamp-<ders>.json` ve `paket/kamp.json` (hafif dizin)

## Durak = 35–50 dakikalık kapalı öğrenme birimi. Ders başına 4–9 durak; ilişkili konular birlikte. `konular` = sabah özetindeki konu numaraları; bütün numaralar (son "tek bakışta" konusu hariç → `genel.sabah`) tam bir kez dağıtılır.

### genel.json
{ "v":1, "ders":"medeni", "ad":"Medeni Hukuk", "kisa":"Medeni",
  "strateji":["Bu sınav nasıl sorulur / neye puan verilir: kaynaktan çıkan 3–5 madde"],
  "sabah":{ "sayilar":[{"n":"1 yıl","x":"Ölüm tehlikesinden sonra gaiplik için en az süre (TMK 33)"}],   // 8–25
            "maddeler":[{"m":"TMK 2","x":"Dürüstlük kuralı; hakkın kötüye kullanılması"}],            // 10–30, sınavda numarası yazılacaklar
            "karistirma":["A ≠ B: …"],            // 6–15
            "kancalar":["…"],                      // 4–12
            "sira":["Olay çözme sırası adımları"] },// yoksa []
  "deneme":[ { "id":"y1","ad":"Yazılı deneme 1","sure":45,            // 1–2 deneme; gerçek çıkmış/okul pratiği sorularından
      "sorular":[{"olay":"…","s":"…","puan":30,"cevap":["paragraf", "…"],"olcut":[{"x":"MK 32'yi ve şartlarını yazdı","p":10}], "kaynak":"…"}] } ],

  "test":[ { "id":"s1","ad":"Çıkmış vize · test","sure":40,"not":"Cevap anahtarı yoktu; cevaplar ders notlarından çıkarıldı",   // isteğe bağlı; [] olabilir
      "sorular":[{"id":"q1","olay":"","s":"soru kökü","o":["a","b","c","d","e"],"a":2,"n":["her seçenek için tek cümle: neden doğru/yanlış", "…"],"dk":"d2/b3","kaynak":"Çıkmış vize S1"}] } ] }
  (o: 4–5 seçenek; n uzunluğu = o; a = İŞARETLENECEK seçeneğin sırası (soru "hangisi yanlıştır" ise yanlış olan); dk = ilgili durak/bölüm)

### dN.json
{ "id":"d1","no":1,"ad":"Kaynaklar ve MK 1","alt":"Tek cümle: bu durak bitince ne yapabileceksin","dk":45,"agirlik":3,"konular":[4,5,6],
  "isinma":{
    "kanca":{"b":"Merak başlığı","x":"2–4 cümlelik somut, günlük hayattan ya da ilginç mini olay; sonunda soru","c":"Cevabın tek cümlelik özü (tekrarda açılacak merakı kapatır)"},
    "resim": <şema: durağın büyük resmi>,                              // akis | agac | kars | zaman | karar | harita
    "sorular":[ 8–10 soru, en az 4 farklı tür, kolaydan zora; öğrenci konuyu YENİ görüyor gibi, tahmin ettirir ] },
  "tekrar":[ <bölüm> … ],            // 4–8 bölüm; duraktaki HER konu; sabah özetindeki hiçbir kural/ayrım/şart/süre atlanmaz
  "hap":[ <olay> … ],                // 4–10; öncelik: okul pratiği > gerçek çıkmış > hap kitabı > nottaki soru. Olay dersi değilse klasik soru + hap cevap
  "dene":[ <üç cevaplı> … ],         // 5–8
  "kartlar":[ <kart> … ] }           // 10–18

Isınma soru türleri (hepsinde `id` "w1…", `b` = ilgili tekrar bölümü id'si, `x` = tek-iki cümle açıklama):
 {"id":"w1","t":"dy","s":"ifade","d":true,"x":"…","b":"b1"}
 {"id":"w2","t":"sec","s":"soru","o":["…","…","…","…"],"a":2,"x":"…","b":"b2"}
 {"id":"w3","t":"esle","s":"Eşleştir","c":[["Kanun","1. sıra"],["Örf ve âdet","2. sıra"]],"x":"…","b":"b1"}      // 3–5 çift, sağ taraflar farklı ve kısa
 {"id":"w4","t":"sira","s":"Doğru sıraya diz","o":["ilk","ikinci","üçüncü"],"x":"…","b":"b1"}                       // doğru sırayla yazılır, motor karıştırır; 3–5 adım
 {"id":"w5","t":"bosluk","s":"Hâkim, ____ olsaydı koyacağı kurala göre karar verir.","a":"kanun koyucu","o":["kanun koyucu","taraflar","Yargıtay"],"x":"…","b":"b1"}
 {"id":"w6","t":"fazla","s":"Hangisi ötekilerden farklı?","o":["…","…","…","…"],"a":1,"x":"neden farklı","b":"b3"}

Tekrar bölümü:
 {"id":"b1","ad":"Başlık","k":[4],"et":"not"|"tamamlama","onem":1|2|3,           // 3 = sınavda en olası
  "oz":"Tek cümlelik öz",
  "blocks":[ … ],                                                                 // kısa; 80–260 kelime
  "kanun":[{"m":"TMK 1","b":"Hukukun uygulanması","x":"Maddenin özü: şartları ve sonucu, 1–3 cümle"}],   // ilgili her madde; [] olabilir
  "karistirma":["…"], "kanca":"ezber dizisi ya da \"\"", "sinav":"Sınavda böyle sorulabilir: … ya da \"\"",
  "yokla":{"q":"Kitaba bakmadan: …?","c":"kısa cevap"} }
İsteğe bağlı iki alan (22 Ara, kullanıcı "bazı yerler eksik" dedi): `"ayrinti":[ <blocks; fig hariç> ]` bölümün altında kapalı duran "Ayrıntı" kutusu: ayrıntılı nottan (paket/<ders>-<konu>.json) gelip hızlı tekrarda yer almayan tanım, istisna, tartışma, örnek, tarih ve kararlar. `"notlar":[{"p":"umumi-m21","ad":"Grotius öncesi"}]` asıl ayrıntılı konuya bağlantı (paket adı `<ders>-<konu>`). Hızlı tekrar kısa kalır, eksik kalan ayrıntıya gider. Ölçü: `python3 arac/kamp/kapsama.py <ders> [konu]`.
blocks türleri: {"t":"p","x":""} · {"t":"ul"|"ol","items":[""]} · {"t":"tablo","bas":["",""],"sat":[["",""]]} (2–4 sütun, hücre kısa) · {"t":"sema", …şema} · {"t":"fig","p":"borclar-b5","id":"bs043","cap":""} (var olan vektör şema; durak başına en çok 2) · {"t":"ornek","x":"mini örnek"}
Metin biçimi: **kalın** = perdede gizlenecek anahtar kavram (bölüm başına 5–14 tane; sınavda puan getiren kelimeler, süreler, sayılar), _italik_ = Latince/eser adı. HTML yok.

Şema (theme uyumlu, motor çizer; durak başına en az 3, resim dahil):
 {"tip":"akis","ad":"…","adim":[{"b":"Başlık","x":"kısa"}]}                            // 3–7 adım
 {"tip":"agac","ad":"…","kok":"Kök","dal":[{"b":"Dal","x":"kısa","alt":["…","…"]}]}   // 2–5 dal
 {"tip":"kars","ad":"…","sol":"A","sag":"B","sat":[["ölçüt","A'da","B'de"]]}          // 3–7 satır
 {"tip":"zaman","ad":"…","nokta":[{"z":"1926","b":"…","x":"…"}]}                       // 3–8
 {"tip":"karar","ad":"…","adim":[{"s":"Soru?","e":"evet sonucu ya da 'devam'","h":"hayır sonucu ya da 'devam'"}]}  // 2–6
 {"tip":"harita","ad":"…","merkez":"…","kol":[{"b":"…","x":"…"}]}                      // 3–6
 {"tip":"olcek","ad":"…","sat":[{"b":"…","n":70,"x":"%70"}]}                           // çubuk grafik; yalnız kaynakta sayı varsa

Hap: {"id":"h1","tur":"okul"|"cikmis"|"kitap"|"not","kaynak":"Okul Pratiği 5 · Olay 8 (16.12.2026)","b":"b3","baslik":"…","olay":"2–5 cümle; kişiler ve tarihler tam",
      "sorular":[{"s":"…","kural":"madde + şart","uygula":"olaya","sonuc":"son cümle","dikkat":""}],"akil":"tek satır"}
  Klasik (olaysız) soruda "olay":"" ve sorular[0] = {"s","cevap":["madde madde hap cevap"],"dikkat"}.

Dene (3 cevap): {"id":"t1","kaynak":"…","b":"b3","zor":1|2|3,"olay":"… (klasik soruda \"\")","s":"…",
      "c":[{"x":"Sınav kâğıdına yazılmış gibi 2–4 cümlelik TAM cevap","d":true,"n":"Neden doğru: puanı getiren nokta"},
           {"x":"İnandırıcı ama hatalı tam cevap; hatalı kısım [[böyle]] işaretli","d":false,"n":"Hata tek cümle: hangi şart/kurum/süre yanlış"},
           {"x":"…[[…]]…","d":false,"n":"…"}]}
  Kural: üç cevap benzer uzunlukta (±%25), benzer üslupta; doğru cevap en uzunu olmasın diye dengele; yanlışlar öğrencinin gerçekten yapacağı hatalar (yanlış kurum, eksik şart, doğru sonuç–yanlış gerekçe, yanlış süre/madde). Saçma şık yok. "Hepsi/hiçbiri" yok. Doğrunun yeri veri içinde fark etmez, motor karıştırır.

Kart: {"id":"k1","tur":"okul"|"cikmis"|"kitap"|"not","kaynak":"…","b":"b3","on":"Soru (olaysa 1–2 cümle özet + soru)","arka":["Hap cevap: 2–4 madde; ilk satır doğrudan sonuç"],"hatirla":"kanca ya da \"\""}

Kimlikler: derste tekil olması için motor `<ders>/<durak>/<id>` kullanır; yayınlandıktan sonra id DEĞİŞMEZ.

## Motor (kamp.js + kamp.css, ayrı dosyalar; index.html'e küçük bağlantılar)
Yol: `#kamp` (ana), `#kamp-<ders>` (ders), `#kamp-<ders>-<dN>` (durak; adım belleği), `#kamp-<ders>-sabah`, `#kamp-<ders>-yazili`. Üst/alt menüye yeni sekme "Kamp"; Bugün sayfasına geri sayımlı kart.
Ayrıntı ve arayüz ilkeleri: MOTOR.md.

## Sonradan araya giren durak (22 Ara 2026)
Bir derse sonradan durak eklenirse id sona eklenir (d10, d11…), yeri `"sira"` ile verilir (ör. d5'ten sonra: `"sira":5.1`), ekrandaki numara `"no":"5b"` olur. `sira` varsa `konular` boş olabilir (kapsam sayımına girmez). Eski id'ler ve `no`'lar değişmez.

Deniz d7 (Türk Boğazları ve Montrö, Okul Pratiği 2) `sira` 5.1 ile d5'ten sonra gelir. `yeni: 3` = Deniz okul pratiklerinin ders kaydıyla denetlenmiş dalgası.

## Çizimler (25 Ara 2026)
Şema tipi `cizim`: `{"t":"sema","tip":"cizim","cz":"duz-hat","ad":"…","svg":"<svg viewBox=\"0 0 340 H\" role=\"img\" aria-label=\"…\">…</svg>","adim":[{"b":"…","x":"…"}],"not":"…","pratik":{"ad":"Okul Pratiği 1 · Soru 1","x":"…","p":"deniz-h1"}}` (`adim`, `not`, `pratik` isteğe bağlı).
SVG satır içidir ve 340 birim geniştir (telefonda ~326 px): yazı en az 13 birim, renk yalnız kamp.css'teki `.km-cz` sınıflarıyla (açık ve koyu tema). `data-k="2"` ya da `"4 5"` öğenin adımını söyler; satıra dokununca öteki adımlar soluklaşır. Hap olayında `"cz":"duz-hat"` cevaplar açılınca aynı çizimi gösterir.
Deniz çizimleri `arac/kamp/cizim/deniz.py`'de üretilir, `python3 arac/kamp/cizim/yerlestir.py` ile d1–d7'ye yerleşir (yinelenebilir). `"dn"` alanı, nottaki kutu ya da çubuk görselin (paket/deniz-k*.fig.json) duyarlı karşılığını gösterir.

## Kapsam sonradan daralırsa (`ek` duraklar)

Durağa `"ek": "2. dönem"` yazılır; içerik silinmez, listenin altında katlı durur, plana ve provaya girmez (derle.py’nin alt sınırları ek durakta gevşektir). Klasik soru, Pratikler kartı ve test sorusu bağlı olduğu durağa (`dk`, `ko`) göre kendiliğinden ayrılır; yazılı denemeye ve teste elle `ek` yazılır. Sınav sabahında kapsam dışı satırlar `sabah.ek` altındadır.
Öğe başka durağa taşınırsa kayıt kaybolmasın diye kamp.js `TASI` haritasına eski ve yeni yeri yazılır. Taşınan eski id bir daha kullanılmaz.
Roma (27.12.2026): vize Tahiroğlu s. 1–157; d1, d10, d2, d8, d3 kapsamda, d9, d4–d7 2. dönem.

## Kartlar: önce iskelet, sonra çıkmış ve pratik (31 Ara 2026)
Kullanıcı: "Madde nedir şeklinde ilerlemesin. 4-5 kartla konunun ana resmini tarayayım, genelden özele; sonra çıkmış ve pratik hap cevaplarla tamamlayayım. Daha sade." Hap ve Kendini dene'ye dokunulmaz.
- Durak başına yaklaşık 20 kart: 4-5 **iskelet** (`tur:"iskelet"`, `on`, `sema`; `arka` isteğe bağlı tek satır) + yaklaşık 15 olay sorusu. İlk iskelet kartı konunun bütünü, sonrakiler dalların içi.
- İskelet kartının ön yüzünde şemanın kutuları kapalıdır; dokunulan kutu açılır, hepsi açılınca kart döner.
- Olay kartı: önce kısa olay ve soru; `arka[0]` sonuç, en çok 2 satır gerekçe. "Şu madde nedir?" kartı yazılmaz. Öncelik okul pratiği ve çıkmış.
- Şema yinelenmez, gösterilir: `semaR` = `resim` | `b3.0` (bölümün n. şeması) | `p:p5_03` (Pratikler kartının ilk şeması); derle.py açar.
- Araç: `python3 arac/kamp/kart.py <ders> <dosya.txt>` (biçim dosyanın başında). Desteden çıkan kimlik `kartEski`'de kalır, yeniden kullanılmaz; kamp.json'daki `esk` sayesinde eski vadesi sayılmaz.

## Şık gerekçeleri (31 Ara 2026)
Kullanıcı: "Hoca sınavda bazı şıkları ve cevapları da değiştiriyormuş; yanlış olanların neden yanlış olduğunu açıkla." Test ve sınav testlerinde her `n` iki satırdır: önce neden doğru ya da yanlış ve şıkkın gerçekte ne olduğu; `\n`den sonra kalın etiketle ne zaman doğru olacağı, olumsuz soruda doğru cümlenin nasıl yanlışa çevrileceği ya da işaretlenen cümlenin doğru hâli.
Araç: `python3 arac/kamp/neden.py <ders> <dosya.txt>` (biçim dosyanın başında). Genel, etiket gibi gerekçe yazılmaz ("Bu ayrımla anılmaz"). Notta olmayan bilgi "notunda yok, genel bilgi" diye işaretlenir. Şıklar karıştığı için harf kullanılmaz.

Var olan gerekçe iyiyse satıra `.` yazılır; `neden.py` ilk cümleyi korur, yalnız ikinci satırı ekler. 31 Aralık 2026'da on iki dersin bütün testleri bu biçime geçti; yeni eklenen her test de böyle yazılır.

## Sade ders (1 Oca 2027, ilk kullanan: umumi)
Dersin kısa yolu. `arac/kamp/<ders>/sade.json` varsa `derle.py` duraklara ekler, kamp.js dersi sade gösterir; dosya yoksa ders aynen eskisi gibidir.
- **Durak yine beş adımdır, ama kısadır:** Isınma (4), Tekrar (`sade.sayfa`: kısa konu sayfaları), Hap (3–4), Dene (4), Kartlar (`sade.kart`: 8–13 kartlık ana deste). `sade.isinma`, `sade.hap`, `sade.dene` var olan kimliklerden boşlukla ayrılmış seçmedir (3–5 tane); farazi olayı olmayanlar yeğlenir. Kayıtlar öteki dersler gibi `~1`…`~5`. Uzun tekrar ve kalan sorular "Ayrıntılı anlatımı aç" düğmesinin arkasında durur (`u.tam`). Motor kısa listeyi `kisaO(o, u)` ile alır. Kimlikler değişmez.
- `sayfa`: `id` (s1…), `ad`, `oz`, `neden`, `blocks` (p, h, ul, ol, tablo, sema), `b` (bu sayfanın karşıladığı tekrar bölümleri; "Konusuna dön" buraya gelir, her bölüm tam bir kez), isteğe bağlı `tez` (hocanın tez numaraları), `karistirma`, `kanca`, `madde` (kapalı gelen madde tabloları). `resim: 1` ısınmadaki büyük resmi başa koyar.
- `tez`: tek sayfalık tez listesi (`#kamp-<ders>-tez`). `kapsam`: derste var / yok kutusu. `kisim`: durakların başlıkları.
- **Farazi olaylar ana yolda yok:** `tur: cikabilir` kartlar sayılara, turlara ve plana girmez; Pratikler sayfasının altında kapalı durur. Testte `istege: 1` aynı işi görür.
- Ana destede olmayan kartın vadesi sayılmaz (`esk`, derle.py kendisi yazar).
- `genel.sabah.fazla`: sınav sabahında kapalı duran kalan satırlar.
- Küçük `ek` durak için durakta `az: true` alt sınırları kaldırır.

## Hocanın üzerinde durduğu maddeler (1 Oca 2027, ilk kullanan: deniz)
Kullanıcının gönderdiği işaretli madde listesinden. İsteğe bağlı üç alan:
- Tekrar bölümünde `"hoca": "m.39, 40"`: başlığın altında “Hoca bunun üzerinde duruyor” satırı.
- `genel.hoca`: `{"not","sat":[{"ad","m","dk":"d5/b9","sor","neden"}],"son"}`. Ders sayfasında kapalı kutu, sınav sabahında ilk başlık. Sıra tahmindir; `not` bunu söyler.
- `genel.sinavNot`: “Sınav testleri” sayfasının üst yazısı (yoksa genel cümle).
Bu maddelerden yazılan soru, kart ve olaylar `tur: cikabilir`, `kaynak: "Çıkabilir · BMDHS m.…"`; ekleme dalgası `yeni: 4`. Maddeler kendi cümlemizle yazılır, listenin çevirisi depoya girmez.

## Adımların ayrı işi, Hızlı tekrar ve Dene turları (2 Oca 2027)
Kullanıcı: "Hap, dene ve kartlar neredeyse aynı." ve "her konuya hızlı tekrar butonu". Ölçüm: `python3 arac/kamp/tekrar.py [ders]`.
- **Hızlı tekrar:** `arac/kamp/<ders>/hizli.txt` (biçim ve ölçü HIZLI.md, doğrulama `hizli.py`). derle.py durağa `hizli` olarak ekler; Tekrar adımındaki düğme açar (`u.hh`). Şemalar yinelenmez, `~b3.0` gibi gönderilir. Durağın konusu değişirse hizli.txt de güncellenir.
- **Hap:** olayı ve tam çözümü öğretir. Sonunda "Bu olayın konusu" kutusu (bölümün özü, ilk şeması, karıştırılan yer) motorca kurulur; `h.ck` varsa tam puanlık kart bağlanır.
- **Kendini dene:** turlar: Üç kâğıt (`uc`, kullanıcının sevdiği ana tur), Test, Şöyle olsaydı (`degis` + Pratikler kartlarının `ya` soruları, durak başına en çok 6), Hatayı bul, Hap olayları (isteğe bağlı). derle.py hap'la aynı olayı soran üç kâğıda `hy` koyar; yeni `uc` başka olay üzerine yazılır. `P.dt`: test sorulan derste (medeni, borclar: `sinav`; maliye: `test`) Test turuna durağın şıklı soruları gelir. Adım, asıl soruların hepsi ya da 15'i çözülünce biter.
- **Kartlar:** hap ya da dene'de aynısı geçen kart `tk` alır: ilk turda çıkmaz, tur bitince ertesi güne tekrar kartı olarak yazılır (`kartTur`). İşaretler derlemede hesaplanır, dN.json'a yazılmaz.
