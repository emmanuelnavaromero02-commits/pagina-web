// Todo lo que se imprime en las piezas: frases, planos y pantallas de ejemplo.
export const C = {
  tinta: '#00204F', noche: '#000B1F', azul: '#003A9E', cian: '#009FD6', verde: '#3F9A1B', ambar: '#F59A0C',
  naranja: '#EF5B13', rojo: '#EE0320', papel: '#FFFFFF', estudio: '#E4E8EE', linea: '#D2D9E4', gris: '#5A6883', palido: '#F1F4F8',
};
import { cubre } from './fotos.js';
export const F = { n: 'Archivo', a: '"Archivo Ancha"', g: '"Archivo Angosta"' };

const PAL = {
  dia: { fondo: '#FFFFFF', velo: '#F1F4F8', linea: '#D8DEE8', tinta: '#00204F', gris: '#5A6883', barra: '#00204F', barraT: '#FFFFFF', barraG: '#8FA3C6', azul: '#003A9E', cian: '#009FD6', verde: '#3F9A1B', ambar: '#F59A0C', rojo: '#EE0320', claro: '#FFFFFF' },
  noche: { fondo: '#0A1222', velo: '#121D33', linea: '#26354F', tinta: '#F3F7FF', gris: '#9BABC9', barra: '#003A9E', barraT: '#FFFFFF', barraG: '#A9C2F2', azul: '#1FB6EE', cian: '#1FB6EE', verde: '#6CCB45', ambar: '#FFB02E', rojo: '#FF3B52', claro: '#04101F' },
};

export function lienzo(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(2, Math.round(w)); c.height = Math.max(2, Math.round(h));
  return c;
}

// ---------- pincel ----------
export class Pincel {
  constructor(ctx, modo = 'dia') { this.c = ctx; this.modo = modo; this.P = PAL[modo === 'noche' ? 'noche' : 'dia']; this.plano = modo === 'plano'; this.zonas = []; this.bloques = []; }
  bloque(x, y, w, h) { this.bloques.push({ x, y, w, h }); }
  zona(id, x, y, w, h) { this.zonas.push({ id, x, y, w, h }); }
  caja(x, y, w, h, color, r = 0, borde) {
    const c = this.c;
    if (this.plano) {
      c.strokeStyle = 'rgba(150,208,255,.75)'; c.lineWidth = 1.25; c.strokeRect(x + .5, y + .5, w - 1, h - 1); return;
    }
    c.beginPath();
    if (r) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h);
    if (color) { c.fillStyle = color; c.fill(); }
    if (borde) { c.strokeStyle = borde; c.lineWidth = 1.5; c.stroke(); }
  }
  raya(x1, y1, x2, y2, color, g = 1) {
    const c = this.c; c.strokeStyle = this.plano ? 'rgba(150,208,255,.35)' : color; c.lineWidth = g; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  }
  txt(s, x, y, o = {}) {
    const c = this.c, { p = 500, color = this.P.tinta, f = F.n, al = 'left', max, esp = 0 } = o; let { t = 16 } = o;
    s = String(s); if (max && o.cabe) { const a = this.ancho(s, t, p, f); if (a > max) t = Math.max(t * .6, t * max / a * .995); }
    c.font = `${this.plano ? Math.min(p, 400) : p} ${t}px ${f}, Arial, sans-serif`; c.textAlign = al; c.textBaseline = 'alphabetic';
    if ('letterSpacing' in c) c.letterSpacing = esp + 'px';
    if (max && c.measureText(s).width > max) { while (s.length > 2 && c.measureText(s + '…').width > max) s = s.slice(0, -1); s = s.trimEnd() + '…'; }
    c.fillStyle = this.plano ? 'rgba(150,208,255,.9)' : color; c.fillText(s, x, y);
    const w = c.measureText(s).width; if ('letterSpacing' in c) c.letterSpacing = '0px'; return w;
  }
  ancho(s, t, p = 500, f = F.n) { this.c.font = `${p} ${t}px ${f}, Arial, sans-serif`; return this.c.measureText(s).width; }
  parrafo(s, x, y, max, o = {}) {
    const { t = 16, p = 400, f = F.n, il = 1.4 } = o; let linea = '', yy = y;
    for (const w of String(s).split(' ')) {
      const pr = linea ? linea + ' ' + w : w;
      if (this.ancho(pr, t, p, f) > max && linea) { this.txt(linea, x, yy, { ...o, p }); yy += t * il; linea = w; } else linea = pr;
    }
    this.txt(linea, x, yy, { ...o, p }); return yy + t * il;
  }
  // diagonal de la marca
  tajo(x, y, h, g, color) {
    const c = this.c, d = h * .577; c.beginPath(); c.moveTo(x, y + h); c.lineTo(x + d, y); c.lineTo(x + d + g, y); c.lineTo(x + g, y + h); c.closePath();
    if (this.plano) { c.strokeStyle = 'rgba(150,208,255,.8)'; c.lineWidth = 1.2; c.stroke(); } else { c.fillStyle = color; c.fill(); }
  }
  palomita(x, y, s, color) {
    const c = this.c; c.strokeStyle = this.plano ? 'rgba(150,208,255,.9)' : color; c.lineWidth = s * .17; c.lineCap = 'butt'; c.lineJoin = 'miter'; c.beginPath(); c.moveTo(x, y + s * .52); c.lineTo(x + s * .36, y + s * .88); c.lineTo(x + s, y + s * .1); c.stroke();
  }
}

