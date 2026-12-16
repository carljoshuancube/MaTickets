// Builds the conference module and merges it into the published MaTix page.
// usage: node build.mjs <path to existing published index.html> <output fragment path>
import { build } from '/opt/npm-tools/node_modules/esbuild/lib/main.js';
import { compile } from '/opt/npm-tools/node_modules/tailwindcss/dist/lib.mjs';
import fs from 'fs'; import path from 'path';
const [, , srcHtml, outHtml] = process.argv;
const TW = '/opt/npm-tools/node_modules/tailwindcss';
await build({ entryPoints: ['src/inject.jsx'], bundle: true, minify: true, format: 'iife', jsx: 'automatic', outfile: 'dist/conf.js', nodePaths: ['/opt/npm-tools/node_modules'], define: { 'process.env.NODE_ENV': '"production"' }, logLevel: 'warning' });
const files = fs.readdirSync('src').filter((f) => /\.(jsx?|css)$/.test(f)).map((f) => fs.readFileSync('src/' + f, 'utf8')).join('\n');
const cand = new Set();
for (const t of files.match(/[^\s"'`]+/g)) { cand.add(t); for (const p of t.split(/[(){}<>=,;?]/)) if (p) cand.add(p); }
for (const c of ['grid-cols-5', 'bg-brand', 'text-black']) cand.add(c);
const compiler = await compile(fs.readFileSync('src/app.css', 'utf8'), { base: path.resolve('src'), onDependency() {},
  loadStylesheet: async (id, base) => { let p = id.startsWith('tailwindcss/') ? TW + '/' + id.slice(12) : path.resolve(base, id); return { path: p, base: path.dirname(p), content: fs.readFileSync(p, 'utf8') }; } });
const css = compiler.build([...cand]);
fs.writeFileSync('dist/conf.css', css);

let html = fs.readFileSync(srcHtml, 'utf8');
// strip the publish skeleton: keep only what sits between <body> and </body>
const b = html.indexOf('<body>'); const e = html.lastIndexOf('</body>');
if (b > -1 && e > -1) html = html.slice(b + 6, e).replace(/^\n/, '');
// remove a previous conference module if present
html = html.replace(/<style id="conf-css">[\s\S]*?<\/style>/, '').replace(/<script id="conf-js">[\s\S]*?<\/script>/, '').replace(/<link id="conf-fonts"[^>]*>/, '');
const fonts = '<link id="conf-fonts" href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;800&family=Montserrat:wght@500;700;900&family=Cormorant+Garamond:wght@500;700&family=Pinyon+Script&display=swap" rel="stylesheet">';
const js = fs.readFileSync('dist/conf.js', 'utf8').replace(/<\/script/g, '<\\/script');
html = html + fonts + `<style id="conf-css">${css}</style><script id="conf-js">${js}</script>`;
fs.writeFileSync(outHtml, html);
console.log('css', css.length, 'js', js.length, 'html', html.length);
