#!/usr/bin/env python3
"""Deniz kampına çizimleri ve nottaki kutu/çubuk görsellerin duyarlı (telefona uyan) karşılıklarını yerleştirir.
Kullanım: python3 arac/kamp/cizim/yerlestir.py  → arac/kamp/deniz/d*.json (yinelenebilir: önce kendi eklediklerini siler)
"cz" = çizim kimliği, "dn" = konu anlatımındaki görselin kimliği (paket/deniz-k*.fig.json)."""
import json, os, sys
B = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, B)
import deniz
C = deniz.ciz(); D = os.path.join(B, '..', 'deniz')
def agac(dn, ad, kok, *dal): return {'t': 'sema', 'tip': 'agac', 'dn': dn, 'ad': ad, 'kok': kok, 'dal': [{'b': b, **({'x': x} if x else {}), **({'alt': alt} if alt else {})} for b, x, alt in dal]}
def olcek(dn, ad, *sat): return {'t': 'sema', 'tip': 'olcek', 'dn': dn, 'ad': ad, 'sat': [{'b': b, 'n': n, 'x': x} for b, n, x in sat]}
def akis(dn, ad, *adim): return {'t': 'sema', 'tip': 'akis', 'dn': dn, 'ad': ad, 'adim': [{'b': b, 'x': x} for b, x in adim]}
def harita(dn, ad, m, *kol): return {'t': 'sema', 'tip': 'harita', 'dn': dn, 'ad': ad, 'merkez': m, 'kol': [{'b': b, 'x': x} for b, x in kol]}
def zaman(dn, ad, *n): return {'t': 'sema', 'tip': 'zaman', 'dn': dn, 'ad': ad, 'nokta': [{'z': z, 'b': b, 'x': x} for z, b, x in n]}
A = 'ay'   # ayrıntı kutusunun sonu; sayı = blocks içindeki yer; -1 = blocks sonu
Y = [
 # d1
 ('d1', 'b4', 1, agac('dn008', 'Gemi türleri', 'Gemi', ('Özel gemi', '', ['Ticaret gemisi', 'Ticari olmayan gemi (yat)']), ('Devlet gemisi', '', ['Savaş gemisi', 'Kamu hizmeti gören gemi', 'Ticari amaçlı devlet gemisi']))),
 ('d1', 'b5', 1, agac('dn006', 'Bayrak, tescil, sicil', 'Geminin milliyeti', ('Bayrak', 'milliyetin dış göstergesi', ['Aksi ispatlanabilen karine']), ('Tescil', 'en güvenli resmî belge', ['Kamu hukuku işlevleri var']), ('Sicil türleri', '', ['Geleneksel ulusal', 'Off-shore, açık ya da elverişli', 'Uluslararası, ikinci (TUGS)']))),
 ('d1', 'b5', A, agac('dn052', 'Kabotaj Kanunu (815 s.)', 'Türk limanları arası', ('Taşıma ve seyrüsefer', 'yalnız Türk bayrağı', ['Geçici Türk bayraklı gemi yararlanır (en çok 2 yıl)', 'Geçici yabancı bayraklı Türk gemisi yararlanamaz']), ('Yabancı gemi', '', ['Dışarıdan getirdiğini Türk limanına çıkarır', 'Türk limanından dışarıya yük ve yolcu alır']), ('Türklere ayrılan işler', '', ['Avcılık, kum ve çakıl çıkarma', 'Kurtarma, dalgıçlık, kılavuzluk, kaptanlık']))),
 # d2
 ('d2', 'b1', 0, C['kesit']),
 ('d2', 'b1', A, agac('dn001', 'Alanlar üç kümedir', 'Deniz alanları', ('Ulusal yetki alanı', '', ['İçsular: tam egemenlik', 'Karasuları: egemenlik + zararsız geçiş']), ('Fonksiyonel yetki alanı', 'belli konularda yetki', ['Bitişik bölge: dört konu', 'Kıta sahanlığı: yatağın kaynakları', 'MEB: ekonomik egemen haklar']), ('Ulusal yetki dışı', '', ['Açık deniz: serbestlik, bayrak devleti', 'Uluslararası deniz yatağı: insanlığın ortak mirası']))),
 ('d2', 'b2', 0, C['iki-hat']), ('d2', 'b2', 2, C['duz-hat']), ('d2', 'b2', 5, C['duz-olur']),
 ('d2', 'b3', 0, C['takimada']),
 ('d2', 'b4', 0, C['korfez']),
 ('d2', 'b4', A, olcek(['dn021', 'dn011'], 'Körfez ağzı için kaç mil denildi?', ('3 mil dönemi (iki katı)', 6, '6'), ('19. yüzyıl önerisi', 10, '10'), ('Komisyon 1955', 25, '25'), ('Komisyon 1956', 15, '15'), ('1958 ve 1982', 24, '24'), ('Libya’nın Sirte iddiası', 200, '~200'))),
 ('d2', 'b5', 0, agac('dn009', 'İçsulara neler girer?', 'İçsular', ('Esas hattın gerisi', 'sınırı esas hat belirler', ['Normal esas hat', 'Düz esas hat']), ('Körfezler', '', ['m.10 şartlarını taşıyan', 'Tarihi körfez']), ('Limanlar', '', []), ('Kapalı ve iç denizler', '', []))),
 ('d2', 'b5', 1, C['liman']),
 ('d2', 'b7', 2, olcek('dn012', 'Yabancı savaş gemisi içsuya kaç gün önceden izin ister?', ('Savaş gemisi (m.13)', 15, '15 gün'), ('Nükleer savaş gemisi (m.22)', 30, '30 gün'))),
 # d3
 ('d3', 'b1', 0, agac('dn013', 'Limandaki yabancı ticaret gemisi üzerinde', 'Kıyı devletinin yetkileri', ('İdari', '', ['Liman ve seyir güvenliği kuralları', 'Seferden men']), ('Hukuki', '', ['Gemideki kişi ve mal uyuşmazlıkları', 'Gemiyle ilgili uyuşmazlık, ihtiyati haciz']), ('Cezai', 'Pratik 1, Soru 3', ['Ölçü: kamu düzeni', 'Sığınma']))),
 ('d3', 'b2', -1, olcek('dn017', 'Türkiye kaç devletle cezai yetkiden feragat etti?', ('İçsularda', 6, '6 devlet'), ('Karasularında', 16, '16 devlet'))),
 ('d3', 'b3', 0, C['koy']),
 ('d3', 'b5', -1, akis('dn015', 'İhtiyati haciz kararından sonra', ('Karar', '3 iş günü içinde infaz istenir'), ('İcra dairesi', 'Gemi seferden men edilir, yediemine bırakılır'), ('Bildirim', 'Sahil güvenlik, liman, gümrük; ilk iş günü sicil ya da konsolosluk'), ('Serbest bırakma', 'Değeri depo edilir (m.1370) ya da haciz kaldırılır (m.1371)'))),
 ('d3', 'b5', A, agac('dn014', 'Eski TTK’da haczin üç şartı (karşılaştırma için)', 'Eski TTK', ('Rehinle temin edilmemiş alacak', '', ['İstisna: kanuni rehinli gemi alacaklısı']), ('Muaccel alacak', '', ['İstisna: borçlunun belli yerleşim yeri yok']), ('Gemi yola hazır olmamalı', '', ['İstisna: yabancı sicilli gemi']))),
 ('d3', 'b5', A, olcek('dn016', '%15 teminat neden eleştirildi?', ('10.000 TL alacakta', 1500, '1.500 TL'), ('1.000.000 TL alacakta', 150000, '150.000 TL'))),
 # d4
 ('d4', 'b1', 1, agac('dn028', 'Karasularının rejimi', 'Karasuları', ('Kıyı devletinin egemenliği', '', ['Su kütlesi', 'Hava sahası', 'Deniz yatağı ve toprak altı']), ('Egemenliğin sınırları', '', ['Zararsız geçiş hakkı', 'Yargı yetkisindeki sınırlar']))),
 ('d4', 'b1', A, agac('dn018', 'Karasularının dört teorisi', 'Hukuki yapı', ('Mülkiyet', 'Roma hukuku kökenli', ['Terk edildi']), ('İrtifak', 'de la Pradelle, 19. yüzyıl', ['Kabul görmedi']), ('Koruma', 'Paul Fauchille', []), ('Egemenlik', '1930 La Haye, 1958, 1982', ['Bugün geçerli görüş']))),
 ('d4', 'b2', 0, C['sinirlar']),
 ('d4', 'b3', 0, C['ada']),
 ('d4', 'b3', A, agac('dn022', 'İç sınırın özel durumları', 'İç sınır nerede farklılaşır?', ('Kara ve ada unsurları', '', ['Ada, cezir yükseltisi', 'Takımada', 'Atol ve mercan resifi']), ('Kıyı yapıları ve ağızlar', '', ['Liman', 'Nehir ağzı']), ('Deniz türleri', '', ['Kapalı deniz', 'Donmuş deniz']))),
 ('d4', 'b4', A, agac('dn026', '12 mil hangi pazarlıkla kabul edildi?', 'Karasuları 12 mile çıkıyor', ('Büyük denizci devletler', 'boğazlar karasuyuna girecekti', ['Karşılığı: transit geçiş']), ('Az gelişmiş devletler', '', ['Karşılığı: 200 millik MEB']), ('Sonuç', '', ['BMDHS m.3: en çok 12 mil']))),
 ('d4', 'b4', A, olcek('dn027', '1990 sonunda kaç devlet kaç mil uyguluyordu?', ('3 mil', 9, '9'), ('4 mil', 2, '2'), ('6 mil', 3, '3'), ('12 mil', 112, '112'), ('20–50 mil', 5, '5'), ('200 mil', 12, '12'))),
 ('d4', 'b5', 1, zaman('dn038', 'Türk karasuları mevzuatı', ('1964’e kadar', '3 mil', 'Devlet uygulaması'), ('1964', '476 s. Kanun', '6 mil; karşılıklılık (m.2)'), ('1982', '2674 s. Kanun', '6 mil; belli denizde fazlası (m.1); anlaşma ve hakkaniyet (m.2)'), ('1982', '8/4742 sayılı Karar', 'Akdeniz ve Karadeniz’de 12 mil'))),
 ('d4', 'b6', 0, C['ege']),
 ('d4', 'b6', -1, akis('dn044', 'Yazara göre çözüm', ('Önce anlaşma', 'Statüko ve hakkaniyet gözetilir'), ('Anlaşma olmazsa', 'Üçüncü bir merci'), ('Her iki yolda', 'Ege’nin coğrafyasına uyan, hakça sonuç veren yöntem'))),
 ('d4', 'b6', A, agac('dn041', 'Yunanistan’ın beş tezi', 'Ege’de 12 mil haktır', ('12 mil genel kuraldır', 'm.3', []), ('Siyasal ve ülkesel bütünlük', 'adalar kıta ülkesi gibidir', ['Takımada rejimi isteği']), ('Egemenlik', 'genişlik iç hukuk meselesidir', []), ('Eşit uzaklık genel kuraldır', '1958 m.12/1; 1982 m.15', []), ('Türk karasuları 3 mildir', 'Lozan m.12; 1932 İtilafnamesi', []))),
 ('d4', 'b6', A, harita('dn042', 'Türkiye’nin tezleri', 'Ege özel durumdur', ('Genel kural yok', 'Taraf değil, ısrarlı itirazcı; “12 mile **kadar**”'), ('Hakkaniyet', 'Yarı kapalı deniz, anlaşma; eşit uzaklık zorunlu değil'), ('Ülkesel bütünlük olmaz', 'Takımada yalnız ada devletinindir (m.46)'), ('Coğrafi özellik', 'Açık denize erişim kesilemez (m.7, m.47)'), ('Uluslararası boyut', 'UAD Balıkçılık kararları: genişlik yalnız iç hukuk işi değildir'), ('İyi niyet', 'm.300; UAD Statüsü m.38'))),
 ('d4', 'b7', A, olcek('dn040', 'Bazı Yunan adaları Türk kıyısına kaç mil?', ('Sisam', 1, '1'), ('İstanköy', 2, '2'), ('Midilli', 5, '5'), ('Sakız', 5, '5'), ('Rodos', 9, '9'))),
 # d5
 ('d5', 'b1', 1, C['gecis']),
 ('d5', 'b4', 2, olcek('dn053', 'Süreleri karıştırma: geçiş mi, ziyaret mi?', ('1978: karasularından geçiş bildirimi', 15, '15 gün'), ('1978: nükleer geminin geçiş izni', 90, '90 gün'), ('1983: içsu ya da liman ziyareti', 15, '15 gün'), ('1983: nükleer gemi ziyareti', 30, '30 gün'))),
 ('d5', 'b4', -1, akis('dn050', 'Kurala uymayan savaş gemisine karşı', ('Bilgi ve uyum isteği', 'Bayrak devletine bildirilir, kurala uyması istenir'), ('Derhâl terk isteği', '1958 m.23; 1982 m.30'), ('Direnirse kuvvet', 'Yalnız düzeni sağlayacak, makul ölçüde; silah kullanırsa meşru müdafaa'))),
 ('d5', 'b4', A, olcek('dn029', '1958: savaş gemisine izin şartı oylaması', ('Aleyhte', 45, '45 oy'), ('Lehte', 27, '27 oy'), ('Çekimser', 6, '6 oy'))),
 ('d5', 'b4', A, agac('dn056', 'Savaş ve ticari olmayan devlet gemisi: Türk mevzuatı', 'Dört dayanak', ('1926 Brüksel Sözleşmesi', '', ['Ticari devlet gemisi: bağışık değil', 'Savaş ve kamu hizmeti gemisi: bağışık']), ('1983 Yönetmeliği', '', ['m.33: terke davet', 'm.7: zararı Türk mahkemesi tespit eder']), ('5718 s. MÖHUK m.49', '', ['Özel hukuk ilişkisinde bağışıklık yok']), ('TTK m.935', '', ['Çatma, kurtarma ve yardımda savaş gemisine de uygulanır']))),
 ('d5', 'b4', A, akis('dn057', 'Savaş gemisi Türk karasularında zarar verirse', ('Bağışıklık', 'Dava açılamaz, el konulamaz; ama sorumsuzluk değildir'), ('Delil tespiti', 'Dava değildir; komutan izin verirse gemide, vermezse çevrede yapılır'), ('Tazmin', 'Bayrak devletinden diplomatik yolla istenir'))),
 ('d5', 'b5', 0, C['ince-bogaz']), ('d5', 'b5', 2, C['bogaz-tur']),
 ('d5', 'b5', A, agac('dn031', 'Boğaz türleri', 'Boğaz', ('Ulusal boğaz', 'rejimi iç hukuk', ['Tek kıyıdaş devlet', 'Kapalı denize bağlanan']), ('Uluslararası boğaz', '', ['İki açık deniz ya da MEB arası', 'Açık deniz ya da MEB ile karasuları arası', 'Andlaşmayla düzenlenen']))),
 ('d5', 'b6', 0, C['m27']),
 ('d5', 'b6', A, agac('dn051', 'Savaş gemisi ve suç: beş hâl', 'Suç nerede işlendi?', ('Gemide', '', ['Fail gemi personeli', 'Fail personel dışından', 'Fail sonra karaya çıkar']), ('Karada', '', ['Fail sonra gemiye döner', 'Fail gemiye sığınır']))),
 ('d5', 'b6', A, olcek('dn049', 'Uyuşturucu bendiyle 1958 m.19 oylaması', ('Lehte', 80, '80 oy'), ('Aleyhte', 0, '0'))),
 ('d5', 'b7', 1, agac('dn046', 'Gemi hangi hâlde haczedilir? (m.28)', 'Hukuk davasında haciz', ('Uğramadan geçen gemi', 'kural: haciz yok', ['İstisna: bu geçişten doğan borç']), ('Karasularında yatan gemi', 'her icrai ve ihtiyati tedbir', []), ('İçsudan çıkıp geçen gemi', 'her icrai ve ihtiyati tedbir', []))),
 ('d5', 'b7', A, agac('dn045', 'Yabancı gemi karasularında hangi hâlde olabilir?', 'Karasularındaki gemi', ('Duruyor', '', ['Limanda yatıyor', 'Olağan ulaşım gereği yatıyor', 'Olağan seyrüsefer dışında yatıyor']), ('Geçiyor', '', ['İçsudan çıkmış', 'İçsuya girmek üzere', 'İçsuya girmeden']))),
 ('d5', 'b7', A, agac('dn054', 'Türk karasularında yargı', 'Türk hukuku', ('Ticaret gemisi', '', ['Hukuki yetki: tam', 'Cezai yetki: mülkilik, sınırsız']), ('Savaş ve ticari olmayan devlet gemisi', '', ['Kural: yargı bağışıklığı', '1926 Brüksel, 1983 Yönetmeliği', 'MÖHUK m.49, TTK m.935']))),
 ('d5', 'b7', A, agac('dn055', 'Türk karasularında cezai yargı', 'TCK m.8', ('Dayanak', '', ['2674 s. K. m.1: karasuları ülkeye dâhil', 'TCK m.8: mülkilik']), ('Kapsam', '', ['Uyruğa bakılmaz, bütün suçlar', 'TCK m.9: yeniden yargılama']), ('Uyumsuzluk', '', ['BMDHS m.27/5 ile çatışır', 'Yazar: TCK ve CMK değişmeli']))),
 ('d5', 'b8', 1, agac('dn035', 'Montrö rejimi tek bakışta', 'Montrö', ('Ticaret gemisi', '', ['Barış ve tarafsızlık: tam serbest', 'Türkiye savaşta ya da yakın tehdit: gündüz, şartlı']), ('Savaş gemisi', '', ['Barış: ihbar, sınıf ve tonaj sınırı', 'Türkiye tarafsız: savaşana yasak', 'Türkiye savaşta ya da yakın tehdit: Türkiye serbest']), ('Hava gemisi', '', ['Yalnız sivil uçak, ihbarla']))),
 # d6
 ('d6', 'b1', 0, C['bitisik']),
 ('d6', 'b2', 1, olcek('dn059', 'Bitişik bölge kaç mil oldu?', ('Türkiye 1926, gümrük', 4, '4 mil'), ('Osmanlı 1914, güvenlik', 6, '6 mil'), ('ABD 1799', 12, '12 mil'), ('1958 m.24, en çok', 12, '12 mil'), ('1982 m.33, en çok', 24, '24 mil'))),
 ('d6', 'b2', A, agac('dn060', 'Bitişik bölge tek bakışta', 'Bitişik bölge', ('Gelişim', '', ['Hovering Acts (1736–1876)', 'ABD 1799 Kanunu, 1804 kararı', '1958 m.24, 1982 m.33']), ('Rejim', 'statüsü açık deniz', ['Gümrük, maliye, sağlık, göç', 'Önleme ve cezalandırma']), ('Arkeolojik bölge', 'm.303/2', ['Deniz dibindeki nesneler']), ('Türkiye', '', ['1926: 4 mil gümrük', '1964: 476 s. K., balıkçılık', 'Bugün bitişik bölge yok']))),
 ('d6', 'b3', 1, C['ks-sinir']),
 ('d6', 'b4', 0, C['ada-etki']),
 ('d6', 'b4', -1, akis('dn063', 'UAD 2009: üç aşamalı yöntem', ('Geçici orta hat', 'Önce geçici hat çizilir'), ('İlgili durumlar', 'Gerekirse hat düzeltilir'), ('Orantılılık', 'Kıyı uzunluğu ile deniz alanı oranı denetlenir'))),
 ('d6', 'b6', 0, C['katman']),
 ('d6', 'b6', 1, harita('dn066', 'MEB tek bakışta', 'Münhasır ekonomik bölge', ('Kavram', 'm.55; kökü miras denizi ve balıkçılık bölgesi'), ('Rejim', 'Ekonomik haklar (m.56), idari ve yargı yetkileri; öbür devletler (m.58, 69, 70)'), ('Sınırlandırma', 'm.74; kıta sahanlığıyla (m.83) aynı kural'), ('Türkiye', 'Karadeniz 1986; Doğu Akdeniz uyuşmazlığı; Libya 2019'))),
 ('d6', 'b6', A, agac('dn068', 'MEB’deki doğal kaynaklar', 'Kaynak', ('Canlı', '', ['Yüzenler: balık, balina, yunus', 'Dipte sabit yaşayanlar', 'Bitkisel canlılar']), ('Cansız', '', ['Suda asılı maden zerreleri', 'Çökeltideki maden yumruları', 'Maden yatakları, hidrokarbon']))),
 ('d6', 'b6', A, olcek('dn069', 'Bilimsel araştırma: 6–4–6', ('Önceden başvuru', 6, '6 ay'), ('Kıyı devletinin itirazı', 4, '4 ay'), ('Zımni rıza için bekleme', 6, '6 ay'))),
 ('d6', 'b7', 0, C['mavi-marti']),
 ('d6', 'b7', A, akis('dn070', 'MEB nasıl sınırlandırılır? (m.74)', ('Anlaşma', 'Hakkaniyete uygun; yürürlükte anlaşma varsa o uygulanır'), ('Geçici düzenleme', 'Anlaşma beklenirken pratik çözüm'), ('Makul sürede anlaşma yoksa', 'XV. Kısım: bağlayıcı yargı'), ('m.298 beyanı varsa', 'Ek V uzlaştırması; rapordan sonra görüşme'))),
 ('d6', 'b7', -1, C['p1-harita']),
 ('d6', 'b8', 1, olcek('dn073', 'Yalnız ortay hat çizilseydi (145.000 km²)', ('Yunanistan', 71, '71.000 km²'), ('Türkiye', 41, '41.000 km²'), ('GKRY', 33, '33.000 km²'))),
 ('d6', 'b8', 2, olcek('dn074', 'Oysa batıya bakan kıyı', ('Türkiye', 294, '294 mil'), ('GKRY', 28, '28 mil'))),
 ('d6', 'b8', A, olcek('dn072', 'GKRY’nin ruhsat alanları', ('13 sahanın toplamı', 70, '70.000 km²'), ('İhaleye açılan', 55, '55.000 km²'), ('KKTC’nin de hakkı olan', 48, '48.000 km²'), ('Türkiye’nin alanına giren', 7, '7.000 km²'))),
 ('d6', 'b8', A, agac('dn075', 'Libya muhtırasının etkileri', 'Türkiye–Libya, 2019', ('Hukuki', '', ['İkinci sınırlandırma andlaşması', 'Hakkaniyet ve coğrafya ölçütü', 'BM bildirimi haritaya döküldü']), ('Yunan tezine karşı', '', ['Sevilla Haritası boşa çıktı', 'Girit–Meis hattı devre dışı']), ('Jeopolitik', '', ['Antalya Körfezi’ne hapsolma önlendi', 'Batı Akdeniz’e uzanma', 'Öbür kıyıdaşlara işbirliği mesajı']))),
 # d7
 ('d7', 'b1', 0, C['bogazlar']),
 ('d7', 'b1', A, olcek('dn037', 'Türk Boğazları’nın uzunluğu', ('Çanakkale', 36, '36 mil'), ('Marmara (kıyı uzunluğu)', 150, '150 mil'), ('İstanbul', 17, '17 mil'))),
 ('d7', 'b5', 1, C['p2-harita']),
]
HAP = {'d2': {'h1': 'duz-hat', 'h2': 'takimada'}, 'd3': {'h1': 'liman', 'h2': 'koy'}, 'd5': {'h1': 'm27', 'h2': 'gecis', 'h3': 'ince-bogaz', 'h8': 'm27'}, 'd6': {'h1': 'mavi-marti'}, 'd7': {'h2': 'p2-harita', 'h3': 'p2-harita'}}
if __name__ == '__main__':
    say = {}
    for n in range(1, 8):
        d = f'd{n}'; yol = os.path.join(D, d + '.json'); ham = open(yol, encoding='utf-8').read(); o = json.loads(ham)
        kendi = lambda x: 'cz' in x or 'dn' in x
        for b in o['tekrar']:
            b['blocks'] = [x for x in b['blocks'] if not kendi(x)]
            if 'ayrinti' in b: b['ayrinti'] = [x for x in b['ayrinti'] if not kendi(x)]
        kn = {b['id']: b for b in o['tekrar']}
        asil = {b: list(kn[b]['blocks']) for b in kn}
        for dd, b, yer, x in Y:
            if dd != d: continue
            if yer == A: kn[b].setdefault('ayrinti', []).append(x)
            elif yer == -1: kn[b]['blocks'].append(x)
            else:      # yer = özgün bloklara göre konum
                L = kn[b]['blocks']; hedef = asil[b][yer] if yer < len(asil[b]) else None
                L.insert(next((i for i, z in enumerate(L) if z is hedef), len(L)), x)
            say['çizim' if 'cz' in x else 'şema'] = say.get('çizim' if 'cz' in x else 'şema', 0) + 1
        for h in o['hap']:
            h.pop('cz', None)
            if h['id'] in HAP.get(d, {}): h['cz'] = HAP[d][h['id']]
        gir = 1 if ham.startswith('{\n ') and not ham.startswith('{\n  ') else 2 if ham.startswith('{\n  ') else None
        open(yol, 'w', encoding='utf-8').write(json.dumps(o, ensure_ascii=False, indent=gir) + ('\n' if ham.endswith('\n') else ''))
    kul = {x['cz'] for *_, x in Y if 'cz' in x}; print(say, 'yerleşmeyen çizim:', set(C) - kul)
