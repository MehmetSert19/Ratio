"""Deniz Hukuku kampının çizimleri. ciz() → {kimlik: şema bloğu}. Yerleştirme: yerlestir.py
Kaynak: kullanıcının kapsamlı ders notundaki çizimler (konu anlatımı) ve Okul Pratiği 1–2; hepsi telefonda okunacak biçimde yeniden çizildi."""
from cizgi import *
C = {}
def ekle(i, ad, s, adim=None, pr=None, not_=None):
    m = {'t': 'sema', 'tip': 'cizim', 'cz': i, 'ad': ad, 'svg': s}
    if adim: m['adim'] = [{'b': b, 'x': x} for b, x in adim]
    if pr: m['pratik'] = pr
    if not_: m['not'] = not_
    C[i] = m
P1 = lambda s, x: {'ad': f'Okul Pratiği 1 · Soru {s}', 'x': x, 'p': 'deniz-h1'}
P2 = lambda s, x: {'ad': f'Okul Pratiği 2 · Soru {s}', 'x': x, 'p': 'deniz-h2'}

# ---------- d2 b1: kesit ----------
y0, yb = 92, 196      # su yüzü, taban
ekle('kesit', 'Kıyıdan açığa: yandan kesit', svg(282, 'Kıyıdan açığa deniz alanlarının kesiti',
    kutu(0, 60, 134, 32, 'hv'), t(100, 80, 'hava sahası', 'k'),
    alan([(0, 70), (22, 74), (30, y0), (38, yb), (340, yb + 22), (340, 254), (0, 254)], 'kr'),
    g(1, alan([(30, y0), (66, y0), (66, yb + 2), (38, yb)], 'ic'), t(49, 124, 'İçsu', 'b'), no(50, 144, 1)),
    g(2, alan([(66, y0), (134, y0), (134, yb + 7), (66, yb + 2)], 'ks'), t(100, 124, 'Karasuları', 'b'), no(100, 144, 2)),
    g(3, alan([(134, y0), (196, y0), (196, yb + 11.5), (134, yb + 7)], 'bb'), t(165, 116, 'Bitişik|bölge', 'b'), no(165, 148, 3)),
    g(4, alan([(196, y0), (282, y0), (282, yb + 18), (196, yb + 11.5)], 'mb'), t(239, 116, 'MEB|ilanla', 'b'), no(239, 148, 4)),
    g(6, alan([(282, y0), (340, y0), (340, yb + 22), (282, yb + 18)], 'ad'), t(311, 116, 'Açık|deniz', 'b'), no(311, 148, 6)),
    g(5, alan([(134, yb + 7), (282, yb + 18), (282, 246), (134, 246)], 'yt'), t(200, 236, 'Kıta sahanlığı', 'b'), no(262, 232, 5)),
    g(6, t(311, 238, 'Saha', 'b')),
    t(16, 120, 'Kara', 'b'), t(70, 238, 'ülkenin yatağı', 'k'),
    cizgi([(66, 12), (66, yb + 2)], 'es'), t(62, 274, 'esas hat', 'w b'), cizgi([(66, 262), (66, 254)], 'es'),
    g(2, olcu(66, 134, 48, '12 mil')), g(3, olcu(66, 196, 32, '24 mil')), g('4 5', olcu(66, 282, 16, '200 mil')),
    cizgi([(134, 48), (134, yb + 7)], 'ke'), cizgi([(196, 32), (196, yb + 11)], 'ke'), cizgi([(282, 16), (282, 246)], 'ke')),
    [('İçsular', 'Esas hattın kara tarafı. Tam egemenlik.'),
     ('Karasuları', 'En çok 12 mil. Egemenlik suya, yatağa ve hava sahasına uzanır; tek sınır zararsız geçiş.'),
     ('Bitişik bölge', '24 mile kadar. Yalnız gümrük, maliye, göç, sağlık denetimi.'),
     ('MEB', 'İlan edilirse 12 milden 200 mile kadar: su, yatak ve toprak altındaki kaynaklar.'),
     ('Kıta sahanlığı', 'Yalnız yatak ve toprak altı. İlan gerekmez; dar uzantıda da 200 mil, geniş uzantıda en çok 350.'),
     ('Açık deniz ve Saha', 'Su serbesttir, gemi bayrak devletine bağlıdır. Yatak (Saha) insanlığın ortak mirasıdır.')],
    P1(7, 'A, MEB ilan etmedi. Bu yüzden 4 numara yok sayılır: 12 milden sonra su açık denizdir, yatak yine A’nın kıta sahanlığıdır.'),
    'Ölçekli değildir. Bütün miller esas hattan sayılır.')

# ---------- d2 b2: normal / düz ----------
kn = [(0, 150), (20, 146), (45, 152), (75, 145), (105, 150), (135, 146), (162, 150)]
kd = [(178, 150), (190, 128), (202, 168), (216, 126), (232, 172), (250, 130), (266, 166), (284, 126), (300, 160), (316, 132), (340, 152)]
ad4 = [(196, 108), (232, 98), (270, 100), (314, 108)]
ekle('iki-hat', 'Normal esas hat ve düz esas hat', svg(222, 'Solda kıyıyı izleyen normal esas hat, sağda adaları birleştiren düz esas hat',
    kutu(0, 24, 162, 186, 'ad', 8), kutu(178, 24, 162, 186, 'ad', 8), t(81, 15, 'Normal', 'b'), t(259, 15, 'Düz', 'b'),
    alan([(x, y - 62) for x, y in kn] + list(reversed(kn)), 'ks'), alan(kn + [(162, 210), (0, 210)], 'kr'),
    cizgi([(x, y - 62) for x, y in kn], 'sn'), cizgi([(x, y - 2) for x, y in kn], 'es'),
    t(81, 120, 'karasuları', 'k'), t(81, 76, 'dış sınır', 'a'), t(81, 170, 'en düşük', 'w b'), t(81, 184, 'cezir hattı', 'w b'),
    alan([(178, 112 - 60), (196, 102 - 58), (232, 92 - 58), (270, 94 - 58), (314, 102 - 58), (340, 112 - 60), (340, 110), (314, 104), (270, 95), (232, 93), (196, 104), (178, 110)], 'ks'),
    alan([(178, 110), (196, 104), (232, 93), (270, 95), (314, 104), (340, 110)] + list(reversed(kd)), 'ic'), alan(kd + [(340, 210), (178, 210)], 'kr'),
    *[ada(x, y, 7, 4.5) for x, y in ad4],
    cizgi([(178, 52), (196, 44), (232, 34), (270, 36), (314, 44), (340, 52)], 'sn'), cizgi([(178, 110), (196, 104), (232, 93), (270, 95), (314, 104), (340, 110)], 'es'),
    t(259, 74, 'karasuları', 'k'), t(259, 119, 'içsu', 'b'), t(259, 194, 'uç noktalar birleşir', 'w b')),
    None, None, 'Düzgün kıyıda cezir hattı izlenir. Girintili ya da önünde ada dizisi olan kıyıda uygun noktalar düz çizgiyle birleştirilebilir; dış sınır da ona paralel kayar.')

