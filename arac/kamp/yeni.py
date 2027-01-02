"""Düz metinden yeni hap / dene / kart ekler; eskilere dokunmaz. python3 arac/kamp/yeni.py <ders> <dosya.txt>
--parti N: ekleme dalgası (sabah 1, Borçlar pratik 2); başka dalganın öğelerine dokunmaz. Aynı durak ve dalga için yeniden çalıştırınca yalnız önceki "yeni" öğeler değişir. Döküm: python3 arac/kamp/yeni.py <ders> --dok d3
Biçim: arac/kamp/YENI.md"""
import json, os, re, sys
PARTI = 1
if '--parti' in sys.argv: i = sys.argv.index('--parti'); PARTI = int(sys.argv[i + 1]); del sys.argv[i:i + 2]
BU = os.path.dirname(os.path.abspath(__file__)); ders = sys.argv[1]
yol = lambda i: f'{BU}/{ders}/{i}.json'
if sys.argv[2] == '--dok':
    o = json.load(open(yol(sys.argv[3]), encoding='utf-8')); print(f"##### {o['id']} {o['ad']} · hap {len(o['hap'])} dene {len(o['dene'])} kart {len(o['kartlar'])}")
    def bl(x):
        t = x['t']
        return x['x'] if t in ('p', 'ornek') else ' • '.join(x['items']) if t in ('ul', 'ol') else ' // '.join(' | '.join(s) for s in [x['bas']] + x['sat']) if t == 'tablo' else ''
    for b in o['tekrar']:
        print(f"\n## {b['id']} {b['ad']} (önem {b['onem']})\n{b['oz']}")
        for x in b['blocks'] + (b.get('ayrinti') or []):
            if bl(x): print(bl(x))
        if b.get('kanun'): print('KANUN:', ' ¶ '.join(f"{m['m']}: {m['x']}" for m in b['kanun']))
        if b.get('karistirma'): print('KARIŞTIRMA:', ' ¶ '.join(b['karistirma'] if isinstance(b['karistirma'], list) else [b['karistirma']]))
        if b.get('sinav'): print('SINAV:', b['sinav'])
    print('\n=== VAR OLANLAR (tekrarlama)')
    for h in o['hap']: print('hap', h['b'], h['baslik'], '|', ' / '.join(s['s'] for s in h['sorular']))
    for t in o['dene']: print('dene', t['b'], (t.get('olay') or '')[:110], '|', t['s'])
    for k in o['kartlar']: print('kart', k['b'], k['on'])
    sys.exit()
D, hata, cur = {}, [], None
def bitir():
    global cur
    if cur: D[cur['dk']][cur['tur']].append(cur['o'])
    cur = None
dk = None
KAY = re.compile(r'^@(\w+)\s+(?:(okul|cikmis|kitap|not|ek)\s+)?\[(.+?)\]\s+(b\d+)(?:\s+z([123]))?(?:\s*::\s*(.+))?$')
def nd(s):
    a, _, b = s.partition('=>'); return a.strip(), b.strip()
