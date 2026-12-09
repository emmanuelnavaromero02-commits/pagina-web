import { Persiana, fij, suave, entre, mez, azar, rgb } from './muro.js';
import { lienzo, pintarFrase, pintarLogo, C } from './lienzos.js';
import { pintarPantalla, tocar } from './pantallas.js';
import { PORTADA } from './ejemplos.js';
import { abierta } from './fotos.js';

export const REC = { get logo() { return abierta('logo'); }, son: null }; // recursos compartidos (el logo grande se pide como foto)
const TAN = Math.tan;

// Muro que llena la pantalla: una pieza = una unidad.
export function muroLleno(m, px) {
  const cv = m.w / px, rv = m.h / px, cols = Math.ceil(cv) + 6, rens = Math.ceil(rv) + 6, fov = 24; return { px, cv, rv, cols, rens, mx: (cols - cv) / 2, my: (rens - rv) / 2, fov, D: rv / 2 / TAN(fov * Math.PI / 360) + .21 };
}
export const pxPieza = (m) => { let px = m.movil ? m.w / 17 : Math.max(26, m.w / 45); while ((Math.ceil(m.w / px) + 6) * (Math.ceil(m.h / px) + 6) > m.N) px *= 1.02; return px; };
export const plano = (color) => { const c = lienzo(8, 8), x = c.getContext('2d'); x.fillStyle = color; x.fillRect(0, 0, 8, 8); return c; };
export const escTex = (m) => Math.min(m.movil ? 2 : 1.6, Math.max(1, m.dpr), 3600 / Math.max(m.w, m.h));
export const ordenTajo = (m) => { const W = m.w, H = m.h, k = H * .577; return (cx, cy) => (cx * W - (1 - cy) * k + k) / (W + k); };

// Lienzos por ranura, reutilizados.
export class Prensa {
  constructor(m) { this.m = m; this.l = {}; }
  tira(i, w, h, k, fn, cols = 45, rens = 28, solo = false) { let c = this.l[i]; const W = Math.round(w * k), H = Math.round(h * k); if (!solo && this.ya?.[i] && c.width === W && c.height === H) { this.ya[i] = false; this.m.imprime(i, c, cols, rens); return; } if (!c || c.width !== W || c.height !== H) c = this.l[i] = lienzo(W, H); const x = c.getContext('2d'); x.setTransform(k, 0, 0, k, 0, 0); const r = fn(x); x.setTransform(1, 0, 0, 1, 0, 0); if (solo) { (this.ya = this.ya || {})[i] = true; this.m.promedio(c, cols, rens); } else { c.prom = null; this.m.imprime(i, c, cols, rens); } return r; }
}

const seguroFrase = (m) => m.movil ? { t: 104, r: Math.max(22, m.w * .042), b: Math.min(300, m.h * .37), l: Math.max(22, m.w * .042) } : { t: 122, r: m.w * .24, b: 256, l: m.w * .042 };
const seguroApp = (m) => m.movil ? { t: 78, r: 0, b: Math.min(210, m.h * .27), l: 0 } : { t: 92, r: 0, b: 212, l: m.w * .042 };