# ---------- d2 b2: düz esas hat adım adım (Pratik 1 Soru 1) ----------
ky = [(0, 214), (22, 188), (40, 246), (62, 182), (88, 252), (118, 186), (140, 240), (168, 178), (196, 250), (222, 188), (246, 244), (272, 184), (300, 236), (322, 192), (340, 210)]
uc = [(0, 164), (46, 146), (110, 132), (182, 126), (252, 136), (308, 150), (340, 164)]
R = 66
dis = [(x, y) for x, y in zarf(ara(uc), R, 0, 340)]
ekle('duz-hat', 'Düz esas hattı adım adım çiz', svg(290, 'A devletinin girintili kuzey kıyısında düz esas hattın çizilmesi',
    kutu(0, 0, 340, 290, 'ad', 8), g(5, alan(dis + list(reversed(uc)), 'ks')), g('4 6', alan(uc + list(reversed(ky)), 'ic')),
    alan(ky + [(340, 290), (0, 290)], 'kr'), g(1, cizgi(ky, 'kc'), no(170, 214, 1)),
    *[ada(x, y + 5, a, b) for (x, y), a, b in zip(uc[1:-1], (12, 13, 14, 12, 11), (6, 6, 7, 6, 5))], ada(78, 160, 7, 4), ada(146, 152, 8, 4), ada(222, 158, 7, 4), ada(284, 168, 7, 4),
    g(5, cizgi(dis, 'sn'), cizgi([(216, 64), (216, 131)], 'ol'), t(222, 102, '12 mil', 'k', 's'), no(300, 60, 5), t(120, 48, 'karasularının dış sınırı', 'a')),
    g(3, cizgi(uc, 'es'), no(80, 122, 3)), g(2, *[daire(x, y, 4, 'pt') for x, y in uc[1:-1]], no(110, 112, 2)),
    g(4, t(198, 178, 'içsu', 'b'), no(228, 174, 4)),
    g(6, gemi(118, 170, 'gr'), cizgi([(127, 170), (140, 176)], 'kd'), no(98, 168, 6)),
    t(170, 280, 'A’nın kuzey kıyısı', 'b')),
    [('Kıyıya bak', 'Derin girintili kıyı **ya da** hemen önünde ada dizisi. Biri yeter (m.7/1); burada ikisi de var.'),
     ('Noktaları seç', 'En dıştaki adaların uçları. Yalnız cezirde görünen kayalık, üstünde fener gibi tesis yoksa nokta olmaz (m.7/4).'),
     ('Düz çizgiyle birleştir', 'Hat, kıyının genel yönünden belirgin biçimde **sapmamalı** (m.7/3).'),
     ('İçerisi içsu', 'Hattın kara tarafındaki sular içsudur (m.8/1).'),
     ('Dışa doğru ölç', 'Karasularının 12 mili artık düz hattan başlar.'),
     ('B’nin balıkçısı', 'Bu su yeni içsu olduğu için **geçebilir** (m.8/2), ama **avlanamaz** (m.19/2-i).')],
    P1(1, 'A’nın hattı uygundur, B’nin protestosu yersizdir. Sınavda bu altı adımı çizip yanına maddeleri yaz.'))

# ---------- d2 b2: olur / olmaz ----------
def mini(x, y, b, *ic, dy=0): return kutu(x, y, 164, 118, 'ad', 8) + ''.join(ic) + t(x + 82, y + 134, b, 'k')
ekle('duz-olur', 'Düz hat nerede çizilir, nerede çizilmez?', svg(313, 'Dört küçük örnek: girintili kıyı ve ada dizisi uygun; genel yönden sapma ve fenersiz cezir kayalığı uygun değil',
    mini(0, 0, 'Derin girintili kıyı|(m.7/1)', alan([(24, 52), (24, 52), (52, 50), (92, 50), (130, 52), (164, 54), (164, 100), (24, 100)], 'ic'),
         alan([(0, 54), (24, 52), (36, 92), (52, 50), (72, 96), (92, 50), (110, 90), (130, 52), (146, 86), (164, 54), (164, 118), (0, 118)], 'kr'), cizgi([(0, 54), (24, 51), (52, 49), (92, 49), (130, 51), (164, 54)], 'es'), tik(146, 20)),
    mini(176, 0, 'Kıyı önünde ada dizisi|(m.7/1)', alan([(176, 58), (204, 44), (240, 38), (280, 40), (316, 46), (340, 58), (340, 90), (176, 90)], 'ic'), alan([(176, 86), (230, 82), (290, 87), (340, 83), (340, 118), (176, 118)], 'kr'),
         *[ada(x, y, 9, 5) for x, y in ((204, 49), (240, 43), (280, 45), (316, 51))], cizgi([(176, 58), (204, 44), (240, 38), (280, 40), (316, 46), (340, 58)], 'es'), tik(322, 18)),
    mini(0, 158, 'Kıyının genel yönünden|sapıyor (m.7/3)', alan([(0, 244), (60, 240), (110, 245), (164, 241), (164, 276), (0, 276)], 'kr'), ada(112, 186, 10, 5), cizgi([(10, 243), (112, 180), (158, 241)], 'kd'), carpi(144, 176)),
    mini(176, 158, 'Cezirde görünen kayalık|(fener varsa olur, m.7/4)', alan([(176, 244), (240, 240), (290, 245), (340, 241), (340, 276), (176, 276)], 'kr'), elips(222, 204, 9, 5, 'cz'), cizgi([(184, 243), (222, 199), (250, 240)], 'kd'), carpi(200, 182),
         elips(296, 204, 9, 5, 'cz'), alan([(293, 200), (299, 200), (298, 184), (294, 184)], 'fn'), daire(296, 182, 3, 'pt'), cizgi([(262, 242), (296, 199), (332, 241)], 'es'), tik(322, 180))))

# ---------- d2 b3: takımada ----------
ck = [(60, 40), (112, 24), (178, 20), (238, 30), (284, 58), (270, 100), (206, 116), (140, 118), (76, 100), (48, 70)]
ekle('takimada', 'Takımada hattı: C çizer, A çizemez', svg(334, 'Üstte tamamı adalardan oluşan C devletinin takımada hattı, altta anakarası olan A devleti',
    kutu(0, 0, 340, 150, 'ad', 8), g(3, alan(ck, 'ic')), *[ada(x + dx, y + dy, a, b) for (x, y), dx, dy, a, b in zip(ck, (8, 2, 0, -2, -8, -8, -2, 0, 8, 10), (4, 7, 8, 7, 0, -4, -7, -7, -5, 0), (12, 14, 17, 14, 12, 13, 15, 16, 13, 11), (7, 7, 8, 7, 9, 7, 7, 7, 7, 8))], ada(130, 62, 9, 5), ada(210, 58, 10, 5), ada(222, 86, 8, 4),
    g('1 2', cizgi(ck + [ck[0]], 'es')), g(1, *[daire(x, y, 3.4, 'pt') for x, y in ck], no(24, 24, 1), t(38, 140, 'C devleti', 'b', 's')), g(2, t(314, 26, 'en çok|100 mil', 'w b'), no(318, 56, 2)), g(3, t(156, 84, 'takımada suyu', 'b'), no(90, 80, 3)),
    kutu(0, 164, 340, 166, 'ad', 8), alan([(0, 164), (340, 164), (340, 208), (260, 216), (170, 206), (80, 217), (0, 208)], 'kr'), t(170, 190, 'A: anakara', 'b'),
    g(5, *[daire(x, y, 38, 'ks') for x, y in ((92, 266), (172, 272), (250, 264))]), ada(92, 266, 18, 10), ada(172, 272, 19, 10), ada(250, 264, 18, 10),
    g(4, cizgi([(72, 262), (92, 254), (172, 260), (250, 252), (270, 262), (254, 278), (172, 284), (90, 278), (72, 262)], 'kd'), carpi(306, 250, 8), no(306, 276, 4)), g(5, no(24, 318, 5), t(38, 322, 'her adanın kendi karasuları', 'k', 's'))),
    [('C: tamamı ada', 'En dış adaların en dış noktalarını birleştirebilir (m.46–47).'),
     ('Sayılar', 'Hat en çok 100 mil (hatların %3’ü 125’e kadar). Su/kara oranı 1:1 ile 9:1 arası.'),
     ('İçerideki su', 'İçsu değil, **takımada suyu** (m.49). Zararsız geçiş ve takımada yolundan geçiş var.'),
     ('A: anakarası var', 'Takımada devleti “tamamıyla” adalardan oluşur (m.46/a). A bu hattı yalnız güneydeki adaları için de çizemez.'),
     ('A’nın adaları ne olur?', 'Her adanın kendi karasuları vardır (m.121). Şartları varsa düz esas hat kuralına bakılır (m.7).')],
    P1(2, 'A çizemez, C çizebilir. Yunanistan örneği de A gibidir: anakarası vardır.'))