for no, L in enumerate(open(sys.argv[2], encoding='utf-8'), 1):
    s = L.strip()
    if not s: continue
    if m := re.match(r'^# (d\d+)$', s): bitir(); dk = m[1]; D[dk] = {'hap': [], 'dene': [], 'kartlar': []}; continue
    if s[0] == '@':
        bitir(); m = KAY.match(s)
        if not m or not dk: hata.append(f'{no}: başlık hatalı {s[:80]}'); continue
        t, tur, kay, b, zor, bas = m.groups(); o = {'id': '', 'yeni': PARTI, 'kaynak': kay, 'b': b}
        if t == 'hap': o.update(tur=tur or 'not', baslik=bas or '', olay='', sorular=[], akil=''); cur = {'dk': dk, 'tur': 'hap', 'o': o, 't': t}
        elif t == 'kart': o.update(tur=tur or 'not', on='', arka=[], hatirla=''); cur = {'dk': dk, 'tur': 'kartlar', 'o': o, 't': t}
        elif t in ('uc', 'hata', 'degis', 'test'):
            o.update(zor=int(zor or 2), olay='', s='', c=[])
            if t != 'uc': o['tip'] = t
            cur = {'dk': dk, 'tur': 'dene', 'o': o, 't': t}
        else: hata.append(f'{no}: tür yok @{t}')
        continue
    if not cur: hata.append(f'{no}: öğe dışında satır {s[:60]}'); continue
    o, t = cur['o'], cur['t']; m = re.match(r'^(olay|s|k|u|z|d|on|h|akil):\s*(.+)$', s); a, v = (m[1], m[2]) if m else (None, None)
    if a == 'olay': o['olay'] = v
    elif a == 'akil' and t == 'hap': o['akil'] = v
    elif a == 'h' and t == 'kart': o['hatirla'] = v
    elif a == 'on' and t == 'kart': o['on'] = v
    elif a == 's' and t == 'hap': o['sorular'].append({'s': v, 'dikkat': ''})
    elif a == 's': o['s'] = v
    elif t == 'hap' and o['sorular'] and a in ('k', 'u', 'z', 'd'): o['sorular'][-1][{'k': 'kural', 'u': 'uygula', 'z': 'sonuc', 'd': 'dikkat'}[a]] = v
    elif t == 'hap' and o['sorular'] and s[0] == '|':
        r = [x.strip() for x in s.strip('|').split('|')]; tb = o['sorular'][-1].setdefault('tablo', {'bas': r, 'sat': []})
        if tb['bas'] is not r:
            if len(r) != len(tb['bas']): hata.append(f'{no}: tablo sütun sayısı')
            tb['sat'].append(r)
    elif t == 'hap' and o['sorular'] and s.startswith('- '): o['sorular'][-1].setdefault('cevap', []).append(s[2:])
    elif t == 'kart' and s.startswith('- '): o['arka'].append(s[2:])
    elif t == 'test' and re.match(r'^(I{1,3}|IV|V)\. ', s): o.setdefault('on', []).append(s.split('. ', 1)[1])
    elif s[0] in '-*!+=' and s[1:2] == ' ':
        x, n = nd(s[2:]); c = {'x': x, 'd': s[0] in '*!+', 'n': n}
        if (t, s[0]) not in {('uc', '-'), ('uc', '*'), ('test', '-'), ('test', '*'), ('hata', '-'), ('hata', '!'), ('degis', '+'), ('degis', '=')}: hata.append(f'{no}: {t} içinde {s[0]} olmaz')
        o['c'].append(c)
    else: hata.append(f'{no}: anlaşılmadı {s[:70]}')
bitir()
sade = lambda x: re.sub(r'\W+', '', x or '').casefold()
for i, Y in D.items():
    o = json.load(open(yol(i), encoding='utf-8')); bol = {b['id'] for b in o['tekrar']}
    for alan, on in (('hap', 'h'), ('dene', 't'), ('kartlar', 'k')):
        eski = [x for x in o[alan] if x.get('yeni') != PARTI]; n = max([int(x['id'][1:]) for x in eski if x['id'][1:].isdigit()] or [0])
        var = {sade(x.get('on') if alan == 'kartlar' else (x.get('olay') or '') + (x.get('s') or x.get('baslik') or '')) for x in eski}
        for x in Y[alan]:
            n += 1; x['id'] = f'{on}{n}'; a = sade(x.get('on') if alan == 'kartlar' else (x.get('olay') or '') + (x.get('s') or x.get('baslik') or ''))
            if x['b'] not in bol: hata.append(f"{i} {x['id']}: bölüm yok {x['b']}")
            if a in var: hata.append(f"{i} {x['id']}: aynısı var")
            var.add(a)
            if alan == 'kartlar' and (not x['on'] or not 1 <= len(x['arka']) <= 4): hata.append(f"{i} {x['id']}: kart eksik ya da 4 satırdan uzun")
            if x.get('tip') != 'hata' and alan == 'dene' and not x['s']: hata.append(f"{i} {x['id']}: s yok")
        if len(eski) + len(Y[alan]) < (20 if alan == 'kartlar' and Y[alan] else 0): hata.append(f'{i}: kart {len(eski) + len(Y[alan])} < 20')
        o[alan] = eski + Y[alan]
    D[i] = o
if hata: print('YAZILMADI\n' + '\n'.join(hata)); sys.exit(1)
for i, o in D.items():
    json.dump(o, open(yol(i), 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print(i, 'hap', len(o['hap']), 'dene', len(o['dene']), 'kart', len(o['kartlar']))