// Base común de los muros a pantalla completa con frase y aplicación.
export class BaseMuro {
  constructor() { this.marcaR = -9; this.fan = 0; this.pr = null; }
  // llega desde el telón: todas las piezas traen un color liso y se voltean en el orden del tajo
  desde(m, color) { m.imprime(2, plano(color), 2, 2); this.per.llena(2); this.tel = m.t; this.extras = -1; }
  tapa(m, s) { if (this.tel === undefined) return false; const u = (m.t - this.tel) / .8; if (u > 1.2) { this.tel = undefined; return false; } return s > u; }
  enZona(m, px, py) { if (!this.toque || !this.zonas) return null; const q = m.rayo(px, py, .21), G = this.G, x = (q.x / G.cv + .5) * m.w, y = (.5 - q.y / G.rv) * m.h, z = this.zonas.slice().reverse().find((z) => x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h); return z ? { z, q } : null; }
  base(m) { this.pr = this.pr || new Prensa(m); this.G = muroLleno(m, pxPieza(m)); this.per = new Persiana(this.G.cols, this.G.rens); this.s = ordenTajo(m); this.rel = new Float32Array(this.per.n); this.kt = escTex(m); this.ordB = new Float32Array(this.per.n); }
  enImagen(k, cols) { const G = this.G, c = k % cols, r = (k / cols) | 0; return [(c + .5 - G.mx) / G.cv, (r + .5 - G.my) / G.rv]; }
  frase(m, ran, o, modo) { const mr = { w: m.w, h: m.h, movil: m.movil, seguro: seguroFrase(m) }; return this.pr.tira(ran, m.w, m.h, this.kt, (x) => pintarFrase(x, mr, { ...o, modo }), Math.round(this.G.cv), Math.round(this.G.rv)); }
  app(m, ran, e, est = {}, modo = 'noche') { const mr = { w: m.w, h: m.h, movil: m.movil, seguro: seguroApp(m) }; return this.pr.tira(ran, m.w, m.h, this.kt, (x) => pintarPantalla(x, mr, e, est, modo), Math.round(this.G.cv), Math.round(this.G.rv)); }
  ordenBloques(m, bl) { const n = this.per.n, c = this.per.cols; for (let k = 0; k < n; k++) { const [x, y] = this.enImagen(k, c), px = x * m.w, py = y * m.h; let o = -1; for (let j = bl.length - 1; j >= 0; j--) { const b = bl[j]; if (px >= b.x && px < b.x + b.w && py >= b.y && py < b.y + b.h) { o = j; break; } } this.ordB[k] = o < 0 ? .9 * azar(k) : (o + azar(k) * .8) / bl.length; } }
  lum(m, ran, cx, cy) { const p = m.prom[ran]; if (!p) return [1, 0]; const x = fij((cx * p.cols) | 0, 0, p.cols - 1), y = fij((cy * p.rens) | 0, 0, p.rens - 1), j = (y * p.cols + x) * 3, r = p.p[j], g = p.p[j + 1], b = p.p[j + 2], M = Math.max(r, g, b), n = Math.min(r, g, b); return [r * .2126 + g * .7152 + b * .0722, M - n]; }
  puntero(m) { // pieza bajo el ratón, en coordenadas del muro
    const R = m.raton; if (!R.activo || m.t - R.t > 1.2) return null; const q = m.rayo(R.px, R.py, .2); return q;
  }
  // el muro respira: olas que lo recorren y las partes claras de la foto salen al frente
  ola(m, ran, cx, cy, f = .85) { const [l] = this.lum(m, ran, cx, cy), t = m.quieto ? 0 : m.t; return l * f + (Math.sin(cx * 8.5 + cy * 3 + t * 1.15) * .16 + Math.sin(cx * 3.1 - cy * 6 - t * .7) * .12); }
  camara(m, al = 1) { const G = this.G, v = m.vista, t = m.quieto ? 0 : m.t; v.fov = G.fov; v.giro = 0; v.tx = v.ty = v.tz = 0; v.x = Math.sin(t * .23) * G.D * .028 * al; v.y = Math.sin(t * .17 + 1) * G.D * .015 * al; v.z = G.D * (1 - .012 * al); v.par = .7; m.amb.sx = -11 + Math.sin(t * .31) * 7; m.amb.sy = 14 + Math.cos(t * .27) * 4; }
}

