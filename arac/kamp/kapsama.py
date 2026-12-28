"""Ayrıntılı konu paketlerindeki kalın terim ve başlıkların kampta geçip geçmediğini ölçer.
python3 arac/kamp/kapsama.py            → özet
python3 arac/kamp/kapsama.py borclar b10 → eksik terimler"""
import json, glob, re, sys, os
KOK = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
VIZE = {'medeni': 'g1 g2 g3 k1 k2 k3 k4 k5 k6 k7 k8 k9 k10 k11 k12', 'borclar': ' '.join(f'b{i}' for i in range(1, 23)) + ' k41 k42 k43 k44 k45 k5',
        'umumi': 'k0 k1 k2 k3 k41 k42 k43 k44 k45 k46 k47 k48 k5 m11 m12 m21 m22', 'idare': 'k1 k2 k3 k6', 'roma': 'r0 r1 r2a r2b r2c r3 r4 r5 r6 r7 r8 r9 r10 r11 r12 r13 r14 pa pb pc',
        'ceza': 'k1 k2 k3_1 k3_2 k3_3 k3_4 k3_5 k3_6 k3_7 k3_8 k3_16', 'genel-kamu': 'g k11 k12', 'anayasa': ' '.join(f'a{i}' for i in range(1, 15)), 'deniz': 'k1 k2 k3a k3b k3c k3d k3e k45 k6',
        'thl': 'g b0 b1 b2 b3 b4 b5 b6', 'hukuk-felsefesi': 'u1 u2 u3 u4 u5 u6'}
TR = str.maketrans({'İ': 'i', 'I': 'ı', 'Ş': 'ş', 'Ğ': 'ğ', 'Ü': 'ü', 'Ö': 'ö', 'Ç': 'ç', 'â': 'a', 'î': 'i', 'û': 'u', 'Â': 'a', 'Î': 'i', 'Û': 'u'})
def n(s): return re.sub(r'\s+', ' ', re.sub(r'[^a-zçğıöşü0-9 ]+', ' ', s.translate(TR).lower())).strip()
def metin(o):
    if isinstance(o, dict): return ' '.join(metin(v) for v in o.values())
    if isinstance(o, list): return ' '.join(metin(v) for v in o)
    return o if isinstance(o, str) else ''
def kok(w): return w[:max(4, int(len(w) * .7))] if len(w) > 4 else w
def terimler(P):
    s = metin({k: v for k, v in P.items() if k not in ('cikmis', 'fig', 'kaynak')}); s = re.sub(r'<[^>]+>', lambda m: '**' if re.match(r'</?(b|strong)\b', m.group(0)) else ' ', s)
    T = {}
    for m in re.finditer(r'\*\*([^*]{3,70})\*\*', s):
        t = n(m.group(1))
        if 3 < len(t) and 1 <= len(t.split()) <= 6 and not re.fullmatch(r'[\d ]+', t): T[t] = T.get(t, 0) + 1
    return T
def kampmetin(d): return n(' '.join(metin(json.load(open(f, encoding='utf-8'))) for f in glob.glob(f'{KOK}/arac/kamp/{d}/*.json')))
def var(t, K, S):
    if t in K: return True
    ws = [kok(w) for w in t.split() if len(w) > 2]
    return bool(ws) and all(any(x.startswith(w) for x in S.get(w[:3], ())) for w in ws)
def olc(d, k):
    K = kampmetin(d); S = {}
    for w in set(K.split()): S.setdefault(w[:3], set()).add(w)
    f = f'{KOK}/paket/{d}-{k}.json'
    if not os.path.exists(f): return None
    T = terimler(json.load(open(f, encoding='utf-8'))); E = {t: c for t, c in T.items() if not var(t, K, S)}
    return len(T), E
if __name__ == '__main__':
    a = sys.argv[1:]
    for d in ([a[0]] if a else VIZE):
        top = ek = 0
        for k in (a[1:] or VIZE[d].split()):
            r = olc(d, k)
            if not r: print('  yok', d, k); continue
            top += r[0]; ek += len(r[1]); P = json.load(open(f'{KOK}/paket/{d}-{k}.json', encoding='utf-8'))
            print(f"  {d} {k:6} terim {r[0]:4} eksik {len(r[1]):4} %{100 * len(r[1]) // max(1, r[0]):3}  {str(P.get('ad') or P.get('baslik') or '')[:50]}")
            if a[1:]: print('   ', ' · '.join(sorted(r[1], key=lambda t: -r[1][t])))
        print(f'{d}: {top} terim, kapsama %{100 - 100 * ek // max(1, top)}')
