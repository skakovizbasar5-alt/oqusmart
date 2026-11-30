// Құрастыру: React+TS → бір өзін-өзі қамтитын index.html (dist/)
import { build } from '/opt/npm-tools/node_modules/esbuild/lib/main.js';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
const r = await build({
  entryPoints: ['src/main.tsx'], bundle: true, minify: true, write: false, format: 'iife', target: 'es2020',
  jsx: 'automatic', nodePaths: ['/home/claude/.npm-global/lib/node_modules'],
  define: { 'process.env.NODE_ENV': '"production"' }, legalComments: 'none', charset: 'utf8', logLevel: 'warning',
});
const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const css = readFileSync('src/styles.css', 'utf8');
const html = `<!DOCTYPE html>
<html lang="kk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ОҚУ SMART</title>
<link rel="icon" href="${readFileSync('favicon.txt','utf8')}">
<meta name="description" content="ОҚУ SMART – 3-сынып оқушыларының оқу сауаттылығын дамыту платформасы (мұғалімге арналған).">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Literata:opsz,wght@7..72,400;7..72,600&family=Nunito:wght@400;600;700;800;900&display=swap&subset=cyrillic-ext" rel="stylesheet">
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<script>${js}</script>
</body>
</html>`;
mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', html);
console.log('dist/index.html', (html.length / 1024).toFixed(0) + ' KB');