// ======================= PORTADA =======================
export class Vuelta extends BaseMuro {
  constructor(dom) { super(); this.dom = dom; this.k = 0; this.fase = 'logo'; this.t0 = 0; this.est = {}; this.primera = true; }
  entra(m) { this.base(m); this.F = [1, 4]; this.O = [5, 0]; this.extras = -1;
    if (this.primera && !REC.yaLogo && !m.quieto) { REC.yaLogo = true; this.pr.tira(0, m.w, m.h, this.kt, (x) => pintarLogo(x, m, REC.logo, PORTADA[0].foto)); this.per.llena(0); this.fase = 'logo'; this.logoR = 0; } else { this.fase = 'frase'; this.per.llena(1); }
    this.t0 = m.t; this.prepara(m, this.F, this.k); }
  mide(m) { this.entra(m); this.fase = 'frase'; this.per.llena(1); }
  prepara(m, par, k) { const d = PORTADA[k]; this.frase(m, par[0], { texto: d.frase, foto: d.foto }, 'frase'); const r = this.app(m, par[1], d.app, {}); if (par === this.F) { this.zonas = r.zonas; this.ordenBloques(m, r.bloques); } else this.sigR = r; }
  procesos(m) { if (this.extras === this.k) return; this.extras = this.k; const d = PORTADA[this.k]; this.frase(m, 2, { texto: d.frase, claves: d.claves, foto: d.foto }, 'claves'); this.app(m, 3, d.app, {}, 'plano'); }
  cuadro(m, p, dt) {
    const te = m.t - this.t0, lib = p < .025; let f = 0, destino = this.F[0], origen = this.F[0];
    if (this.fase === 'logo') { origen = 0; destino = this.F[0]; f = (te - .9) / 1.2; if (te > 2.3) { this.fase = 'frase'; this.t0 = m.t; this.primera = false; } } else if (lib && !m.quieto) {
      if (this.fase === 'frase') { if (te > 3.1) { this.fase = 'app'; this.t0 = m.t; } if (te > 1.2 && this.extras !== this.k) this.procesos(m); } else if (this.fase === 'app') { destino = this.F[1]; f = te / 1.15; if (te > 1.6 && !this.listoSig) { this.listoSig = true; this.sk = (this.k + 1) % PORTADA.length; this.prepara(m, this.O, this.sk); } if (te > 5) { this.fase = 'vuelve'; this.t0 = m.t; } } else if (this.fase === 'vuelve') { origen = this.F[1]; destino = this.O[0]; f = te / 1.15; if (te > 2.1) { [this.F, this.O] = [this.O, this.F]; this.k = this.sk; this.zonas = this.sigR.zonas; this.ordenBloques(m, this.sigR.bloques); this.listoSig = false; this.fase = 'frase'; this.t0 = m.t - .9; } }
    } else { if (this.fase === 'vuelve' && te < 2.1) { origen = this.F[1]; destino = this.O[0]; f = 2; this.t0 -= 3; [this.F, this.O] = [this.O, this.F]; this.k = this.sk; this.zonas = this.sigR.zonas; this.ordenBloques(m, this.sigR.bloques); this.listoSig = false; } this.fase = 'frase'; this.t0 = m.t; this.procesos(m); destino = origen = this.F[0]; }
    this.dom?.fase?.(lib ? (this.fase === 'app' ? 1 : 0) : -1, this.k);
    const fC = (p - .035) / .1, fP = (p - .2) / .12, fA = (p - .36) / .2, pru = (p - .62) / .12, atras = entre(.78, .97, p), [fr, ap] = this.F, S = this.s, per = this.per, q = this.puntero(m), G = this.G;
    let gx = null, gy = 0; if (lib && this.fase === 'frase' && !q && !m.quieto && te > 1) { const u = (te - 1) / 2; gx = mez(-G.cv * .42, G.cv * .42, u); gy = Math.sin(u * 5 + this.k) * G.rv * .2; }
    const mano = q ? [q.x, q.y, m.movil ? 2 : 2.9] : gx !== null ? [gx, gy, m.movil ? 1.6 : 2.2] : null;
    this.toque = p > .6; const c0 = (per.cols - 1) / 2, r0 = (per.rens - 1) / 2;
    per.ritmo = this.fase === 'logo' ? 1.15 : 1;
    const g = per.mueve(m, dt, { margen: G.mx, marY: G.my, hueco: this.fase === 'logo' ? 0 : mez(.003, .002, fij(fA)), grueso: mez(.42, 2.6, atras), quiere: (k, cx, cy, c, r) => {
      if (mano && p < .58) { const dx = c - c0 - mano[0], dy = r0 - r - mano[1]; if (dx * dx + dy * dy < mano[2] * mano[2]) per.ret[k] = m.t + .55 + azar(k) * .4; }
      const s = S(cx, cy); let im; if (this.tapa(m, s)) return 2;
      if (p >= .025) im = this.ordB[k] < fA ? ap : s < fP ? 3 : s < fC ? 2 : fr; else if (this.fase === 'logo') { const l = cy * .62 + cx * .38; im = l < f ? destino : origen; } else im = s < f ? destino : origen;
      if (per.ret[k] > m.t && this.fase !== 'logo') { if (im === fr || im === 2 || im === 3) im = ap; else if (p < .025 && im === ap) im = fr; }
      return im;
    }, relieve: (k, cx, cy) => {
      const a = per.act[k]; let o = 0; if (a === fr || a === this.O[0]) o = this.ola(m, a, cx, cy); else if (a === 2) { const [l, s] = this.lum(m, 2, cx, cy); o = s > .2 && l > .03 ? 1.1 : -.1 + this.ola(m, 2, cx, cy, .2); } else o = this.ola(m, a, cx, cy, 0) * (this.fase === 'logo' ? .1 : .4);
      this.rel[k] += (o - this.rel[k]) * Math.min(1, dt * 7); let w = this.rel[k]; if (pru > 0 && pru < 1.3) { const d = S(cx, cy) - pru; w += Math.exp(-d * d * 220) * .9; } return w;
    } });
    REC.son?.piezas(g); per.resto(m); this.camara(m);
    const v = m.vista; if (atras > 0) { const D = G.D * mez(1, m.movil ? 1.22 : 1.34, atras), an = -.42 * atras; v.x = Math.sin(an) * D; v.z = Math.cos(an) * D; v.y = D * .1 * atras; v.tx = 0; m.amb.piso = .75 * atras; m.amb.pisoY = -per.rens / 2 - .1; m.amb.sx = mez(-11, -15, atras); m.amb.sy = mez(15, 17, atras); m.amb.sz = mez(17, 13, atras); m.amb.sol = mez(2.15, 2.6, atras); m.amb.env = mez(.68, .86, atras); m.amb.fk = .1 * (1 - atras); }
    m.amb.lisa = .9; m.amb.sombra = Math.max(per.cols, per.rens) * mez(.62, .9, atras);
  }
  toca(m, px, py) { const z = this.enZona(m, px, py); if (z) cambiaApp(this, m, z.z, z.q); }
  accion(m, id) { if (this.toque) cambiaApp(this, m, { id }); }
}

