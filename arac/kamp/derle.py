#!/usr/bin/env python3
"""Vize Kampı: arac/kamp/<ders>/*.json doğrular ve paket/kamp-<ders>.json + paket/kamp.json yazar.
Kullanım: python3 arac/kamp/derle.py [--kuru] [ders ...]   (--kuru: yalnız doğrula)
Kurallar: arac/kamp/KAMP.md. Hata varsa o dersin paketi yazılmaz, çıkış kodu 1."""
import hizli, json, sys, os, re, glob, collections
import xml.etree.ElementTree as ET
KOK = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
BURA = os.path.join(KOK, 'arac', 'kamp')
SINAV = [('medeni', '2027-01-04T09:00', 38), ('maliye', '2027-01-04T13:00', 26), ('borclar', '2027-01-05T11:00', 36), ('umumi', '2027-01-06T18:30', 50),
         ('idare', '2027-01-08T09:00', 18), ('roma', '2027-01-08T15:00', 21), ('ceza', '2027-01-11T17:00', 23), ('genel-kamu', '2027-01-12T17:00', 13),
         ('anayasa', '2027-01-13T13:00', 25), ('deniz', '2027-01-13T15:00', 17), ('hukuk-felsefesi', '2027-01-15T09:00', 27), ('thl', '2027-01-15T15:00', 34)]
AD = {'medeni': 'Medeni Hukuk', 'maliye': 'Maliye', 'borclar': 'Borçlar Hukuku Genel Hükümler', 'umumi': 'Devletler Umumi Hukuku', 'idare': 'İdare Hukuku', 'roma': 'Roma Hukuku',
      'ceza': 'Ceza Hukuku Genel Hükümler', 'genel-kamu': 'Genel Kamu Hukuku', 'anayasa': 'Anayasa Hukuku', 'deniz': 'Deniz Hukuku', 'hukuk-felsefesi': 'Hukuk Felsefesi ve Sosyolojisi', 'thl': 'Türk Hukuk Tarihi'}
FIG = {}
def figler(p):
    if p not in FIG:
        f = os.path.join(KOK, 'paket', p + '.fig.json')
        FIG[p] = set(json.load(open(f, encoding='utf-8'))) if os.path.exists(f) else None
    return FIG[p]

class D:
    def __init__(s, ders): s.ders, s.h, s.u = ders, [], []
    def hata(s, y, m): s.h.append(f'{y}: {m}')
    def uyari(s, y, m): s.u.append(f'{y}: {m}')
    def dolu(s, y, o, *al):
        for a in al:
            if not isinstance(o, dict) or o.get(a) in (None, '', []): s.hata(y, f'"{a}" boş/eksik')
    def metin(s, y, v):
        """Bütün metinlerde: ** dengesi, HTML yok, [[ ]] yalnız dene yanlışlarında"""
        if isinstance(v, str):
            if v.count('**') % 2: s.hata(y, f'** dengesiz: {v[:60]}')
            if re.search(r'</?[a-zA-Z][^>]*>', v): s.hata(y, f'HTML var: {v[:60]}')
            if '\ufffd' in v or 'ﬁ' in v or 'ﬂ' in v: s.hata(y, f'bozuk karakter: {v[:60]}')
        elif isinstance(v, list): [s.metin(y, x) for x in v]
        elif isinstance(v, dict): [s.metin(y, x) for k, x in v.items() if k != 'svg']   # svg'yi sema() denetler

def sema(d, y, m):
    t = m.get('tip'); d.dolu(y, m, 'tip', 'ad')
    A = {'akis': ('adim', 3, 7, ['b']), 'agac': ('dal', 2, 5, ['b']), 'zaman': ('nokta', 3, 8, ['z', 'b']), 'karar': ('adim', 2, 6, ['s', 'e', 'h']), 'harita': ('kol', 3, 6, ['b']), 'olcek': ('sat', 2, 8, ['b', 'n'])}
    if t in A:
        al, mn, mx, zor = A[t]; L = m.get(al) or []
        if not mn <= len(L) <= mx: d.hata(y, f'şema {t}: {al} {len(L)} öğe ({mn}–{mx})')
        for i, o in enumerate(L):
            for z in zor:
                if o.get(z) in (None, ''): d.hata(y, f'şema {t}.{al}[{i}].{z} boş')
        if t == 'agac': d.dolu(y, m, 'kok')
        if t == 'harita': d.dolu(y, m, 'merkez')
    elif t == 'kars':
        d.dolu(y, m, 'sol', 'sag')
        S = m.get('sat') or []
        if not 2 <= len(S) <= 8 or any(len(r) != 3 for r in S): d.hata(y, 'şema kars: 3–7 satır, her satır [ölçüt, sol, sağ]')
    elif t == 'cizim':                                       # satır içi SVG; bkz. arac/kamp/cizim
        d.dolu(y, m, 'cz', 'svg'); s = m.get('svg') or ''; n = len(m.get('adim') or [])
        if not re.match(r'<svg viewBox="0 0 340 \d+" role="img" aria-label="[^"]+">', s) or not s.endswith('</svg>'): d.hata(y, 'cizim: svg başlığı')
        try: ET.fromstring(s)
        except ET.ParseError as e: d.hata(y, f'cizim: svg bozuk ({e})')
        if re.search(r'<(script|foreignObject|image|style|a|use)\b|\son\w+=|href|url\(', s): d.hata(y, 'cizim: izinsiz öğe')
        k = {int(x) for z in re.findall(r'data-k="([^"]+)"', s) for x in z.split()}
        if k != set(range(1, n + 1)): d.hata(y, f'cizim: data-k {sorted(k)} ile {n} adım uyuşmuyor')
        for a in m.get('adim') or []: d.dolu(y, a, 'b', 'x')
        if m.get('pratik'):
            d.dolu(y, m['pratik'], 'p', 'ad', 'x')
            if not os.path.exists(os.path.join(KOK, 'paket', f"{m['pratik'].get('p')}.json")): d.hata(y, 'cizim: pratik paketi yok')
    else: d.hata(y, f'bilinmeyen şema tipi {t}')

