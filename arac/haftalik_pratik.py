#!/usr/bin/env python3
"""Haftalık pratik çözümünü (pratik-olay-cozumu becerisinin HTML'i) Ratio paketine çevirir.

Kullanım (depo kökünde):
  python3 -I arac/haftalik_pratik.py ayar.json
ayar.json: {"html": ".../cozum.html", "ders": "anayasa", "konu": "h5", "no": "H5",
            "ad": "Haftalık pratik: ...", "lead": "...", "kaynak": "Haftalık pratik · ...",
            "etiket": "Pratik Çalışma V"}
İsteğe bağlı "sorular": [{"etiket", "olay": [...], "soru"}] sırayla her sorunun olayını ve sorusunu kendi
sözcüklerimizle verir (depo herkese açık: pratik kâğıdı ve kitap alıntısı aynen konmaz). "cikmisNot" alt notu değiştirir.
Çıktı: paket/<ders>-<konu>.json. Ardından katalog.json'a konu satırı eklenir (bu betik ekler/günceller)
ve `python3 arac/yayinla.py` çalıştırılır.

Paket biçimi borclar-h1.json ile aynıdır: oku = her olayın konu anlatımı + "Bir bakışta";
cikmis = her alt soru (tur: haftalik), olay metni aynen, yanıt = ayrıntılı çözüm + kısa cevap,
ckart = kısa cevabın cümleleri (her biri çözümden birebir alıntı).
"""
import json, re, sys, os
from bs4 import BeautifulSoup, NavigableString, Tag

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')


def sp(s):
    return re.sub(r'\s+', ' ', s or '').strip()


def inline(el, skip=()):
    """Öğenin metni; <b>/<strong> → **…**. skip: atlanacak alt öğeler."""
    out = []

    def walk(n):
        if isinstance(n, NavigableString):
            out.append(str(n))
            return
        if not isinstance(n, Tag) or n in skip:
            return
        if n.name in ('script', 'style', 'sup'):
            return
        if n.name == 'br':
            out.append(' ')
            return
        if n.name in ('b', 'strong'):
            t = sp(n.get_text(' '))
            if t:
                out.append(' **' + t + '** ')
            return
        for c in n.children:
            walk(c)
        if n.name in ('p', 'div', 'li', 'h4', 'h3'):
            out.append(' ')

    walk(el)
    s = sp(''.join(out))
    s = re.sub(r'\*\*\s*\*\*', ' ', s)
    s = re.sub(r'\s+([,.;:)!?])', r'\1', s)
    s = re.sub(r'\(\s+', '(', s)
    return sp(s)


def cls(el):
    return el.get('class') or [] if isinstance(el, Tag) else []


def head_and_rest(el, sel):
    h = el.select_one(sel)
    ht = sp(h.get_text(' ')) if h else ''
    return ht, inline(el, skip=(h,) if h else ())


def table_block(t):
    rows = t.find_all('tr')
    if not rows:
        return None
    head, body = None, []
    for r in rows:
        cells = r.find_all(['th', 'td'])
        vals = [inline(c) for c in cells]
        if head is None and all(c.name == 'th' for c in cells):
            head = vals
        else:
            body.append(vals)
    if head is None and body:
        head, body = body[0], body[1:]
    return {'t': 'table', 'head': head, 'rows': body}


def tl_block(el):
    items = []
    for it in el.select('div.it'):
        d = it.select_one('.d')
        x = it.select_one('.x')
        dt = sp(d.get_text(' ')) if d else ''
        xt = inline(x) if x else inline(it)
        items.append({'ad': dt, 'x': xt})
    return {'t': 'akis', 'h': '', 'items': items}