# ---------- d2 b4: körfez ----------
def yarim(x1, x2, y): r = (x2 - x1) / 2; return p(f'M{f(x1)} {y}A{f(r)} {f(r)} 0 0 0 {f(x2)} {y}', 'kd')
def koy(x, x1, x2, y, d, k=.5): return f'M{x} {y}L{x1} {y}C{f(x1 + (x2 - x1) * .02)} {f(y + d * 1.33)} {f(x2 - (x2 - x1) * .02)} {f(y + d * 1.33)} {x2} {y}L{x + 164} {y}V{y + 92}H{x}Z'
ekle('korfez', 'Körfez testi: önce yarım daire, sonra 24 mil', svg(324, 'Dört örnek: körfez sayılan girinti, sayılmayan girinti, ağzı 24 milden geniş körfez, nehir ağzı',
    kutu(0, 0, 164, 124, 'ad', 8), kutu(38, 32, 88, 80, 'ic'), p(koy(0, 38, 126, 32, 74), 'kr'), cizgi([(38, 32), (126, 32)], 'es'), yarim(38, 126, 32), t(76, 25, 'ağız en çok 24 mil', 'w b'), t(82, 62, 'içsu', 'b'), tik(148, 16), t(82, 140, 'Alan yarım daireden|küçük değil: körfez', 'k'),
    kutu(176, 0, 164, 124, 'ad', 8), p(koy(176, 214, 302, 32, 18), 'kr'), yarim(214, 302, 32), cizgi([(214, 32), (302, 32)], 'ke'), carpi(324, 16), t(258, 25, 'ağız = çap', 'k'), t(258, 100, 'yarım daire', 'r'), t(258, 140, 'Alan yarım daireden|küçük: yalnız girinti', 'k'),
    kutu(0, 164, 164, 124, 'ad', 8), alan([(0, 188), (17, 188), (30, 222), (134, 222), (147, 188), (164, 188), (164, 288), (0, 288)], 'kr'), p('M17 188L30 222H134L147 188Z', 'ad'), p('M30 222H134C126 262 104 276 82 276C60 276 38 262 30 222Z', 'ic'),
    cizgi([(17, 188), (147, 188)], 'ke'), t(82, 181, 'ağız 30 mil', 'k'), cizgi([(30, 222), (134, 222)], 'es'), t(82, 215, '24 millik hat', 'w b'), t(82, 250, 'içsu', 'b'), t(82, 304, 'Hat içeri çekilir:|en çok suyu kapatır', 'k'),
    kutu(176, 164, 164, 124, 'ad', 8), alan([(176, 200), (228, 200), (236, 232), (228, 288), (176, 288)], 'kr'), alan([(340, 200), (286, 200), (278, 232), (286, 288), (340, 288)], 'kr'), alan([(228, 200), (286, 200), (278, 232), (286, 288), (228, 288), (236, 232)], 'ic'), cizgi([(228, 200), (286, 200)], 'es'), t(257, 192, 'düz hat', 'w b'), t(257, 252, 'nehir', 'b'), t(258, 304, 'Denize dökülen nehir:|iki yaka arası (m.9)', 'k')),
    None, None, 'Kural kıyısı tek devlete ait girintiler içindir (m.10). Tarihi körfezde ağız genişliğine bakılmaz.')

# ---------- d2 b5: liman ----------
lk = [(0, 186), (96, 186), (96, 142), (110, 142), (110, 186), (230, 186), (230, 120), (216, 120), (216, 108), (244, 108), (244, 186), (340, 186)]
ekle('liman', 'Liman: içsu nerede biter?', svg(236, 'Kıyıda mendirekleriyle bir liman, açıkta demir yeri ve yapay ada',
    kutu(0, 0, 340, 236, 'ad', 8), alan(zarf(ara([(0, 186), (96, 186), (103, 142), (216, 108), (244, 108), (244, 186), (340, 186)]), 72, 0, 340) + [(340, 186), (0, 186)], 'ks'),
    alan([(110, 142), (216, 108), (216, 120), (230, 120), (230, 186), (110, 186)], 'ic'), kutu(0, 186, 340, 50, 'kr'),
    kutu(96, 142, 14, 44, 'ms'), alan([(230, 186), (244, 186), (244, 108), (216, 108), (216, 120), (230, 120)], 'ms'),
    g(1, cizgi([(0, 185), (96, 185), (96, 142), (110, 142), (216, 108), (244, 108), (244, 185), (340, 185)], 'es'), no(152, 114, 1)),
    g(2, gemi(196, 172, 'gm'), t(168, 156, 'liman içi: içsu', 'b'), no(140, 172, 2)),
    g(3, kutu(56, 78, 52, 34, 'dk', 4), t(82, 92, 'demir|yeri', 'k'), no(44, 96, 3)), g(4, kutu(304, 12, 26, 15, 'ms'), t(310, 42, 'yapay ada', 'k'), no(290, 20, 4)),
    cizgi(zarf(ara([(0, 186), (96, 186), (103, 142), (216, 108), (244, 108), (244, 186), (340, 186)]), 72, 0, 340), 'sn'), t(170, 214, 'A’nın Liman kenti', 'b'), t(22, 170, 'karasuları', 'k', 's')),
    [('Esas hat', 'En dıştaki sürekli liman tesisi kıyıdan sayılır; hat oradan geçer (m.11).'),
     ('Liman içi', 'İçsudur. “Deniz Yıldızı” burada yük boşaltırken kavga çıkarsa A’nın ceza yetkisi tamdır, m.27 aranmaz.'),
     ('Demir yeri', 'İçsu değil, karasuyudur (m.12).'),
     ('Yapay ada, açık deniz tesisi', 'Liman tesisi sayılmaz; esas hattı ileri itmez.')],
    P1(3, 'Gemi 2 numaradadır: içsuda. Önce bunu yaz, sonra kaptanın “iç mesele” itirazını cevapla.'))

# ---------- d3 b3: koya sığınma ----------
ekle('koy', 'Fırtınadaki tekne: hangi suda hangi dayanak?', svg(232, 'Fırtınadan kaçan teknenin karasularından geçip koya girmesi',
    kutu(0, 0, 340, 232, 'ad', 8), kutu(0, 54, 340, 90, 'ks'), p('M124 144H216V206H124Z', 'ic'), p('M0 144H130C126 190 142 204 170 204C198 204 214 190 210 144H340V232H0Z', 'kr'),
    cizgi([(0, 54), (340, 54)], 'sn'), cizgi([(0, 144), (130, 144), (210, 144), (340, 144)], 'es'),
    p('M22 24q8-8 16 0t16 0t16 0M30 38q8-8 16 0t16 0', 'dl'), t(300, 30, 'açık deniz', 'k'), t(296, 76, 'karasuları', 'k'), t(270, 162, 'esas hat', 'w b'),
    ok([(60, 40), (120, 84), (168, 112), (170, 166)], 'yy'), g(1, gemi(112, 78, 'gy', 1, 36), no(92, 96, 1)), g(2, gemi(170, 180, 'gy', 1, 90), no(146, 170, 2), t(192, 162, 'koy', 'b')), g(3, no(300, 200, 3), t(292, 204, 'para cezası', 'r b', 'e'), cizgi([(222, 200), (292, 200)], 'cr')), g(4, no(24, 200, 4), t(38, 204, 'kaçak mal', 'k', 's'))),
    [('Karasularında', 'Tehlike ve mücbir sebep, durmayı haklı kılar (m.18/2). Önce bunu yaz.'),
     ('Koyda', 'Koy içsudur. Tehlikedeki geminin sığınması örf ve adet kuralıdır (Rebecca / Hoff, 1929).'),
     ('Ceza', 'Sırf bu zorunlu giriş yüzünden giriş ya da gümrük cezası verilemez.'),
     ('Ayrı suç', 'Kaçak mal indirmek ya da kirletmek muafiyetin dışındadır. Verilen hizmetin ücreti istenebilir.')],
    P1(5, 'A’nın verdiği para cezası hukuka aykırıdır.'))

