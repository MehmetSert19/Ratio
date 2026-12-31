#!/usr/bin/env python3
"""Durak destesini kurar: önce iskelet (şema) kartları, sonra çıkmış ve pratik hap cevapları. python3 arac/kamp/kart.py <ders> <dosya.txt>
# d3
@isk b2                      iskelet kartı; altında bir şema
s: Soru
~resim | ~b3.0 | ~p:p5_03    var olan şema (durağın resmi, bölümün n. şeması, Pratikler kartının ilk şeması)
~agac Ad | Kök               yeni şema; satırları "+" ile
+ Dal | açıklama | alt1; alt2
~kars Ad | Sol | Sağ         + ölçüt | sol | sağ
~akis Ad                     + başlık | açıklama
~karar Ad                    + soru | evet | hayır
~harita Ad | Merkez          + kol | açıklama
~zaman Ad                    + zaman | başlık | açıklama
- özet satırı (isteğe bağlı)
@kal k1 k2                   eski kart aynen kalır
@dz k5 [~şema]               eski kart sadeleşir: "s:" ve "-" satırları verilirse değişir
@olay okul [kaynak] b4       yeni kart (okul, cikmis, cikabilir, kitap, ek, not); ilk "-" satırı sonuç
Yazılmayan eski kart desteden çıkar; kimliği kartEski'ye yazılır, bir daha kullanılmaz."""
import json, os, re, sys
BU = os.path.dirname(os.path.abspath(__file__)); ders = sys.argv[1]; yol = lambda i: f'{BU}/{ders}/{i}.json'
D, dk, cur, hata = {}, None, None, []
for no, L in enumerate(open(sys.argv[2], encoding='utf-8'), 1):
    s = L.strip()
    if not s: continue
    if m := re.match(r'^# (d\d+)', s): dk = m[1]; D[dk] = []; cur = None; continue
    if s[0] == '@':
        p = s.split()
        if p[0] == '@kal': D[dk] += [{'_kal': x} for x in p[1:]]; cur = None; continue
        if p[0] == '@isk' and re.match(r'^b\d+$', p[1]): cur = {'tur': 'iskelet', 'b': p[1], 'on': '', 'arka': [], 'hatirla': ''}
        elif p[0] == '@dz': cur = {'_dz': p[1], **({'semaR': p[2][1:]} if len(p) > 2 else {})}
        elif m := re.match(r'^@olay (okul|cikmis|cikabilir|kitap|ek|not) \[(.+)\] (b\d+)(?: ~(\S+))?$', s): cur = {'tur': m[1], 'kaynak': m[2], 'b': m[3], 'on': '', 'arka': [], 'hatirla': '', **({'semaR': m[4]} if m[4] else {})}
        else: hata.append(f'{no}: {s[:80]}'); continue
        D[dk].append(cur); continue
    if cur is None: hata.append(f'{no}: öğe dışında {s[:60]}'); continue
    if s.startswith('s: '): cur['on'] = s[3:]
    elif s.startswith('h: '): cur['hatirla'] = s[3:]
    elif s.startswith('- '): cur.setdefault('arka', []).append(s[2:])
    elif s[0] == '~':
        t, _, r = s[1:].partition(' '); a = [x.strip() for x in r.split('|')]
        if not r: cur['semaR'] = t; continue
        cur['sema'] = {'t': 'sema', 'tip': t, 'ad': a[0], **({'kok': a[1], 'dal': []} if t == 'agac' else {'sol': a[1], 'sag': a[2], 'sat': []} if t == 'kars' else {'adim': []} if t in ('akis', 'karar') else {'merkez': a[1], 'kol': []} if t == 'harita' else {'nokta': []})}
    elif s.startswith('+ '):
        m = cur['sema']; a = [x.strip() for x in s[2:].split('|')]; t = m['tip']; x = lambda i: {'x': a[i]} if len(a) > i and a[i] else {}
        try:
            if t == 'agac': m['dal'].append({'b': a[0], **x(1), **({'alt': [z.strip() for z in a[2].split(';')]} if len(a) > 2 else {})})
            elif t == 'kars': m['sat'].append(a); assert len(a) == 3
            elif t == 'akis': m['adim'].append({'b': a[0], **x(1)})
            elif t == 'karar': m['adim'].append({'s': a[0], 'e': a[1], 'h': a[2]})
            elif t == 'harita': m['kol'].append({'b': a[0], **x(1)})
            elif t == 'zaman': m['nokta'].append({'z': a[0], 'b': a[1], **x(2)})
        except (IndexError, AssertionError): hata.append(f'{no}: sütun {s[:70]}')
    else: hata.append(f'{no}: anlaşılmadı {s[:70]}')
Y = {}
for i, K in D.items():
    o = json.load(open(yol(i), encoding='utf-8')); V = {k['id']: k for k in o['kartlar']}; esk = (o.get('kartEski') or '').split(); bol = {b['id'] for b in o['tekrar']}
    n = max(int(x[1:]) for x in list(V) + esk); yeni = []; onk = {k['on']: k['id'] for k in V.values()}
    for k in K:
        if '_kal' in k or '_dz' in k:
            e = V.get(k.get('_kal') or k['_dz'])
            if not e: hata.append(f"{i}: {k.get('_kal') or k['_dz']} yok"); continue
            e = {**e, **({'hatirla': ''} if k.get('on') else {}), **{a: b for a, b in k.items() if a[0] != '_'}}
        else:
            if k['on'] in onk: e = {'id': onk[k['on']], **k}       # yeniden çalıştırınca aynı kimlik
            else: n += 1; e = {'id': f'k{n}', **k}
            if e['b'] not in bol: hata.append(f"{i}: {e['on'][:40]} bölüm {e['b']} yok")
        if e['tur'] != 'iskelet' and not e.get('arka') or not e['on']: hata.append(f"{i}: boş {e['on'][:50]}")
        e['arka'] = e.get('arka') or []; yeni.append(e)
    kal = [e['id'] for e in yeni]
    if len(set(kal)) != len(kal): hata.append(f'{i}: kart iki kez {[x for x in kal if kal.count(x) > 1]}')
    o['kartlar'] = yeni; o['kartEski'] = ' '.join(esk + [x for x in V if x not in kal])
    if not o['kartEski']: del o['kartEski']
    Y[i] = o; isk = sum(e['tur'] == 'iskelet' for e in yeni); pr = sum(e['tur'] in ('okul', 'cikmis', 'kitap', 'cikabilir') for e in yeni)
    print(f"{ders} {i}: {len(yeni)} kart, iskelet {isk}, çıkmış ve pratik {pr}, öteki {len(yeni) - isk - pr}")
if hata: print('HATA', *hata, sep='\n'); sys.exit(1)
for i, o in Y.items(): json.dump(o, open(yol(i), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