// ---------- frases ----------
// Acomoda una frase al tamaño más grande que quepa. Devuelve las palabras con su caja.
export function medirFrase(ctx, texto, caja, { p = 800, f = F.a, inter = .98, tope = 999, piso = 16, una } = {}) {
  const pal = texto.split(' '); let lo = piso, hi = tope, mejor = null;
  const probar = (t) => {
    ctx.font = `${p} ${t}px ${f}, Arial, sans-serif`; if ('letterSpacing' in ctx) ctx.letterSpacing = (-t * .022) + 'px';
    const esp = ctx.measureText(' ').width; const lineas = [[]]; let x = 0;
    for (const w of pal) {
      const a = ctx.measureText(w).width; if (a > caja.w) return null;
      if (x && x + a > caja.w) { lineas.push([]); x = 0; }
      lineas[lineas.length - 1].push({ s: w, x, a }); x += a + esp;
    }
    const alto = lineas.length * t * inter; if (alto > caja.h || (una && lineas.length > 1)) return null;
    return { t, lineas, alto };
  };
  for (let k = 0; k < 18; k++) { const m = (lo + hi) / 2, r = probar(m); if (r) { mejor = r; lo = m; } else hi = m; }
  if (!mejor) mejor = probar(piso) || { t: piso, lineas: [pal.map((s, i) => ({ s, x: i * 40, a: 40 }))], alto: piso };
  return mejor;
}

export function pintarFrase(ctx, m, o) {
  const { texto, fondo = C.papel, tinta = C.tinta, claves = [], modo = 'frase', colores = [C.azul, C.verde, C.rojo, C.ambar] } = o;
  if (o.foto) sombraFoto(ctx, m, o.foto, modo === 'claves' ? .5 : o.vela ?? .1); else { ctx.fillStyle = fondo; ctx.fillRect(0, 0, m.w, m.h); }
  const s = m.seguro, caja = { x: s.l, y: s.t, w: m.w - s.l - s.r, h: m.h - s.t - s.b };
  const r = medirFrase(ctx, texto, caja, { tope: o.tope || (o.foto && !m.movil ? Math.min(128, m.w * .084) : m.movil ? Math.max(84, m.w * .17) : 210) });
  const y0 = caja.y + (caja.h - r.alto) * (o.alinea ?? .5); const pal = [];
  ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  ctx.font = `800 ${r.t}px ${F.a}, Arial, sans-serif`; if ('letterSpacing' in ctx) ctx.letterSpacing = (-r.t * .022) + 'px';
  let n = 0;
  r.lineas.forEach((l, i) => l.forEach((w) => {
    const x = caja.x + w.x, y = y0 + i * r.t * .98 + r.t * .8; const limpio = w.s.replace(/[«».,;:¿?¡!]/g, '').toLowerCase(); const k = claves.indexOf(limpio);
    pal.push({ ...w, x, y: y - r.t * .8, h: r.t * .98, clave: k, n: n++ });
    if (modo === 'claves') {
      if (k >= 0) { ctx.fillStyle = colores[k % colores.length]; ctx.fillRect(x - r.t * .08, y - r.t * .84, w.a + r.t * .12, r.t * 1.02); ctx.fillStyle = '#fff'; } else ctx.fillStyle = o.foto ? 'rgba(255,255,255,.34)' : '#C3CCDA';
      ctx.fillText(w.s, x, y); return;
    }
    let s2 = w.s, xx = x;
    for (const ch of ['«', '»']) if (s2.includes(ch) && s2[0] === ch) { ctx.fillStyle = C.rojo; ctx.fillText(ch, xx, y); xx += ctx.measureText(ch).width; s2 = s2.slice(1); }
    const cierre = s2.endsWith('»'); if (cierre) s2 = s2.slice(0, -1);
    ctx.fillStyle = o.foto ? '#fff' : tinta; ctx.fillText(s2, xx, y); if (cierre) { ctx.fillStyle = C.rojo; ctx.fillText('»', xx + ctx.measureText(s2).width, y); }
  }));
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  return { palabras: pal, t: r.t, y0, alto: r.alto, caja };
}

// Foto a pantalla completa, oscurecida donde va el texto.
export function sombraFoto(ctx, m, n, vela = .3) {
  cubre(ctx, n, 0, 0, m.w, m.h); ctx.fillStyle = `rgba(2,8,22,${vela})`; ctx.fillRect(0, 0, m.w, m.h);
  const g = ctx.createLinearGradient(0, 0, m.movil ? 0 : m.w * .95, m.movil ? m.h * .9 : m.h * .25); g.addColorStop(0, 'rgba(2,8,22,.62)'); g.addColorStop(.5, 'rgba(2,8,22,.3)'); g.addColorStop(1, 'rgba(2,8,22,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, m.w, m.h);
}

export function pintarLogo(ctx, m, img, n) {
  sombraFoto(ctx, m, n, .2); if (!img) return;
  const w = Math.min(m.w * (m.movil ? .82 : .42), m.h * .9 * img.width / img.height), h = w * img.height / img.width;
  const a = h * (m.movil ? 1.5 : 1.34), y = (m.h - a) / 2, d = a * .577, mx = m.movil ? w * .02 : w * .16; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(m.movil ? 0 : (m.w - w) / 2 - mx, y); ctx.lineTo(m.movil ? m.w : (m.w + w) / 2 + mx + d * .6, y); ctx.lineTo(m.movil ? m.w : (m.w + w) / 2 + mx - d * .4, y + a); ctx.lineTo(m.movil ? 0 : (m.w - w) / 2 - mx - d, y + a); ctx.fill(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(img, (m.w - w) / 2, (m.h - h) / 2, w, h);
}
