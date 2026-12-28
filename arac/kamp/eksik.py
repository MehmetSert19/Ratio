"""Ayrıntılı notlarda olup kampta olmayan cümleleri, ait olabilecekleri kamp bölümünün altında listeler (az token'la derinleştirme).
python3 arac/kamp/eksik.py idare            → bütün ders
python3 arac/kamp/eksik.py idare d2         → yalnız d2'ye düşenler
Seçenek: --esik 0.5 (yenilik eşiği; küçük = daha çok cümle)"""
import json, glob, re, sys, os, math, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kapsama import KOK, VIZE, n, metin, kok, var, terimler
A = [a for a in sys.argv[1:] if not a.startswith('--') and not re.fullmatch(r'[\d.]+', a)]; ders = A[0]; sec = A[1:]
ESIK = float(sys.argv[sys.argv.index('--esik') + 1]) if '--esik' in sys.argv else .5
DUR = set('olarak ancak gibi icin için kadar sonra önce değil vardır yoktur olan olur olmaz eder edilir edilmez ise bile yalnız göre karşı kendi bunun buna bunlar hangi neden nasıl ile veya çünkü örneğin yani'.split())
koks = lambda s: {kok(w) for w in n(s).split() if len(w) > 3 and w not in DUR}
D = [json.load(open(f, encoding='utf-8')) for f in glob.glob(f'{KOK}/arac/kamp/{ders}/d*.json')]
D.sort(key=lambda o: o.get('sira') or int(o['id'][1:]))
B = []   # kamp bölümleri
for o in D:
    ek = {}
    for t in ('hap', 'dene', 'kartlar'):
        for x in o.get(t) or []: ek.setdefault(x.get('b'), []).append(x)
    for b in o['tekrar']: B.append((o['id'] + '/' + b['id'], b['ad'], koks(metin(b) + ' ' + metin(ek.get(b['id'], []))), koks(b['ad'] + ' ' + b['oz'])))
df = collections.Counter(w for _, _, k, _ in B for w in k); N = len(B)
tum = n(' '.join(metin(json.load(open(f, encoding='utf-8'))) for f in glob.glob(f'{KOK}/arac/kamp/{ders}/*.json')))
S = {}
for w in set(tum.split()): S.setdefault(w[:3], set()).add(w)
hepkok = {kok(w) for w in tum.split()}
def ekle(o):   # blok → cümleler
    if isinstance(o, str):
        s = re.sub(r'<[^>]+>', lambda m: '**' if re.match(r'</?(b|strong)\b', m.group(0)) else ' ', o)
        for c in re.split(r'(?<=[.;!?])\s+(?=[A-ZÇĞİÖŞÜ*“"(\d])', s):
            if len(c) > 25: yield c.strip()
    elif isinstance(o, list):
        if o and all(isinstance(x, str) for x in o) and len(o) <= 6 and sum(map(len, o)) < 420: yield from ([' | '.join(o)] if sum(map(len, o)) > 25 else [])
        else:
            for x in o: yield from ekle(x)
    elif isinstance(o, dict):
        for k, v in o.items():
            if k not in ('id', 'src', 't', 'fig', 'f', 'kaynak', 'no', 'cls'): yield from ekle(v)
cik = collections.defaultdict(list); gor = set(); top = al = 0
for k in VIZE[ders].split():
    f = f'{KOK}/paket/{ders}-{k}.json'
    if not os.path.exists(f): continue
    P = json.load(open(f, encoding='utf-8'))
    for s in P.get('oku') or []:
        for c in ekle([s.get('oz'), s.get('blocks')]):
            top += 1; w = koks(c); a = n(c)
            if len(w) < 4 or a in gor or re.search(r'\bs\. ?\d+|bkz|dipnot|vd\.', c): continue
            gor.add(a)
            yeni = [x for x in w if x not in hepkok]; et = [t for t in (n(m) for m in re.findall(r'\*\*([^*]{3,70})\*\*', c)) if len(t) > 3 and not var(t, tum, S)]
            # en yakın kamp bölümü
            skor = lambda b: sum(math.log(1 + N / df[x]) for x in w if x in b[2]) + 1.5 * sum(1 for x in w if x in b[3])
            b = max(B, key=skor); ort = sum(1 for x in w if x in b[2]) / len(w)
            yenilik = 1 - ort
            if not (et or len(yeni) / len(w) >= .3 or yenilik >= ESIK + .15): continue
            al += 1; cik[b[0]].append((k, round(yenilik, 2), c if len(c) < 330 else c[:320] + '…'))
top2 = 0
for bid, ad, _, _ in B:
    if sec and bid.split('/')[0] not in sec: continue
    L = cik.get(bid)
    if not L: continue
    print(f'\n## {bid} · {ad}')
    for k, y, c in L: print(f'- [{k}] {c}'); top2 += len(c)
print(f'\n({ders}: notlarda {top} cümle, kampta karşılığı zayıf {al}; bu çıktı {top2} karakter)', file=sys.stderr)