def durak(d, o, konular, sayac):
    y0 = o.get('id', '?'); d.dolu(y0, o, 'id', 'no', 'ad', 'alt', 'dk', 'agirlik', *([] if o.get('sira') else ['konular']), 'isinma', 'tekrar', 'hap', 'dene', 'kartlar'); d.metin(y0, o)
    ids = set()
    def kim(y, i):
        if not i or i in ids: d.hata(y, f'id tekrar/eksik: {i}')
        ids.add(i)
    for k in o.get('konular') or []: konular[k] += 1
    bl = {b.get('id') for b in o.get('tekrar') or []}
    ns = 1
    # ısınma
    I = o.get('isinma') or {}; d.dolu(y0 + '.isinma', I, 'kanca', 'resim', 'sorular'); d.dolu(y0 + '.kanca', I.get('kanca') or {}, 'b', 'x', 'c')
    if I.get('resim'): sema(d, y0 + '.resim', I['resim'])
    S = I.get('sorular') or []
    if not (3 if o.get('az') else 5 if o.get('ek') else 6 if o.get('sade') else 8) <= len(S) <= 11: d.hata(y0 + '.isinma', f'{len(S)} soru (8–10)')
    if len({q.get('t') for q in S}) < 4 and not o.get('az'): d.hata(y0 + '.isinma', 'en az 4 farklı soru türü')
    for q in S:
        y = f"{y0}.{q.get('id')}"; kim(y, q.get('id')); t = q.get('t'); d.dolu(y, q, 's', 'x', 'b')
        if q.get('b') not in bl: d.hata(y, f"b={q.get('b')} bölümü yok")
        if t == 'dy':
            if not isinstance(q.get('d'), bool): d.hata(y, 'd true/false değil')
        elif t in ('sec', 'fazla'):
            if len(q.get('o') or []) not in (3, 4) or len(set(q['o'])) != len(q['o']): d.hata(y, 'o: 3–4 farklı seçenek')
            if not isinstance(q.get('a'), int) or not 0 <= q['a'] < len(q.get('o') or []): d.hata(y, 'a geçersiz')
        elif t == 'esle':
            c = q.get('c') or []
            if not 3 <= len(c) <= 5 or any(len(p) != 2 for p in c) or len({p[1] for p in c}) != len(c): d.hata(y, 'esle: 3–5 çift, sağlar farklı')
        elif t == 'sira':
            if not 3 <= len(q.get('o') or []) <= 6: d.hata(y, 'sira: 3–5 adım')
        elif t == 'bosluk':
            if '____' not in q.get('s', ''): d.hata(y, 'bosluk: ____ yok')
            if q.get('a') not in (q.get('o') or []): d.hata(y, 'bosluk: cevap seçeneklerde yok')
        else: d.hata(y, f'bilinmeyen soru türü {t}')
    # tekrar
    kap = collections.Counter(); nfig = 0
    for b in o.get('tekrar') or []:
        y = f"{y0}.{b.get('id')}"; kim(y, b.get('id')); d.dolu(y, b, 'ad', 'k', 'et', 'onem', 'oz', 'blocks', 'yokla')
        for k in b.get('k') or []: kap[k] += 1
        if b.get('et') not in ('not', 'tamamlama'): d.hata(y, 'et not|tamamlama')
        if b.get('onem') not in (1, 2, 3): d.hata(y, 'onem 1–3')
        d.dolu(y, b.get('yokla') or {}, 'q', 'c')
        for a in ('kanun', 'karistirma', 'kanca', 'sinav'):
            if a not in b: d.hata(y, f'"{a}" alanı yok (boş da olsa yaz)')
        for m in b.get('kanun') or []: d.dolu(y + '.kanun', m, 'm', 'b', 'x')
        kal = 0
        for i, x in enumerate(b.get('blocks') or []):
            t = x.get('t'); yy = f'{y}.blocks[{i}]'; kal += json.dumps(x, ensure_ascii=False).count('**') // 2
            if t in ('p', 'ornek'): d.dolu(yy, x, 'x')
            elif t in ('ul', 'ol'): d.dolu(yy, x, 'items')
            elif t == 'tablo':
                n = len(x.get('bas') or [])
                if not 2 <= n <= 4 or any(len(r) != n for r in x.get('sat') or [[]]): d.hata(yy, 'tablo sütun sayısı')
            elif t == 'sema': sema(d, yy, x); ns += 1
            elif t == 'fig':
                nfig += 1; F = figler(x.get('p', ''))
                if not F or x.get('id') not in F: d.hata(yy, f"fig yok: {x.get('p')}/{x.get('id')}")
            else: d.hata(yy, f'bilinmeyen blok {t}')
        for i, x in enumerate(b.get('ayrinti') or []):   # isteğe bağlı: açılır ayrıntı
            t = x.get('t'); yy = f'{y}.ayrinti[{i}]'
            if t in ('p', 'ornek'): d.dolu(yy, x, 'x')
            elif t in ('ul', 'ol'): d.dolu(yy, x, 'items')
            elif t == 'tablo':
                n = len(x.get('bas') or [])
                if not 2 <= n <= 4 or any(len(r) != n for r in x.get('sat') or [[]]): d.hata(yy, 'tablo sütun sayısı')
            elif t == 'sema': sema(d, yy, x)
            else: d.hata(yy, f'ayrıntıda olmayan blok {t}')
        for x in b.get('notlar') or []:   # ayrıntılı notun bağlantısı
            d.dolu(y + '.notlar', x, 'p', 'ad')
            if not os.path.exists(os.path.join(KOK, 'paket', f"{x.get('p')}.json")): d.hata(y, f"notlar: paket yok {x.get('p')}")
        if kal < 3: d.uyari(y, f'yalnız {kal} kalın kavram (perde için 5–14)')
    for k in o.get('konular') or []:
        if not kap[k]: d.hata(y0, f'konu {k} hiçbir tekrar bölümünde yok')
    if ns < (0 if o.get('az') else 3): d.hata(y0, f'{ns} şema (en az 3)')
    if not (1 if o.get('az') else 3) <= len(o.get('tekrar') or []) <= 9: d.hata(y0, f"{len(o.get('tekrar') or [])} tekrar bölümü (4–8)")
    # hap
    TUR = ('okul', 'cikmis', 'cikabilir', 'kitap', 'not', 'ek')
    H = o.get('hap') or []
    if not (1 if o.get('az') else 3) <= len(H) <= 26: d.hata(y0, f'{len(H)} hap (3–26)')
    for h in H:
        y = f"{y0}.{h.get('id')}"; kim(y, h.get('id')); d.dolu(y, h, 'tur', 'kaynak', 'b', 'baslik', 'sorular')
        if h.get('tur') not in TUR: d.hata(y, 'tur')
        if h.get('b') not in bl: d.hata(y, 'b bölümü yok')
        if h.get('cz') and h['cz'] not in sayac['cz']: d.hata(y, f"cz: çizim yok {h['cz']}")
        for s in h.get('sorular') or []:
            d.dolu(y, s, 's')
            if s.get('cevap'): continue
            d.dolu(y, s, 'kural', 'uygula', 'sonuc')
    # dene
    T = o.get('dene') or []
    if not (1 if o.get('az') else 5) <= len(T) <= 24: d.hata(y0, f'{len(T)} dene (5–24)')
    for t in T:
        y = f"{y0}.{t.get('id')}"; kim(y, t.get('id')); d.dolu(y, t, 'kaynak', 'b', 'zor', 's', 'c')
        if t.get('b') not in bl: d.hata(y, 'b bölümü yok')
        C = t.get('c') or []; tip = t.get('tip')
        if tip:                                          # hata · degis · test
            dg = sum(c.get('d') is True for c in C)
            for c in C: d.dolu(y, c, 'x')
            if '[[' in json.dumps(t, ensure_ascii=False): d.hata(y, f'{tip} türünde [[ ]] olmaz')
            if tip == 'hata':
                if not 3 <= len(C) <= 6 or dg != 1: d.hata(y, 'hata: 3–6 cümle, tam 1 yanlış')
                if not all(c.get('n') for c in C if c.get('d')): d.hata(y, 'hata: doğrusu yazılmamış')
            elif tip == 'degis':
                if not 3 <= len(C) <= 4 or dg in (0, len(C)): d.hata(y, 'degis: 3–4 değişiklik, en az biri değişir biri değişmez')
                if not all(c.get('n') for c in C): d.hata(y, 'degis: neden eksik')
            elif tip == 'test':
                if not 4 <= len(C) <= 5 or dg != 1: d.hata(y, 'test: 4–5 şık, tam 1 doğru')
                if not t.get('on') and not all(c.get('n') for c in C): d.hata(y, 'test: her şıkta neden')
            else: d.hata(y, f'bilinmeyen dene türü {tip}')
            continue
        if len(C) != 3 or sum(c.get('d') is True for c in C) != 1: d.hata(y, 'tam 3 cevap, tam 1 doğru'); continue
        L = [len(c.get('x', '').replace('[[', '').replace(']]', '')) for c in C]
        for c in C:
            d.dolu(y, c, 'x', 'n'); br = c['x'].count('[['), c['x'].count(']]')
            if c['d'] and br != (0, 0): d.hata(y, 'doğru cevapta [[ ]] var')
            if not c['d'] and (br[0] != br[1] or not br[0]): d.hata(y, 'yanlış cevapta [[hatalı kısım]] yok/dengesiz')
        if min(L) < 70: d.uyari(y, f'cevap kısa ({min(L)} karakter)')
        if max(L) > 1.6 * min(L): d.hata(y, f'cevap uzunlukları dengesiz {L}')
        g = [i for i, c in enumerate(C) if c['d']][0]; sayac['top'] += 1; sayac['uzun'] += L[g] == max(L)
    # kart
    K = o.get('kartlar') or []
    if not (1 if o.get('az') else 8 if o.get('ek') or o.get('id') == 'd1' and d.ders == 'ornek' else 15) <= len(K) <= 40: d.hata(y0, f'{len(K)} kart (15–40)')
    semalar = {f"{b['id']}.{i}": x for b in o.get('tekrar') or [] for i, x in enumerate([z for z in b['blocks'] + (b.get('ayrinti') or []) if z['t'] == 'sema'])}; semalar['resim'] = I.get('resim')
    for k in K:
        y = f"{y0}.{k.get('id')}"; kim(y, k.get('id')); isk = k.get('tur') == 'iskelet'; d.dolu(y, k, 'tur', 'b', 'on', *([] if isk else ['kaynak', 'arka']))
        if k.get('id') in (o.get('kartEski') or '').split(): d.hata(y, 'eski kartın kimliği yeniden kullanılmış')
        if k.get('semaR'):                                  # şema başka yerde duruyor: "resim", "b3.0" ya da "p:p5_03" (çıkmış kartının ilk şeması)
            m = d.cik.get(k['semaR'][2:]) if k['semaR'].startswith('p:') else semalar.get(k['semaR'])
            if m: k['sema'] = m
            else: d.hata(y, f"şema yok: {k['semaR']}")
            del k['semaR']
        if k.get('sema'): sema(d, y, k['sema'])
        elif isk: d.hata(y, 'iskelet kartında şema yok')
        if not isk and not o.get('ek') and len(k.get('arka') or []) > 4: d.hata(y, 'arka 4 satırdan uzun')
        if k.get('tur') not in TUR and not isk: d.hata(y, 'tur')
        if k.get('b') not in bl: d.hata(y, 'b bölümü yok')
        if not isinstance(k.get('arka'), list): d.hata(y, 'arka liste değil')
    return {'id': o.get('id'), 'no': o.get('no'), 'ad': o.get('ad'), 'alt': o.get('alt'), 'dk': o.get('dk'), 'agirlik': o.get('agirlik'), **({'ek': o['ek']} if o.get('ek') else {}),
            'n': {'w': len(S), 'b': len(o.get('tekrar') or []), 'h': len(H), 't': len(T), 'k': len(K)}}

