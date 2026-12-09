// Telón entre páginas, franjas que se voltean y la escena de OMEGA©.
import { Persiana, fij, suave, entre, mez, azar, rgb } from './muro.js';
import { lienzo, medirFrase, C, F } from './lienzos.js';
import { cubre, carga } from './fotos.js';
import { muroLleno, pxPieza, plano, Prensa, escTex, ordenTajo, REC } from './escenas.js';
const PI = Math.PI;

// ======================= TELÓN =======================
export class Telon {
  constructor(color, abre) { this.color = color; this.abre = abre; }
  entra(m) { this.G = muroLleno(m, pxPieza(m)); this.s = ordenTajo(m); this.t0 = m.t; m.imprime(0, plano(this.color), 2, 2); }
  get listo() { return this.u >= 1; }
  cuadro(m) {
    const G = this.G, u = this.u = Math.min(1, (m.t - this.t0) / .62), bl = [1, 1, 1]; let i = 0;
    for (let r = 0; r < G.rens; r++) for (let c = 0; c < G.cols; c++, i++) {
      const cx = (c + .5 - G.mx) / G.cv, cy = (r + .5 - G.my) / G.rv, s = fij(this.s(cx, cy)); let k = suave((u * 1.36 - s) / .36); if (this.abre) k = 1 - k;
      if (k <= .001) { m.esconde(i, c - (G.cols - 1) / 2, (G.rens - 1) / 2 - r, 0); continue; }
      m.pon(i, c - (G.cols - 1) / 2, (G.rens - 1) / 2 - r, (1 - k) * 1.4, .984, .984, .42 * k + .02, bl, 1); m.gira(i, (1 - k) * PI * .5 * (this.abre ? -1 : 1), 2); m.caras(i, 0, 0, 2); m.celda(i, 0, 0, 1, 1);
    }
    for (; i < m.N; i++) m.esconde(i, 0, 0, -14);
    const v = m.vista; v.fov = G.fov; v.giro = 0; v.tx = v.ty = v.tz = v.x = v.y = 0; v.z = G.D; v.par = .55; m.amb.sombra = Math.max(G.cols, G.rens) * .62;
  }
}

