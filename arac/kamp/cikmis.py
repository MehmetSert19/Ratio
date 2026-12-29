#!/usr/bin/env python3
"""Çıkmışlar destesi: düz metin → <ders>/cikmis.json   (biçim: CIKMIS.md)
python3 arac/kamp/cikmis.py <ders> <dosya.txt> [--kuru]   Aynı id yeniden verilirse kart yenilenir; hata varsa hiçbir şey yazılmaz."""
import json, os, re, sys
B = os.path.dirname(os.path.abspath(__file__)); A = [a for a in sys.argv[1:] if not a.startswith('--')]; ders, dosya = A[:2]
F = os.path.join(B, ders, 'cikmis.json'); G = json.load(open(F, encoding='utf-8')) if os.path.exists(F) else None
def gorus(v):                                     # "Uygun :: gerekçe | Aykırı :: gerekçe | Ağır basan :: sonuç"
    L = [[z.strip() for z in p.split(' :: ')] for p in v.split(' | ')]
    return [{'b': p[0], 'x': p[1]} for p in L] if len(L) == 3 and all(len(p) == 2 and len(p[0].split()) <= 6 and len(p[1].split()) <= 35 for p in L) else None
BL, DU = {}, []
for f in os.listdir(os.path.join(B, ders)):
    if re.fullmatch(r'd\d+\.json', f): o = json.load(open(os.path.join(B, ders, f), encoding='utf-8')); BL[o['id']] = {b['id'] for b in o['tekrar']}; DU.append(o)