# ---------- d4 b2: dış ve yan sınır ----------
pk = [(0, 132), (30, 124), (62, 108), (92, 128), (124, 104), (158, 126), (196, 110), (232, 130), (270, 106), (306, 122), (340, 116)]
pn = [(62, 108), (124, 104), (196, 110), (270, 106), (30, 124), (306, 122)]
de = zarf(ara(pk), 58, 0, 340, 3)
ek = lambda x: 58 + 5 * math.sin(x / 26)
ekle('sinirlar', 'Üç sınır nasıl çizilir?', svg(356, 'Üstte pergel yöntemiyle dış sınır, altta karşılıklı ve yan yana kıyılarda orta hat',
    kutu(0, 0, 340, 168, 'ad', 8), alan(de + list(reversed(pk)), 'ks'), g(2, *[daire(x, y, 58, 'yv') for x, y in pn[:4]], cizgi([(124, 104), (165, 63)], 'ol'), t(154, 92, '12 mil', 'k', 's')),
    alan(pk + [(340, 168), (0, 168)], 'kr'), g(1, cizgi([(x, y - 1) for x, y in pk], 'es'), no(24, 146, 1), t(38, 150, 'iç sınır: esas hat', 'w b', 's')), g(2, cizgi(de, 'sn'), *[daire(x, y - 1, 3.4, 'pt') for x, y in pn[:4]], no(24, 24, 2), t(38, 28, 'dış sınır: yayların dış zarfı', 'a b', 's')),
    kutu(0, 182, 164, 150, 'ks', 8), alan([(0, 182), (164, 182), (164, 210), (110, 218), (60, 206), (0, 214)], 'kr'), alan([(0, 332), (164, 332), (164, 300), (100, 308), (50, 296), (0, 304)], 'kr'), t(82, 200, 'A', 'b'), t(82, 324, 'B', 'b'),
    g(3, cizgi([(0, 259), (30, 256), (60, 251), (110, 263), (164, 255)], 'kd'), cizgi([(60, 209), (60, 248)], 'ol'), cizgi([(60, 254), (60, 295)], 'ol'), t(66, 236, 'eşit', 'k', 's'), t(66, 284, 'eşit', 'k', 's'), no(140, 240, 3), t(82, 348, 'karşılıklı kıyı', 'k')),
    kutu(176, 182, 164, 150, 'ks', 8), alan([(176, 290), (220, 284), (262, 292), (262, 332), (176, 332)], 'kr'), alan([(262, 292), (300, 282), (340, 288), (340, 332), (262, 332)], 'kr2'), t(218, 316, 'A', 'b'), t(302, 316, 'B', 'b'), cizgi([(262, 292), (262, 332)], 'ke'),
    g(3, cizgi([(262, 292), (260, 262), (257, 230), (255, 182)], 'kd'), no(282, 216, 3), t(258, 348, 'yan yana kıyı', 'k'))),
    [('İç sınır', 'Esas hat. Kara tarafı içsudur.'),
     ('Dış sınır', 'Esas hattaki noktalardan 12 mil pergel açılır; yayların dışta kalan çizgisi sınırdır (m.4).'),
     ('Karşılıklı ve yan sınır', 'Anlaşma yoksa orta hat; tarihi hak ya da özel durum başka sınır gerektirebilir (m.15). Türkiye anlaşma ve hakkaniyet ister.')])

# ---------- d4 b3: ada / cezir ----------
kk = [(0, 330), (60, 326), (130, 332), (200, 326), (270, 331), (340, 327)]
kz = zarf(ara(kk) + [(76, 296)], 44, 0, 340, 3)
ekle('ada', 'Ada mı, cezir yükseltisi mi?', svg(376, 'Üstte yandan görünüş: kabarma ve cezir düzeyleri; altta üstten görünüş: karasularına etkileri',
    kutu(0, 0, 340, 132, 'ad', 8), kutu(0, 48, 340, 84, 'bb'), kutu(0, 74, 340, 58, 'ks'), t(6, 43, 'kabarma', 'a', 's'), t(6, 69, 'cezir', 'a', 's'), cizgi([(0, 48), (340, 48)], 'sn'), cizgi([(0, 74), (340, 74)], 'ke'),
    p('M0 132V126C40 124 60 24 96 24C132 24 146 124 168 126C184 124 196 60 214 60C232 60 244 122 260 124C272 122 282 90 298 90C314 90 324 122 340 124V132Z', 'kr'),
    g(1, no(96, 46, 1), t(96, 16, 'ada', 'b')), g('2 3', t(214, 42, 'cezir yükseltisi', 'b'), no(214, 84, 2)), g(4, no(298, 110, 4), t(296, 86, 'batık', 'b')),
    kutu(0, 146, 340, 230, 'ad', 8), alan(kz + list(reversed(kk)), 'ks'), alan(kk + [(340, 376), (0, 376)], 'kr'), g(1, daire(266, 206, 54, 'ks'), daire(266, 206, 54, 'snd'), ada(266, 206, 11, 7), no(266, 232, 1)),
    cizgi(kz, 'sn'), g(2, elips(76, 296, 8, 5, 'cz'), no(76, 314, 2), t(76, 240, 'sınır açığa itilir', 'a')), g(3, elips(120, 190, 8, 5, 'cz'), no(120, 208, 3), t(120, 178, 'etkisi yok', 'r')), t(170, 358, 'kıyı', 'b')),
    [('Ada', 'Doğal oluşmuş, **kabarmada da** su üstünde. Nerede olursa olsun kendi karasuları vardır (m.121).'),
     ('Cezir yükseltisi, karasuları içinde', 'Esas hat noktası olabilir; dış sınırı açığa iter (m.13).'),
     ('Cezir yükseltisi, karasuları dışında', 'Kendi karasuyu yoktur; hiçbir etkisi olmaz.'),
     ('Sürekli batık kayalık', 'Cezir yükseltisi bile değildir; etkisi yoktur.')], None, 'Adanın çevresindeki halka da kıyıdaki şerit gibi en çok 12 mildir.')

# ---------- d4 b6: Ege ----------
yd = [(70, 52), (88, 84), (60, 104), (100, 118), (76, 140), (112, 58), (118, 150), (52, 166), (94, 176)]
def ege(x, r, ku): return f'<svg x="{x}" y="24" width="164" height="184" viewBox="0 24 164 184">' + kutu(0, 24, 164, 184, 'ad') + kutu(20, 24, r, 184, 'ks') + ''.join(daire(a, b, r, 'ks') for a, b in yd) + kutu(144 - ku, 24, ku, 184, 'bb2') + ''.join(ada(a, b, 4.5, 3) for a, b in yd) + kutu(0, 24, 20, 184, 'kr') + kutu(144, 24, 20, 184, 'kr2') + '</svg>'
ekle('ege', 'Ege’de 6 mil ve 12 mil', svg(262, 'Solda 6 mil, sağda 12 mil karasuları; 12 milde açık deniz koridorları kapanır',
    t(82, 15, '6 mil: bugün', 'g b'), t(258, 15, '12 mil', 'r b'), ege(0, 11, 11), ege(176, 22, 22), *[f'<text class="xm b" transform="translate({x} 118) rotate(-90)" y="4">{s}</text>' for x, s in ((10, 'Yunanistan'), (154, 'Türkiye'), (186, 'Yunanistan'), (330, 'Türkiye'))],
    t(82, 226, 'açık deniz payı ~%49', 'g b'), t(82, 242, 'geçiş koridoru var', 'k'), t(258, 226, '~%19,7', 'r b'), t(258, 242, 'koridorlar kapanır', 'k')),
    None, None, 'Adaların yeri ve sayısı temsilidir, oranlar yaklaşıktır. Türk tezi: 12 mil Ege’yi “Yunan gölü”ne çevirir ve açık denize çıkışı keser.')

