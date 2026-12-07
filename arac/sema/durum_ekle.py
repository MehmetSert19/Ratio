# Kullanım: python3 arac/sema/durum_ekle.py id[=not] ...  — cikti/<id>.svg boyutuyla DURUM.md'ye "tamam" satırı ekler/günceller (diğer satırlara dokunmaz)
import sys, os, re
S = os.path.dirname(os.path.abspath(__file__)); p = os.path.join(S, 'DURUM.md'); t = open(p).read()
for a in sys.argv[1:]:
    i, _, n = a.partition('=')
    kb = os.path.getsize(os.path.join(S, 'cikti', i + '.svg')) / 1024
    d = 'şüpheli: boyut' if kb > 60 else 'tamam'
    row = f'| {i} | {d} | {kb:.1f} KB | {n} |'
    if re.search(rf'^\| {i} \|.*$', t, re.M): t = re.sub(rf'^\| {i} \|.*$', row, t, flags=re.M)
    else: t = t.rstrip('\n') + '\n' + row + '\n'
open(p, 'w').write(t)
