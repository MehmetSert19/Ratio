#!/bin/bash
# Seçili derslerin değişmiş paket dosyalarını temiz bir çalışma kopyasında yayınlar.
# Kullanım: arac/kismi_yayin.sh "mesaj" ders1 [ders2 ...]   (ör. genel-kamu idare)
set -e
cd "$(dirname "$0")/.."
MSG="$1"; shift
W=$(mktemp -d)/wt
git worktree add -q "$W" origin/main
for d in "$@"; do for f in $(git status --short | grep -E "paket/$d-[^ ]*\.json" | awk '{print $2}'); do cp "$f" "$W/$f"; done; done
cd "$W"
python3 arac/yayinla.py
node "$OLDPWD/arac/smoke.js" 390 | grep -q "hata yok" || { echo SMOKE HATA; exit 1; }
git add paket index.html sw.js
git commit -qm "$MSG

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_017DYGgngiv9VfzULNw9Q4qW"
git push -q origin HEAD:main
cd "$OLDPWD"
git worktree remove --force "$W"
git fetch -q
# yerel arac commit'lerini koru: origin üzerine yeniden uygula
git rebase -q --autostash origin/main || { echo REBASE SORUNU; exit 1; }
echo "yayınlandı: $(git log --oneline -1 origin/main)"