def sadeBirlestir(d, DR, Z):
    """sade.json (isteğe bağlı): dersin kısa yolu. Her durağa sade.sayfa (kısa konu anlatımı), sade.kart (ana deste), sade.isinma/hap/dene (kısa listeler), dk gelir; eski anlatım ve kartlar "daha fazlası"nda kalır."""
    d.metin('sade', Z); dz = Z.get('duraklar') or {}; asil = [o for o in DR if not o.get('ek')]
    if sorted(x for k in Z.get('kisim') or [] for x in k['d']) != sorted(o['id'] for o in asil): d.hata('sade', 'kisim her durağı bir kez içermeli')
    for o in asil:
        z = dz.get(o['id']); y = 'sade ' + o['id']
        if not z: d.hata(y, 'durak yok'); continue
        d.dolu(y, z, 'dk', 'kart', 'sayfa'); var = {k['id'] for k in o['kartlar']}; bl = {b['id'] for b in o['tekrar']}; L = z['kart'].split(); gb = []
        if len(set(L)) != len(L) or [k for k in L if k not in var]: d.hata(y, f'kart listesi: {[k for k in L if k not in var]}')
        for s in z['sayfa']:
            ys = f"{y}.{s.get('id')}"; d.dolu(ys, s, 'id', 'ad', 'oz', 'neden', 'blocks', 'b'); gb += s['b'].split()
            for i, x in enumerate([x for L2 in [s['blocks']] + [m['blocks'] for m in s.get('madde') or []] for x in L2]):
                t = x.get('t'); yy = f'{ys}.blok[{i}]'
                if t in ('p', 'h'): d.dolu(yy, x, 'x')
                elif t in ('ul', 'ol'): d.dolu(yy, x, 'items')
                elif t == 'tablo':
                    n = len(x.get('bas') or [])
                    if not 2 <= n <= 4 or any(len(r) != n for r in x.get('sat') or [[]]): d.hata(yy, 'tablo sütun sayısı')
                elif t == 'sema': sema(d, yy, x)
                else: d.hata(yy, f'sadede olmayan blok {t}')
            for n in s.get('tez') or []:
                if n not in {t['no'] for t in Z.get('tez') or []}: d.hata(ys, f'tez yok: {n}')
        if sorted(gb) != sorted(bl): d.hata(y, f'bölüm eşlemesi: {sorted(set(gb) ^ bl)}')
        for a, V in (('isinma', o['isinma']['sorular']), ('hap', o['hap']), ('dene', o['dene'])):   # kısa ısınma, hap ve dene: var olanlardan seçme
            L = (z.get(a) or '').split(); eks = [i for i in L if i not in {x['id'] for x in V}]
            if not 3 <= len(L) <= 5 or len(set(L)) != len(L) or eks: d.hata(y, f'{a} listesi (3–5 kimlik): {eks or len(L)}')
        o['dk'] = z['dk']; o['sade'] = {k: z[k] for k in ('kart', 'isinma', 'hap', 'dene', 'sayfa', 'resim') if z.get(k)}

