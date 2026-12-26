#!/usr/bin/env python3
"""Klasik soru bankası: düz metin → genel.json › klasik + kaliplar.
Kullanım: python3 arac/kamp/klasik.py <ders> <dosya.txt>     (biçim: KLASIK.md)
Aynı id yeniden verilirse o soru yenilenir; ötekiler durur. Hata varsa hiçbir şey yazılmaz."""
import json, os, re, sys, glob
B = os.path.dirname(os.path.abspath(__file__))
ders, dosya = sys.argv[1:3]
gf = os.path.join(B, ders, 'genel.json'); G = json.load(open(gf, encoding='utf-8'))
BL = {}
for f in glob.glob(os.path.join(B, ders, 'd*.json')):
    o = json.load(open(f, encoding='utf-8')); BL[o['id']] = ({b['id'] for b in o['tekrar']}, o.get('ek'))
hata, Q, K, x = [], [], [], None
for no, s in enumerate(open(dosya, encoding='utf-8'), 1):
    s = s.strip()
    if not s: continue
    def h(m): hata.append(f'satır {no}: {m} · {s[:70]}')
    if s.startswith('@kalip'):
        m = re.fullmatch(r'@kalip (k\d+) :: (.+)', s); x = {'id': m[1], 'ad': m[2], 'or': '', 'isk': []} if m else None
        K.append(x) if m else h('kalıp başlığı'); continue
    if s.startswith('@soru'):
        m = re.fullmatch(r'@soru (\w+) (d\d+)/(b\d+) (k\d+) \[(.+)\](\*)?', s)
        if not m: h('soru başlığı'); x = None; continue
        if m[2] not in BL or m[3] not in BL[m[2]][0]: h('durak/bölüm yok')
        elif BL[m[2]][1]: h('durak kapsam dışı')
        x = {'id': m[1], 'dk': f'{m[2]}/{m[3]}', 'k': m[4], 'olay': '', 's': '', 'cevap': [], 'olcut': [], 'kaynak': m[5], **({'g': 1} if m[6] else {})}; Q.append(x); continue
    if x is None: h('başlıksız satır'); continue
    if 'isk' in x:
        if s.startswith('or:'): x['or'] = s[3:].strip()
        elif s.startswith('- '): x['isk'].append(s[2:])
        else: h('kalıp satırı')
    elif s.startswith('olay:'): x['olay'] = s[5:].strip()
    elif s.startswith('s:'): x['s'] = s[2:].strip()
    elif s.startswith('# '): x['cevap'].append({'b': s[2:], 'x': ''})
    elif re.match(r'\+ ?\d+ ', s): m = re.match(r'\+ ?(\d+) (.+)', s); x['olcut'].append({'x': m[2], 'p': int(m[1])})
    elif x['cevap']: c = x['cevap'][-1]; c['x'] = (c['x'] + ' ' + s).strip()
    else: h('tanınmayan satır')
kid = {k['id'] for k in K} or {k['id'] for k in G.get('kaliplar', [])}
for q in Q:
    y = q['id']; n = len(re.findall(r'\w+', ' '.join(c['x'] for c in q['cevap'])))
    if q['k'] not in kid: hata.append(f'{y}: kalıp yok {q["k"]}')
    if sum(o['p'] for o in q['olcut']) != 20: hata.append(f'{y}: ölçüt toplamı 20 değil')
    if not 3 <= len(q['cevap']) <= 6 or not all(c['x'] for c in q['cevap']): hata.append(f'{y}: 3–6 dolu başlık gerekli')
    if not 3 <= len(q['olcut']) <= 5: hata.append(f'{y}: 3–5 ölçüt gerekli')
    if not 100 <= n <= 260: hata.append(f'{y}: cevap {n} kelime (100–260)')
    if not q['s']: hata.append(f'{y}: soru yok')
    if not q['olay']: del q['olay']
if len({q['id'] for q in Q}) != len(Q): hata.append('id tekrarı')
if hata: print('\n'.join(hata)); sys.exit(1)
if K: G['kaliplar'] = K
M = {q['id']: q for q in G.get('klasik', [])}; M.update({q['id']: q for q in Q})
G['klasik'] = list(M.values())
json.dump(G, open(gf, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"{ders}: {len(G['klasik'])} soru ({sum('olay' in q for q in G['klasik'])} olay), {len(G['kaliplar'])} kalıp")
