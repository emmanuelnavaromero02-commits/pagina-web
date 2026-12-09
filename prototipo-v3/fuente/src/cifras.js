// Tres áreas, tres números. Las mismas piezas se ordenan y queda uno.
import { fij, suave, entre, mez, azar, rgb } from './muro.js';
import { lienzo, F, C } from './lienzos.js';
const PI = Math.PI;
function puntos(t, al, font = F.n) { const c = lienzo(900, 300), x = c.getContext('2d', { willReadFrequently: true }); x.font = `900 220px ${font}, Arial`; x.textBaseline = 'alphabetic'; x.fillStyle = '#fff'; x.letterSpacing = '-4px'; const w = x.measureText(t).width, k = 160 / al, P = []; x.fillText(t, 10, 220); const d = x.getImageData(0, 0, 900, 300).data; for (let j = 0; j < Math.ceil(al * 1.24); j++) for (let i = 0; i < Math.ceil(w / k); i++) { const X = Math.round(10 + (i + .5) * k), Y = Math.round(220 - 160 + (j + .5) * k); if (X < 900 && d[(Y * 900 + X) * 4 + 3] > 110) P.push([i - w / k / 2, al / 2 - j]); } P.w = w / k; return P; }
export class Cifras {
  constructor(o = {}) { Object.assign(this, { tres: ['1,204', '1,187', '1,240'], uno: '1,204' }, o); }
  entra(m) {
    this.t0 = m.t; const mo = m.movil, al = mo ? 9 : 12; this.al = al; this.P3 = this.tres.map((t) => puntos(t, al)); let g = mo ? 17 : 24; do { this.P1 = puntos(this.uno, g); g--; } while (this.P1.length > m.N * .86); this.g = g + 1; this.a = this.a || new Float32Array(m.N); const n3 = this.n3 = this.P3.reduce((s, p) => s + p.length, 0); this.cu = []; this.P3.forEach((p, k) => p.forEach((q) => this.cu.push([k, q[0], q[1]]))); this.n1 = this.P1.length; this.ord = this.P1.map((q, i) => [q[0], i]).sort((a, b) => a[0] - b[0]).map((q) => q[1]);
  }
  mide(m) { this.entra(m); }
  cuadro(m, p, dt) {
    const mo = m.movil, al = this.al, t = m.quieto ? 0 : m.t, k1 = entre(.26, .46, p), k2 = entre(.54, .76, p), N = m.N, col = [rgb('#1FB6EE'), rgb(C.ambar), rgb('#57B82E')], bl = rgb('#EAF1FF'), ro = rgb(C.rojo), M = Math.max(this.n3, this.n1), esc1 = (mo ? 14 : 31) / this.P1.w, PX = (mo ? 11.5 : 13.6) / this.P3[0].w;
    const pos3 = [[-13.4, 6, 0], [0.4, .6, 5], [13.8, 5.6, -2]], posM = [[-1, 10, 0], [1.2, 4, 0], [-.6, -2, 0]], gi = [.32, -.05, -.38];
    let i = 0; for (; i < M && i < N; i++) {
      const u = azar(i), h = i < this.n3, c = h ? this.cu[i] : null; let x = 0, y = 0, z = 0, s = 0, ry = 0, co = bl;
      if (h) { const b = (mo ? posM : pos3)[c[0]], a = mo ? 0 : gi[c[0]] + Math.sin(t * .5 + c[0] * 2) * .06, lx = c[1] * PX, w = Math.sin(t * 1.7 + c[1] * .45 + c[0] * 2) * .22; x = b[0] + Math.cos(a) * lx + Math.sin(a) * w; z = b[2] - Math.sin(a) * lx + Math.cos(a) * w; y = b[1] + c[2] * PX + Math.sin(t * .8 + c[0] * 1.7) * .25; s = PX * .9; ry = a; co = col[c[0]]; } else { x = (u - .5) * 40; y = -14; z = -6; }
      // ordenar: todo cae a una cinta que gira, por capas
      const f = fij(k1 * 1.5 - u * .5), ff = suave(f); if (ff > 0) { const capa = i % 3, an = i * .37 + t * (.5 + capa * .16) * (capa % 2 ? -1 : 1), rr = (mo ? 5.2 : 12) + capa * (mo ? .9 : 2) + (azar(i + 7) - .5) * (mo ? 1.6 : 3.4), X = Math.cos(an) * rr, Z = Math.sin(an) * rr * .62, Y = (mo ? 3.5 : 1.5) + (capa - 1) * (mo ? 3.2 : 3) + Math.sin(an * 2 + t) * .4 + (azar(i + 3) - .5) * 1.5; x = mez(x, X, ff); y = mez(y, Y, ff) + Math.sin(PI * ff) * 3 * (u - .4); z = mez(z, Z, ff); ry = mez(ry, -an, ff); s = mez(s, h ? PX * .74 : (i < this.n1 ? PX * .74 : 0), ff); }
      const q = fij(k2 * 1.6 - u * .6), qq = suave(q); let lz = 0; if (qq > 0) { if (i < this.n1) { const pt = this.P1[this.ord[i]], X = pt[0] * esc1, Y = pt[1] * esc1 + (mo ? 4 : 2.4), Z = Math.sin(t * 1.4 + pt[0] * .22 + pt[1] * .1) * .35; x = mez(x, X, qq); y = mez(y, Y, qq); z = mez(z, Z, qq) + Math.sin(PI * qq) * 5; ry = mez(ry, 0, qq); s = mez(s, esc1 * .92, qq); } else { x = mez(x, x * 1.6, qq); y = mez(y, -16, qq); s = mez(s, 0, qq); } }
      const cc = qq > 0 ? [mez(co[0], bl[0], qq), mez(co[1], bl[1], qq), mez(co[2], bl[2], qq)] : co; if (s < .01) { m.esconde(i, x, y, z); continue; } m.pon(i, x, y, z, s, s, s * mez(1, 2.2, qq), cc, 0, lz); m.giraE(i, ff * (1 - qq) * (t * .7 + u * 6), ry + ff * (1 - qq) * t * .6 * u, 0);
    }
    for (; i < N; i++) m.esconde(i, (azar(i) - .5) * 40, -14, -8);
    const v = m.vista, H = mo ? 34 : 27, D = H / 2 / Math.tan(15 * PI / 180), an = (m.quieto ? 0 : Math.sin(t * .27) * .08) + mez(-.14, .12, p); v.fov = 30; v.giro = 0; v.par = 1; v.tx = 0; v.ty = mo ? -1 : -1.2; v.tz = 0; v.x = Math.sin(an) * D; v.y = 2.4; v.z = Math.cos(an) * D; m.amb.piso = .75; m.amb.pisoY = mo ? -8 : -7.2; m.amb.sombra = 30; m.amb.sx = -10; m.amb.sy = 18; m.amb.sz = 14; m.amb.sol = 2.6; m.amb.env = .85; m.amb.fk = 0; m.amb.lisa = 0;
  }
}