# ---------- d5 b1–b2: zararsız geçiş ----------
ekle('gecis', 'Karasularında kim, nasıl geçer?', svg(286, 'Karasularında yan geçiş, içsulara giriş, içsulardan çıkış, balık avlayan tekne, denizaltı ve uçak',
    kutu(0, 0, 340, 286, 'ad', 8), kutu(0, 56, 340, 164, 'ks'), p('M140 220H200V262H140Z', 'ic'), p('M0 220H140V262H200V220H340V286H0Z', 'kr'), cizgi([(0, 56), (340, 56)], 'sn'), cizgi([(0, 220), (340, 220)], 'es'), t(70, 246, 'kıyı', 'b'), t(170, 254, 'liman', 'b'), t(6, 48, '12 mil', 'a', 's'), t(334, 48, 'açık deniz', 'k', 'e'),
    g(1, ok([(14, 88), (312, 88)]), gemi(120, 88), no(150, 74, 1)), g(2, ok([(66, 24), (92, 130), (156, 232)]), gemi(97, 138, 'gm', 1, 58), no(74, 140, 2)), g(3, ok([(184, 232), (222, 150), (232, 30)]), gemi(214, 168, 'gm', 1, -66), no(236, 172, 3)),
    g(4, gemi(286, 182, 'gr'), cizgi([(277, 182), (262, 190)], 'kd'), carpi(300, 164), no(270, 162, 4)), g(5, gemi(46, 186, 'gm'), cizgi([(44, 182), (44, 168)], 'ol'), alan([(44, 168), (55, 172), (44, 176)], 'gr'), no(20, 186, 5)), g(6, p('M278 116l22 0M290 104l0 24M280 110l0 12', 'uc'), carpi(320, 116), no(262, 116, 6))),
    [('Yan geçiş', 'İçsuya girmeden karasularını keser (m.18/1-a).'), ('İçsuya giriş', 'Limana gitmek de geçiştir (m.18/1-b).'), ('İçsudan çıkış', 'Bu da geçiştir; ama ceza yetkisi daha geniştir (m.27/2).'),
     ('Balık avlayan tekne', 'Zararlı geçiş, ayrıca zarar ispatı gerekmez (m.19/2-i). Kıyı devleti önler (m.25/1).'), ('Denizaltı', 'Su üstünde ve bayrağını göstererek (m.20).'), ('Uçak', 'Zararsız geçiş hakkı yoktur.')],
    P1(6, 'B’nin balıkçı teknesi 4 numaradadır. A’nın avı durdurup tekneyi karasularının dışına çıkarması ölçülüdür.'))

# ---------- d5 b5: İnce Boğaz ----------
ekle('ince-bogaz', 'İnce Boğaz: 18 mil', svg(262, 'A ile B arasında 18 mil genişliğindeki boğaz; A kesiminden dalmış geçen denizaltı',
    kutu(0, 0, 340, 262, 'ad', 8), p('M84 70H256V130H84Z', 'ks'), p('M84 130H256V190H84Z', 'bb2'), p('M0 0H340V34C300 36 280 70 256 70H84C60 70 40 36 0 34Z', 'kr'), p('M0 262H340V226C300 224 280 190 256 190H84C60 190 40 224 0 226Z', 'kr2'),
    t(170, 40, 'A', 'b'), t(170, 232, 'B', 'b'), cizgi([(84, 130), (256, 130)], 'ke'), t(134, 88, 'A’nın karasuyu', 'k'), t(134, 180, 'B’nin karasuyu', 'k'),
    g(1, cizgi([(226, 72), (226, 188)], 'ol'), cizgi([(221, 72), (231, 72)], 'ol'), cizgi([(221, 188), (231, 188)], 'ol'), t(220, 150, '18 mil', 'b', 'e'), no(242, 146, 1)),
    g(2, t(34, 124, 'açık|deniz', 'b'), t(306, 124, 'açık|deniz', 'b'), no(34, 160, 2), no(306, 160, 2)), g(3, ok([(10, 104), (330, 104)], 'yk'), elips(126, 104, 14, 5, 'gm'), kutu(122, 95, 7, 6, 'gm'), no(160, 104, 3)), g(4, cizgi([(78, 74), (78, 186)], 'kd'), no(96, 156, 4))),
    [('Genişlik', '12 + 12 = 24 mil, boğaz 18 mil: ortada açık deniz şeridi kalmaz. Sular karasuyu olarak kalır (m.34).'),
     ('İki ucu açık deniz', 'Uluslararası ulaşımda kullanılıyor, özel andlaşma yok: **transit geçiş** (m.37–38).'),
     ('Denizaltı', 'Olağan biçimde, yani **dalmış** geçer (m.39/1-c). Yüzeye çıkma emri aykırıdır.'),
     ('Bir haftalık kapatma', 'Transit geçiş askıya alınamaz (m.44). Kapatma aykırıdır.')],
    P1(8, 'Zararsız geçiş olsaydı 3 ve 4’ün cevabı değişirdi: denizaltı su üstüne çıkar (m.20), geçiş geçici durdurulabilirdi (m.25/3).'))

def bm(x, y, *ic): return kutu(x, y, 164, 104, 'ad', 8) + ''.join(ic)
ekle('bogaz-tur', 'Boğazın biçimi rejimi belirler', svg(300, 'Dört boğaz biçimi ve uygulanan geçiş rejimi',
    bm(0, 0, kutu(40, 28, 84, 48, 'ks'), p('M0 0H164V14C140 16 132 28 124 28H40C32 28 24 16 0 14Z', 'kr'), p('M0 104H164V90C140 88 132 76 124 76H40C32 76 24 88 0 90Z', 'kr'), ok([(8, 52), (156, 52)], 'yy'), t(22, 44, 'AD', 'b'), t(142, 44, 'AD', 'b')), t(82, 120, 'İki açık deniz/MEB arası:', 'k'), t(82, 134, 'transit geçiş', 'g b'),
    bm(176, 0, kutu(176, 40, 164, 64, 'ks'), kutu(176, 84, 164, 20, 'kr'), t(258, 99, 'anakara', 'k'), ada(258, 40, 44, 12), t(258, 44, 'ada', 'k'), ok([(184, 14), (332, 14)], 'yk'), ok([(184, 68), (332, 68)], 'yl')), t(258, 120, 'Adanın dışında uygun yol:', 'k'), t(258, 134, 'zararsız, kapatılamaz', 'a b'),
    bm(0, 150, kutu(40, 178, 70, 48, 'ks'), kutu(110, 178, 54, 48, 'bb2'), p('M0 150H164V178H40C32 178 24 166 0 164Z', 'kr'), p('M0 254H164V226H40C32 226 24 238 0 240Z', 'kr'), ok([(8, 196), (156, 196)], 'yl'), t(22, 188, 'AD', 'b'), t(112, 216, 'yabancı karasuyu', 'k')), t(82, 270, 'Bir ucu karasuyu (m.45):', 'k'), t(82, 284, 'zararsız, kapatılamaz', 'a b'),
    bm(176, 150, kutu(176, 150, 164, 34, 'ks'), kutu(176, 220, 164, 34, 'ks'), kutu(176, 150, 164, 14, 'kr'), kutu(176, 240, 164, 14, 'kr'), ok([(184, 208), (332, 208)], 'yk'), t(258, 200, 'açık deniz şeridi', 'k')), t(258, 270, 'Ortada açık deniz (m.36):', 'k'), t(258, 284, 'transit geçiş aranmaz', 'b')),
    None, None, 'AD = açık deniz ya da MEB. Özel andlaşması olan boğazda (Türk Boğazları, Montrö) bunların hiçbiri değil, o andlaşma uygulanır (m.35/c).')

