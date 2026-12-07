#!/bin/sh
# mermaid 11 + @mermaid-js/layout-elk → tek IIFE (window.mermaid, ELK kayıtlı). Çıktı geçici: arac/sema/cikti/mermaid-elk.js
D=$(dirname "$0"); T=$(mktemp -d)
printf "import mermaid from 'mermaid';\nimport elk from '@mermaid-js/layout-elk';\nmermaid.registerLayoutLoaders(elk);\nwindow.mermaid = mermaid;\n" > $T/giris.mjs
NODE_PATH=/opt/npm-tools/node_modules /opt/npm-tools/node_modules/.bin/esbuild $T/giris.mjs --bundle --format=iife --minify --log-level=warning --outfile="$D/../cikti/mermaid-elk.js"