// Redibuja la aplicación y voltea solo las piezas donde cambió algo.
function cambiaApp(yo, m, z, q) {
  const d = PORTADA[yo.k], e = yo.spec || d.app, usa = yo.F[1], libre = yo.O[1]; yo.est = tocar(e, yo.estK === yo.k ? yo.est : {}, z.id); yo.estK = yo.k;
  const antes = m.prom[usa]; const r = yo.app(m, libre, e, yo.est); yo.zonas = r.zonas; const des = m.prom[libre], per = yo.per; let j = 0;
  for (let k = 0; k < per.n; k++) { const [cx, cy] = yo.enImagen(k, per.cols); const x = fij((cx * des.cols) | 0, 0, des.cols - 1), y = fij((cy * des.rens) | 0, 0, des.rens - 1), o = (y * des.cols + x) * 3; const dif = Math.abs(antes.p[o] - des.p[o]) + Math.abs(antes.p[o + 1] - des.p[o + 1]) + Math.abs(antes.p[o + 2] - des.p[o + 2]); if (dif < .006 && per.v[k] === 0) { per.act[k] = per.sig[k] = libre; } else j++; if (q) { const c = k % per.cols - (per.cols - 1) / 2, rr = (per.rens - 1) / 2 - ((k / per.cols) | 0), dd = Math.hypot(c - q.x, rr - q.y); per.onda[k] += Math.exp(-dd * dd / 5) * .7; } }
  yo.F = [yo.F[0], libre]; yo.O = [yo.O[0], usa]; REC.son?.toque(); REC.alTocar?.(z.id, e);
}