# ---------- d5 b6: m.27 ----------
ekle('m27', 'Aynı kavga, dört ihtimal', svg(270, 'Yabancı gemide suç: limanda, uğramadan geçerken, limandan çıkarken ve karasularına girmeden önce',
    kutu(0, 0, 340, 270, 'ad', 8), kutu(0, 66, 340, 132, 'ks'), p('M96 198H186V246H96Z', 'ic'), p('M0 198H96V246H186V198H340V270H0Z', 'kr'), cizgi([(0, 66), (340, 66)], 'sn'), cizgi([(0, 198), (340, 198)], 'es'), t(334, 58, 'açık deniz', 'k', 'e'), t(334, 84, 'karasuları', 'k', 'e'), t(260, 238, 'A devleti', 'b'),
    g(1, gemi(124, 226, 'gy'), t(141, 214, 'liman', 'b'), no(152, 232, 1)), g(2, ok([(12, 112), (322, 112)]), gemi(236, 112, 'gm'), no(262, 98, 2)), g(3, ok([(170, 224), (206, 168), (314, 146)], 'yy'), gemi(206, 168, 'gy', 1, -30), no(186, 158, 3)), g(4, ok([(20, 20), (64, 40), (84, 158), (20, 176)], 'yr'), gemi(42, 30, 'gr', 1, 24), t(52, 16, 'suç burada', 'r b', 's'), no(98, 142, 4))),
    [('Limanda', 'İçsu: A’nın yetkisi **tam**, m.27 uygulanmaz. Küçük iç düzen olaylarına nezaketen karışmayabilir.'),
     ('Uğramadan geçerken', 'Kural müdahale yok. Yalnız dört istisna: sonuç kıyıya uzanır, barış ya da düzen bozulur, kaptan ya da konsolos yardım ister, uyuşturucu (m.27/1).'),
     ('Limandan çıkınca', 'İçsudan çıkan gemide istisna aranmaz; A her önlemi alabilir (m.27/2).'),
     ('Girmeden önce işlenmişse', 'İçsuya uğramadan geçiyorsa yetki yok (m.27/5; çevre ve MEB saklı).')],
    P1('3 ve 4', 'Kavga limanda çıktıysa 1, uğramadan geçerken çıktıysa 2, limandan yeni ayrıldıysa 3 numaradır. Fark suçta değil, geminin yerinde.'))

# ---------- d6 b1: bitişik bölge ----------
ekle('bitisik', 'Önleme mi, cezalandırma mı?', svg(224, 'Bitişik bölgede kıyıya gelen gemide önleme, kıyıdan kaçan gemide cezalandırma',
    kutu(0, 24, 340, 176, 'ad', 8), kutu(0, 24, 50, 176, 'kr'), kutu(50, 24, 100, 176, 'ks'), kutu(150, 24, 100, 176, 'bb'), cizgi([(50, 24), (50, 200)], 'es'), cizgi([(150, 24), (150, 200)], 'sn'), cizgi([(250, 24), (250, 200)], 'ke'),
    t(25, 116, 'A', 'b'), t(100, 42, 'karasuları', 'b'), t(200, 42, 'bitişik bölge', 'b'), t(296, 42, 'açık deniz', 'b'), t(50, 16, '0', 'k'), t(150, 16, '12 mil', 'k'), t(250, 16, '24 mil', 'k'),
    g(1, ok([(330, 86), (158, 86)]), gemi(217, 86, 'gm', 1, 180), no(217, 66, 1), t(200, 106, 'geliyor: önle', 'a b')), g(2, ok([(74, 156), (242, 156)], 'yr'), gemi(196, 156, 'gr'), carpi(68, 156, 5), t(100, 142, 'ihlal burada', 'r'), no(196, 136, 2), t(200, 178, 'kaçıyor:|cezalandır', 'r b'))),
    [('Önleme (m.33/1-a)', 'İhlal henüz olmadı. Durdur, ara, geri çevir; baskın görüşe göre tutuklama yok.'), ('Cezalandırma (m.33/1-b)', 'İhlal ülkede, içsuda ya da karasularında işlendi, gemi kaçıyor. Yakala ve ceza ver.')],
    P1('7-a', '“Mavi Martı” 20. milde, kaçak sigarayla kıyıya ilerliyor: 1 numara. A durdurup denetler; ihlal henüz karasularında işlenmedi.'), 'Yalnız dört konu: gümrük, maliye, göç, sağlık.')

# ---------- d6 b3: kıta sahanlığının dış sınırı ----------
X = lambda m: 36 + m * .8     # 1 mil = .8 birim
dar = 'C66 54 74 58 82 70C96 92 104 112 130 118'; gen = 'L160 218C194 224 214 252 236 268C262 284 290 291 316 292'
ekle('ks-sinir', 'Kıta sahanlığı nereye kadar?', svg(330, 'Üstte dar uzantı: 200 mil; altta geniş uzantı: 350 mil ya da 2500 metre derinlikten 100 mil',
    kutu(0, 0, 340, 144, 'ad', 8), p(f'M0 34H36L40 52{dar}L340 124V144H0Z', 'kr'), p(f'M{X(12)} 52{dar}L{X(200)} 120.6V136H{X(12)}Z', 'yt'), t(6, 16, 'Dar uzantı', 'b', 's'),
    g(1, cizgi([(X(200), 26), (X(200), 136)], 'sn'), t(X(200), 20, 'en az 200 mil', 'a b'), no(228, 66, 1)), t(122, 74, 'uzantı|biter', 'k', 's'), cizgi([(128, 92), (112, 108)], 'ol'),
    kutu(0, 158, 340, 172, 'ad', 8), p(f'M0 192H36L40 208{gen}L340 293V330H0Z', 'kr'), p(f'M{X(12)} 208.5{gen}V320H{X(12)}Z', 'yt'),
    t(6, 174, 'Geniş uzantı', 'b', 's'), cizgi([(X(200), 184), (X(200), 320)], 'ke'), t(X(200), 180, '200', 'k'), g(2, cizgi([(X(350), 184), (X(350), 320)], 'cr2'), t(336, 180, 'en çok 350 mil', 'r b', 'e'), no(X(350), 210, 2)),
    g(3, cizgi([(0, 256), (340, 256)], 'ke'), t(6, 251, '2500 m', 'k', 's'), cizgi([(221, 256), (221, 312)], 'ol'), daire(221, 256, 4, 'pt'), ok([(221, 308), (301, 308)], 'yy'), t(214, 304, '+100 mil', 'g b', 'e'), no(246, 240, 3))),
    [('Her durumda 200 mil', 'Doğal uzantı daha kısa olsa bile (m.76). İlan gerekmez.'), ('Uzantı genişse 350 mil', 'Esas hattan en çok 350 mil'), ('ya da 2500 m + 100 mil', '2500 metre derinlik hattından en çok 100 mil.')], None,
    '1958 ölçütü başkaydı: 200 **metre** derinlik ya da işletilebilirlik. Metre ile mili karıştırma.')

