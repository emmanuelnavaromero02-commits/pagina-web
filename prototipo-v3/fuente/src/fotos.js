// Fotografías reales, en archivos aparte: se piden solo cuando una página o una escena las necesita. Licencias y autores en CREDITOS.md.
const H = {};
export const LOCAL = location.protocol === 'file:', MOVIL = innerWidth <= 800;
// punto de interés de cada foto, para recortarla bien en pantallas altas
export const FOCO = { acero: [.42, .5], oficinas: [.5, .5], puerto: [.5, .45], cdmx: [.46, .5], tierra: [.5, .5], huracan: [.52, .55], turbina: [.6, .4], cruce: [.45, .6], puente: [.5, .6], luces: [.45, .6], rayo: [.6, .4], cabina: [.62, .5], obreros: [.7, .5], fuego: [.65, .5], viento: [.5, .6], flama: [.6, .45], reloj: [.36, .5] };

// Con servidor se pide el archivo tal cual. Abierto con doble clic, el navegador no deja leer archivos para el 3D: se trae envuelto en un script.
const espera = {}; window.__R7 = (k, b) => { espera[k]?.(b); delete espera[k]; };
const porScript = (k) => new Promise((ok, mal) => { espera[k] = (b) => { const s = atob(b), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); ok(a); }; const s = document.createElement('script'); s.src = `recursos/js/${k}.js`; s.onload = () => s.remove(); s.onerror = () => { delete espera[k]; s.remove(); mal(new Error(k)); }; document.head.append(s); });
export async function bytes(k, ruta) { if (LOCAL) return porScript(k); const r = await fetch(ruta); if (!r.ok) throw new Error(ruta); return new Uint8Array(await r.arrayBuffer()); }

// Se guardan ya abiertas, para que dibujarlas no trabe el movimiento; las que llevan más tiempo sin usarse se sueltan.
let reloj = 0; const TOPE = MOVIL ? 10 : 18;
function suelta() { const L = Object.keys(H).filter((n) => H[n].im); if (L.length > TOPE) L.sort((a, b) => H[a].u - H[b].u).slice(0, L.length - TOPE).forEach((n) => { delete H[n]; }); }
async function abre(n) {
  try { const b = LOCAL ? new Blob([await porScript('f-' + n)], { type: 'image/webp' }) : await (await fetch(url(n))).blob(); return await (LOCAL && MOVIL ? createImageBitmap(b, { resizeWidth: 1200, resizeQuality: 'high' }) : createImageBitmap(b)); } catch { return null; }
}
export function foto(n) { if (!n) return Promise.resolve(null); const h = H[n]; if (h) { h.u = ++reloj; return h.p; } const q = (H[n] = { im: null, u: ++reloj, p: null }); return (q.p = abre(n).then((im) => { q.im = im; suelta(); return im; })); }
export const lista = (n) => !!H[n]?.im;
export const abierta = (n) => H[n]?.im || null;
export const carga = (L, tope = 4000) => Promise.race([Promise.all((L || []).filter(Boolean).map(foto)), new Promise((r) => setTimeout(r, tope))]);
// Para CSS basta la ruta: el navegador la pinta igual con servidor o con doble clic.
export function url(n) { return `recursos/fotos/${MOVIL && !LOCAL ? 'm/' : ''}${n}.webp`; }
// Pinta la foto cubriendo la caja.
export function cubre(x, n, X, Y, W, A, zoom = 1) {
  const q = H[n], im = q?.im, iw = im?.width, ih = im?.height; if (!iw) { x.fillStyle = '#07101F'; x.fillRect(X, Y, W, A); if (!q) foto(n); return false; } q.u = ++reloj;
  const [fx, fy] = FOCO[n] || [.5, .5], s = Math.max(W / iw, A / ih) * zoom, sw = W / s, sh = A / s, sx = Math.min(Math.max(0, iw * fx - sw / 2), iw - sw), sy = Math.min(Math.max(0, ih * fy - sh / 2), ih - sh); x.imageSmoothingQuality = 'high'; x.drawImage(im, sx, sy, sw, sh, X, Y, W, A); return true;
}