KOKLER = set('ve ile bir bu için mi mı mu mü ne da de ki olan olarak göre en çok hangi nedir neden kim ise veya ya değil var yok her o'.split())
def kok(s): return {w[:6] for w in re.findall(r'[a-zçğıöşüâî0-9]+', re.sub(r'\*|\[\[|\]\]', '', s or '').replace('İ', 'i').lower()) if len(w) > 2 and w not in KOKLER}
def metinler(x):
    if isinstance(x, str): return x + ' '
    if isinstance(x, dict): return ''.join(metinler(v) for k, v in x.items() if k not in ('id', 'b', 'kaynak', 'dk', 'tur', 't', 'm', 'tip', 'kartEski'))
    return ''.join(map(metinler, x)) if isinstance(x, list) else ''
def tekrarIsaret(DR, CK):
    """Adımlar birbirini yinelemesin: dene'de hap'ın aynısı (hy), kartta hap ya da dene'nin aynısı (tk), hap'ın tam puanlık kartı (ck)"""
    ben = lambda a, b: len(a & b) / max(1, len(a)); kay = lambda x: re.sub(r'\s*\(.*?\)', '', x.get('kaynak') or '') if x.get('tur') in ('okul', 'cikmis', 'kitap') else ''
    for o in DR:
        H = [(kok(metinler(h)), kok(h.get('olay')), h) for h in o['hap']]; D = [(kok(metinler(t)), t) for t in o['dene']]
        for t in o['dene']:
            if t.get('tip'): continue
            ol = kok(t.get('olay')); oz = kok(t['s'] + ' ' + ' '.join(c['x'] for c in t['c'] if c['d']))
            if (len(ol) > 5 and any(ben(ol, h) >= .5 for _, h, _ in H)) or any(ben(oz, h) >= .6 for h, _, _ in H): t['hy'] = 1
        for k in o['kartlar']:
            if k.get('tur') == 'iskelet': continue
            m = kok(metinler({a: k[a] for a in ('on', 'arka')}))
            if any(ben(m, x) >= .6 for x, *_ in H + D) or any(kay(k) and kay(k) == kay(h) and ben(m, x) >= .4 for x, _, h in H): k['tk'] = 1
        for _, ol, h in H:
            L = [(ben(ol, kok(c.get('olay'))), c['id']) for c in (CK or {}).get('kartlar') or [] if c['dk'].split('/')[0] == o['id'] and c.get('olay') and not c.get('as')] if len(ol) > 5 else []
            if L and max(L)[0] >= .55: h['ck'] = max(L)[1]