def conv(el):
    """Bir HTML öğesini blok listesine çevirir."""
    if isinstance(el, NavigableString):
        t = sp(str(el))
        return [{'t': 'p', 'x': t}] if t else []
    if not isinstance(el, Tag):
        return []
    c = cls(el)
    n = el.name
    if n in ('style', 'script', 'span') and 'chip' not in c:
        t = inline(el) if n == 'span' else ''
        return [{'t': 'p', 'x': t}] if t else []
    if n in ('h1', 'h2', 'h3'):
        t = inline(el)
        return [{'t': 'h', 'x': t}] if t else []
    if n == 'h4':
        num = el.select_one('span.n')
        t = inline(el, skip=(num,) if num else ())
        if num:
            t = sp(num.get_text()) + '. ' + t
        return [{'t': 'h', 'x': t}] if t else []
    if n == 'p':
        t = inline(el)
        return [{'t': 'p', 'x': t}] if t else []
    if n in ('ul', 'ol'):
        items = [inline(li) for li in el.find_all('li', recursive=False)]
        items = [i for i in items if i]
        return [{'t': n, 'items': items}] if items else []
    if n == 'table':
        b = table_block(el)
        return [b] if b else []
    if n == 'div':
        if 'law' in c:
            h, x = head_and_rest(el, '.t, b.h')
            return [{'t': 'box', 'k': 'not', 'l': 'Olayda verilen madde' if 'given' in c else 'Madde metni', 'h': h, 'x': x}]
        if 'tip' in c:
            h, x = head_and_rest(el, 'b.h')
            l, _, rest = h.partition(' · ')
            return [{'t': 'box', 'k': 'sinav', 'l': l or 'Sınav ipucu', 'h': rest, 'x': x}]
        if 'note' in c or 'gorus' in c or 'mini' in c:
            h, x = head_and_rest(el, 'b.h, h4, .h, b')
            return [{'t': 'box', 'k': 'ipucu' if 'mini' in c else 'not', 'l': h or 'Not', 'h': '', 'x': x}]
        if 'tl' in c:
            return [tl_block(el)]
        if 'bar' in c:
            items = []
            for m in el.select('.m'):
                parts = [sp(s.get_text(' ')) for s in m.find_all('span')]
                items.append(' · '.join(p for p in parts if p))
            return [{'t': 'ul', 'items': items}] if items else []
        if 'kisa' in c or 'olay-head' in c or 'q-list' in c:
            return []
        if 'art' in c:
            t = inline(el)
            return [{'t': 'h', 'x': t}] if t else []
        # genel kapsayıcı: blok çocuk varsa onları çevir, yoksa paragraf
        if any(isinstance(ch, Tag) and ch.name in ('p', 'div', 'ul', 'ol', 'table', 'h2', 'h3', 'h4') for ch in el.children):
            out = []
            buf = []
            for ch in el.children:
                if isinstance(ch, Tag) and ch.name in ('p', 'div', 'ul', 'ol', 'table', 'h2', 'h3', 'h4', 'h1'):
                    if buf:
                        t = sp(' '.join(buf))
                        if t:
                            out.append({'t': 'p', 'x': t})
                        buf = []
                    out += conv(ch)
                else:
                    buf.append(inline(ch) if isinstance(ch, Tag) else str(ch))
            if buf:
                t = sp(' '.join(buf))
                if t:
                    out.append({'t': 'p', 'x': t})
            return out
        t = inline(el)
        return [{'t': 'p', 'x': t}] if t else []
    t = inline(el)
    return [{'t': 'p', 'x': t}] if t else []


def chip_phase(el):
    t = sp(el.get_text(' ')).upper()
    if 'KONU' in t:
        return 'konu'
    if 'OLAY' in t or 'METİN' in t or 'SORU' in t:
        return 'olay'
    if 'ÇÖZÜM' in t:
        return 'cozum'
    if 'KISA' in t:
        return 'kisa'
    return None


def flat_children(sec):
    """Bölümün öğelerini sırayla verir; chip'leri ve büyük kapsayıcıları açar."""
    for ch in sec.children:
        if not isinstance(ch, Tag):
            if sp(str(ch)):
                yield ch
            continue
        yield ch


def sentences(s):
    parts = re.split(r'(?<=[.!?])\s+(?=[A-ZÇĞİÖŞÜ0-9(“"])', s)
    return [p.strip() for p in parts if len(p.strip()) > 2]


def bold_terms(blocks, k=5):
    seen = []
    for b in blocks:
        txt = ' '.join([b.get('x', '') or ''] + (b.get('items') or []) + [' '.join(r) for r in (b.get('rows') or [])])
        for m in re.findall(r'\*\*(.+?)\*\*', txt):
            m = m.strip(' :.')
            if 2 < len(m) < 40 and m not in seen:
                seen.append(m)
    if len(seen) < k:
        for b in blocks:
            if b['t'] == 'h':
                w = re.sub(r'^[a-zçğıöşü0-9]+\)\s*', '', b['x']).strip()
                if w and w not in seen:
                    seen.append(w[:40])
    return seen[:k]