# ---------- d6 b4: adaların etkisi ----------
def ae(y, d, c, b, alt, hal=0):
    egri = f'M0 {y + 66}H124C156 {y + 66} 164 {y + d} 200 {y + d}C236 {y + d} 244 {y + 66} 276 {y + 66}H340'
    return kutu(0, y, 340, 132, 'bb', 8) + kutu(0, y, 340, 22, 'kr') + kutu(0, y + 110, 340, 22, 'kr2') + t(18, y + 15, 'A', 'b') + t(18, y + 125, 'B', 'b') + cizgi([(0, y + 66), (340, y + 66)], 'ke') + (daire(200, y + 92, hal, 'ks') + daire(200, y + 92, hal, 'snd') if hal else '') + p(egri, c) + ada(200, y + 92, 9, 5) + (t(222, y + 92, 'A’nın adası', 'k', 's') if hal else t(200, y + 81, 'A’nın adası', 'k')) + t(176, y + 15, b, 'b') + t(176, y + 125, alt, 'k')
ekle('ada-etki', 'Ters taraftaki ada sınırı ne kadar kaydırır?', svg(424, 'A devletinin B kıyısına yakın adası: tam etki, kısmi etki ve etkisiz',
    ae(0, 103, 'kdc', 'Tam etki', 'B’nin önü kapanır'), ae(146, 75, 'sn', 'Kısmi etki', 'Kerkennah: Tunus–Libya, 1982', 14), ae(292, 66, 'yys', 'Orta hat yerinde, adaya yalnız kuşak', 'Yılan Adası: 12 mil (Romanya–Ukrayna, 2009)', 16)),
    None, None, 'Kesikli çizgi anakaralar arasındaki orta hattır. Yunan tezi Ege’de birinciyi, Türk tezi hakkaniyetle ikinci ve üçüncüyü savunur.')

# ---------- d6 b6: MEB / KS katman ----------
ekle('katman', 'MEB ile kıta sahanlığı: hangi katman?', svg(216, 'Su tabakası MEB, yatak ve toprak altı kıta sahanlığı',
    kutu(0, 40, 40, 160, 'kr'), t(20, 110, 'Kara', 'b'), kutu(40, 52, 160, 80, 'mb'), kutu(200, 52, 140, 80, 'ad'), kutu(40, 132, 240, 68, 'yt'), kutu(280, 132, 60, 68, 'kr'), cizgi([(40, 52), (340, 52)], 'sn'),
    g(1, t(120, 84, 'MEB: su + yatak', 'b'), t(120, 100, 'balık, rüzgâr, akıntı', 'k'), no(120, 116, 1)), t(270, 90, 'açık deniz', 'b'), t(270, 106, '(balık serbest)', 'k'), g(2, t(150, 160, 'Kıta sahanlığı: yatak', 'b'), t(150, 176, 'midye, petrol, maden', 'k'), no(150, 190, 2)), t(310, 170, 'Saha', 'b'),
    olcu(40, 200, 34, '200 mil'), olcu(40, 280, 14, 'en çok 350 mil') if False else olcu(40, 280, 16, 'en çok 350 mil')),
    [('MEB', 'Su tabakası, yatak, toprak altı. **İlanla** doğar, en çok 200 mil. Yataktaki haklar kıta sahanlığı kurallarına göre kullanılır (m.56/3).'), ('Kıta sahanlığı', 'Yalnız yatak ve toprak altı. **Kendiliğinden** vardır, 200 mili aşabilir.')],
    None, 'Ölçekli değildir. Ölçü esas hattandır; iki alan da karasularının bittiği yerden başlar.')

# ---------- d6 b7: Mavi Martı ----------
ekle('mavi-marti', 'Mavi Martı 20. milde: ne yapıyor?', svg(274, '20 mil açıktaki teknenin üç ihtimali: kaçakçılık, midye, balık',
    p('M0 58H34L42 84V210H0Z', 'kr'), alan([(42, 84), (150, 84), (150, 214), (42, 208)], 'ks'), alan([(150, 84), (262, 84), (262, 220), (150, 214)], 'bb'), alan([(262, 84), (340, 84), (340, 224), (262, 220)], 'ad'), alan([(0, 208), (42, 208), (150, 214), (150, 274), (0, 274)], 'kr'), alan([(150, 214), (340, 224), (340, 274), (150, 274)], 'yt'),
    cizgi([(42, 36), (42, 208)], 'es'), cizgi([(150, 36), (150, 214)], 'sn'), cizgi([(262, 36), (262, 220)], 'ke'), t(42, 30, '0', 'k'), t(150, 30, '12', 'k'), t(262, 30, '24 mil', 'k'), t(225, 30, '20', 'r b'), cizgi([(225, 36), (225, 62)], 'cr2'), t(96, 104, 'karasuları', 'k'), t(20, 50, 'A', 'b'), t(302, 104, 'açık deniz', 'k'), t(216, 122, 'bitişik bölge', 'k'),
    p('M205 74H245L238 88H212Z', 'gm'), cizgi([(225, 74), (225, 62)], 'ol'),
    g(1, ok([(204, 78), (160, 78)], 'yr'), t(180, 66, 'sigara', 'r b'), no(166, 100, 1, 'na')), g(3, p('M196 150c10-10 26-10 34 0c-8 10-24 10-34 0zM230 150l9-7v14z', 'bl'), t(214, 178, 'balık', 'b'), no(178, 150, 3, 'nb')), g(2, *[p(f'M{x} {y}a7 6 0 0 1 14 0z', 'my') for x, y in ((196, 218), (214, 219), (232, 220))], t(250, 246, 'midye: kıta sahanlığı', 'b'), no(168, 242, 2, 'na'))),
    [('a) Kaçak sigara, kıyıya ilerliyor', 'Gümrük konusu, 12–24 mil arası: bitişik bölge denetimi. **Müdahale uygun** (m.33).'),
     ('b) Tabandan midye', 'Yerleşik tür: kıta sahanlığı. İlan gerekmez. **Müdahale uygun** (m.77/4).'),
     ('c) Balık', 'Su tabakası. A, MEB ilan etmedi: açık deniz. **Müdahale aykırı** (m.87, 92). MEB olsaydı uygundu (m.56, 73).')],
    P1(7, 'Aynı nokta, üç cevap. Sırayla yaz: mesafe, bölge, konu.'))