// ======================= PÁGINAS CON FRASE PROPIA =======================
// Muro de color con la frase de esa página; al bajar se voltea a su pantalla.
export class Ficha extends BaseMuro {
  constructor(o) { super(); Object.assign(this, o); this.F = [1, 4]; this.O = [5, 0]; this.k = 0; this.est = {}; }
  entra(m) { this.base(m); this.F = [1, 4]; this.O = [5, 0]; this.frase(m, 1, { texto: this.texto, fondo: this.fondo, tinta: this.tinta, foto: this.foto }, 'frase'); const r = this.app(m, 4, this.spec, this.est); this.zonas = r.zonas; this.per.llena(1); this.t0 = m.t; this.per.eje = this.eje ?? 2; }
  mide(m) { this.entra(m); }
  cuadro(m, p, dt) {
    const per = this.per, G = this.G, S = this.s, [fr, ap] = this.F, te = m.t - this.t0, q = this.puntero(m), f = m.quieto ? (p > .3 ? 2 : -1) : (p - .07) / .42, c0 = (per.cols - 1) / 2, r0 = (per.rens - 1) / 2, cic = te % 6.5; let mano = q ? [q.x, q.y, m.movil ? 2 : 2.9] : null;
    if (!mano && p < .03 && !m.quieto && cic > 1.6 && cic < 4.4) { const u = (cic - 1.6) / 2.8; mano = [mez(G.cv * .45, -G.cv * .45, u), Math.sin(u * 6 + te) * G.rv * .2, m.movil ? 1.7 : 2.4]; }
    this.toque = p > .42;
    const g = per.mueve(m, dt, { margen: G.mx, marY: G.my, hueco: .004, quiere: (k, cx, cy, c, r) => { if (mano && p < .45) { const dx = c - c0 - mano[0], dy = r0 - r - mano[1]; if (dx * dx + dy * dy < mano[2] * mano[2]) per.ret[k] = m.t + .55 + azar(k) * .4; } const s = S(cx, cy); if (this.tapa(m, s)) return 2; return s < f || per.ret[k] > m.t ? ap : fr; }, relieve: (k, cx, cy) => { const o = per.act[k] === fr ? this.ola(m, fr, cx, cy) : this.ola(m, ap, cx, cy, 0) * .45 * (1 - entre(.9, 1.2, f)); this.rel[k] += (o - this.rel[k]) * Math.min(1, dt * 7); return this.rel[k]; } });
    REC.son?.piezas(g); per.resto(m); this.camara(m); m.amb.lisa = .9; m.amb.sombra = Math.max(per.cols, per.rens) * .62;
  }
  get lumF() { const c = rgb(this.fondo); return c[0] * .2126 + c[1] * .7152 + c[2] * .0722; }
  toca(m, px, py) { Vuelta.prototype.toca.call(this, m, px, py); }
  accion(m, id) { if (this.toque) cambiaApp(this, m, { id }); }
}

