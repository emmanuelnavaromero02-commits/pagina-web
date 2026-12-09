// Fotografías reales incluidas en el archivo. Licencias y autores en CREDITOS.md.
const H = {}, B = {};
// punto de interés de cada foto, para recortarla bien en pantallas altas
export const FOCO = { acero: [.42, .5], oficinas: [.5, .5], puerto: [.5, .45], cdmx: [.46, .5], tierra: [.5, .5], huracan: [.52, .55], turbina: [.6, .4], cruce: [.45, .6], puente: [.5, .6], luces: [.45, .6], rayo: [.6, .4], cabina: [.62, .5], obreros: [.7, .5], fuego: [.65, .5], viento: [.5, .6], flama: [.6, .45], reloj: [.36, .5] };
const b64 = (n) => document.getElementById('f-' + n)?.textContent.trim() || '';
// Se guardan ya abiertas, para que dibujarlas no trabe el movimiento; las que llevan más tiempo sin usarse se sueltan.
let reloj = 0; const TOPE = innerWidth <= 800 ? 10 : 18;
function suelta() { const L = Object.keys(H).filter((n) => H[n].im); if (L.length > TOPE) L.sort((a, b) => H[a].u - H[b].u).slice(0, L.length - TOPE).forEach((n) => { delete H[n]; }); }
async function abre(n) { const o = innerWidth <= 800 ? { resizeWidth: 1200, resizeQuality: 'high' } : undefined; try { const b = await (await fetch(url(n))).blob(); return await (o ? createImageBitmap(b, o) : createImageBitmap(b)); } catch { const im = new Image(); im.src = url(n); try { await im.decode(); } catch {} return im; } }
export function foto(n) { const h = H[n]; if (h) { h.u = ++reloj; return h.p; } if (!b64(n)) return Promise.resolve(null); const q = (H[n] = { im: null, u: ++reloj, p: null }); return (q.p = abre(n).then((im) => { q.im = im; suelta(); return im; })); }
export const carga = (L) => Promise.race([Promise.all((L || []).filter(Boolean).map(foto)), new Promise((r) => setTimeout(r, 4000))]);
export function url(n) { if (B[n]) return B[n]; const s = atob(b64(n)), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return (B[n] = URL.createObjectURL(new Blob([a], { type: 'image/webp' }))); }
// Pinta la foto cubriendo la caja.
export function cubre(x, n, X, Y, W, A, zoom = 1) {
  const q = H[n], im = q?.im, iw = im?.width, ih = im?.height; if (!iw) { x.fillStyle = '#07101F'; x.fillRect(X, Y, W, A); if (!q) foto(n); return false; } q.u = ++reloj;
  const [fx, fy] = FOCO[n] || [.5, .5], s = Math.max(W / iw, A / ih) * zoom, sw = W / s, sh = A / s, sx = Math.min(Math.max(0, iw * fx - sw / 2), iw - sw), sy = Math.min(Math.max(0, ih * fy - sh / 2), ih - sh); x.imageSmoothingQuality = 'high'; x.drawImage(im, sx, sy, sw, sh, X, Y, W, A); return true;
}
