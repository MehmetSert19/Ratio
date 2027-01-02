#!/usr/bin/env python3
"""Hızlı tekrar: arac/kamp/<ders>/hizli.txt → derle.py durağa o.hizli olarak ekler. Kurallar: HIZLI.md
python3 arac/kamp/hizli.py <ders> [dN …]        doğrular (dosya: <ders>/hizli.txt; -f başka dosya)
python3 arac/kamp/hizli.py <ders> --dok dN      yazar için durağın özlü dökümü"""
import json, os, re, sys, glob
BU = os.path.dirname(os.path.abspath(__file__))
def ac(ders): 
    L = [json.load(open(f, encoding='utf-8')) for f in glob.glob(f'{BU}/{ders}/d*.json')]
    return sorted(L, key=lambda o: o.get('sira') or int(o['id'][1:]))
def cik(ders):
    f = f'{BU}/{ders}/cikmis.json'; return json.load(open(f, encoding='utf-8'))['kartlar'] if os.path.exists(f) else []
ref = lambda b: ([x for x in b['blocks'] if x['t'] == 'sema'], [x for x in b['blocks'] if x['t'] == 'tablo'])
def coz(o, r, C):
    """~resim | ~b3.0 (bölümün n. şeması) | ~t:b3.0 (n. tablosu) | ~p:p5_03 (Pratikler kartının ilk şeması)"""
    if r == 'resim': return o['isinma']['resim']
    if r.startswith('p:'):
        k = next((x for x in C if x['id'] == r[2:]), None); return next((z for z in (k or {}).get('gor', []) if z.get('t') == 'sema'), None)
    m = re.fullmatch(r'(t:)?(b\d+)\.(\d+)', r); b = m and next((b for b in o['tekrar'] if b['id'] == m[2]), None)
    if not b: return None
    L = ref(b)[1 if m[1] else 0]; return L[int(m[3])] if int(m[3]) < len(L) else None
def oku(ders, yol=None, DR=None):
    """→ ({dN: [{b, ad, x:[blok]}]}, hatalar, {dN: kelime})"""
    yol = yol or f'{BU}/{ders}/hizli.txt'
    if not os.path.exists(yol): return {}, [], {}
    DR = {o['id']: o for o in (DR or ac(ders))}; C = cik(ders); H, E, W = {}, [], {}; o = s = sm = None; rl = []
    for no, l in enumerate(open(yol, encoding='utf-8'), 1):
        l = l.strip(); h = lambda m: E.append(f'{no}: {m} · {l[:70]}')
        if not l: sm = None if sm is None else sm; continue
        if '—' in l: h('uzun tire')
        if m := re.fullmatch(r'# (d\d+)', l):
            o = DR.get(m[1]); s = sm = None; rl = []
            if not o: h('durak yok'); continue
            if m[1] in H: h('durak iki kez')
            H[m[1]] = []; W[m[1]] = 0; continue
        if o is None: h('durak başlığı yok'); continue
        if l[0] == '@':
            m = re.fullmatch(r'@ ((?:b\d+ )+):: (.+)', l); sm = None
            if not m: h('bölüm başlığı'); continue
            s = {'b': m[1].strip(), 'ad': m[2], 'x': []}; H[o['id']].append(s); W[o['id']] += len(m[2].split())
            if len(m[2].split()) > 9: h('başlık en çok 9 kelime')
            continue
        if s is None: h('bölüm başlığı yok'); continue
        X = s['x']
        if l[0] == '~':
            t, _, r = l[1:].partition(' '); a = [z.strip() for z in r.split('|')]; sm = None
            if not r:
                if coz(o, t, C) is None: h('gönderme bulunamadı')
                if t in rl: h('aynı şema iki kez')
                rl.append(t); X.append({'t': 'ref', 'r': t}); continue
            try: sm = {'t': 'sema', 'tip': t, 'ad': a[0], **{'agac': lambda: {'kok': a[1], 'dal': []}, 'kars': lambda: {'sol': a[1], 'sag': a[2], 'sat': []}, 'akis': lambda: {'adim': []}, 'karar': lambda: {'adim': []}, 'harita': lambda: {'merkez': a[1], 'kol': []}, 'zaman': lambda: {'nokta': []}}[t]()}; X.append(sm)
            except (KeyError, IndexError): h('şema başlığı')
            W[o['id']] += len(r.split()); continue
        W[o['id']] += len(l.split())
        if l.startswith('+ '):
            if sm is None: h('şema dışında +'); continue
            a = [z.strip() for z in l[2:].split('|')]; t = sm['tip']; x = lambda i: {'x': a[i]} if len(a) > i and a[i] else {}
            try:
                if t == 'agac': sm['dal'].append({'b': a[0], **x(1), **({'alt': [z.strip() for z in a[2].split(';')]} if len(a) > 2 else {})})
                elif t == 'kars': sm['sat'].append([a[0], a[1], a[2]]); assert len(a) == 3
                elif t == 'akis': sm['adim'].append({'b': a[0], **x(1)})
                elif t == 'karar': sm['adim'].append({'s': a[0], 'e': a[1], 'h': a[2]})
                elif t == 'harita': sm['kol'].append({'b': a[0], **x(1)})
                else: sm['nokta'].append({'z': a[0], 'b': a[1], **x(2)})
            except (IndexError, AssertionError): h('sütun sayısı')
            continue
        sm = None; k = lambda t, v: X[-1]['items'].append(v) if X and X[-1]['t'] == t else X.append({'t': t, 'items': [v]})
        if l.startswith('- '): k('ul', l[2:]); (len(l.split()) > 30 and h('satır en çok 30 kelime'))
        elif re.match(r'\d+\. ', l): k('ol', l.split(' ', 1)[1]); (len(l.split()) > 30 and h('satır en çok 30 kelime'))
        elif l.startswith('! '): k('kr', l[2:]); (len(l.split()) > 32 and h('ayrım en çok 30 kelime'))
        elif l.startswith('? '): k('so', l[2:])
        elif l[0] == '|':
            a = [z.strip() for z in l.strip('|').split('|')]
            if X and X[-1]['t'] == 'tablo':
                X[-1]['sat'].append(a); (len(a) != len(X[-1]['bas']) and h('tablo sütunu'))
            else: X.append({'t': 'tablo', 'bas': a, 'sat': []}); (2 <= len(a) <= 4 or h('tablo 2–4 sütun'))
        elif l.startswith('p: '): X.append({'t': 'p', 'x': l[3:]}); (len(l.split()) > 46 and h('paragraf en çok 45 kelime'))
        else: h('anlaşılmadı')
    for i, S in H.items():
        o = DR[i]; var = {b['id'] for b in o['tekrar']}; al = [b for s in S for b in s['b'].split()]; n = len(o['tekrar'])
        if set(al) != var or len(al) != len(set(al)): E.append(f'{i}: her bölüm tam bir kez olmalı; eksik {sorted(var - set(al))} fazla {sorted(x for x in set(al) if x not in var or al.count(x) > 1)}')
        if not 110 + 20 * n <= W[i] <= 300 + 55 * n: E.append(f'{i}: {W[i]} kelime ({110 + 20 * n}–{300 + 55 * n})')
        g = sum(x['t'] in ('sema', 'ref', 'tablo') for s in S for x in s['x'])
        if g < 2: E.append(f'{i}: en az 2 şema ya da tablo')
        for s in S:
            if not s['x']: E.append(f"{i} {s['ad']}: boş")
            for x in s['x']:
                n2 = len(x.get('adim') or x.get('dal') or x.get('sat') or x.get('kol') or x.get('nokta') or [0, 0])
                if x['t'] in ('sema', 'tablo') and not 2 <= n2 <= 8: E.append(f"{i} {s['ad']}: şema/tablo {n2} satır (2–8)")
    return H, E, W
