// .js tanımlarındaki "k: <sayı>" ölçeğini orijinal genişliğe göre ayarlar (iki geçiş: ölç → yaz).
// Kullanım: node arac/sema/olcek.js <id>...   Tanımda "// hedefW: 885" varsa genişlik hedefi odur (ör. alttaki tablo kırpıntısı atıldıysa).
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const S = __dirname, ids = process.argv.slice(2);
execFileSync('node', [path.join(S, 'ciz.js'), ...ids, '--yazma'], { stdio: 'inherit' });
for (const id of ids) {
  const f = path.join(S, 'tanim', id + '.js'); let m = fs.readFileSync(f, 'utf8');
  const svg = fs.readFileSync(path.join(S, 'cikti', id + '.svg'), 'utf8');
  const w = +/<svg[^>]*?width="([\d.]+)/.exec(svg)[1];
  const o = execFileSync('python3', ['-c', `from PIL import Image;import glob;print(Image.open(glob.glob('${S}/orijinal/${id}.*')[0]).size[0])`]).toString().trim();
  const hedef = +((/hedefW:\s*(\d+)/.exec(m) || [])[1] || o);
  const k0 = +(/\bk:\s*([\d.]+)/.exec(m)[1]);
  const k = +(k0 * hedef / w).toFixed(3);
  m = m.replace(/\bk:\s*[\d.]+/, 'k: ' + k); fs.writeFileSync(f, m);
  console.log(id, 'genişlik', w, '→ hedef', hedef, 'k', k0, '→', k);
}
execFileSync('node', [path.join(S, 'ciz.js'), ...ids, '--yazma'], { stdio: 'inherit' });
