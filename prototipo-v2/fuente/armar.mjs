// Empaca todo en un solo index.html. Uso: node armar.mjs  (necesita esbuild y three; MODULOS=carpeta node_modules)
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module'; import { fileURLToPath, pathToFileURL } from 'url';
const aqui = path.dirname(fileURLToPath(import.meta.url)), mod = process.env.MODULOS || path.join(aqui, 'node_modules');
const esbuild = createRequire(pathToFileURL(mod + '/x.js'))('esbuild');
const b64 = (f) => fs.readFileSync(path.join(aqui, 'recursos', f)).toString('base64');
const r = await esbuild.build({ entryPoints: [path.join(aqui, 'src/main.js')], bundle: true, minify: !process.env.SUELTO, format: 'iife', target: 'es2021', write: false, nodePaths: [mod], loader: { '.json': 'json' }, legalComments: 'none' });
let css = fs.readFileSync(path.join(aqui, 'estilos.css'), 'utf8');
const ff = [['Archivo', 'archivo'], ['Archivo Ancha', 'archivo-ancha'], ['Archivo Angosta', 'archivo-angosta']].map(([n, f]) => `@font-face{font-family:"${n}";src:url(data:font/woff2;base64,${b64(f + '.woff2')}) format("woff2");font-weight:100 900;font-display:block}`).join('\n');
css = css.replace('/*FUENTES*/', ff); if (!process.env.SUELTO) css = (await esbuild.transform(css, { loader: 'css', minify: true })).code;
let h = fs.readFileSync(path.join(aqui, 'base.html'), 'utf8');
const pon = (k, v) => { h = h.split(k).join(v); };
pon('/*CSS*/', css); pon('%LOGO%', 'data:image/webp;base64,' + b64('logo.webp')); pon('%LOGOG%', 'data:image/webp;base64,' + b64('logo-grande.webp')); pon('%ICONO%', 'data:image/png;base64,' + b64('icono.png'));
const fd = path.join(aqui, 'recursos', 'fotos'), fotos = fs.existsSync(fd) ? fs.readdirSync(fd).filter((f) => f.endsWith('.webp')) : [];
pon('<!--DATOS-->', ['taller', 'estudio'].map((n) => `<script type="text/plain" id="e-${n}">${b64(n + '.bin')}</script>`).join('') + fotos.map((f) => `<script type="text/plain" id="f-${f.slice(0, -5)}">${b64('fotos/' + f)}</script>`).join(''));
pon('/*JS*/', r.outputFiles[0].text.replace(/<\/script/g, '<\\/script'));
fs.writeFileSync(path.join(aqui, '..', 'index.html'), h); console.log('index.html', (h.length / 1048576).toFixed(2), 'MB');
