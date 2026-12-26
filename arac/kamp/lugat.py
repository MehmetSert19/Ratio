#!/usr/bin/env python3
"""Hukuk lügati: düz metin → arac/kamp/lugat.json (biçim: LUGAT.md)
python3 arac/kamp/lugat.py <dosya.txt> [--kuru] [--yenile]   · --yenile: var olan terimin üstüne yazar"""
import json, os, re, sys, glob, fcntl
B = os.path.dirname(os.path.abspath(__file__)); A = [a for a in sys.argv[1:] if not a.startswith('--')]; F = os.path.join(B, 'lugat.json')
DERS = 'medeni borclar maliye umumi idare roma ceza genel-kamu anayasa deniz hukuk-felsefesi thl'.split()
kucuk = lambda s: s.replace('İ', 'i').replace('I', 'ı').lower()
def kimlik(t):
    return re.sub(r'[^a-z0-9]+', '-', kucuk(t).translate(str.maketrans('çğıöşüâîû', 'cgiosuaiu'))).strip('-')
EK = r"(?:['’]?(?:lar|ler|(?:n|y|s)?[ıiuü](?:n|m)?|n?[ıiuü]n|[ny]?[ae]|[dt][ae]n?|y?l[ae]|n?c[ae]|l[ıiuü]k?|l[ıiuü]ğ|s[ıiuü]z|[dt][ıiuü]r|ki|n|m)){0,4}"
def desen(t, tam): return r"(?<![\w’'])(?:" + '|'.join(re.escape(x).replace(r'\ ', r'\s+') for x in sorted(t, key=len, reverse=True)) + ')' + ('' if tam else EK) + r"(?![\w])"
lock = open('/tmp/lugat.kilit', 'w'); fcntl.flock(lock, fcntl.LOCK_EX)
G = json.load(open(F, encoding='utf-8')) if os.path.exists(F) else {'v': 1, 't': []}
M = {t['id']: t for t in G['t']}; hata, L, k = [], [], None
for no, s in enumerate(open(A[0], encoding='utf-8'), 1):
    s = s.strip()
    def h(m): hata.append(f'satır {no}: {m} · {s[:70]}')
    if not s or s[0] in '#%': continue
    if s.startswith('@t '):
        r = [x.strip() for x in s[3:].split('|')]
        if len(r) != 3: h('@t terim | öteki yazımlar | dersler'); k = None; continue
        k = {'id': kimlik(r[0]), 'ad': r[0], 'es': [] if r[1] in ('', '-') else [kucuk(x.strip()) for x in r[1].split(',')], 'd': [x.strip() for x in r[2].split(',')]}
        if any(x not in DERS for x in k['d']): h('ders adı')
        L.append(k); continue
    m = re.match(r'(ne|ise|or|kar|m|tam): (.+)', s)
    if not m or k is None: h('tanınmayan satır'); continue
    if m[1] == 'kar':
        a, _, b = m[2].partition(' :: ')
        if not b: h('kar: terim :: fark')
        else: k['kar'] = [kimlik(a), b.strip()]
    elif m[1] == 'tam': k['tam'] = 1
    else: k[m[1]] = m[2].strip()
MET = {d: kucuk(' '.join(json.dumps(json.load(open(f, encoding='utf-8')), ensure_ascii=False) for f in glob.glob(os.path.join(B, d, '*.json')))).replace('**', '') for d in DERS}
yeni, var, az = [], [], []; gor = set(); hep = set(M) | {k['id'] for k in L}
for k in L:
    y = k['ad']
    if k['id'] in gor: hata.append(f'{y}: iki kez yazılmış')
    gor.add(k['id'])
    for a, n in (('ne', 28), ('ise', 34), ('or', 30)):
        if not k.get(a): hata.append(f'{y}: {a} yok')
        elif len(k[a].split()) > n: hata.append(f'{y}: {a} {len(k[a].split())} kelime (≤{n})')
    if k.get('kar'):
        if k['kar'][0] not in hep: hata.append(f"{y}: karıştırılan terim lügatte yok: {k['kar'][0]}")
        if len(k['kar'][1].split()) > 28: hata.append(f'{y}: kar uzun')
    if '—' in json.dumps(k, ensure_ascii=False): hata.append(f'{y}: uzun tire')
    p = re.compile(desen([kucuk(k['ad'])] + k['es'], k.get('tam'))); g = {d: len(p.findall(t)) for d, t in MET.items()}; g = {d: n for d, n in g.items() if n}
    if not g: az.append(y)
    k['g'] = g
    if '--kuru' in sys.argv and '--say' in sys.argv: print(y, g, sorted({x for x in p.findall(' '.join(MET.values()))})[:14])
    (var if k['id'] in M and '--yenile' not in sys.argv else yeni).append(k)
if hata: print('\n'.join(hata)); print('HİÇBİR ŞEY YAZILMADI'); sys.exit(1)
if '--kuru' not in sys.argv:
    M.update({k['id']: k for k in yeni}); G['t'] = sorted(M.values(), key=lambda k: k['id'])
    json.dump(G, open(F, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"{len(L)} terim: {len(yeni)} yeni, {len(var)} zaten var ({', '.join(k['ad'] for k in var[:20])}); lügatte {len(M)}. Kampta hiç geçmeyen: {', '.join(az) or 'yok'}")