def soru_etiket(title, soru, h, i):
    m = re.match(r'(?:SORU|Soru)\s*(\d+)', soru)
    if m:
        lab = 'Soru ' + m.group(1)
        sub = re.match(r'([a-z])\)', h)
        return lab + (sub.group(1) if sub else '')
    t = re.sub(r'\s*·\s*Soru.*$', '', title)
    return '%s · Soru %d' % (t, i + 1)


def parse(cfg):
    soup = BeautifulSoup(open(cfg['html'], encoding='utf-8').read(), 'lxml')
    secs = soup.select('section[id^=olay]')
    oku, cikmis = [], []
    qn = 0
    for si, sec in enumerate(secs, 1):
        oh = sec.select_one('div.olay-head')
        title = sp(oh.find('h1').get_text(' ')) if oh and oh.find('h1') else 'Olay %d' % si
        topic_el = oh.select_one('.topic') if oh else None
        topic = sp(topic_el.get_text(' · ')) if topic_el else ''
        topic = re.sub(r'(\s·\s)+', ' · ', topic)
        phase = None
        konu, olay, laws, qlist, pre, qs = [], [], [], [], [], []
        kisa_rows = []
        elems = list(sec.descendants)
        # sıralı yürüyüş: chip'ler ve üst düzey bloklar
        def walk(container):
            nonlocal phase
            for ch in container.children:
                if not isinstance(ch, Tag):
                    if sp(str(ch)) and phase == 'cozum':
                        tgt = qs[-1]['blocks'] if qs else pre
                        tgt.append({'t': 'p', 'x': sp(str(ch))})
                    continue
                c = cls(ch)
                if 'chip' in c:
                    ph = chip_phase(ch)
                    if ph:
                        phase = ph
                    continue
                if 'olay-head' in c or 'headband' in c or 'hband' in c:
                    continue
                if 'kisa' in c:
                    for r in ch.select('div.row'):
                        k = r.select_one('.k')
                        v = r.select_one('.verdict')
                        kt = sp(k.get_text()) if k else ''
                        body = inline(r, skip=tuple(x for x in (k, v) if x))
                        kisa_rows.append({'k': kt, 'x': body, 'v': sp(v.get_text(' ')) if v else ''})
                    continue
                if phase == 'konu':
                    konu.extend(conv(ch))
                elif phase == 'olay':
                    if 'soru' in c:
                        walk_soru(ch)
                    else:
                        konu_or = conv(ch)
                        olay.extend(b['x'] for b in konu_or if b['t'] == 'p')
                elif phase == 'cozum':
                    if ch.name == 'h3' and 'q' in c:
                        qs.append({'h': inline(ch), 'blocks': []})
                        continue
                    tgt = qs[-1]['blocks'] if qs else pre
                    tgt.extend(conv(ch))
                else:
                    if ch.name in ('div', 'section') and ch.find(class_='chip'):
                        walk(ch)

        def walk_soru(el):
            for ch in el.children:
                if not isinstance(ch, Tag):
                    if sp(str(ch)):
                        olay.append(sp(str(ch)))
                    continue
                c = cls(ch)
                if 'olaytext' in c:
                    for b in conv(ch):
                        if b['t'] == 'p':
                            olay.append(b['x'])
                        elif b['t'] in ('ul', 'ol'):
                            olay.extend(b['items'])
                        elif b['t'] == 'h':
                            olay.append('**' + b['x'] + '**')
                        elif b['t'] == 'table':
                            olay.append(' / '.join(' · '.join(r) for r in [b['head']] + b['rows']))
                elif 'q-list' in c:
                    for p in ch.find_all(['p', 'li', 'div'], recursive=False) or [ch]:
                        t = inline(p)
                        if t:
                            qlist.append(t)
                elif 'law' in c:
                    laws.extend(conv(ch))
                else:
                    for b in conv(ch):
                        if b['t'] == 'box':
                            laws.append(b)
                        elif b['t'] == 'p':
                            olay.append(b['x'])
                        elif b['t'] == 'h':
                            olay.append('**' + b['x'] + '**')
                        elif b['t'] in ('ul', 'ol'):
                            olay.extend(b['items'])

        walk(sec)
        # şık karşılaştırması gibi soru olmayan başlıkları önceki soruya ekle
        real = []
        for q in qs:
            if real and re.match(r'(şıkların|sorular[ıi]n) karşılaştırması', q['h'], re.I):
                real[-1]['blocks'].append({'t': 'h', 'x': q['h']})
                real[-1]['blocks'].extend(q['blocks'])
            else:
                real.append(q)
        qs = real
        if not qs:
            qs = [{'h': title, 'blocks': pre}]
            pre = []
        # oku bölümü
        oku.append({'id': 's%d' % si, 'no': '§%d' % si, 'ad': title + ' · konu anlatımı', 'soru': '', 'src': ['HP'],
                    'blocks': ([{'t': 'p', 'x': topic}] if topic else []) + konu})
        # kısa cevapları sorulara dağıt
        def qnum(i, q):
            m = re.match(r'(?:Soru\s*)?(\d+)', q['h'])
            return m.group(1) if m else None
        assign = [[] for _ in qs]
        if len(kisa_rows) == len(qs):
            for i, r in enumerate(kisa_rows):
                assign[i].append(r)
        else:
            nums = [qnum(i, q) for i, q in enumerate(qs)]
            for r in kisa_rows:
                lab = r['k'] or r['x'][:4]
                m = re.match(r'(\d+)', lab)
                hit = [i for i, nn in enumerate(nums) if m and nn == m.group(1)]
                if hit:
                    assign[hit[0]].append(r)
                else:
                    for a in assign:
                        a.append(r)
        olay_full = [o for o in olay if o]
        for b in laws:
            if b['t'] == 'box':
                olay_full.append('**' + (b.get('h') or 'Madde') + ':** ' + b.get('x', ''))
        for i, q in enumerate(qs):
            qn += 1
            if len(qlist) == len(qs):
                soru = re.sub(r'^\d+[.)]\s*', '', qlist[i])
            elif qlist:
                soru = sp(' '.join(re.sub(r'^\d+[.)]\s*', '', x) for x in qlist)) + ' — ' + re.sub(r'^Soru\s*\d+\s*·\s*', '', q['h'])
            else:
                soru = q['h']
            rows = assign[i]
            kisa_txt = sp(' '.join(((r['k'] + ' ') if len(rows) > 1 and r['k'] else '') + r['x'] for r in rows))
            verdict = ' · '.join(r['v'] for r in rows if r['v'])
            yanit = list(pre) + [{'t': 'h', 'x': q['h']}] + q['blocks']
            if kisa_txt:
                yanit.append({'t': 'box', 'k': 'ipucu', 'l': 'Kısa cevap', 'h': verdict, 'x': kisa_txt})
            cevap = []
            for r in rows:
                for s in sentences(r['x']):
                    x = s if not (len(rows) > 1 and r['k']) else s
                    cevap.append({'x': x, 'kanit': s})
            entry = {
                'cekirdek': True, 'puan': 0, 'max': 20, 'dk': 20, 'kaynak': 'HP',
                'yanitAd': 'Hazırlanan çözüm', 'goster': 'Çözümü göster', 'pill': '',
                'etiket': '%s · %s' % (cfg['etiket'], soru_etiket(title, soru, q['h'], i)),
                'tur': 'haftalik', 'kisa': topic or title,
                'olay': olay_full, 'soru': soru, 'yanit': yanit, 'id': 'q%d' % qn,
            }
            if cevap:
                entry['ckart'] = {'cevap': cevap, 'on': soru if len(soru) < 260 else soru[:257].rstrip() + '…',
                                  'hatirla': verdict or (sentences(kisa_txt)[0] if kisa_txt else '')}
            cikmis.append(entry)
    # Bir bakışta
    oz = soup.select_one('section#ozet')
    if oz:
        bl = []
        for ch in oz.children:
            if isinstance(ch, Tag) and 'olay-head' not in cls(ch):
                bl.extend(conv(ch))
        if bl:
            oku.append({'id': 's%d' % (len(oku) + 1), 'no': '§%d' % (len(oku) + 1), 'ad': 'Bir bakışta', 'soru': '', 'src': ['HP'], 'blocks': bl})
    return oku, cikmis