# ---------- d2 b1: Pratik 1'in haritası (12 mil = 40 birim) ----------
nk = [(40, 118), (52, 96), (62, 124), (78, 94), (92, 126), (110, 94), (124, 122), (142, 94), (156, 124), (174, 96), (190, 118), (206, 104)]
nu = [(34, 90), (56, 74), (86, 68), (120, 66), (152, 68), (184, 76), (212, 100)]
Ak = nk + [(214, 128), (208, 134), (208, 150), (216, 156), (216, 186), (200, 192), (200, 206), (218, 212), (220, 250), (232, 268), (150, 268), (112, 262), (70, 266), (44, 250), (36, 200), (42, 160)]
cev = nu + [(214, 128), (216, 156), (216, 212), (220, 250), (232, 268), (150, 268), (112, 262), (70, 266), (44, 250), (36, 200), (42, 160), (36, 120)]
adl = ((48, 338), (94, 366), (46, 394))
ekle('p1-harita', 'Pratik 1’in haritası: sekiz soru, tek deniz', svg(440, 'Okul Pratiği 1 olayının temsili haritası',
    kutu(0, 0, 340, 440, 'ad', 8), alan(cev, 's24'), *[daire(x, y, 80, 'bb') for x, y in adl], alan(cev, 's12k'), *[daire(x, y, 41, 'snd') for x, y in adl], alan(cev, 's12'), *[daire(x, y, 40, 'ks') for x, y in adl],
    kutu(256, 240, 84, 60, 'ks'), kutu(150, 300, 190, 30, 'bb2'), kutu(196, 100, 19, 160, 'ic'), g(1, alan(nu + list(reversed(nk)), 'ic')), alan(Ak, 'kr'), kutu(150, 330, 190, 110, 'kr2'),
    *[ada(x, y + 4, 7, 4) for x, y in nu[1:-1]], *[ada(x, y, 13, 8) for x, y in adl], t(120, 200, 'A devleti', 'b'), t(262, 392, 'B devleti', 'b'),
    cizgi([(212, 100), (214, 128), (214, 156), (216, 186), (216, 212), (220, 250), (232, 268)], 'es'), t(250, 262, '12 mil', 'a b', 's'), t(296, 236, '24 mil', 'k', 's'),
    g(1, cizgi(nu, 'es'), no(120, 46, 1), gemi(104, 82, 'gr', .7)), g(2, cizgi([(34, 334), (48, 327), (106, 356), (110, 368), (52, 404), (32, 398), (34, 334)], 'kd'), no(128, 392, 2),
      kutu(258, 6, 76, 52, 'ad', 6), alan([(270, 18), (296, 11), (324, 18), (326, 38), (296, 50), (270, 42)], 'ic'), cizgi([(270, 18), (296, 11), (324, 18), (326, 38), (296, 50), (270, 42), (270, 18)], 'es'), *[ada(x, y, 6, 4) for x, y in ((275, 20), (296, 15), (320, 21), (321, 37), (296, 46), (275, 39))], t(297, 35, 'C', 'b')),
    g(3, gemi(200, 142, 'gm', .8), no(182, 142, 3)), g(4, ok([(238, 112), (240, 176)]), no(238, 98, 4)), g(5, gemi(208, 199, 'gy', .7, 180), no(184, 199, 5)), g(6, gemi(238, 206, 'gr', .8), no(238, 226, 6)), g(7, gemi(283, 158, 'gm', .9, 180), no(283, 138, 7)),
    g(8, ok([(152, 285), (334, 285)], 'yk'), elips(196, 285, 11, 4, 'gm'), cizgi([(320, 270), (320, 328)], 'ol'), t(314, 320, '18 mil', 'k', 'e'), t(222, 320, 'İnce Boğaz', 'b'), no(170, 315, 8))),
    [('Düz esas hat', 'Uygun (m.7). İçerisi yeni içsu: B geçer ama avlanamaz (m.8/2, 19/2-i).'), ('Takımada hattı', 'A çizemez, anakarası var; C çizebilir (m.46–47).'), ('Limanda kavga', 'İçsu: A’nın ceza yetkisi tam.'), ('Geçerken kavga', 'm.27/1: dört istisna yoksa müdahale yok. Limandan çıktıysa yetki geniş (m.27/2).'),
     ('Fırtınada koya sığınma', 'Para cezası aykırı: mücbir sebep (m.18/2), örf ve adet.'), ('Balıkçı teknesi', 'Zararlı geçiş; önlem uygun (m.19/2-i, 25/1).'), ('Mavi Martı, 20. mil', 'Sigara: uygun. Midye: uygun. Balık: aykırı.'), ('İnce Boğaz', 'Transit geçiş: dalmış geçilir, kapatılamaz (m.38, 39, 44).')],
    {'ad': 'Okul Pratiği 1 · bütün sorular', 'x': 'Önce geminin yerini parmağınla bul, sonra cevabı söyle; açıklamaya en son bak.', 'p': 'deniz-h1'}, 'Harita temsilidir; olayda verilmeyen yerler (doğu kıyısı gibi) kolay görülsün diye seçildi.')

# ---------- d7: Boğazlar ----------
def bog(*ic):
    return (kutu(0, 0, 340, 300, 'kr', 8), p('M168 0H340V150C300 150 288 128 270 126C244 124 240 112 214 112C188 112 176 96 168 70Z', 'ks'), p('M0 160C40 158 70 176 84 200L78 232C72 256 88 276 78 300H0Z', 'ks'),
        p('M126 168C154 146 194 146 210 160C224 172 214 196 186 202C158 208 122 206 118 192C116 184 120 174 126 168Z', 'ic'), alan([(200, 160), (214, 104), (240, 104), (218, 168)], 'ic'), alan([(128, 178), (81, 197), (77, 230), (134, 204)], 'ic'), t(280, 26, 'Karadeniz', 'b')) + ic
ekle('bogazlar', 'Montrö nereyi kapsar?', svg(300, 'Çanakkale Boğazı, Marmara Denizi ve İstanbul Boğazı tek bütün', *bog(t(24, 250, 'Ege', 'b'), t(168, 190, 'Marmara', 'b'),
    g(1, cizgi([(82, 197), (78, 230)], 'es'), no(96, 168, 1), t(92, 152, 'Çanakkale', 'b'), t(112, 236, '36 mil', 'k')), g(2, no(168, 168, 2)), g(3, cizgi([(213, 106), (241, 106)], 'es'), no(244, 172, 3), t(258, 176, 'İstanbul', 'b', 's'), t(258, 190, '17 mil', 'k', 's')))),
    [('Çanakkale', 'Giriş çizgisi Kumkale–Mehmetçik burunları.'), ('Marmara', 'Kuran’a göre Türk iç denizi; Montrö geçişi burada da güvenceye alır.'), ('İstanbul', 'Çıkış çizgisi Fil–Garipçe burunları.')],
    None, 'Üçü birlikte “Boğazlar”dır; çizgilerin içi Türk içsuyudur. Harita temsilidir.')
ekle('p2-harita', 'Pratik 2’nin haritası: kim geçer?', svg(300, 'Beş gemi: Bereket, Rus ticaret gemisi, Rus fırkateyni, Rus muhribi, Ukrayna mayın avlama gemileri', *bog(t(16, 286, 'Ege', 'b'), t(176, 224, 'Marmara', 'b'),
    daire(210, 20, 4, 'pt'), t(204, 24, 'Odessa', 'k', 'e'), daire(296, 74, 4, 'pt'), t(300, 64, 'Sivastopol', 'k'),
    g(1, ok([(211, 26), (221, 102), (208, 164), (168, 174), (130, 186), (36, 212)], 'yy'), gemi(215, 58, 'gy', .9, 83), no(192, 58, 1)), g(2, ok([(268, 66), (229, 106), (213, 168), (170, 184), (132, 192), (36, 230)], 'yy'), gemi(253, 81, 'gy', .9, 134), no(254, 58, 2)),
    g(3, ok([(24, 252), (130, 200), (186, 194), (216, 172), (236, 108), (288, 78)], 'yk'), gemi(52, 238, 'gm', .9, -26), no(16, 252, 3)),
    g(4, ok([(30, 278), (62, 264)], 'yr'), carpi(72, 258), no(50, 290, 4)), g(5, ok([(26, 182), (54, 190)], 'yr'), carpi(64, 193), no(14, 180, 5)))),
    [('“Bereket” (Panama, ticaret)', '**Geçer.** Türkiye tarafsız: m.4, m.2. Rusya’nın durdurma ve arama isteği reddedilir (m.19/5).'), ('Rus ticaret gemisi, gece', '**Geçer.** Yasak savaş gemileri içindir; gündüz şartı da yok (m.4).'), ('Rus fırkateyni (Sivastopol)', '**Geçer.** Ayrı düştüğü bağlama limanına dönüyor (m.19/4).'),
     ('Rus muhribi (Baltık)', '**Geçemez.** Dönüş değil, takviye (m.19/2).'), ('Ukrayna mayın avlama gemileri', '**Geçemez.** Savaş gemisidir, savaşan devletin bayrağını taşır, filoya yeni katılıyor (m.19/2).')],
    P2('2 ve 3', 'Yeşil ve mavi yollar geçer, kırmızılar Çanakkale’de durur. Yakın savaş tehlikesinde ve savaşta tablo değişir (Soru 4).'), 'Harita temsilidir; Türkiye’nin tarafsız olduğu durumu gösterir.')
def ciz(): return C
