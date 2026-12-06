#!/usr/bin/env python3
"""Ceza "Olay masası" oyun pilotunun verisini üretir → paket/ceza-oyun.json
Olay metni, soru ve tam çözüm kaynak paketten (paket/ceza-<konu>.json › cikmis[id]) AYNEN alınır.
Basamaklar burada yazılır: doğru seçenek ve gerekçe (g) çözümden alıntı/özet; yanlış seçenekler aynı dersin
başka kavramlarından çeldiriciler, açıklamaları (n) yine Mehmet'in notlarındaki ifadelere dayanır.
Kullanım: python3 arac/oyun/ceza_oyun.py   (sonra python3 arac/yayinla.py)"""
import json, os
KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
PK = lambda k: json.load(open(os.path.join(KOK, 'paket', 'ceza-%s.json' % k), encoding='utf-8'))

def D(x, n):            # yanlış seçenek: metin, neden yanlış
    return {'x': x, 'n': n}

def B(basamak, soru, dogru, g, *yanlis):
    return {'b': basamak, 's': soru, 'd': dogru, 'g': g, 'y': list(yanlis)}

OLAYLAR = [
  # ---------- Pratik Çalışma 5 (objektif isnadiyet) ----------
  {'id': 'p5-1', 'kaynak': [('k3_5', 'q3')], 'baslik': 'Kırmızı ışık', 'ilke': 'Normun koruma amacı', 'adim': [
    B('Nedensellik', 'Kırmızı ışıkta durmama ile B’nin ölümü arasında şart teorisine göre nedensellik var mı?',
      'Vardır: A dursaydı olay yerine birkaç saniye geç gelecek, B karşıya geçmiş olacaktı.',
      'Kırmızı ışıkta durmama düşünceden çıkarıldığında ölüm de ortadan kalkıyor. Şart teorisine göre nedensellik vardır. Ancak bu tek başına cezalandırma için yetmez.',
      D('Yoktur: kaza 600 metre ileride olduğu için bağ kopmuştur.', 'Şart teorisi (c.s.q.n.) mesafeye bakmaz; davranış düşünceden çıkarılınca netice ortadan kalkıyorsa nedensellik vardır. Mesafe, isnat basamağında önem kazanır.'),
      D('Yoktur: kaza anında A hiçbir özen kuralını ihlal etmemiştir.', 'Kaza anındaki özen, nedenselliğin değil isnat ve taksirin sorusudur; şart teorisi bütün şartları eşit sayar.')),
    B('Hukuken önemli risk', 'Kırmızı ışıkta geçmek hukuken önemli bir risk yaratır mı?',
      'Evet: dikkat ve özen yükümlülüğüne açık aykırılıktır, kavşakta hukuken önemli risk yaratır.',
      'Kırmızı ışıkta geçmek, dikkat ve özen yükümlülüğüne açık bir aykırılıktır ve kavşakta hukuken önemli bir risk yaratır. Fakat kaza anında (600 m sonra) A hız sınırına ve tüm kurallara uymaktadır.',
      D('Hayır: trafikte araç kullanmak izin verilen risktir.', 'Trafik riski ancak kurallara uyulduğu sürece izin verilen risktir; kırmızı ışıkta geçmek bu sınırı aşar.'),
      D('Hayır: risk ancak kaza anında bir özen ihlali varsa önemlidir.', 'Risk kavşakta yaratılmıştır; kaza anındaki kurallara uygun sürüş, riskin neticede gerçekleşip gerçekleşmediği sorusudur.')),
    B('Objektif isnadiyet', 'B’nin ölümü A’ya objektif olarak isnat edilebilir mi?',
      'Hayır: netice, kırmızı ışık kuralının koruma amacı dışında kalır.',
      'Kırmızı ışık kuralı, kavşaktaki araç ve yayaların çarpışmasını önlemek için konmuştur. Bir sürücünün başka bir yere “birkaç saniye geç varmasını” sağlamak gibi bir amacı yoktur. Gerçekleşen netice, ihlal edilen normun koruma alanı dışında kalmaktadır.',
      D('Evet: nedensellik bulunduğu için netice kendiliğinden isnat edilir.', 'Nedensellik tek başına yetmez; sınırlama objektif isnadiyetle yapılır. Netice, ihlal edilen normun önlemek istediği riskin ürünü olmalıdır.'),
      D('Evet: kırmızı ışık ihlali olmasa kaza olmayacağı için risk neticede gerçekleşmiştir.', 'Ölüm kavşakta yaratılan riskin değil, 600 m ilerideki olağan trafik akışının ürünüdür; zamanlamadaki farklılık tesadüftür.')),
    B('Sonuç', 'A’nın sorumluluğu nedir?',
      'TCK 85/1’den sorumlu tutulamaz; kırmızı ışıkta geçme yalnız idari yaptırım konusudur.',
      'A, B’nin ölümünden dolayı taksirle öldürme suçundan (TCK 85/1) sorumlu tutulamaz. Kırmızı ışıkta geçme yalnızca trafik mevzuatına göre idari yaptırım konusudur.',
      D('Taksirle öldürmeden (TCK 85/1) sorumludur.', 'Bu sonuç ancak B kavşakta, yeşil ışıkta karşıya geçerken çarpılsaydı doğardı: o zaman gerçekleşen risk tam da kırmızı ışık kuralının önlemek istediği risk olurdu.'),
      D('Bilinçli taksirle öldürmeden (TCK 22/3) sorumludur.', 'Netice isnat edilemediği için taksirin türüne geçilmez.'))]},

  {'id': 'p5-2', 'kaynak': [('k3_5', 'q4')], 'baslik': 'Kan nakli reddi', 'ilke': 'Mağdurun kendi sorumluluk alanı', 'adim': [
    B('Nedensellik', 'Bıçak darbesi ile B’nin ölümü arasında nedensellik var mı?',
      'Vardır: bıçak darbesi olmasaydı kan kaybı ve ölüm olmazdı.',
      'Bıçak darbesi olmasaydı kan kaybı ve ölüm olmazdı. Nedensellik vardır.',
      D('Yoktur: ölümün nedeni B’nin kan naklini reddetmesidir.', 'Şart teorisinde bütün şartlar eşittir; ret nedenselliği kesmez. B’nin kararı isnat basamağında önem kazanır.'),
      D('Yoktur: saldırı kola yöneldiği için ölüm öngörülemezdi.', 'Öngörülebilirlik nedenselliğin değil, isnat ve kusurun sorusudur.')),
    B('Hukuken önemli risk', 'A’nın bıçakla saldırısı hangi sonuçlar bakımından kendisine isnat edilir?',
      'Yaralama ve bunun doğurduğu hayati tehlike A’nın eseridir; bunlar A’ya isnat edilir.',
      'Bıçakla saldırı, yaşam ve vücut bütünlüğü için açıkça hukuken önemli bir risk yaratır. Yaralama ve bunun doğurduğu hayati tehlike A’nın eseridir; bu sonuçlar A’ya isnat edilir.',
      D('Hiçbir sonuç isnat edilmez; B tedaviyi reddettiği için bütün olay onun sorumluluğundadır.', 'Ret yalnız ölüm riskini B’nin alanına taşır; yaralama ve hayati tehlike A’nın yarattığı riskin doğrudan ürünüdür.'),
      D('Yalnız yaralama isnat edilir; hayati tehlike tedavinin reddinden doğmuştur.', 'Acil kan nakli ihtiyacı, bıçak yarasının doğurduğu hayati tehlikedir; bu netice A’nın yarattığı riskin doğrudan ürünüdür.')),
    B('Objektif isnadiyet', 'B’nin ölümü A’ya isnat edilir mi?',
      'Hayır: B bilgilendirilmiş, özgür ve sorumlu bir kararla naklini reddetti; ölüm onun kendi sorumluluk alanında gerçekleşti.',
      'Karar bilgilendirilmiş, özgür ve sorumlu bir karardır. Bu noktadan sonra ölüm riski B’nin kendi sorumluluk alanına girmiştir. Baskın görüş benimsendiğinde ölüm A’ya isnat edilemez.',
      D('Evet: tedaviyi reddetmek hukuken korunan bir hak olduğundan sonucu fail üstlenir.', 'Hak kullanımı ile sonucun kime ait olduğu ayrı sorulardır; reddin hukuken korunması, sonucu faile yüklemeyi gerektirmez.'),
      D('Evet: ret ancak B bilinçsiz olsaydı isnadı keserdi.', 'Tersi doğru: B bilinçsiz olsaydı ya da yeterince bilgilendirilmeseydi ret özgür sayılmaz ve ölüm A’ya isnat edilirdi.')),
    B('Sonuç', 'A hangi hükümlerden sorumludur?',
      'Silahla kasten yaralama ve hayati tehlike neticesi: TCK 86/1, 86/3-e, 87/1.',
      'Ölüm isnat edilemediği için TCK 87/4’e (ve TCK 23’e) geçilmez. A, bıçakla (silahla) kasten yaralamadan sorumludur: TCK 86/1, 86/3-e. Yaralama B’nin yaşamını tehlikeye soktuğundan TCK 87/1 de uygulanır.',
      D('Yaralama sonucu ölüm: TCK 87/4.', 'Ölüm isnat edilemediği için TCK 87/4’e (ve TCK 23’e) geçilmez.'),
      D('Kasten öldürme: TCK 81.', 'Kastın yaralamaya yönelik olduğu varsayılmıştır (saldırı kola yöneliktir; öldürme kastına işaret eden başka veri yoktur).'))]},

  {'id': 'p5-3', 'kaynak': [('k3_5', 'q5')], 'baslik': 'Ambulans kazası', 'ilke': 'Genel hayat riski, atipik seyir', 'adim': [
    B('Nedensellik', 'A’nın atışı ile B’nin ölümü arasında nedensellik var mı?',
      'Vardır; C’nin kamyonla çarpması da ölümün nedenidir.',
      'A ateş etmeseydi B ambulansa binmeyecek, kazada ölmeyecekti. Nedensellik vardır. C’nin kamyonla çarpması da ölümün nedenidir.',
      D('Yoktur: araya alkollü C’nin kusuru girdiği için zincir kopmuştur.', 'C’nin çarpması A’nın atışından bağımsız, tek başına yeten bir süreç değildir; B’yi o yola A’nın atışı çıkarmıştır. Şart teorisinde bütün şartlar eşittir; sorun isnat basamağında çözülür.'),
      D('Yalnız C bakımından vardır.', 'Atış düşünceden çıkarılınca da ölüm ortadan kalkar; nedensellik ikisi bakımından da vardır.')),
    B('Objektif isnadiyet (A)', 'B’nin ölümü A’ya isnat edilir mi?',
      'Hayır: yara hayati değildir; ölüm ambulans yolculuğunun genel hayat riskinin ve alkollü C’nin kusurunun ürünüdür.',
      'A’nın yarattığı risk, ateşli silah yarasından doğan risktir. Ölüm ise yoldaki trafik riskinin, üstelik alkollü bir sürücünün kusurunun ürünüdür. Ambulansla yolculuk, herkesin karşılaşabileceği genel hayat riskidir; A’nın atışı yalnızca B’yi o yola çıkarmıştır.',
      D('Evet: B’yi ambulansa bindiren tehlikeyi A yarattı.', 'A’nın atışı yalnızca B’yi o yola çıkarmıştır; ambulansla yolculuk genel hayat riskidir.'),
      D('Hayır, çünkü A riski azaltmıştır.', 'A riski azaltmamış, yaratmıştır; isnadı kesen, ölümün yaranın değil yolculuğun genel riskinden doğmasıdır.')),
    B('Objektif isnadiyet (C)', 'Ölüm alkollü sürücü C’ye isnat edilir mi?',
      'Evet: alkollü araç kullanmak tam da trafikte başkalarının ölümü riskini yaratır; TCK 85/1 (koşulları varsa 22/3).',
      'Alkollü araç kullanmak, trafik kurallarına ve dikkat-özen yükümlülüğüne aykırıdır ve tam da trafikte başkalarının ölümü riskini yaratır. Ölüm bu riskin ürünüdür; C’ye isnat edilir. C taksirle öldürmeden sorumludur (TCK 85/1).',
      D('Hayır: ölüm ilk riski yaratan A’ya aittir.', 'A bakımından isnat zaten reddedilmiştir; ölüm C’nin yarattığı trafik riskinin ürünüdür.'),
      D('Evet, C kasten öldürmeden (TCK 81) sorumludur.', 'Olayda öldürme kastı yoktur; çözüm taksiri, kazayı öngördüğü hâlde istememişse bilinçli taksiri (TCK 22/3) tartışır.')),
    B('Sonuç', 'A neden sorumludur?',
      'Kastına göre kasten öldürmeye teşebbüs (TCK 81, 35) ya da silahla kasten yaralama (TCK 86/1, 86/3-e).',
      'Öldürme kastı varsa: kasten öldürmeye teşebbüs (TCK 81, 35). Yaralama kastı varsa: silahla kasten yaralama (TCK 86/1, 86/3-e). Ölüm isnat edilmediği için TCK 87/4 uygulanmaz.',
      D('Yaralama sonucu ölüm (TCK 87/4).', 'Ölüm isnat edilmediği için TCK 87/4 uygulanmaz.'),
      D('Tamamlanmış kasten öldürme (TCK 81).', 'Ölüm A’ya isnat edilemediğinden tamamlanmış öldürme yoktur; öldürme kastı varsa teşebbüs kalır.'))]},

  {'id': 'p5-4', 'kaynak': [('k3_5', 'q6')], 'baslik': 'Beton parçası', 'ilke': 'Risk azaltma', 'adim': [
    B('Nedensellik', 'A’nın itmesi ile B’nin köprücük kemiğinin kırılması arasında nedensellik var mı?',
      'Vardır: A itmeseydi kemik kırılmayacaktı.',
      'A itmeseydi B’nin köprücük kemiği kırılmayacaktı. Nedensellik vardır.',
      D('Yoktur: asıl neden düşen beton parçasıdır.', 'Beton B’nin kemiğini kırmamıştır; kırık itmenin sonucudur. Şart teorisine göre nedensellik vardır.'),
      D('Yoktur: A’nın amacı B’yi korumaktı.', 'Amaç nedenselliği etkilemez; c.s.q.n. formülü doğal bağa bakar.')),
    B('Objektif isnadiyet', 'Kemik kırığı A’ya isnat edilir mi (baskın görüş)?',
      'Hayır: A, B’nin hukuki değeri için olan riski artırmamış, azaltmıştır (risk azaltma).',
      'Başına düşen ağır beton parçası büyük olasılıkla ölümle sonuçlanacaktı. A’nın hamlesi bu tehlikeyi çok daha hafif bir sonuca (kemik kırığı) indirmiştir. A, B’nin hukuki değeri için olan riski artırmamış, azaltmıştır. Baskın görüşe göre kemik kırığı A’ya isnat edilemez.',
      D('Evet: A, B’yi bizzat yere düşürerek yeni bir tehlike yaratmıştır.', 'Bu, riziko ikamesi diyen karşı görüştür; baskın görüş risk azaltma nedeniyle isnadı reddeder.'),
      D('Hayır: kırık, genel hayat riskinin ürünüdür.', 'Kırık genel hayat riskinden değil, A’nın itmesinden doğmuştur; isnadı kesen ilke risk azaltmadır.')),
    B('Hukuka aykırılık', 'Riziko ikamesi görüşü benimsenirse (isnat var sayılırsa) sonuç ne olur?',
      'Fiil TCK 25/2’deki zorunluluk hâli ile hukuka uygundur.',
      'Tehlike ağır ve muhakkaktır (düşen beton), A tehlikeye bilerek neden olmamıştır, başka korunma imkânı yoktur (uyarıya vakit yok), korunan değer (yaşam) ile verilen zarar (kemik kırığı) arasında orantı vardır. Ayrıca B’nin varsayılan rızası da ileri sürülebilir.',
      D('Meşru savunma (TCK 25/1) ile hukuka uygundur.', 'Meşru savunma haksız bir saldırı ister; burada tehlike düşen beton parçasıdır, B’den gelen bir saldırı yoktur.'),
      D('Hukuka aykırıdır; A kasten yaralamadan (TCK 87/3) cezalandırılır.', 'Zorunluluk hâlinin bütün koşulları sağlanmıştır; hangi görüş benimsenirse benimsensin A cezalandırılmaz.')),
    B('Sonuç', 'A cezalandırılır mı?',
      'Hayır: baskın görüşe göre tipiklik (isnat) yoktur; karşı görüşe göre fiil zorunluluk hâli nedeniyle cezasızdır.',
      'Hangi görüş benimsenirse benimsensin A cezalandırılmaz. Baskın görüşe göre tipiklik (isnat) yoktur; karşı görüşe göre fiil zorunluluk hâli nedeniyle cezasızdır.',
      D('Evet, ama haksız tahrik indirimiyle.', 'Ortada bir haksız fiil ya da tahrik yoktur; A cezalandırılmaz.'),
      D('Evet, taksirle yaralamadan (TCK 89).', 'A’nın davranışı isnat edilemez ya da hukuka uygundur; çözümde TCK 89 yalnız inşaat sorumluları için anılır ve odak dışıdır.'))]},

  {'id': 'p5-6', 'kaynak': [('k3_5', 'q8')], 'baslik': 'Dolu silah', 'ilke': 'Üçüncü kişinin kasıtlı fiili, güven ilkesi', 'adim': [
    B('Nedensellik', 'Silahı dolu bırakma ile C’nin ölümü arasında nedensellik var mı?',
      'Vardır: silah dolu hâlde masada bırakılmasaydı B onu kullanamayacaktı.',
      'A silahı dolu hâlde masada bırakmasaydı B o silahı kullanamayacaktı. Nedensellik vardır.',
      D('Yoktur: araya B’nin kasıtlı fiili girdiği için zincir kopar.', 'B’nin fiili silaha dayanır, A’nın davranışından bağımsız değildir; nedensellik vardır. Araya giren kasıtlı fiil isnat basamağında tartışılır.'),
      D('Yoktur: A silahı ruhsatlı taşımaktadır.', 'Ruhsat nedensellikle ilgili değildir.')),
    B('Objektif isnadiyet (A)', 'C’nin ölümü A’ya isnat edilir mi (baskın görüş)?',
      'Hayır: araya tam sorumlu B’nin kasıtlı fiili girmiştir; A, misafirinin silahı alıp birini öldürmeyeceğine güvenebilir.',
      'Ölüm, araya giren tam sorumlu bir yetişkinin kasıtlı öldürme fiilinin ürünüdür. A, B’nin C’ye kin beslediğini bilmemektedir. A, misafirinin evdeki silahı alıp birini öldürmeyeceğine güvenebilir. Netice B’nin sorumluluk alanındadır.',
      D('Evet: dolu silahı açıkta bırakan, kötüye kullanımı her durumda öngörmelidir.', 'Bu karşı görüştür; A’nın B’nin niyetinden habersiz olması ve B’nin tam sorumlu olması karşısında baskın görüş isnadı reddeder.'),
      D('Hayır: trafik gibi izin verilen risk söz konusudur.', 'İsnadı kesen ilke izin verilen risk değil, üçüncü kişinin kasıtlı fiili ve güven ilkesidir.')),
    B('İnce fark', 'Silahı evdeki 10 yaşındaki çocuk alsaydı ne değişirdi?',
      'Ölüm A’ya isnat edilir; A TCK 85/1’den sorumlu olur.',
      'Silahı alan kişi evdeki 10 yaşındaki çocuk olsaydı ya da B o akşam “C’yi öldüreceğim” demiş olsaydı cevap değişirdi: Araya tam sorumlu bir kişi girmemiş ya da suç eğilimi tanınabilir hâle gelmiştir. Ölüm A’ya isnat edilir.',
      D('Hiçbir şey değişmez; güven ilkesi yine uygulanır.', 'Güven ilkesi araya tam sorumlu bir kişinin girmesine dayanır; çocuk tam sorumlu değildir.'),
      D('A kasten öldürmeden sorumlu olur.', 'A’nın öldürme kastı yoktur; tartışma taksirle öldürme (TCK 85/1) üzerindedir.')),
    B('Sonuç', 'Olayın sonucu nedir?',
      'A TCK 85/1’den sorumlu tutulamaz; B kasten öldürmeden (TCK 81) sorumludur.',
      'C’nin ölümü A’ya isnat edilemez; A, taksirle öldürmeden (TCK 85/1) sorumlu tutulamaz. B, C’yi kasten öldürmüştür (TCK 81).',
      D('A ve B, C’yi birlikte öldürdükleri için müşterek faildir.', 'A ile B arasında ortak suç işleme kararı yoktur; A, B’nin kininden habersizdir.'),
      D('A taksirle öldürmeden, B kasten öldürmeden sorumludur.', 'Baskın görüşe göre ölüm A’ya isnat edilemez; bu sonuç ancak karşı görüşte ya da ince farktaki durumlarda doğar.'))]},

  {'id': 'p5-7', 'kaynak': [('k3_5', 'q9')], 'baslik': 'Cezaevi izni', 'ilke': 'Farazi nedensellik, koruma amacı', 'adim': [
    B('Nedensellik', 'H’nin “izin verilmeseydi de parmaklıklardan kaçacaktım” beyanı nedenselliği ortadan kaldırır mı?',
      'Hayır: farazi (yedek) nedenler dikkate alınmaz; netice somut seyrine göre değerlendirilir.',
      'H’nin “zaten parmaklıklardan kaçacaktım” beyanı, gerçekleşmemiş bir yedek nedene dayanır. Netice somut seyrine göre değerlendirilir; H parmaklıklardan kaçmamış, izinle çıkmıştır. Farazi nedenler dikkate alınmaz.',
      D('Evet: netice zaten gerçekleşecek olduğundan izin şart değildir.', 'Şart teorisinde gerçekleşen somut zincire bakılır; izin düşünceden çıkarılınca bu zincir (izinle çıkış, dönmeme, M’yi öldürme) ortadan kalkar.'),
      D('Evet: çifte nedensellik vardır.', 'Çifte nedensellikte iki gerçek neden birlikte etki eder; burada parmaklıktan kaçış hiç gerçekleşmemiştir, farazi bir nedendir.')),
    B('Objektif isnadiyet', 'Araya H’nin kasıtlı öldürme fiili girmesine rağmen ölüm A’ya isnat edilir mi (benimsenen görüş)?',
      'Evet: ihlal edilen kural tam da firar riskli hükümlünün dışarıda suç işlemesini önlemeye yöneliktir.',
      'A’nın ihlal ettiği kural, firar riski yüksek hükümlülerin dışarı çıkmasını, dolayısıyla dışarıda suç işlemelerini önlemeyi amaçlar. Gerçekleşen netice, ihlal edilen normun önlemek istediği tehlikenin ta kendisidir. Bu yüzden güven ilkesi ve regres yasağı uygulanmaz.',
      D('Hayır: tam sorumlu H’nin özgür iradesi A’nın sorumluluğunu keser.', 'Bu karşı görüştür; benimsenen görüşe göre netice normun koruma amacının içindedir ve güven ilkesi uygulanmaz.'),
      D('Hayır: netice normun koruma amacı dışındadır.', 'Tersine: firar riski nedeniyle reddedilen iznin önlemek istediği tehlike tam da dışarıda suç işlenmesidir.')),
    B('İçtima', 'Mevzuata aykırı izin hem TCK 85/1’i hem TCK 257/1’i oluşturuyor. A nasıl cezalandırılır?',
      'Tek fiille iki suç: fikrî içtima (TCK 44), daha ağır cezayı gerektiren suçtan.',
      'Tek fiille iki suç oluştuğundan fikrî içtima kurallarına göre (TCK 44) daha ağır cezayı gerektiren suçtan cezalandırılır.',
      D('Zincirleme suç (TCK 43) hükümleriyle tek cezaya artırım uygulanır.', 'Zincirleme suç aynı suçun bir suç işleme kararıyla aynı kişiye karşı değişik zamanlarda işlenmesidir; burada tek fiille farklı iki suç vardır.'),
      D('İki suçtan ayrı ayrı ceza verilir.', 'Fiil tektir; tek fiille birden fazla farklı suç oluştuğunda TCK 44 uygulanır.')),
    B('Sonuç', 'Kim neden sorumludur?',
      'A: TCK 85/1 ve 257/1 (fikrî içtima, TCK 44); H: TCK 81.',
      'Benimsenen görüşe göre A, M’nin ölümünden dolayı taksirle öldürmeden (TCK 85/1) sorumludur; mevzuata aykırı izin aynı zamanda görevi kötüye kullanma (TCK 257/1) oluşturur. H, kasten öldürmeden (TCK 81) sorumludur.',
      D('A yalnız görevi kötüye kullanmadan (TCK 257/1) sorumludur.', 'Bu karşı görüşün sonucudur; benimsenen görüşte ölüm A’ya isnat edilir.'),
      D('A, H’nin suçuna yardım etmekten sorumludur.', 'A’nın M’nin ölümü bakımından kastı yoktur; tartışma taksirle öldürme üzerindedir.'))]},

  # ---------- Diğer konulardan ----------
  {'id': 'vinc', 'kaynak': [('k3_3', 'q6')], 'baslik': 'Vinç ve yaban arısı', 'ilke': 'Hareket (maddi unsur)', 'adim': [
    B('Hangi basamak?', 'Olaydaki tereddüt suç teorisinin hangi basamağında çözülür?',
      'Tipiklik: maddi unsurdaki hareket (iradi bir hareket var mı?).',
      'Tereddüt, içgüdüsel bırakmanın ceza hukuku anlamında hareket sayılıp sayılmayacağıdır.',
      D('Kusur: V’nin kusur yeteneği.', 'Sorun kusurdan önce gelir: ortada iradi bir hareket yoksa suçun maddi unsuru gerçekleşmez.'),
      D('Hukuka aykırılık: zorunluluk hâli.', 'Hukuka aykırılığa geçebilmek için önce tipik bir hareket gerekir.')),
    B('Hareket', 'V’nin kumandayı içgüdüsel olarak bırakması ceza hukuku anlamında hareket midir?',
      'Hayır: istenmeden yapılan bir savunma reaksiyonudur; iradi hareket yoktur.',
      'V’nin hareketi istenmeden yapılan bir savunma reaksiyonudur. Psikolojik bir etken (arı sokmasının acısı) doğrudan motorsal bir reaksiyonu (içgüdüsel olarak eli serbest bırakma) sonuçlamıştır. İradi bir hareket yoktur.',
      D('Evet: dikkatsizce bıraktığı için taksirli bir harekettir.', 'Taksirden söz edebilmek için önce iradi bir hareket gerekir; içgüdüsel refleks hareket değildir.'),
      D('Evet: kumandayı bırakmak bir ihmaldir.', 'V bir şey yapmayı ihmal etmemiştir; elini refleksle bırakmıştır ve bu iradi değildir.')),
    B('Sonuç', 'V, TCK 89’daki taksirle yaralamadan sorumlu mudur?',
      'Hayır: V cezalandırılmaz; suçun maddi unsuru gerçekleşmemiştir.',
      'İradi bir hareket yoktur; V cezalandırılmaz. Suçun maddi unsuru gerçekleşmemiştir.',
      D('Evet, ama kusur yeteneği azaldığından indirimle.', 'Hareket olmadığından kusur basamağına hiç geçilmez.'),
      D('Evet: netice (yaralanma) gerçekleşmiştir.', 'Netice tek başına yetmez; maddi unsur iradi bir hareket ister.'))]},

  {'id': 'kasa', 'kaynak': [('k3_10', 'q2')], 'baslik': 'Elektrikli kasa', 'ilke': 'Meşru savunma, offendicula', 'adim': [
    B('Hukuka aykırılık', 'D’nin kasasına 220 volt elektrik bağlaması hangi hukuka uygunluk nedeni altında ele alınır?',
      'Meşru müdafaa: offendicula, saldırıda kendiliğinden harekete geçen önceden kurulmuş tedbirdir.',
      'D’nin kasasına 220 voltluk elektrik bağlaması meşru müdafaa kapsamında ele alınmalıdır. Meşru müdafaa her türlü hakka yönelik olabilir; offendicula hakka yönelik muhtemel saldırılara karşı önceden kurulan ve saldırıda kendiliğinden harekete geçen tedbirlerdir.',
      D('Zorunluluk hâli (TCK 25/2).', 'Tehlike C’nin haksız saldırısından (kasayı açma) doğar; buna karşı önceden kurulan tedbir meşru müdafaa kapsamındadır.'),
      D('Hakkın kullanılması (TCK 26).', 'Çözüm offendiculayı hakkın kullanılmasına değil, meşru müdafaaya bağlar.')),
    B('Koşul', 'Offendicula hangi durumda hukuka uygunluk sebebi olur?',
      'Masum üçüncü kişilerin zarar görmesini engelleyecek şekilde alınmışsa ve öldürme kastı içermiyorsa.',
      'Bu tedbirler masum üçüncü kişilerin zarar görmesini engelleyecek şekilde alınmışsa ve hukuka uygunluk sebebinden yararlanarak öldürme kastı içermiyorsa hukuka uygunluk sebebidir.',
      D('Önceden kurulduğu için hiçbir ek koşul aranmaz.', 'Çözüm iki koşul arar: masum üçüncü kişileri korumak ve öldürme kastı içermemek.'),
      D('Yalnız saldırgan yakalandıktan sonra çalışıyorsa.', 'Offendicula tanımı gereği saldırı sırasında kendiliğinden harekete geçer.')),
    B('Orantılılık', 'Elektriğin şiddeti bakımından ne söylenebilir?',
      'İnsanlara zarar verecek ölçüde elektrik bağlandığından orantılılığın bulunmadığı ve sınırın aşıldığı da söylenebilir.',
      'Bununla beraber insanlara zarar verecek ölçüde elektrik bağlanması nedeniyle orantılılığın bulunmadığı ve sınırın aşıldığı da söylenebilir.',
      D('Orantılılık meşru müdafaada aranmaz.', 'Meşru savunma zorunlu ve orantılı bir savunma ister (TCK 25/1).'),
      D('Sözlü saldırıya karşı bile bu tedbir orantılıdır.', 'Sözlü saldırıya karşı meşru savunma yoktur; burada da sorun tedbirin ağırlığıdır.')),
    B('Sonuç', 'D’nin durumu nedir?',
      'D meşru müdafaadan yararlanabilir; ancak sınırın aşıldığı da savunulabilir.',
      'D bu meşru müdafaa halinden yararlanabilir. Bununla beraber insanlara zarar verecek ölçüde elektrik bağlanması nedeniyle orantılılığın bulunmadığı ve sınırın aşıldığı da söylenebilir.',
      D('D kasten yaralamadan tam cezayla sorumludur.', 'Çözüm D’nin meşru müdafaadan yararlanabileceğini kabul eder; tartışma yalnız sınırın aşılmasıdır.'),
      D('C’nin kolunun yanması haksız tahrik oluşturur.', 'Haksız tahrik failin lehine bir kusur kurumudur; olayda soru D’nin tedbirinin hukuka uygunluğudur.'))]},

  {'id': 'tavuk', 'kaynak': [('k3_13', 'q4'), ('k3_19', 'q7')], 'baslik': 'Kaçağın tavuğu', 'ilke': 'Zorunluluk hâli, sonraki eylem', 'adim': [
    B('Kusur', 'Açlığa dayanamayıp komşunun tavuğunu çalan A, genel zorunluluk hâlinden yararlanır mı?',
      'Hayır: diğer şartlar gerçekleşse de tehlikeye işlediği suç nedeniyle saklanarak kendisi sebebiyet vermiştir.',
      'Zorunluluk halinin diğer şartları gerçekleşmiştir. Ancak A, işlediği bir suç nedeniyle saklanarak tehlikenin oluşumuna kendisi sebebiyet verdiği için genel zorunluluk halinden yararlanamaz.',
      D('Evet: açlık ağır ve muhakkak bir tehlikedir, başka şart aranmaz.', 'Zorunluluk hâli failin tehlikeye bilerek sebebiyet vermemiş olmasını da arar; A saklanarak tehlikeyi kendisi yaratmıştır.'),
      D('Hayır: çünkü meşru savunma uygulanır.', 'Komşudan gelen bir saldırı yoktur; meşru savunmanın koşulu olan haksız saldırı bulunmaz.')),
    B('Özel hüküm', 'Hırsızlık bakımından A’nın başvurabileceği özel bir düzenleme var mı?',
      'Evet: TCK 147 özel zorunluluk hâlidir; genel zorunluluk koşulları aranmayabileceğinden yararlanması düşünülebilir.',
      'Hırsızlık için TCK 147 bir özel zorunluluk halidir ve özel zorunluluk halinde genel zorunluluk halinin koşulları aranmayabilir; dolayısıyla A’nın tehlikeye sebebiyet vermesine rağmen TCK 147’den yararlanması düşünülebilir.',
      D('Hayır: genel hüküm reddedildiyse özel hüküm de uygulanmaz.', 'Özel zorunluluk hâlinde genel zorunluluk hâlinin koşulları aranmayabilir.'),
      D('Evet: etkin pişmanlık (TCK 168).', 'Etkin pişmanlık zararın giderilmesine bağlıdır; burada söz konusu olan özel zorunluluk hâlidir (TCK 147).')),
    B('İçtima', 'Çaldığı tavuğu yemesi ayrıca cezalandırılır mı?',
      'Hayır: cezalandırılmayan sonraki eylemdir.',
      'Kişinin çaldığı malı (tavuğu) yemesi ayrıca cezalandırılmaz; bu, cezalandırılmayan sonraki eylemdir.',
      D('Evet: hırsızlık ve mala zarar verme gerçek içtima hâlindedir.', 'Çalınan malın yenmesi ayrı bir haksızlık oluşturmaz; cezalandırılmayan sonraki eylemdir.'),
      D('Evet, fikrî içtima (TCK 44) uygulanır.', 'Fikrî içtima tek fiille birden fazla farklı suçun işlenmesidir; yeme ayrıca cezalandırılmaz.'))]},

  {'id': 'kacirma', 'kaynak': [('k3_16', 'q1')], 'baslik': 'Polis kontrolü', 'ilke': 'Gönüllü vazgeçme', 'adim': [
    B('Gönüllü vazgeçme', 'Polisi görüp paniğe kapılan K’nın P’yi bırakıp kaçması gönüllü vazgeçme midir?',
      'Hayır: polisi görerek paniğe kapılmak, elinde olan sebeplerle isteyerek vazgeçmek sayılmaz.',
      'K’nın paniğe kapılarak (polisi görmesi nedeniyle) çocuğu bırakması icra hareketlerinden isteyerek vazgeçmek sayılamaz; gönüllü vazgeçme için elinde olan sebeplerle vazgeçmek gerekir.',
      D('Evet: çocuğu kendi eliyle serbest bırakmıştır.', 'Belirleyici olan bırakma eylemi değil, vazgeçmenin nedenidir; polis kontrolü failin elinde olmayan bir sebeptir.'),
      D('Evet, ama yalnız ceza indirimi sağlar.', 'Gönüllü vazgeçme koşulları hiç oluşmamıştır; indirim de söz konusu olmaz.')),
    B('Aşama', 'Suç hangi aşamadadır?',
      'Çocuğu bırakmasıyla suç tamamlanmıştır; tamamlanmayı kendi çabasıyla önlemesi de artık mümkün değildir.',
      'Ayrıca failin çocuğu bırakmasıyla suç tamamlanmıştır; kendi çabasıyla suçun tamamlanmasını önlemesi de mümkün değildir.',
      D('Teşebbüste kalmıştır: P, L’nin evine götürülemedi.', 'P zorla arabaya bindirilip götürülmüştür; bırakıldığında suç tamamlanmıştır.'),
      D('Hazırlık hareketi aşamasındadır.', 'Çocuğu zorla arabaya bindirmek icra hareketidir; suç tamamlanmıştır.')),
    B('Sonuç', 'K gönüllü vazgeçmeden yararlanır mı?',
      'Hayır, yararlanamaz.',
      'Bu nedenlerle K gönüllü vazgeçmeden yararlanamaz.',
      D('Evet, cezasız kalır.', 'Vazgeçme gönüllü değildir ve suç tamamlanmıştır.'),
      D('Evet, çünkü L’nin evine varmadan bırakmıştır.', 'Varış noktası belirleyici değildir; vazgeçme elinde olmayan sebeple olmuştur.'))]},

  {'id': 'mucevher', 'kaynak': [('k3_16', 'q2')], 'baslik': 'Pişman hırsızlar', 'ilke': 'Etkin pişmanlık', 'adim': [
    B('Aşama', 'A ve B mücevherleri alıp C’ye götürdüğünde hırsızlık hangi aşamadadır?',
      'Tamamlanmıştır.',
      'Hırsızlık tamamlanmıştır.',
      D('Teşebbüs aşamasındadır: mücevherler satılamadı.', 'Hırsızlığın tamamlanması malın satılmasına bağlı değildir; mal alınmıştır.'),
      D('Hazırlık aşamasındadır.', 'Eve girip mücevherleri almak icra hareketidir ve hırsızlık tamamlanmıştır.')),
    B('Etkin pişmanlık', 'Geri vermek için eve dönen A ve B’ye ne uygulanır?',
      'Etkin pişmanlık (TCK 168): kovuşturma başlamadan zararı aynen geri verme → cezada indirim.',
      'Hırsızlık tamamlandıktan sonra fakat kovuşturma başlamadan (kamu davası açılmadan) önce failin bizzat pişmanlık göstererek zararı aynen geri verme veya tazmin suretiyle gidermesi halinde cezada indirim yapılır (TCK 168).',
      D('Gönüllü vazgeçme: cezalandırılmazlar.', 'Suç tamamlandıktan sonra gönüllü vazgeçme olmaz; şartları varsa etkin pişmanlık uygulanır.'),
      D('Yakalandıkları için soruşturma başlamıştır; indirim artık mümkün değildir.', 'Ölçüt kovuşturmadır: soruşturma başlamış olsa dahi henüz kovuşturma başlamamıştır.')),
    B('Şahsi neden', 'Mücevherleri satın alması istenen C de etkin pişmanlıktan yararlanır mı?',
      'Hayır: etkin pişmanlık şahsi bir nedendir; yalnız A ve B yararlanır.',
      'Etkin pişmanlık şahsi bir neden olduğundan yalnız A ve B yararlanır; C tamamlanmış hırsızlıktan sorumlu olur ve TCK 168’den yararlanamaz.',
      D('Evet: iştirakçilerin hepsine sirayet eder.', 'Etkin pişmanlık şahsi bir nedendir; pişmanlık göstermeyene geçmez.'),
      D('Evet: vaadini yerine getirmeyeceğini söyleyerek suçu önlemiştir.', 'C’nin vaadini yerine getirmemesi pişmanlık değildir; çözüm C’nin tamamlanmış hırsızlıktan sorumlu olduğunu belirtir.'))]},

  {'id': 'yapma-baba', 'kaynak': [('k3_19', 'q6')], 'baslik': '“Yapma baba”', 'ilke': 'Hedefte sapma ve içtima', 'adim': [
    B('Fiil sayısı', 'B’nin kızını vuran ilk atışı ile M’yi öldüren ikinci atışı tek fiil midir?',
      'Hayır: farklı iradi kararlarla gerçekleştirilen birden fazla fiil vardır.',
      'B, M’yi öldürmek için hareket etmiş, ilk kurşun kızına isabet edince ateşe devam etmiş ve neticeyi gerçekleştirmiştir; farklı iradi kararlarla gerçekleştirilen birden fazla fiil vardır.',
      D('Evet: B’nin tek amacı M’yi öldürmekti.', 'Amaç tek olsa da ilk isabetten sonra ateşe devam etmek yeni bir iradi karardır.'),
      D('Evet: hedefte sapma her zaman tek fiil sayılır.', 'Olayda hedefte sapma olsa da sorun fiil tekliğidir; ikinci atış ayrı bir karardır.')),
    B('İçtima', 'TCK 44 (fikrî içtima) ya da TCK 43/2 uygulanır mı?',
      'Hayır: fiil tekliği olmadığından tek fiili esas alan TCK 44 ve 43/2 uygulanmaz.',
      'Fiil tekliği olmadığından tek fiili esas alan TCK 44 ve 43/2 uygulanmaz.',
      D('Evet, TCK 43/2: aynı suç birden fazla kişiye karşı tek fiille işlenmiştir.', 'TCK 43/2 tek fiil ister; burada farklı iradi kararlarla birden fazla fiil vardır.'),
      D('Evet, TCK 44: farklı nev’iden fikrî içtima.', 'TCK 44 de tek fiili esas alır; fiil tekliği yoktur.')),
    B('Zincirleme suç', 'TCK 43/1 (zincirleme suç) uygulanır mı?',
      'Hayır: mağdurlar farklıdır ve kasten öldürmede zincirleme suç hükümleri uygulanmaz.',
      'Kızın öldürülmesinde taksir kabul edilirse aynı suç işleme kararının bulunmaması ve farklı suçların gerçekleşmesi nedeniyle TCK 43/1 de uygulanamaz. Ayrıca mağdurların farklı olması ve kasten öldürmede zincirleme suç hükümlerinin uygulanamaması nedeniyle de 43/1 uygulanmaz.',
      D('Evet: iki öldürme değişik zamanlarda işlenmiştir.', 'Zincirleme suç aynı kişiye karşı ve aynı suç işleme kararıyla işlenmeyi ister; TCK 43/3’e göre kasten öldürmede uygulanmaz.'),
      D('Evet, ama yalnız kızın ölümü taksirliyse.', 'Taksir kabul edilirse farklı suçlar ortaya çıkar; bu da 43/1’i dışlar.')),
    B('Sonuç', 'B’nin sorumluluğu nedir?',
      'B, M’yi ve kızını öldürmekten ayrı ayrı sorumludur.',
      'Bu nedenlerle B, M’yi ve kızını öldürmekten ayrı ayrı sorumludur.',
      D('B yalnız M’yi öldürmekten sorumludur; kızın ölümü hedefte sapma nedeniyle ayrıca cezalandırılmaz.', 'Çözüme göre içtima kurallarından hiçbiri uygulanmaz; iki ölüm için ayrı ayrı sorumluluk vardır.'),
      D('B, M’yi birden fazla kez öldürmeye teşebbüsten de sorumludur.', 'B, M’yi öldürmek için birden fazla ateş etse de birden fazla öldürmeye teşebbüs ve öldürme yoktur.'))]},
]