// ======================= FRANJAS =======================
// Cada franja trae por un lado lo que se oye y por el otro cómo se llama.
// Franjas en tonos profundos: el color de la marca oscurecido, con el color puro en una barra fina a la izquierda.
const hondo = (c) => { const n = parseInt(c.slice(1), 16), k = .6, b = [7, 13, 28]; return `rgb(${[16, 8, 0].map((s, i) => Math.round(((n >> s) & 255) * (1 - k) + b[i] * k)).join(',')})`; };
export class Bandas {
  // nombres: empieza mostrando cómo se llama cada servicio (la entrada); al pasar encima se voltea a cómo se oye el problema.
  constructor({ filas, arriba, inicia = .06, fin = .86, nombres = false, fotos }) { this.filas = filas; this.arriba = arriba; this.sobre = -1; this.ini = inicia; this.fin = fin; this.nombres = nombres; if (fotos) this.fotos = fotos; }
  async adelanta(m, vale) { const pausa = () => new Promise((r) => setTimeout(r, 80)); this.pr = this.pr || new Prensa(m); this.top = this.arriba(m); this.bh = (m.h - this.top) / this.filas.length; const kt = escTex(m); for (const [i, c] of [[1, 0], [4, 1]]) { await pausa(); if (!vale() || m.esc === this) return; this.pr.tira(i, m.w, m.h, kt, (x) => this.dibuja(x, m, c), 45, 28, true); } }
  entra(m) {
    this.pr = this.pr || new Prensa(m); const n = this.filas.length, top = this.top = this.arriba(m), bh = this.bh = (m.h - top) / n; let k = Math.max(2, Math.round(bh / pxPieza(m))), px, cols, sup;
    for (; ; k--) { px = bh / k; cols = Math.ceil(m.w / px) + 6; sup = Math.ceil(top / px) + 2; if (cols * (sup + n * k + 3) <= m.N || k === 1) break; }
    this.G = muroLleno(m, px); const R = sup + n * k + 3; this.per = new Persiana(cols, R); this.per.ritmo = 1.3; this.sup = sup; this.k = k; this.yc = this.G.rv / 2 - top / px - R / 2 + sup; this.marY = this.yc + R / 2 - this.G.rv / 2; this.mx = (cols - this.G.cv) / 2; this.rel = new Float32Array(this.per.n);
    const kt = escTex(m); this.pr.tira(1, m.w, m.h, kt, (x) => this.dibuja(x, m, 0)); this.pr.tira(4, m.w, m.h, kt, (x) => this.dibuja(x, m, 1)); this.per.llena(1);
    // en la entrada las franjas salen de lo oscuro, en el orden del tajo; las fotos del revés llegan después y se repintan
    if (this.nombres) { if (m.quieto) this.per.llena(4); else { m.imprime(2, plano('#070D19'), 2, 2); this.per.llena(2); this.tel = m.t + .25; } }
    const F = this.filas.map((f) => f.foto).filter(Boolean); if (F.length) carga(F, 20000).then(() => { if (m.esc === this && this.G) this.pr.tira(1, m.w, m.h, escTex(m), (x) => this.dibuja(x, m, 0)); });
  }
  mide(m) { this.entra(m); }
  desde(m, color) { m.imprime(2, plano(color), 2, 2); this.per.llena(2); this.tel = m.t; }
  dibuja(x, m, cara) {
    x.fillStyle = '#080F1E'; x.fillRect(0, 0, m.w, m.h); const mo = m.movil, mar = mo ? 20 : Math.min(76, Math.max(20, m.w * .042)), bh = this.bh;
    const caj = (f) => ({ w: (m.w - mar * 2) * (mo ? .98 : cara && f.sub ? .8 : .94), h: bh * (cara && mo && f.sub ? .56 : .8) }), top0 = mo ? (cara ? 30 : 24) : (cara ? bh * .58 : bh * .44), comun = Math.min(...this.filas.map((f) => medirFrase(x, cara ? f.b : f.a, caj(f), { tope: top0, piso: 10, una: !mo }).t));
    this.filas.forEach((f, i) => {
      const y = this.top + bh * i; let tinta = C.tinta; if (cara) { x.fillStyle = hondo(f.color); x.fillRect(0, y, m.w, bh + 1); x.fillStyle = f.color; x.fillRect(0, y, mo ? 5 : 8, bh + 1); x.fillStyle = 'rgba(255,255,255,.1)'; x.fillRect(0, y, m.w, 1); tinta = '#fff'; } else { tinta = '#fff'; if (f.foto) { x.save(); x.beginPath(); x.rect(0, y, m.w, bh + 1); x.clip(); cubre(x, f.foto, 0, y + bh / 2 - m.w * .2, m.w, m.w * .4); x.restore(); const g = x.createLinearGradient(0, 0, m.w, 0); g.addColorStop(0, 'rgba(4,9,20,.82)'); g.addColorStop(.6, 'rgba(4,9,20,.55)'); g.addColorStop(1, 'rgba(4,9,20,.12)'); x.fillStyle = g; x.fillRect(0, y, m.w, bh + 1); } x.fillStyle = 'rgba(255,255,255,.16)'; x.fillRect(0, y, m.w, 1.5); }
      const t = cara ? f.b : f.a, extra = cara && f.sub, caja = caj(f), r = medirFrase(x, t, caja, { tope: comun, piso: 10, una: !mo });
      x.font = `800 ${r.t}px ${F.a}, Arial`; x.letterSpacing = -r.t * .022 + 'px'; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; const alt = r.lineas.length * r.t * .98, y0 = y + (cara && mo && extra ? bh * .42 : bh / 2) - alt / 2 + r.t * .8;
      r.lineas.forEach((l, j) => l.forEach((w) => { let s = w.s, xx = mar + w.x; const yy = y0 + j * r.t * .98; const qc = cara && f.color === C.rojo ? '#FF8A99' : C.rojo; if (s[0] === '«') { x.fillStyle = qc; x.fillText('«', xx, yy); xx += x.measureText('«').width; s = s.slice(1); } const ci = s.endsWith('»'); if (ci) s = s.slice(0, -1); x.fillStyle = tinta; x.fillText(s, xx, yy); if (ci) { x.fillStyle = qc; x.fillText('»', xx + x.measureText(s).width, yy); } }));
      x.letterSpacing = '0px'; if (extra) { x.fillStyle = tinta; x.font = `600 ${mo ? 14 : Math.min(19, bh * .18)}px ${F.n}, Arial`; if (mo) x.fillText(f.sub, mar, y + bh * .84); else { x.textAlign = 'right'; x.fillText(f.sub, m.w - mar, y + bh / 2 + 6); } }
    });
  }
  cuadro(m, p, dt) {
    const per = this.per, G = this.G, n = this.filas.length, S = ordenTajo(m), fp = (p - this.ini) / (this.fin - this.ini) * (n + .6), k = this.k;
    const g = per.mueve(m, dt, { hueco: .004, y: this.yc, margen: this.mx, marY: this.marY, iw: G.cv, ih: G.rv, quiere: (j, cx, cy, c, r) => { if (this.tel !== undefined) { const u = (m.t - this.tel) / .8; if (u > 1.2) this.tel = undefined; else if (S(cx, cy) > u) return 2; } const b = Math.floor((r - this.sup) / k); if (r < this.sup || b >= n) return 1; let v = b + cx * .6 < fp; if (this.nombres) v = !v; if (this.sobre === b) v = !v; return v ? 4 : 1; }, relieve: (j, cx, cy, c, r) => { const b = Math.floor((r - this.sup) / k), o = (r >= this.sup && b === this.sobre ? 1 : 0) + Math.sin(cx * 9 + b * 1.7 + (m.quieto ? 0 : m.t) * 1.2) * .05; return this.rel[j] += (o - this.rel[j]) * Math.min(1, dt * 8); } });
    REC.son?.piezas(g); per.resto(m); const v = m.vista, t = m.quieto ? 0 : m.t; v.fov = G.fov; v.giro = 0; v.tx = v.ty = v.tz = 0; v.x = Math.sin(t * .23) * G.D * .02; v.y = Math.sin(t * .17) * G.D * .01; v.z = G.D * .99; v.par = .5; m.amb.sombra = Math.max(per.cols, per.rens) * .62; m.amb.lisa = .9; this.vuelta = fp > n * .5;
  }
}