def ders(d, yaz, kesin):
    kls = os.path.join(BURA, d.ders)
    try:
        gf = os.path.join(kls, 'genel.json'); yarim = not kesin and not os.path.exists(gf)
        G = {} if yarim else json.load(open(gf, encoding='utf-8'))
        DR = [json.load(open(f, encoding='utf-8')) for f in sorted(glob.glob(os.path.join(kls, 'd*.json')), key=lambda f: int(re.findall(r'd(\d+)', os.path.basename(f))[0]))]
        cf = os.path.join(kls, 'cikmis.json'); d.cik = {x['id']: next((z for z in x['gor'] if z.get('t') == 'sema'), None) for x in json.load(open(cf, encoding='utf-8'))['kartlar'] if x.get('gor')} if os.path.exists(cf) else {}
        DR.sort(key=lambda o: o.get('sira') or int(str(o.get('id', 'd0'))[1:]))   # sira: sonradan araya giren durak (ör. 5.1); id değişmez
    except Exception as e: d.hata('dosya', str(e)); print(f'{d.ders}: DOSYA HATASI {e}'); return None
    sf = os.path.join(kls, 'sade.json'); SD = json.load(open(sf, encoding='utf-8')) if os.path.exists(sf) else None
    if SD: sadeBirlestir(d, DR, SD)
    if yarim: d.uyari('genel', 'genel.json henüz yok (yarım ders, yalnız duraklar denetlendi)')
    if not yarim: d.dolu('genel', G, 'ders', 'ad', 'kisa', 'strateji', 'sabah', 'deneme'); d.metin('genel', G)
    sb = G.get('sabah') or {}
    if not yarim: d.dolu('genel.sabah', sb, 'sayilar', 'maddeler', 'karistirma', 'kancalar') if d.ders not in ('maliye', 'umumi', 'genel-kamu', 'hukuk-felsefesi', 'thl', 'roma') else d.dolu('genel.sabah', sb, 'sayilar', 'karistirma', 'kancalar')
    for x in G.get('deneme') or []:
        d.dolu('deneme', x, 'id', 'ad', 'sure', 'sorular')
        if sum(s.get('puan', 0) for s in x.get('sorular') or []) != 100: d.hata('deneme ' + str(x.get('id')), 'puan toplamı 100 değil')
        for s in x.get('sorular') or []:
            d.dolu('deneme', s, 's', 'puan', 'cevap', 'olcut', 'kaynak')
            if sum(c.get('p', 0) for c in s.get('olcut') or []) != s.get('puan'): d.hata('deneme ' + str(x.get('id')), 'ölçüt puanları soru puanına eşit değil')
    gor = set(); klp = {x.get('id') for x in G.get('kaliplar') or []}
    for q in G.get('klasik') or []:                       # klasik soru bankası: her soru 20 puan, dört beş başlık
        y = f"klasik {q.get('id')}"; d.dolu(y, q, 'id', 'dk', 'k', 's', 'cevap', 'olcut', 'kaynak')
        if q.get('id') in gor or not re.fullmatch(r'\w+', str(q.get('id'))): d.hata(y, 'id tekrar ya da geçersiz')
        gor.add(q.get('id'))
        if q.get('k') not in klp: d.hata(y, 'kalıp yok')
        if sum(c.get('p', 0) for c in q.get('olcut') or []) != 20: d.hata(y, 'ölçüt toplamı 20 değil')
        n = sum(len((c.get('b', '') + ' ' + c.get('x', '')).split()) for c in q.get('cevap') or [])
        if not 110 <= n <= 230: d.uyari(y, f'cevap {n} kelime (110–230)')
        dd, _, bb = (q.get('dk') or '').partition('/')
        if not any(o.get('id') == dd and any(b.get('id') == bb for b in o.get('tekrar') or []) for o in DR): d.hata(y, f"dk bulunamadı: {q.get('dk')}")
    for q in (G.get('hoca') or {}).get('sat') or []:      # hocanın üzerinde durduğu maddeler: her satır bir bölüme bağlı
        d.dolu('hoca', q, 'ad', 'm', 'dk', 'sor', 'neden'); dd, _, bb = (q.get('dk') or '').partition('/')
        if not any(o.get('id') == dd and any(b.get('id') == bb for b in o.get('tekrar') or []) for o in DR): d.hata('hoca', f"dk bulunamadı: {q.get('dk')}")
    nf = os.path.join(kls, 'sinav.json'); SN = json.load(open(nf, encoding='utf-8')) if os.path.exists(nf) else []   # sınav testleri: tek tek çözülür, cevap hemen açılır
    if SN: d.metin('sinav', SN)
    for tur, x in [('test', x) for x in G.get('test') or []] + [('sinav', x) for x in SN]:
        d.dolu(tur, x, 'id', 'ad', 'sorular', *(['sure'] if tur == 'test' else [])); gor = set()
        for q in x.get('sorular') or []:
            y = f"{tur} {x.get('id')}.{q.get('id')}"; d.dolu(y, q, 'id', 's', 'o', 'n', 'dk', 'kaynak')
            if q.get('id') in gor: d.hata(y, 'id tekrar')
            gor.add(q.get('id'))
            if len(q.get('o') or []) not in (4, 5) or len(q.get('n') or []) != len(q.get('o') or []): d.hata(y, 'o 4–5 seçenek, n aynı sayıda')
            if not isinstance(q.get('a'), int) or not 0 <= q['a'] < len(q.get('o') or []): d.hata(y, 'a geçersiz')
            dd, _, bb = (q.get('dk') or '').partition('/')
            if not any(o.get('id') == dd and any(b.get('id') == bb for b in o.get('tekrar') or []) for o in DR): d.hata(y, f"dk bulunamadı: {q.get('dk')}")
    cf = os.path.join(kls, 'cikmis.json'); CK = json.load(open(cf, encoding='utf-8')) if os.path.exists(cf) else None
    if CK:                                                # çıkmışlar destesi: biçimi cikmis.py denetler; burada bağlar ve kimlikler
        d.metin('cikmis', CK); gor = set()
        for k in CK['kartlar']:
            y = f"cikmis {k.get('id')}"; d.dolu(y, k, 'id', 'ko', 'dk', 'ad', 'kaynak', 's', 'adim', 'gor', 'eksik'); dd, _, bb = k['dk'].partition('/')
            if k['id'] in gor or k['ko'] not in {x['id'] for x in CK['konular']}: d.hata(y, 'id tekrar ya da konu yok')
            gor.add(k['id'])
            if not any(o.get('id') == dd and any(b.get('id') == bb for b in o.get('tekrar') or []) for o in DR): d.hata(y, f"dk bulunamadı: {k['dk']}")
        for k in CK['kartlar']:                            # benzer soru: temel kart var mı, kendisi benzer ya da okul kartı mı?
            if k.get('bz') and not any(z['id'] == k['bz'] and z['ko'] == k['ko'] and not z.get('bz') and not z.get('ay') for z in CK['kartlar']): d.hata(f"cikmis {k['id']}", f"bz geçersiz: {k['bz']}")
            if k.get('ay') and (k.get('bz') or k['ay'] not in {z['id'] for z in (CK.get('ayri') or {}).get('kutu', [])}): d.hata(f"cikmis {k['id']}", f"ay geçersiz: {k['ay']}")
        for z in CK.get('yil') or []:                      # bir sınavın soruları, sınavdaki sırayla
            if set(z['k']) - gor: d.hata('cikmis yil', f"kart yok: {set(z['k']) - gor}")
        if not CK['kartlar']: CK = None
    kon, say = collections.Counter(), collections.Counter()
    say['cz'] = {x['cz'] for o in DR for b in o.get('tekrar') or [] for x in (b.get('blocks') or []) + (b.get('ayrinti') or []) if x.get('cz')}
    dz = [durak(d, o, kon, say) for o in DR]
    top = dict((s[0], s[2]) for s in SINAV).get(d.ders) or G.get('konuSayisi')
    if top:
        eks = [k for k in range(1, top + 1) if not kon[k]]; faz = [k for k, n in kon.items() if n > 1]
        if eks: (d.hata if kesin else d.uyari)('kapsam', f'dağıtılmayan konular {eks}')
        if faz: d.hata('kapsam', f'iki durakta geçen konular {faz}')
    if say['top'] and say['uzun'] / say['top'] > .45: d.uyari('dene', f"doğru cevap {say['uzun']}/{say['top']} soruda en uzun (≤%45 olsun)")
    print(f"{d.ders}: {len(DR)} durak · ısınma {sum(x['n']['w'] for x in dz)} · bölüm {sum(x['n']['b'] for x in dz)} · hap {sum(x['n']['h'] for x in dz)} · dene {sum(x['n']['t'] for x in dz)} · kart {sum(x['n']['k'] for x in dz)} · {len(d.h)} hata, {len(d.u)} uyarı")
    for x in d.h: print('  HATA ', x)
    for x in d.u[:25]: print('  uyarı', x)
    if d.h: return None
    if yarim: return dz
    P = {'v': 1, 'ders': d.ders, **{k: G[k] for k in ('ad', 'kisa', 'strateji', 'sabah', 'deneme')}, **({'uyari': G['uyari']} if G.get('uyari') else {}), 'test': G.get('test') or [], **({'sinav': SN} if SN else {}), **{k: G[k] for k in ('hoca', 'sinavNot') if G.get(k)}, **({'klasik': G['klasik'], 'kaliplar': G['kaliplar']} if G.get('klasik') else {}), **({'cikmis': {k: CK[k] for k in ('ad', 'alt', 'katman', 'ayri', 'yil', 'konular', 'kartlar') if CK.get(k)}} if CK else {}), **({'sekme': G['sekme']} if G.get('sekme') else {}), **({'sade': {k: SD[k] for k in ('kapsam', 'kisim')}, 'tez': SD.get('tez') or []} if SD else {}), 'duraklar': DR}
    HZ, he, _ = hizli.oku(d.ders, DR=DR)                  # hızlı tekrar: hizli.txt
    for x in he: print('  HATA  hizli', x)
    if he: return None
    for o in P['duraklar']:
        if o['id'] in HZ: o['hizli'] = HZ[o['id']]
    if d.ders != 'ornek': tekrarIsaret(P['duraklar'], P.get('cikmis'))
    if d.ders in ('medeni', 'borclar', 'maliye'): P['dt'] = 'sinav' if SN else 'test' if d.ders == 'maliye' else ''   # sınavında test olan ders: Dene'nin ilk turu
    if yaz:
        json.dump(P, open(os.path.join(KOK, 'paket', f'kamp-{d.ders}.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    return dz

if __name__ == '__main__':
    A = [a for a in sys.argv[1:] if not a.startswith('--')]; kuru = '--kuru' in sys.argv
    hep = [s[0] for s in SINAV if os.path.isdir(os.path.join(BURA, s[0]))]
    kotu = False
    for x in (A or hep):
        r = ders(D(x), not kuru and x != 'ornek', not kuru); kotu |= r is None
    lf = os.path.join(BURA, 'lugat.json')
    if not kuru and os.path.exists(lf):                # hukuk lügati
        L = json.load(open(lf, encoding='utf-8')); kf = os.path.join(BURA, 'kiyas.json'); KY = json.load(open(kf, encoding='utf-8')) if os.path.exists(kf) else {}
        pf = os.path.join(BURA, 'kopru.json'); KP = json.load(open(pf, encoding='utf-8')) if os.path.exists(pf) else []
        ekm = lambda z: json.load(open(os.path.join(BURA, z['d'], z['k'].split('/')[0] + '.json'), encoding='utf-8')).get('ek'); KP = [x for x in KP if not ekm(x['a']) and not ekm(x['b'])]   # vizede olmayan durağa köprü kurma
        json.dump({'v': 1, 'ky': KY, 'kp': KP, 't': [{k: v for k, v in t.items() if k != 'g' and v not in ([], None)} for t in L['t']]}, open(os.path.join(KOK, 'paket', 'lugat.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    if not kuru:
        dizin = {'v': 1, 'dersler': []}
        for k, t, _ in SINAV:
            e = {'id': k, 'ad': AD[k], 'sinav': t, 'hazir': False}
            f = os.path.join(KOK, 'paket', f'kamp-{k}.json')
            if os.path.exists(f):
                P = json.load(open(f, encoding='utf-8')); EK = {o['id'] for o in P['duraklar'] if o.get('ek')}; ic = lambda L: sum(not x.get('ek') and not x.get('dis') and x.get('tur') != 'cikabilir' and not x.get('bz') and not x.get('ay') and (x.get('dk') or '').split('/')[0] not in EK for x in L or [])   # kapsam dışı (ek) olanlar sayılmaz
                e.update(hazir=True, kisa=P['kisa'], test=ic(P['test']), **({'klasik': ic(P['klasik'])} if P.get('klasik') else {}), **({'cikmis': ic(P['cikmis']['kartlar']), 'cikAd': P['cikmis'].get('ad') or 'Çıkmışlar'} if P.get('cikmis') else {}), duraklar=[{'id': o['id'], 'no': o['no'], 'ad': o['ad'], 'dk': o['dk'], 'agirlik': o['agirlik'], 'n': [len(o['isinma']['sorular']), len(o['tekrar']), len(o['hap']), len(o['dene']), len(o['kartlar'])]} for o in P['duraklar'] if not o.get('ek')], **({'ek': [o['id'] for o in P['duraklar'] if o.get('ek')]} if any(o.get('ek') for o in P['duraklar']) else {}))
            esk = {o['id']: o['kartEski'] for o in P['duraklar'] if o.get('kartEski')} if os.path.exists(f) else {}
            if os.path.exists(f) and P.get('sade'):   # sade ders: ana destede olmayan kartın vadesi sayılmaz; çıkabilir olaylar sayıya girmez
                e['sade'] = 1; e['cikmis'] = sum(x.get('tur') != 'cikabilir' and not x.get('bz') and not x.get('ay') and x['dk'].split('/')[0] not in EK for x in P['cikmis']['kartlar'])
                for o in P['duraklar']:
                    if o.get('sade'): ana = set(o['sade']['kart'].split()); esk[o['id']] = ' '.join((o.get('kartEski') or '').split() + [k['id'] for k in o['kartlar'] if k['id'] not in ana])
            if esk: e['esk'] = esk
            dizin['dersler'].append(e)
        pr = os.path.join(BURA, 'program.json')
        if os.path.exists(pr): dizin['program'] = json.load(open(pr, encoding='utf-8'))['gunler']   # gün → [ders, dk, tür]
        json.dump(dizin, open(os.path.join(KOK, 'paket', 'kamp.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    sys.exit(1 if kotu else 0)
