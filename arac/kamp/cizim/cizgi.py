"""Kamp çizimleri için küçük SVG yardımcıları. Genişlik 340 birim (telefon kartı ~326 px); yazı en az 12 birim.
Renkler kamp.css'teki .km-cz sınıflarından gelir (açık/koyu tema). data-k = çizimin hangi adıma ait olduğu."""
import math, re
W = 340
f = lambda v: ('%.1f' % v).rstrip('0').rstrip('.') if isinstance(v, float) else str(v)
def yol(P, kapa=False): return 'M' + 'L'.join(f'{f(float(x))} {f(float(y))}' for x, y in P) + ('Z' if kapa else '')
def p(d, c): return f'<path class="{c}" d="{d}"/>'
def cizgi(P, c): return p(yol(P), c)
def alan(P, c): return p(yol(P, True), c)
def kutu(x, y, w, h, c, r=0): return f'<rect class="{c}" x="{f(x)}" y="{f(y)}" width="{f(w)}" height="{f(h)}"' + (f' rx="{r}"' if r else '') + '/>'
def daire(x, y, r, c): return f'<circle class="{c}" cx="{f(float(x))}" cy="{f(float(y))}" r="{f(float(r))}"/>'
def elips(x, y, a, b, c): return f'<ellipse class="{c}" cx="{f(x)}" cy="{f(y)}" rx="{f(a)}" ry="{f(b)}"/>'
def t(x, y, s, c='', a='m'):
    """a: s baş, m orta, e son; satırlar | ile ayrılır (14 birim)"""
    return ''.join(f'<text class="{("x" + a + " " + c).strip()}" x="{f(x)}" y="{f(y + i * 14)}">{q.replace("&", "&amp;").replace("<", "&lt;")}</text>' for i, q in enumerate(s.split('|')))
def g(k, *ic): return f'<g data-k="{k}">' + ''.join(ic) + '</g>'
def no(x, y, n, c=''): return f'<g class="no {c}"><circle cx="{f(x)}" cy="{f(y)}" r="9"/><text x="{f(x)}" y="{f(y + 4.3)}">{n}</text></g>'
def ok(P, c='yl'):
    """ucu oklu yol"""
    (x1, y1), (x2, y2) = P[-2], P[-1]; a = math.atan2(y2 - y1, x2 - x1)
    u = [(x2, y2)] + [(x2 - 8 * math.cos(a + s), y2 - 8 * math.sin(a + s)) for s in (.45, -.45)]
    son = (x2 - 6 * math.cos(a), y2 - 6 * math.sin(a))
    return cizgi(list(P[:-1]) + [son], c) + alan(u, c + 'u')
def olcu(x1, x2, y, s, c='', ust=True):
    return cizgi([(x1, y), (x2, y)], 'ol') + cizgi([(x1, y - 4), (x1, y + 4)], 'ol') + cizgi([(x2, y - 4), (x2, y + 4)], 'ol') + t((x1 + x2) / 2, y - 5 if ust else y + 14, s, c or 'k')
def gemi(x, y, c='gm', s=1.0, yon=1):
    """üstten görünen gemi; (x,y) orta, yon derece"""
    P = [(-9, -4), (4, -4), (10, 0), (4, 4), (-9, 4)]; a = math.radians(yon if abs(yon) > 1 else (0 if yon == 1 else 180))
    return alan([(x + s * (u * math.cos(a) - v * math.sin(a)), y + s * (u * math.sin(a) + v * math.cos(a))) for u, v in P], c)
def carpi(x, y, r=6): return cizgi([(x - r, y - r), (x + r, y + r)], 'cr') + cizgi([(x - r, y + r), (x + r, y - r)], 'cr')
def tik(x, y): return cizgi([(x - 6, y), (x - 2, y + 5), (x + 7, y - 6)], 'tk')
def ada(x, y, a=8, b=5): return elips(x, y, a, b, 'kr')
def svg(h, alt, *ic):   # sınıflar z- önekiyle çıkar: uygulamanın .ic, .es, .dl gibi genel sınıflarıyla çakışmasın
    s = ''.join(ic); s = re.sub(r'class="([^"]*)"', lambda m: 'class="' + ' '.join('z-' + c for c in m.group(1).split()) + '"', s)
    return f'<svg viewBox="0 0 {W} {h}" role="img" aria-label="{alt}">{s}</svg>'
def zarf(P, r, x1, x2, adim=4, taban=None, yon=-1):
    """P noktalarından r uzaklıktaki dış sınır (y ekseninde, yon=-1 yukarı)"""
    S = []; x = x1
    while x <= x2:
        L = [py + yon * math.sqrt(r * r - (x - px) ** 2) for px, py in P if abs(x - px) <= r]
        if taban is not None: L.append(taban)
        if L: S.append((x, min(L) if yon < 0 else max(L)))
        x += adim
    return S
def ara(P, n=6):
    """çoklu çizginin üstüne sık nokta"""
    S = []
    for (a, b), (c, d) in zip(P, P[1:]):
        m = max(1, int(math.hypot(c - a, d - b) / n)); S += [(a + (c - a) * i / m, b + (d - b) * i / m) for i in range(m)]
    return S + [P[-1]]