// ======================= DECISIÓN 7 =======================
// Cubos: horas extra por semana. Lo sólido ya pasó, lo rayado todavía no.
const PAS = [3, 3, 4, 3, 4, 3, 5, 6, 7, 8], CAMBIO = 6, NS = 6, TOPE = 11, PX = 1.32;
export const CAMINOS = [
  { n: 'Contratar a tres personas para la noche', c: C.verde, esp: [8, 7, 5, 4, 3, 3], real: [8, 7, 6, 4, 3, 3], si: 1, r: 'Funcionó. La noche quedó completa y las horas extra volvieron a su nivel.' },
  { n: 'Pasar gente de la tarde a la noche', c: C.cian, esp: [6, 5, 4, 4, 4, 4], real: [6, 5, 6, 7, 8, 9], si: 0, r: 'No funcionó. La tarde se quedó corta. Queda registrado por qué, y se decide otra vez.' },
  { n: 'Subir el tope de horas extra', c: '#8E9DBC', esp: [9, 9, 9, 9, 9, 9], real: [9, 9, 9, 10, 10, 10], si: 0, r: 'No funcionó. El tope subió y las horas también: faltaba gente, no permiso.' },
];
export class Decide {
  constructor(o = {}) { this.op = -1; this.v = new Float32Array(700); this.vis = o.vis; this.tR = -1; }
  entra(m) { this.v.fill(0); this.tE = m.t + .5; this.zL = this.zL || [0, 0, 0]; this.gan = 0; if (this.el && !this.rot) { this.rot = ['Hoy', 'Aquí cambió', ...CAMINOS.map((c) => c.n), 'Cada cubo: 50 horas extra en una semana. Datos ilustrativos.'].map((t, i) => { const s = document.createElement('span'); s.className = 'rot rot' + i; s.textContent = t; this.el.append(s); return s; }); } }
  mide() {}
  elige(i, m) { this.op = i; this.tR = -1; this.reinicia = true; this.alElegir?.(i); }
  cuadro(m, p, dt) {
    const mo = m.w < 800, f = { pasa: fij((m.t - this.tE) / 1.5), causa: p > .2, fut: fij((p - .36) / .09), dec: p > .56, fin: p > .78 }; if (f.fin && this.op < 0) this.elige(0, m);
    const op = f.dec ? this.op : -1; if (!f.fin) this.tR = -1; else if (this.tR < 0) this.tR = m.t; const av = f.fin ? (m.t - this.tR - .5) / (m.quieto ? .01 : .42) : -1; this.semana = fij(Math.floor(av), -1, NS); const acabo = av > NS + .6; if (acabo !== this.acabo) { this.acabo = acabo; this.alAcabar?.(acabo ? this.op : -1); }
    const V = this.v, vel = Math.min(1, dt * (m.quieto ? 60 : 6.5)); let i = 0; const azu = rgb('#DCE6F7'), amb = rgb(C.ambar), roj = rgb(C.rojo), bla = [.05, .075, .13], X = (w) => (w - 10) * PX + .1, XF = (w) => w * PX + PX * .95;
    const cae = (idx, obj, retr) => { const q = V[idx]; V[idx] += (obj - q) * vel * (retr ? .6 + .8 * azar(idx) : 1); return V[idx]; };
    for (let w = 0; w < 10; w++) for (let h = 0; h < 9; h++, i++) { const hay = h < PAS[w] && f.pasa * 11.5 - w > .3 + h * .05 ? 1 : 0, v = cae(i, hay, 1), ex = w >= CAMBIO && h >= 3; if (v < .01) { m.esconde(i, X(w), h * 1.02 + 6, 0); continue; } const c = f.causa && ex ? amb : azu, sep = f.causa && ex ? .35 : 0; this['s' + i] = mez(this['s' + i] || 0, sep, vel); m.pon(i, X(w), .5 + h * 1.02 + this['s' + i] + (1 - v) * 5, 0, 1 * v, 1 * v, 1 * v, c); }
    // caminos: rayados, porque todavía no pasan
    for (let l = 0; l < 3; l++) { const cam = CAMINOS[l], col = rgb(cam.c), z1 = op === l ? 0 : (l - 1) * -(mo ? 2.9 : 3.6); this.zL[l] += (z1 - this.zL[l]) * vel * .7; for (let w = 0; w < NS; w++) for (let h = 0; h < TOPE; h++, i++) { const hay = h < cam.esp[w] && f.fut * (NS + 2.4) - w - l * .7 > .2 && (op < 0 || op === l) ? 1 : 0, v = cae(i, hay, 1); if (v < .01) { m.esconde(i, XF(w), h * 1.02 + (op >= 0 ? -2 : 5), this.zL[l]); continue; } const ya = op === l && w <= this.semana && f.fin, ti = ya && h < cam.real[w] ? 0 : .56; const e = ya && h < cam.real[w] ? 0 : 1; m.pon(i, XF(w), .5 + h * 1.02 + (1 - v) * (op >= 0 && op !== l ? -3 : 4), this.zL[l], .98 * v * e, .98 * v * e, .98 * v * e, col, 0, 0, ti); } }
    // lo que de verdad pasó después
    const cam = CAMINOS[Math.max(0, this.op)]; if (this.reinicia) { this.reinicia = false; for (let k = i; k < i + NS * 11; k++) V[k] = 0; if (f.fin) this.tR = m.t; }
    for (let w = 0; w < NS; w++) for (let h = 0; h < 11; h++, i++) { const hay = f.fin && w <= this.semana && h < cam.real[w] ? 1 : 0, v = cae(i, hay, 1); if (v < .01) { m.esconde(i, XF(w), h * 1.02 + 5, 0); continue; } m.pon(i, XF(w), .5 + h * 1.02 + (1 - v) * 5, 0, v, v, v, h >= cam.esp[w] ? roj : azu); }
    // mesa
    const fz = mo ? 5 : 6, fw = 19; for (let a = 0; a < fw; a++) for (let b = 0; b < fz; b++, i++) m.pon(i, (a - 10.2) * PX + .1, -.16, (b - (fz - 1) / 2) * PX * 1.35, PX * .97, .3, PX * 1.31, a < 10 ? bla : [.018, .03, .06]);
    for (; i < m.N; i++) m.esconde(i, (azar(i) - .5) * 30, -6, -10);
    const zT = fz * .9 - .9; m.ponTajo(PX * .42 - .9, 0, zT, 10, entre(.02, .12, p));
    // cámara: de frente al pasado, de lado para ver los caminos, de frente al resultado
    const k1 = entre(.34, .5, p), k2 = entre(.76, .86, p), an = mez(mez(mo ? -.2 : -.32, mo ? .42 : .4, k1), mo ? .12 : .1, k2), el = mez(mez(.2, .66, k1), .24, k2), D = mo ? mez(58, 66, k1) * Math.max(1, .5 / (m.w / m.h) * .9) : mez(29, 35, k1) * (1 + Math.max(0, 1.6 - m.w / m.h) * .35), tx = mez(mez(mo ? -6.6 : -7.4, mo ? .2 : -2.2, k1), mo ? .2 : -3.2, k2), ty = mo ? mez(-1.2, -3.2, k1) : mez(mez(2.1, -.1, k1), 1.6, k2), v = m.vista; v.fov = 30; v.giro = 0; v.par = 1; v.tx = tx; v.ty = ty; v.tz = 0; v.x = tx + Math.sin(an) * Math.cos(el) * D; v.y = ty + Math.sin(el) * D; v.z = Math.cos(an) * Math.cos(el) * D;
    m.amb.piso = .7; m.amb.pisoY = -.32; m.amb.sombra = 22; m.amb.sx = -10; m.amb.sy = 18; m.amb.sz = 9; m.amb.fk = 0; m.amb.lisa = 0;
    if (this.rot && m.mezcla === 1) { const R = this.rot, pon = (e, x, y, z, on) => { const q = m.proyecta(x, y, z); e.style.transform = `translate(${Math.min(q.x, m.w - (e.ancho ??= e.offsetWidth) - 24).toFixed(1)}px,${Math.max(q.y, 56).toFixed(1)}px)`; e.classList.toggle('on', !!on); }; { let h = 10, q; for (; h > 2; h -= .5) { q = m.proyecta(PX * .42 - .9 + h * .577, h, zT); if (q.y > 60 && q.x < m.w - 110) break; } pon(R[0], PX * .42 - .9 + h * .577, h, zT, p > (mo ? .2 : .1) && h > 2); } pon(R[1], X(CAMBIO), PAS[CAMBIO] + 1.5, 0, p > .2 && p < .36); CAMINOS.forEach((c, l) => pon(R[2 + l], XF(5) + .8, c.esp[5] * 1.02 * .5, this.zL[l], !mo && f.fut > .8 && op < 0 && p < .56)); R[5].classList.toggle('on', p > .05); } else this.rot?.forEach((e) => e.classList.remove('on'));
  }
}