def main():
    paket = {}
    out = []
    for o in OLAYLAR:
        kay, olay, soru, yanit, konuAd = [], None, None, [], []
        for k, qid in o['kaynak']:
            p = paket.get(k) or paket.setdefault(k, PK(k))
            q = next(x for x in p['cikmis'] if x['id'] == qid)
            kay.append({'konu': 'ceza-' + k, 'soru': qid, 'etiket': q.get('etiket', ''), 'kisa': q.get('kisa') or ''})
            konuAd.append(p.get('no', '') + ' ' + p.get('ad', ''))
            if olay is None:
                olay = q.get('olay'); soru = q.get('soru')
            yanit.append({'k': 'ceza-' + k, 'q': qid, 'ad': q.get('yanitAd') or 'Çözüm', 'etiket': q.get('etiket', ''), 'blocks': q.get('yanit') or []})
        for a in o['adim']:
            assert len(a['y']) >= 2 and a['d'] and a['g'], o['id']
        out.append({'id': o['id'], 'baslik': o['baslik'], 'ilke': o['ilke'], 'konu': ' · '.join(dict.fromkeys(x.strip() for x in konuAd)),
                    'kaynak': kay, 'olay': olay, 'soru': soru, 'adim': o['adim'], 'cozum': yanit})
    veri = {'v': 1, 'ders': 'ceza', 'ad': 'Olay masası', 'deneme': True,
            'aciklama': 'Olayı suç teorisinin basamaklarından geçir. Her basamakta bir karar ver; yanlışta doğru gerekçe hemen açılır. Olaylar ve çözümler pratik çalışmalarından ve notundaki örnek olaylardan.',
            'olaylar': out}
    yol = os.path.join(KOK, 'paket', 'ceza-oyun.json')
    open(yol, 'w', encoding='utf-8').write(json.dumps(veri, ensure_ascii=False, separators=(',', ':')))
    print('olay', len(out), 'basamak', sum(len(o['adim']) for o in out), '→', yol)

if __name__ == '__main__':
    main()