// ======================= LO QUE ESCRIBE EL VISITANTE =======================
export class TuFrase extends BaseMuro {
  constructor(o = {}) { super(); this.txt = ''; this.guia = o.guia || 'Escribe aquí lo que necesitas.'; this.vis = o.seguro; this.ran = 1; this.foto = o.foto; }
  entra(m) { this.base(m); this.per.ritmo = 1.9; this.ran = 1; this.dibuja(m, 1); this.per.llena(1); }
  desde(m, color) { m.imprime(3, plano(color), 2, 2); this.per.llena(3); this.tel = m.t; }
  mide(m) { this.entra(m); }
  dibuja(m, ran) { const vacia = !this.txt.trim(), t = vacia ? this.guia : '«' + this.txt.trim().slice(0, 180) + '»'; const seg = this.vis ? this.vis(m) : seguroFrase(m); this.pr.tira(ran, m.w, m.h, this.kt, (x) => pintarFrase(x, { w: m.w, h: m.h, movil: m.movil, seguro: seg }, { texto: t, foto: this.foto, vela: this.foto ? .5 : 0, fondo: '#0A1222', tinta: vacia ? '#5F7299' : '#fff', tope: m.movil ? 60 : 150 }), Math.round(this.G.cv), Math.round(this.G.rv)); }
  escribe(m, t) { if (t === this.txt) return; this.txt = t; const n = this.ran === 1 ? 2 : 1, per = this.per, a = m.prom[this.ran]; if (!a) return; this.dibuja(m, n); const b = m.prom[n]; for (let k = 0; k < per.n; k++) { const [cx, cy] = this.enImagen(k, per.cols), x = fij((cx * b.cols) | 0, 0, b.cols - 1), y = fij((cy * b.rens) | 0, 0, b.rens - 1), o = (y * b.cols + x) * 3; if (Math.abs(a.p[o] - b.p[o]) < .01 && per.v[k] === 0) per.act[k] = per.sig[k] = n; } this.ran = n; }
  cuadro(m, p, dt) { const per = this.per, G = this.G, q = this.puntero(m), c0 = (per.cols - 1) / 2, r0 = (per.rens - 1) / 2; const g = per.mueve(m, dt, { hueco: .004, margen: G.mx, marY: G.my, quiere: (k, cx, cy) => this.tapa(m, this.s(cx, cy)) ? 3 : this.ran, relieve: (k, cx, cy, c, r) => { let o = this.ola(m, this.ran, cx, cy, .7); if (q) { const dx = c - c0 - q.x, dy = r0 - r - q.y; o -= Math.exp(-(dx * dx + dy * dy) / 7) * .5; } this.rel[k] += (o - this.rel[k]) * Math.min(1, dt * 8); return this.rel[k]; } }); REC.son?.piezas(g); per.resto(m); this.camara(m); m.amb.sombra = Math.max(per.cols, per.rens) * .62; }
}