def dok(ders, i):
    o = next(x for x in ac(ders) if x['id'] == i); C = cik(ders); T = lambda x: x['x'] if x['t'] in ('p', 'ornek') else ' • '.join(x['items']) if x['t'] in ('ul', 'ol') else ''
    print(f"# {i} {o['ad']}\nresim: {o['isinma']['resim'].get('ad')}")
    for b in o['tekrar']:
        S, B = ref(b); print(f"\n## {b['id']} {b['ad']} (önem {b['onem']})\nÖZ: {b['oz']}")
        for x in b['blocks']:
            if x['t'] == 'sema': print(f"[ŞEMA ~{b['id']}.{S.index(x)} {x['tip']} «{x.get('ad')}»: " + json.dumps([v for k, v in x.items() if k in ('adim', 'dal', 'sat', 'kol', 'nokta', 'kok', 'merkez', 'sol', 'sag')], ensure_ascii=False).replace('"', '') + ']')
            elif x['t'] == 'tablo': print(f"[TABLO ~t:{b['id']}.{B.index(x)}: {' | '.join(x['bas'])} // " + ' // '.join(' | '.join(r) for r in x['sat']) + ']')
            elif T(x): print(('Örnek: ' if x['t'] == 'ornek' else '') + T(x))
        for m in b.get('kanun') or []: print(f"{m['m']}: {m['x']}")
        for k in b.get('karistirma') or []: print('KARIŞTIRMA:', k)
        if b.get('hoca'): print('HOCA ÜZERİNDE DURUYOR:', b['hoca'])
        if b.get('sinav'): print('SINAVDA:', b['sinav'])
        q = [k['ad'] + f" [{k.get('tur') or 'cikmis'}{' ×' + str(k['kac']) if k.get('kac', 1) > 1 else ''}]" for k in C if k['dk'] == f"{i}/{b['id']}" and k.get('tur') != 'cikabilir'] + [h['baslik'] + f" [{h['tur']}]" for h in o['hap'] if h['b'] == b['id'] and h.get('tur') in ('okul', 'cikmis', 'kitap')]
        if q: print('SORULDU:', '; '.join(q))
if __name__ == '__main__':
    a = sys.argv[1:]; ders = a[0]
    if '--dok' in a: [dok(ders, x) for x in a[a.index('--dok') + 1:]]; sys.exit()
    yol = a[a.index('-f') + 1] if '-f' in a else None; H, E, W = oku(ders, yol)
    yok = [o['id'] for o in ac(ders) if o['id'] not in H and not o.get('ek')]
    print(ders, W, '| yazılmayan:', yok or 'yok'); print('HATA yok' if not E else 'HATA\n' + '\n'.join(E))