def build(cfg):
    oku, cikmis = parse(cfg)
    if cfg.get('sorular'):
        assert len(cfg['sorular']) == len(cikmis), (cfg['konu'], len(cfg['sorular']), len(cikmis))
        for q, o in zip(cikmis, cfg['sorular']):
            q['etiket'] = '%s · %s' % (cfg['etiket'], o['etiket'])
            q['olay'], q['soru'] = o.get('olay') or [], o['soru']
            if q.get('ckart'):
                q['ckart']['on'] = o['soru'] if len(o['soru']) < 260 else o['soru'][:257].rstrip() + '…'
    names = [s['ad'] for s in oku]
    pkg = {
        'v': 3, 'ders': cfg['ders'], 'konu': cfg['konu'], 'no': cfg['no'], 'ad': cfg['ad'], 'lead': cfg['lead'],
        'sonraki': None, 'otomatik': True,
        'kaynak': {'HP': cfg['kaynak']}, 'kaynakKisa': {'HP': 'Haftalık pratik'}, 'secAd': {},
        'harita': None, 'isinma': [], 'oku': oku,
        'bos': {'prompt': 'Kitap kapalı. “%s” konusunu baştan sona yaz: %s.' % (cfg['ad'], ' · '.join(names)),
                'dk': max(6, 3 * len(names)), 'iskelet': names,
                'kp': [{'id': 'b%d' % (i + 1), 'x': s['ad'], 'cards': [], 'kw': bold_terms(s['blocks'])} for i, s in enumerate(oku)]},
        'kartlar': [], 'ayirt': {}, 'pratik': {}, 'cikmis': cikmis,
        'cikmisAd': 'Haftalık pratik soruları',
        'cikmisNot': cfg.get('cikmisNot') or 'Olay metinleri ve sorular haftalık pratikten; çözümler bu pratik için hazırlanıp ikinci bir kontrolden geçen çözümdür (hocanın cevap anahtarı değildir). Varsayımlar her çözümün başındaki “Ön tespit” kutusunda.',
        'radar': {'c': 0, 'p': len(cikmis), 's': 0, 'sinavlar': [], 'notlar': []},
        'zengin': True,
    }
    out = os.path.join(ROOT, 'paket', '%s-%s.json' % (cfg['ders'], cfg['konu']))
    with open(out, 'w', encoding='utf-8') as f:
        json.dump(pkg, f, ensure_ascii=False, separators=(',', ':'))
    # katalog
    kp = os.path.join(ROOT, 'paket', 'katalog.json')
    kat = json.load(open(kp, encoding='utf-8'))
    d = next(x for x in kat['dersler'] if x['id'] == cfg['ders'])
    n = len(cikmis)
    row = {'id': cfg['konu'], 'no': cfg['no'], 'ad': cfg['ad'], 'grup': 'Haftalık pratikler',
           'not': cfg.get('not') or '%d olay, %d soru' % (len([s for s in oku if s['ad'] != 'Bir bakışta']), n),
           'paket': True,
           'st': {'c': 0, 'p': n, 's': 0, 'k': 0, 'i': 0, 'a': 0, 'f': 0, 'z': 1,
                  'ck': sum(1 for q in cikmis if q.get('ckart')), 'ce': 0, 'cz': sum(1 for q in cikmis if q.get('ckart'))}}
    ks = [k for k in d['konular'] if k['id'] != cfg['konu']]
    ks.append(row)
    # haftalık pratikleri numaraya göre sırala, diğerlerinin sırasını koru
    hp = sorted([k for k in ks if k.get('grup') == 'Haftalık pratikler'], key=lambda k: int(re.sub(r'\D', '', k['id']) or 0))
    d['konular'] = [k for k in ks if k.get('grup') != 'Haftalık pratikler'] + hp
    if isinstance(d.get('materyal'), list):
        lab = cfg.get('materyal')
        if lab and lab not in d['materyal']:
            d['materyal'].append(lab)
    with open(kp, 'w', encoding='utf-8') as f:
        json.dump(kat, f, ensure_ascii=False, separators=(',', ':'))
    print(out, 'oku', len(oku), 'soru', n)


if __name__ == '__main__':
    for p in sys.argv[1:]:
        cfgs = json.load(open(p, encoding='utf-8'))
        for cfg in (cfgs if isinstance(cfgs, list) else [cfgs]):
            build(cfg)
