"""Düz metinden Ayrıntı kutusu / kart ekler (JSON elle yazılmaz). python3 arac/kamp/ekle.py <ders> <dosya.txt>
Biçim:
## d1/b2                       ← kamp bölümü; ayrıntısı bu dosyadakiyle DEĞİŞTİRİLİR (yeniden çalıştırmak güvenli)
notlar: idare-k1 | Teşkilat    ← en az bir satır
Paragraf metni (her satır bir paragraf)
- madde            1. sıralı madde        > örnek
| Sütun | Sütun |  ilk satır başlık, sonrakiler satır (2–4 sütun)
++ Hızlı tekrara eklenecek tek cümle (bölümün blocks'una paragraf olur; varsa yinelenmez)
!! Karıştırma maddesi (varsa yinelenmez)
@kart Ön yüz sorusu => arka satır 1 // arka satır 2 [Ders notu · konu]"""
import json, os, re, sys
BU = os.path.dirname(os.path.abspath(__file__)); ders, dosya = sys.argv[1:3]
D = {}
def durak(i):
    if i not in D: D[i] = json.load(open(f'{BU}/{ders}/{i}.json', encoding='utf-8'))
    return D[i]
hata, say, cur = [], [0, 0, 0], None
def kapat():
    if cur and cur['ay']: cur['b']['ayrinti'] = cur['ay']; say[0] += 1
    if cur and cur['not']: cur['b']['notlar'] = cur['not']
for no, L in enumerate(open(dosya, encoding='utf-8'), 1):
    s = L.strip()
    if not s: 
        if cur: cur['son'] = None
        continue
    if s.startswith('## '):
        kapat(); m = re.match(r'## (d\d+)/(b\d+)', s)
        b = m and next((x for x in durak(m[1])['tekrar'] if x['id'] == m[2]), None)
        if not b: hata.append(f'{no}: bölüm yok {s}'); cur = None; continue
        cur = {'d': m[1], 'b': b, 'ay': [], 'not': [], 'son': None}; continue
    if not cur: hata.append(f'{no}: bölüm dışında satır'); continue
    ay = cur['ay']
    if s.startswith('notlar:'):
        p, _, ad = s[7:].partition('|'); cur['not'].append({'p': p.strip(), 'ad': ad.strip()})
        if not os.path.exists(f'{BU}/../../paket/{p.strip()}.json') or not ad.strip(): hata.append(f'{no}: notlar hatalı {s}')
    elif s.startswith('++ '):
        x = s[3:].strip()
        if not any(k.get('x') == x for k in cur['b']['blocks']): cur['b']['blocks'].append({'t': 'p', 'x': x}); say[1] += 1
    elif s.startswith('!! '):
        x = s[3:].strip(); K = cur['b'].setdefault('karistirma', [])
        if x not in K: K.append(x); say[1] += 1
    elif s.startswith('@kart '):
        m = re.match(r'@kart (.+?) => (.+?)(?: \[([^\]]+)\])?$', s)
        if not m: hata.append(f'{no}: kart biçimi'); continue
        K = durak(cur['d'])['kartlar']
        if any(k['on'] == m[1] for k in K): continue
        yeni = 1 + max(int(re.sub(r'\D', '', k['id'])) for k in K)
        K.append({'id': f'k{yeni}', 'tur': 'not', 'kaynak': m[3] or 'Ders notu', 'b': cur['b']['id'], 'on': m[1], 'arka': [a.strip() for a in m[2].split('//')], 'hatirla': ''}); say[2] += 1
    elif s.startswith('|'):
        r = [c.strip() for c in s.strip('|').split('|')]
        if cur['son'] == 'tablo':
            if len(r) != len(ay[-1]['bas']): hata.append(f'{no}: sütun sayısı')
            ay[-1]['sat'].append(r)
        else: ay.append({'t': 'tablo', 'bas': r, 'sat': []}); cur['son'] = 'tablo'
    elif s.startswith('- ') or re.match(r'\d+\. ', s):
        t = 'ul' if s[0] == '-' else 'ol'; x = s[2:].strip() if t == 'ul' else re.sub(r'^\d+\. ', '', s)
        if cur['son'] == t: ay[-1]['items'].append(x)
        else: ay.append({'t': t, 'items': [x]}); cur['son'] = t
    elif s.startswith('> '): ay.append({'t': 'ornek', 'x': s[2:]}); cur['son'] = None
    else: ay.append({'t': 'p', 'x': s}); cur['son'] = None
kapat()
if hata: print('\n'.join(hata)); print('HİÇBİR ŞEY YAZILMADI'); sys.exit(1)
for i, o in D.items(): json.dump(o, open(f'{BU}/{ders}/{i}.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'{ders}: {say[0]} ayrıntı, {say[1]} hızlı ek, {say[2]} yeni kart → ' + ', '.join(D))