if '--hap' in sys.argv:                          # dosya: "@id" + "hap: …" satırları; öteki alanlara dokunmaz
    M, k, hata = {x['id']: x for x in G['kartlar']}, None, []
    H, EK = {}, {}
    for s in open(dosya, encoding='utf-8'):
        s = s.strip()
        if s.startswith('@'): k = s[1:].strip(); H[k] = []; k in M or hata.append(f'{k}: kart yok')
        elif s.startswith('hap: ') and k: H[k].append(s[5:])
        elif s.startswith('ne: ') and k: EK.setdefault(k, {})['ne'] = s[4:]; len(s.split()) > 46 and hata.append(f'{k}: ne {len(s.split()) - 1} kelime (≤45)')
        elif s.startswith('gorus: ') and k: g = gorus(s[7:]); EK.setdefault(k, {})['gorus'] = g; g or hata.append(f'{k}: gorus "Ad :: gerekçe | Ad :: gerekçe | Ağır basan :: sonuç" (gerekçe ≤35 kelime)')
        elif s: hata.append('tanınmayan: ' + s[:60])
    for k, L in H.items():
        if L and not 2 <= len(L) <= 5: hata.append(f'{k}: {len(L)} hap satırı')
        if '—' in str(EK.get(k)): hata.append(f'{k}: uzun tire')
        hata += [f'{k}: {len(a.split())} kelime: {a[:50]}' for a in L if len(a.split()) > 20 or '—' in a]
    if hata: print('\n'.join(hata)); sys.exit(1)
    for k, L in H.items():
        if L: M[k]['hap'] = L
        M[k].update(EK.get(k, {}))
    if '--kuru' not in sys.argv: json.dump(G, open(F, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f"{ders}: {len(H)} kart işlendi; ne {sum('ne' in x for x in M.values())}, gorus {sum('gorus' in x for x in M.values())}; hapsız {[x for x in M if not M[x].get('hap')]}; olaylı ama ne'siz {[x for x in M if M[x].get('olay') and not M[x].get('ne')]}"); sys.exit()
DU.sort(key=lambda o: o.get('sira') or int(o['id'][1:]))
if G is None:                                     # Anayasa dışındaki dersler: konular = kampın durakları (ek duraklar girmez)
    G = {'v': 1, 'ad': 'Pratikler', 'kartlar': []}
VAR = {k['ko'] for k in G['kartlar']}              # kapsam sonradan daralınca ek durağın eski kartları durur, yeni kart eklenmez
if ders != 'anayasa': G['konular'] = [{'id': o['id'], 'ad': o['ad'], 'alt': o.get('alt', ''), **({'ek': o['ek']} if o.get('ek') else {})} for o in DU if not o.get('ek') or o['id'] in VAR]
KON = {k['id'] for k in G['konular'] if not k.get('ek')}; hata, L, k, s0 = [], [], None, None
SEMA = {'akis', 'karar', 'agac', 'kars', 'zaman'}
for no, s in enumerate(open(dosya, encoding='utf-8'), 1):
    s = s.strip()
    def h(m): hata.append(f'satır {no}: {m} · {s[:80]}')
    if not s or s.startswith('%'): continue
    if s.startswith('@kart'):
        m = re.fullmatch(r'@kart (c(\d)(?:\d\d|a\d)|p\d+_a?\d+) (d\d+)/(b\d+) :: (.+)', s); s0 = None
        if not m or bool(m[2]) != (ders == 'anayasa'): h('kart başlığı'); k = None; continue
        ko = 'c' + m[2] if m[2] else m[3]
        if ko not in KON: h('konu yok ya da kapsam dışı')
        if not m[2] and m[1].split('_')[0] != 'p' + m[3][1:]: h('kimlik durakla başlamalı: p3_01 ↔ d3')
        if m[4] not in BL.get(m[3], ()): h('durak/bölüm yok')
        k = {'id': m[1], 'ko': ko, 'dk': f'{m[3]}/{m[4]}', 'ad': m[5], 'kaynak': '', 's': '', 'adim': []}
        if 'a' in m[1]: k['as'] = 1
        L.append(k); continue
    if k is None: h('kart dışında satır'); continue
    m = re.match(r'(kaynak|tur|puan|kac|olay|ne|gorus|s|hap|bilgi|eksik|guncel|kelime): (.+)', s)
    if m:
        a, v = m[1], m[2].strip(); s0 = None
        if a in ('puan', 'kac'): k[a] = int(v) if v.isdigit() else h('sayı değil')
        elif a == 'tur': k[a] = v if v in ('okul', 'kitap', 'cikmis', 'cikabilir', 'not', 'ek') else h('tur: okul/kitap/cikmis/cikabilir/not/ek')
        elif a in ('hap', 'bilgi', 'eksik'): k.setdefault(a, []).append(v)
        elif a == 'kelime': k[a] = [x.strip() for x in v.split('·')]
        elif a == 'gorus': k[a] = gorus(v) or h('gorus biçimi')
        elif a == 's': k['s'] = (k['s'] + '\n' + v).strip()
        else: k[a] = v
    elif re.match(r'\+\*? ', s):                       # + Başlık :: açıklama   (+* = anahtarda kalın: öncelikle aranan)
        s0 = None; m = re.match(r'\+(\*)? (.+?) :: (.+)', s)
        if not m: h('adım: "+ Başlık :: açıklama"'); continue
        k['adim'].append({'b': m[2], 'x': m[3], **({'o': 1} if m[1] else {})})
    elif s.startswith('sema '):
        m = re.fullmatch(r'sema (\w+) :: (.+)', s)
        if not m or m[1] not in SEMA: h('şema türü'); continue
        s0 = {'t': 'sema', 'tip': m[1], 'ad': m[2]}; k.setdefault('gor', []).append(s0)
        s0.update({'akis': {'adim': []}, 'karar': {'adim': []}, 'agac': {'kok': '', 'dal': []}, 'kars': {'sol': '', 'sag': '', 'sat': []}, 'zaman': {'nokta': []}}[m[1]])
    elif s.startswith('tablo'):
        s0 = {'t': 'tablo', 'bas': None, 'sat': []}; k.setdefault('gor', []).append(s0)
    elif s.startswith('| ') and s0:
        r = [c.strip() for c in s.strip('|').split('|')]; t = s0.get('tip')
        if s0['t'] == 'tablo':
            if s0['bas'] is None: s0['bas'] = r
            elif len(r) != len(s0['bas']): h('sütun sayısı')
            else: s0['sat'].append(r)
        elif t == 'akis': s0['adim'].append({'b': r[0], 'x': r[1] if len(r) > 1 else ''})
        elif t == 'karar': s0['adim'].append({'s': r[0], 'e': r[1], 'h': r[2]}) if len(r) == 3 else h('karar: | soru | evet | hayır')
        elif t == 'zaman': s0['nokta'].append({'z': r[0], 'b': r[1], 'x': r[2] if len(r) > 2 else ''}) if len(r) > 1 else h('zaman: | ne zaman | ne | açıklama')
        elif t == 'agac':
            if not s0['kok']: s0['kok'] = r[0]
            else: s0['dal'].append({'b': r[0], 'x': r[1] if len(r) > 1 else ''})
        elif t == 'kars':
            if not s0['sol']: s0['sol'], s0['sag'] = r if len(r) == 2 else (h('kars ilk satır: | sol | sağ'), '')
            elif len(r) == 3: s0['sat'].append(r)
            else: h('kars: | ölçüt | sol | sağ')
    else: h('tanınmayan satır')
for k in L:
    y = k['id']; n = len(k['adim'])
    for a in ('kaynak', 's'):
        if not k[a]: hata.append(f'{y}: {a} yok')
    if ders != 'anayasa' and not k.get('as') and not k.get('tur'): hata.append(f'{y}: tur yok')
    if not 3 <= n <= 16: hata.append(f'{y}: {n} adım (3–16)')
    for a in k['adim']:
        if len(a['b'].split()) > 9: hata.append(f"{y}: adım başlığı uzun: {a['b'][:60]}")
        if len(a['x'].split()) > 45: hata.append(f"{y}: adım açıklaması {len(a['x'].split())} kelime (≤45): {a['b'][:40]}")
    if len(k['ad'].split()) > 8: hata.append(f'{y}: kart adı uzun')
    if not k.get('gor'): hata.append(f'{y}: şema ya da tablo yok')
    if not k.get('eksik'): hata.append(f'{y}: eksik yok')
    if not 2 <= len(k.get('hap', [])) <= 5: hata.append(f"{y}: hap {len(k.get('hap', []))} satır (2–5)")
    for a in k.get('hap', []):
        if len(a.split()) > 20: hata.append(f'{y}: hap satırı {len(a.split())} kelime (≤20): {a[:50]}')
    if any(c in json.dumps(k, ensure_ascii=False) for c in '—'): hata.append(f'{y}: uzun tire var')
if len({k['id'] for k in L}) != len(L): hata.append('id tekrarı')
if hata: print('\n'.join(hata)); print('HİÇBİR ŞEY YAZILMADI'); sys.exit(1)
M = {k['id']: k for k in G['kartlar']}; M.update({k['id']: k for k in L})
SI = {x['id']: i for i, x in enumerate(G['konular'])}
G['kartlar'] = sorted(M.values(), key=lambda k: (SI[k['ko']], bool(k.get('as')), [int(z) for z in re.findall(r'\d+', k['id'])]))
if '--kuru' not in sys.argv: json.dump(G, open(F, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"{ders}: {len(L)} kart işlendi, destede {len(G['kartlar'])} (aşama {sum('as' in k for k in G['kartlar'])})")