// ======================= ARMA LA TUYA =======================
export class Arma {
  constructor() { this.e = null; this.donde = 'celular'; this.est = {}; this.ran = 1; this.k = 0; }
  entra(m) { this.pr = this.pr || new Prensa(m); this.forma(m); this.ran = 1; this.imprime(m, 1); this.per.llena(1); this.en = true; }
  sale() { this.en = false; }
  mide(m) { this.entra(m); }
  forma(m) { const cel = this.donde === 'celular', mo = m.movil; const c = cel ? (mo ? 18 : 22) : (mo ? 34 : 48), r = cel ? (mo ? 36 : 44) : (mo ? 21 : 30); this.per = new Persiana(c, r); this.per.ritmo = 1.25; this.dim = cel ? { w: 390, h: 390 * r / c } : { w: 1280, h: 1280 * r / c }; const H = this.Hv = 30, A = H * m.w / m.h; this.alto = cel ? (mo ? H * (m.w > 600 ? .62 : .5) : H * .84) : 0; this.paso = cel ? this.alto / r : Math.min(A * (mo ? .9 : .53) / c, H * .72 / r); this.alto = this.paso * r; this.cx = mo ? 0 : A * .5 - Math.max(this.paso * c / 2 + A * .022, A * .235); this.cy = mo ? -H * .5 + this.alto / 2 + H * .075 : -H * .03; }
  imprime(m, ran) { const d = this.dim, k = this.donde === 'celular' ? (m.movil ? 2 : 2.4) : 1.5; const r = this.pr.tira(ran, d.w, d.h, k, (x) => pintarPantalla(x, { w: d.w, h: d.h, movil: this.donde === 'celular', seguro: { t: this.donde === 'celular' ? 14 : 6, r: 0, b: 8, l: 0 } }, this.e, this.est), this.per.cols * 2, this.per.rens * 2); this.zonas = r.zonas; this.blo = r.bloques; }
  cambia(m, e, donde) { const otra = donde !== this.donde; this.e = e; this.est = {}; if (!this.en) { this.donde = donde; return; } if (otra) { m.foto(); m.mezcla = 0; m.durM = 1; m.vAnt = { ...m.vReal }; m.luzAnt = m.ambReal; this.donde = donde; this.sigRan = 0; this.forma(m); this.ran = 1; this.imprime(m, 1); this.per.llena(1); } else { const n = this.ran % 4 + 1; this.imprime(m, n); this.sigRan = n; this.t0 = m.t; this.ordena(); } }
  ordena() { const per = this.per, b = this.blo, d = this.dim; this.ord = new Float32Array(per.n); for (let k = 0; k < per.n; k++) { const px = (k % per.cols + .5) / per.cols * d.w, py = (((k / per.cols) | 0) + .5) / per.rens * d.h; let o = -1; for (let j = b.length - 1; j >= 0; j--) if (px >= b[j].x && px < b[j].x + b[j].w && py >= b[j].y && py < b[j].y + b[j].h) { o = j; break; } this.ord[k] = o < 0 ? azar(k) : (o + azar(k)) / b.length; } }
  cuadro(m, p, dt) {
    const per = this.per, f = this.sigRan ? (m.t - this.t0) / (m.quieto ? .01 : .95) : 0; if (this.sigRan && f > 1.05) { this.ran = this.sigRan; this.sigRan = 0; }
    const g = per.mueve(m, dt, { x: this.cx, y: this.cy, paso: this.paso, grueso: 2.2, hueco: .006, alza: 1.5, quiere: (k) => this.sigRan && this.ord[k] < f ? this.sigRan : this.ran }); REC.son?.piezas(g);
    per.resto(m); const D = this.Hv / 2 / TAN(13 * Math.PI / 180), v = m.vista, an = (m.movil ? .12 : -.3) + (m.quieto ? 0 : Math.sin(m.t * .35) * .16); v.fov = 26; v.giro = 0; v.par = 1; v.tx = 0; v.ty = 0; v.tz = 0; v.x = Math.sin(an) * D; v.z = Math.cos(an) * D; v.y = D * .06; if (!m.movil) { v.tx = this.cx * .06; }
    m.amb.piso = .8; m.amb.pisoY = this.cy - this.alto / 2 - .05; m.amb.sombra = 26; m.amb.lisa = .92; m.amb.sx = -13; m.amb.sy = 17; m.amb.sz = 15; m.amb.sol = 2.8; m.amb.env = .9; m.amb.fk = 0;
  }
  enZona(m, px, py) { const q = m.rayo(px, py, this.paso * 1.1), per = this.per, x = ((q.x - this.cx) / (this.paso * per.cols) + .5) * this.dim.w, y = (.5 - (q.y - this.cy) / (this.paso * per.rens)) * this.dim.h, z = this.zonas.slice().reverse().find((z) => x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h); return z ? { z, q } : null; }
  toca(m, px, py) { const z = this.enZona(m, px, py); if (!z || this.sigRan) return; this.accion(m, z.z.id, z.q); }
  accion(m, id, q) { const ant = m.prom[this.ran], n = this.ran % 4 + 1, per = this.per; this.est = tocar(this.e, this.est, id); this.imprime(m, n); const b = m.prom[n]; for (let k = 0; k < per.n; k++) { const c = k % per.cols, r = (k / per.cols) | 0; let d = 0; for (let a = 0; a < 2; a++) for (let e = 0; e < 2; e++) { const o = ((r * 2 + a) * b.cols + c * 2 + e) * 3; d = Math.max(d, Math.abs(ant.p[o] - b.p[o]) + Math.abs(ant.p[o + 1] - b.p[o + 1])); } if (d < .008 && per.v[k] === 0) per.act[k] = per.sig[k] = n; if (q) { const x = this.cx + (c - (per.cols - 1) / 2) * this.paso, y = this.cy - (r - (per.rens - 1) / 2) * this.paso, dd = Math.hypot(x - q.x, y - q.y); per.onda[k] += Math.exp(-dd * dd / 3) * 1.6; } } this.ran = n; REC.son?.toque(); REC.alTocar?.(id, this.e); }
}
