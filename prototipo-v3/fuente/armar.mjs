// Arma el sitio en archivos separados. Uso: node armar.mjs  (necesita esbuild, three y sharp; MODULOS=carpeta node_modules)
// Sale: ../index.html (ligero), ../app.js (el programa) y ../recursos/ (fotos y luz, que se piden solo cuando hacen falta).
// recursos/js/ trae lo mismo envuelto en scripts, para que también abra con doble clic, sin servidor.
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module'; import { fileURLToPath, pathToFileURL } from 'url';
const aqui = path.dirname(fileURLToPath(import.meta.url)), mod = process.env.MODULOS || path.join(aqui, 'node_modules');
const req = createRequire(pathToFileURL(mod + '/x.js')), esbuild = req('esbuild'), sharp = req('sharp');
const sale = path.join(aqui, '..'), rec = path.join(aqui, 'recursos'), b64 = (f) => fs.readFileSync(path.join(rec, f)).toString('base64');
const dir = (d) => { fs.mkdirSync(d, { recursive: true }); return d; };
const envuelve = (k, buf) => `__R7(${JSON.stringify(k)},"${buf.toString('base64')}");`;
const nuevo = (a, b) => fs.existsSync(b) && fs.statSync(b).mtimeMs >= fs.statSync(a).mtimeMs;

// ---------- fotos: una para pantalla grande, una para celular ----------
const fd = path.join(rec, 'fotos'), fotos = fs.readdirSync(fd).filter((f) => f.endsWith('.webp')), F = dir(path.join(sale, 'recursos', 'fotos')), FM = dir(path.join(F, 'm')), J = dir(path.join(sale, 'recursos', 'js'));
let peso = { antes: 0, grande: 0, movil: 0 };
for (const f of fotos) {
  const o = path.join(fd, f), g = path.join(F, f), m = path.join(FM, f), j = path.join(J, 'f-' + f.slice(0, -5) + '.js');
  if (!nuevo(o, g)) await sharp(o).resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 72, effort: 6 }).toFile(g);
  if (!nuevo(o, m)) await sharp(o).resize({ width: 1080, withoutEnlargement: true }).webp({ quality: 70, effort: 6 }).toFile(m);
  if (!nuevo(g, j)) fs.writeFileSync(j, envuelve('f-' + f.slice(0, -5), fs.readFileSync(g)));
  peso.antes += fs.statSync(o).size; peso.grande += fs.statSync(g).size; peso.movil += fs.statSync(m).size;
}
// el logo grande (con transparencia) va como una foto más, sin volver a comprimirlo
{ const o = path.join(rec, 'logo-grande.webp'), g = path.join(F, 'logo.webp'), m = path.join(FM, 'logo.webp');
  if (!nuevo(o, g)) fs.copyFileSync(o, g); if (!nuevo(o, m)) await sharp(o).resize({ width: 1080, withoutEnlargement: true }).webp({ quality: 90, alphaQuality: 100, effort: 6 }).toFile(m);
  fs.writeFileSync(path.join(J, 'f-logo.js'), envuelve('f-logo', fs.readFileSync(g))); }
// ---------- luz de las escenas ----------
const L = dir(path.join(sale, 'recursos', 'luz'));
for (const n of ['taller', 'estudio']) { const o = path.join(rec, n + '.bin'); fs.copyFileSync(o, path.join(L, n + '.bin')); fs.writeFileSync(path.join(J, 'e-' + n + '.js'), envuelve('e-' + n, fs.readFileSync(o))); }

// ---------- programa ----------
const r = await esbuild.build({ entryPoints: [path.join(aqui, 'src/main.js')], bundle: true, minify: !process.env.SUELTO, format: 'iife', target: 'es2021', write: false, nodePaths: [mod], loader: { '.json': 'json' }, legalComments: 'none' });
fs.writeFileSync(path.join(sale, 'app.js'), r.outputFiles[0].text);

// ---------- página ----------
let css = fs.readFileSync(path.join(aqui, 'estilos.css'), 'utf8');
const ff = [['Archivo', 'archivo'], ['Archivo Ancha', 'archivo-ancha'], ['Archivo Angosta', 'archivo-angosta']].map(([n, f]) => `@font-face{font-family:"${n}";src:url(data:font/woff2;base64,${b64(f + '.woff2')}) format("woff2");font-weight:100 900;font-display:block}
@font-face{font-family:"${n}";src:url(data:font/woff2;base64,${b64(f + '-griego.woff2')}) format("woff2");font-weight:100 900;font-display:block;unicode-range:U+0391,U+0393,U+0395,U+039C,U+03A9}`).join('\n');
css = css.replace('/*FUENTES*/', ff); if (!process.env.SUELTO) css = (await esbuild.transform(css, { loader: 'css', minify: true })).code;
let h = fs.readFileSync(path.join(aqui, 'base.html'), 'utf8');
const pon = (k, v) => { h = h.split(k).join(v); };
pon('/*CSS*/', css); pon('%LOGO%', 'data:image/webp;base64,' + b64('logo.webp')); pon('%ICONO%', 'data:image/png;base64,' + b64('icono.png')); pon('%OMEGA%', 'data:image/webp;base64,' + b64('omega.webp'));
pon('%VER%', String(Date.now() % 1e8));
fs.writeFileSync(path.join(sale, 'index.html'), h);
const kb = (b) => (b / 1024).toFixed(0) + ' KB', mb = (b) => (b / 1048576).toFixed(2) + ' MB';
console.log('index.html', kb(Buffer.byteLength(h)), '· app.js', kb(r.outputFiles[0].contents.length), '· fotos', fotos.length, mb(peso.antes), '->', mb(peso.grande), '(celular', mb(peso.movil) + ')');
