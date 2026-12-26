// Junta www/ en un solo index.html para la página pública: node herramientas/armar-web.mjs [carpeta]
import { readFileSync as r, writeFileSync as w, copyFileSync as c } from 'fs';
const out = process.argv[2] || '.';
const css = r('www/css/app.css', 'utf8').replace(/url\(\.\.\/(fonts\/[^)]+)\)/g, (_, f) => `url(data:font/woff2;base64,${r('www/' + f).toString('base64')})`);
const html = r('www/index.html', 'utf8').replace('<link rel="stylesheet" href="css/app.css">', () => `<style>${css}</style>`).replace(/<script src="([^"]+)"><\/script>/g, (_, f) => `<script>\n${r('www/' + f, 'utf8')}\n</script>`);
w(out + '/index.html', html);
w(out + '/sw.js', r('www/sw.js', 'utf8').replace(/const BASE = \[.*?\];/s, "const BASE = ['./', 'index.html', 'icono-192.png'];").replace("'ratito-1'", `'ratito-${Date.now()}'`).replace('fetch(e.request).then', "fetch(e.request, { cache: 'no-cache' }).then"));
for (const f of ['manifest.json', 'icono-192.png', 'icono-512.png', 'icono-512-m.png']) c('www/' + f, out + '/' + f);
