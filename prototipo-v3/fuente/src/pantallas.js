// Pantallas inventadas con datos de ejemplo. Ninguna es una pantalla real.
import { Pincel, F, C } from './lienzos.js';

const DIAS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const azar = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export function pintarPantalla(ctx, m, e, est = {}, modo = 'noche') {
  const p = new Pincel(ctx, modo), P = p.P; ctx.save();
  if (modo === 'plano') {
    ctx.fillStyle = '#04214F'; ctx.fillRect(0, 0, m.w, m.h); ctx.strokeStyle = 'rgba(150,208,255,.13)'; ctx.lineWidth = 1; const g = m.movil ? 13 : 20;
    ctx.beginPath(); for (let x = 0; x < m.w; x += g) { ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, m.h); } for (let y = 0; y < m.h; y += g) { ctx.moveTo(0, y + .5); ctx.lineTo(m.w, y + .5); } ctx.stroke();
  } else { ctx.fillStyle = P.fondo; ctx.fillRect(0, 0, m.w, m.h); }
  const u = m.u || (m.movil ? Math.min(m.w / 390, Math.max(.74, (m.h - m.seguro.t - m.seguro.b) / 540)) : Math.min(m.w / 1440, m.h / 860));
  const s = m.seguro || { t: 0, r: 0, b: 0, l: 0 };
  (TIPOS[e.tipo] || TIPOS.aprobar)(p, m, e, est, u, s);
  ctx.restore();
  return { zonas: p.zonas, bloques: p.bloques };
}

// Barra de la aplicación: de lado en compu, arriba en celular.
function marco(p, m, e, u, s) {
  const P = p.P;
  if (m.movil) {
    const h = s.t + 62 * u; p.caja(0, 0, m.w, h, P.barra); p.bloque(0, 0, m.w, h);
    p.txt(e.app, 20 * u, h - 22 * u, { t: 23 * u, p: 750, f: F.a, color: P.barraT, max: m.w * .66, cabe: 1 });
    p.txt('Ilustrativo', m.w - 20 * u, h - 24 * u, { t: 11 * u, p: 500, color: P.barraG, al: 'right' });
    return { x: 0, y: h, w: m.w, h: m.h - h - s.b };
  }
  const a = 232 * u; p.caja(0, 0, a, m.h, P.barra); p.bloque(0, 0, a, m.h);
  const x = Math.max(28 * u, s.l * .5), y = s.t + 44 * u;
  const la = Math.max(...e.app.split(' ').map((q) => q.length)); p.parrafo(e.app, x, y, a - x - 10 * u, { t: Math.min(26, 232 / la) * u, p: 750, f: F.a, color: P.barraT, il: 1.05 });
  (e.menu || ['Por atender', 'Histórico', 'Mi equipo']).forEach((t, i) => {
    const yy = y + (96 + i * 40) * u; if (!i) p.tajo(x - 15 * u, yy - 13 * u, 15 * u, 4 * u, P.rojo);
    p.txt(t, x + (i ? 0 : 3 * u), yy, { t: 16 * u, p: i ? 450 : 650, color: i ? P.barraG : P.barraT });
  });
  p.txt('Datos ilustrativos', x, m.h - s.b - 26 * u, { t: 11 * u, p: 500, color: P.barraG });
  return { x: a, y: s.t, w: m.w - a - s.r, h: m.h - s.t - s.b };
}

function boton(p, id, t, x, y, w, h, u, { color, texto = '#fff', borde, pal } = {}) {
  p.caja(x, y, w, h, color, 3 * u, borde); p.bloque(x, y, w, h); if (id) p.zona(id, x, y, w, h);
  const tt = Math.min(19 * u, h * .4), a = p.ancho(t, tt, 700);
  if (pal) p.palomita(x + w / 2 - a / 2 - 14 * u, y + h / 2 - 8 * u, 15 * u, texto);
  p.txt(t, x + w / 2 + (pal ? 12 * u : 0), y + h / 2 + tt * .35, { t: tt, p: 700, color: texto, al: 'center' });
}

const TIPOS = {
  // ---------- lista a la izquierda, detalle y dos botones ----------
  aprobar(p, m, e, est, u, s) {
    const P = p.P, z = marco(p, m, e, u, s), sel = est.sel || 0, hechas = est.hechas || {}, fila = e.filas[sel % e.filas.length], listo = hechas[sel];
    const pend = e.filas.length - Object.keys(hechas).length;
    if (m.movil) {
      let y = z.y + 30 * u; const x = 20 * u, W = z.w - 40 * u;
      p.txt(`${pend} ${e.rubro}`, x, y, { t: 15 * u, p: 600, color: P.gris }); y += 40 * u;
      p.bloque(0, z.y, z.w, 190 * u);
      p.txt(fila.n, x, y, { t: 30 * u, p: 800, f: F.a, max: W, cabe: 1 }); y += 25 * u; p.txt(fila.s, x, y, { t: 16 * u, p: 450, color: P.gris, max: W }); y += 42 * u;
      p.txt(fila.a, x, y, { t: 22 * u, p: 650, max: W }); y += 22 * u;
      const alto = Math.max(120 * u, Math.min(210 * u, z.y + z.h - y - 300 * u)); visual(p, e, fila, sel, x, y, W, alto, u * .86, listo); p.bloque(0, y, z.w, alto); y += alto + 10 * u;
      fila.d.forEach((d, i) => { const yy = y + i * 36 * u; p.txt(d[0], x, yy + 24 * u, { t: 16 * u, p: 450, color: P.gris }); p.txt(d[1], x + W, yy + 24 * u, { t: 17 * u, p: 700, al: 'right' }); p.raya(x, yy + 36 * u, x + W, yy + 36 * u, P.linea); });
      p.bloque(0, y, z.w, fila.d.length * 36 * u); y += fila.d.length * 36 * u + 20 * u;
      const by = Math.max(y, z.y + z.h - 84 * u), bh = 58 * u;
      if (listo) { p.caja(x, by, W, bh, listo === 'si' ? P.verde : P.rojo, 3 * u); p.txt(listo === 'si' ? e.hecho : e.nohecho, x + W / 2, by + 36 * u, { t: 19 * u, p: 700, color: p.modo === 'noche' ? P.claro : '#fff', al: 'center' }); p.zona('sig', x, by, W, bh); p.bloque(x, by, W, bh); } else {
        boton(p, 'no', e.rechazo || 'Rechazar', x, by, W * .36, bh, u, { color: P.fondo, texto: P.tinta, borde: P.tinta }); boton(p, 'si', e.accion, x + W * .39, by, W * .61, bh, u, { color: P.azul, texto: p.modo === 'noche' ? P.claro : '#fff', pal: 1 });
      }
      return;
    }
    const la = Math.min(400 * u, z.w * .37); p.caja(z.x, 0, la, m.h, P.velo); let y = z.y + 52 * u; const x = z.x + 28 * u;
    p.txt(String(pend), x, y + 8 * u, { t: 54 * u, p: 800, f: F.a }); p.txt(e.rubro, x + p.ancho(String(pend), 54 * u, 800, F.a) + 12 * u, y + 6 * u, { t: 17 * u, p: 500, color: P.gris }); p.bloque(z.x, 0, la, z.y + 84 * u);
    y += 40 * u; const fh = Math.min(84 * u, (z.y + z.h - y - 10 * u) / e.filas.length);
    e.filas.forEach((f, i) => {
      const yy = y + i * fh; if (yy + fh > m.h) return; const act = i === sel; if (act) p.caja(z.x, yy, la, fh, P.azul);
      const tc = act ? (p.modo === 'noche' ? P.claro : '#fff') : P.tinta;
      p.txt(f.n, x, yy + fh * .44, { t: 18 * u, p: 680, color: tc, max: la * .62 }); p.txt(f.a, x, yy + fh * .74, { t: 15 * u, p: 450, color: act ? tc : P.gris, max: la * .72 });
      if (hechas[i]) { hechas[i] === 'si' ? p.palomita(z.x + la - 44 * u, yy + fh * .34, 17 * u, act ? tc : P.verde) : p.tajo(z.x + la - 42 * u, yy + fh * .3, 18 * u, 4 * u, act ? tc : P.rojo); } else p.txt(f.v, z.x + la - 22 * u, yy + fh * .44, { t: 16 * u, p: 700, color: tc, al: 'right' });
      if (!act) p.raya(x, yy + fh, z.x + la - 22 * u, yy + fh, P.linea); p.zona('fila' + i, z.x, yy, la, fh); p.bloque(z.x, yy, la, fh);
    });
    const dx = z.x + la + 48 * u, dw = z.x + z.w - dx - 48 * u; y = z.y + 66 * u;
    p.txt(fila.n, dx, y, { t: 48 * u, p: 800, f: F.a, max: dw, cabe: 1 }); p.txt(fila.s, dx, y + 32 * u, { t: 19 * u, p: 450, color: P.gris, max: dw }); p.bloque(dx - 40 * u, 0, dw + 90 * u, y + 46 * u);
    y += 92 * u; p.txt(fila.a, dx, y, { t: 28 * u, p: 650, max: dw * .7 }); y += 22 * u;
    const bh = 66 * u, by = z.y + z.h - bh - 30 * u, dh = 74 * u, alto = by - y - dh - 36 * u;
    visual(p, e, fila, sel, dx, y, dw, alto, u, listo); p.bloque(dx - 20 * u, y, dw + 40 * u, alto); y += alto + 10 * u;
    const cw = dw / fila.d.length; fila.d.forEach((d, i) => { p.txt(d[1], dx + cw * i, y + 36 * u, { t: 31 * u, p: 780, f: F.a, max: cw - 12 * u }); p.txt(d[0], dx + cw * i, y + 60 * u, { t: 15 * u, p: 480, color: P.gris, max: cw - 12 * u }); }); p.bloque(dx, y, dw, dh);
    if (listo) { p.caja(dx, by, dw, bh, listo === 'si' ? P.verde : P.rojo, 3 * u); p.txt(listo === 'si' ? e.hecho : e.nohecho, dx + 26 * u, by + bh * .6, { t: 21 * u, p: 700, color: p.modo === 'noche' ? P.claro : '#fff' }); p.txt('Siguiente', dx + dw - 26 * u, by + bh * .6, { t: 17 * u, p: 600, color: p.modo === 'noche' ? P.claro : '#fff', al: 'right' }); p.zona('sig', dx, by, dw, bh); p.bloque(dx, by, dw, bh); } else {
      boton(p, 'si', e.accion, dx, by, dw * .58, bh, u, { color: P.azul, texto: p.modo === 'noche' ? P.claro : '#fff', pal: 1 }); boton(p, 'no', e.rechazo || 'Rechazar', dx + dw * .61, by, dw * .39, bh, u, { color: P.fondo, texto: P.tinta, borde: P.tinta });
    }
  },

  // ---------- cifras, barras y renglones ----------
  tablero(p, m, e, est, u, s) {
    const P = p.P, z = marco(p, m, e, u, s), mo = m.movil, x = z.x + (mo ? 20 : 48) * u, W = z.w - (mo ? 40 : 96) * u; let y = z.y + (mo ? 34 : 62) * u; const sel = est.sel ?? e.foco ?? e.barras.length - 1;
    p.txt(e.titulo, x, y, { t: (mo ? 23 : 36) * u, p: 780, f: F.a, max: W, cabe: 1 }); p.bloque(z.x, 0, z.w, y + 16 * u); y += (mo ? 22 : 34) * u;
    const n = mo ? Math.min(2, e.cifras.length) : e.cifras.length, cw = W / n; e.cifras.slice(0, n).forEach((c, i) => { const cx = x + cw * i; p.raya(cx, y, cx + cw - 22 * u, y, P.tinta, 2 * u); p.txt(c[1], cx, y + (mo ? 42 : 64) * u, { t: (mo ? 34 : 54) * u, p: 800, f: F.a, color: c[2] ? P[c[2]] : P.tinta, max: cw - 14 * u, cabe: 1 }); p.txt(c[0], cx, y + (mo ? 62 : 90) * u, { t: (mo ? 14 : 16) * u, p: 480, color: P.gris, max: cw - 14 * u }); p.bloque(cx, y, cw, 100 * u); });
    y += (mo ? 84 : 124) * u; const gh = mo ? Math.min(190 * u, z.h * .27) : z.h * .33, mx = Math.max(...e.barras.map((b) => b[1])), bw = W / e.barras.length;
    e.barras.forEach((b, i) => { const h = (gh - 26 * u) * b[1] / mx, act = i === sel, bx = x + bw * i; p.caja(bx, y + gh - 26 * u - h, bw * .72, h, b[2] ? P[b[2]] : act ? P.azul : (p.modo === 'noche' ? '#34486E' : '#C9D4E6')); p.txt(b[0], bx + bw * .36, y + gh - 4 * u, { t: (mo ? 12 : 15) * u, p: act ? 700 : 450, color: act ? P.tinta : P.gris, al: 'center', max: bw * 1.1 }); if (act) p.txt(b[3] || b[1], bx + bw * .36, y + gh - 34 * u - h, { t: (mo ? 14 : 18) * u, p: 750, al: 'center' }); p.zona('barra' + i, bx, y, bw, gh); p.bloque(bx, y, bw, gh); });
    y += gh + (mo ? 18 : 30) * u; const cab = e.columnas, fh = Math.min((mo ? 60 : 74) * u, Math.max((mo ? 40 : 42) * u, (z.y + z.h - y - 30 * u) / e.renglones.length)); if (cab && !mo) { cab.forEach((c, i) => p.txt(c, i ? x + W - W * .24 * (cab.length - 1 - i) : x, y, { t: 15 * u, p: 600, color: P.gris, al: i ? 'right' : 'left' })); y += 12 * u; }
    e.renglones.forEach((r, i) => { const yy = y + i * fh; if (yy + fh > z.y + z.h - 4 * u) return; p.raya(x, yy, x + W, yy, P.linea); const tono = r[r.length - 1] && P[r[r.length - 1]] ? P[r[r.length - 1]] : null; const cel = tono ? r.slice(0, -1) : r; cel.forEach((c, k) => { if (mo && k && k < cel.length - 1) return; p.txt(c, k ? (mo ? x + W : x + W - W * .24 * (cel.length - 1 - k)) : x, yy + fh * .64, { t: (mo ? 15 : 17) * u, p: k === cel.length - 1 ? 700 : k ? 450 : 600, color: k === cel.length - 1 && tono ? tono : P.tinta, al: k ? 'right' : 'left', max: k ? W * .3 : W * (mo ? .62 : .42) }); }); p.bloque(x, yy, W, fh); });
  },

  // ---------- captura en piso: pocos campos, botones grandes ----------
  captura(p, m, e, est, u, s) {
    const P = p.P, z = marco(p, m, e, u, s), mo = m.movil, x = z.x + (mo ? 20 : 48) * u, W = z.w - (mo ? 40 : 96) * u; let y = z.y + (mo ? 34 : 62) * u;
    const n = est.n ?? e.valor, guard = est.guardado; p.txt(e.titulo, x, y, { t: (mo ? 23 : 36) * u, p: 780, f: F.a, max: W, cabe: 1 }); p.bloque(z.x, 0, z.w, y + 14 * u); y += (mo ? 20 : 32) * u;
    const izq = mo ? W : W * .5, hCod = (mo ? 74 : 110) * u; // código de barras
    let bx = x; const k = e.codigo.length * 5; for (let i = 0; i < k && bx < x + izq; i++) { const g = (1 + Math.floor(azar(i + e.codigo.length) * 4)) * u * (mo ? 1 : 1.45); if (i % 2 === 0) p.plano ? p.raya(bx, y, bx, y + hCod, P.tinta, g) : p.caja(bx, y, g, hCod, P.tinta); bx += g + u; }
    p.txt(e.codigo, x, y + hCod + (mo ? 22 : 28) * u, { t: (mo ? 16 : 20) * u, p: 650, esp: 2 * u }); p.bloque(x, y, izq, hCod + 30 * u);
    let yc = y + hCod + (mo ? 42 : 64) * u; const fh = (mo ? 40 : 54) * u; e.campos.forEach((c, i) => { const yy = yc + fh * i; p.raya(x, yy, x + izq, yy, P.linea); p.txt(c[0], x, yy + fh * .62, { t: (mo ? 15 : 17) * u, p: 450, color: P.gris }); p.txt(c[1], x + izq, yy + fh * .62, { t: (mo ? 16 : 19) * u, p: 680, al: 'right', max: izq * .64 }); p.bloque(x, yy, izq, fh); }); yc += fh * e.campos.length;
    const qx = mo ? x : x + izq + 60 * u, qw = mo ? W : W - izq - 60 * u, bh = (mo ? 58 : 72) * u, by = z.y + z.h - bh - (mo ? 22 : 34) * u, q0 = mo ? yc + 10 * u : y, qh = by - q0 - 18 * u;
    p.caja(qx, q0, qw, qh, P.velo); p.bloque(qx, q0, qw, qh); const lado = Math.min(qh * .5, (mo ? 66 : 92) * u), cy = q0 + qh / 2; p.txt(e.unidad, qx + qw / 2, q0 + Math.min(34 * u, qh * .2), { t: (mo ? 15 : 18) * u, p: 520, color: P.gris, al: 'center' });
    p.txt(String(n), qx + qw / 2, cy + Math.min(qh * .22, 60 * u), { t: Math.min(qh * .6, (mo ? 92 : 168) * u, (qw - lado * 2 - 70 * u) / String(n).length / .78), p: 820, f: F.a, al: 'center' });
    for (const [id, dx, sg] of [['menos', 16 * u, 0], ['mas', qw - lado - 16 * u, 1]]) { const xx = qx + dx, yy = cy - lado / 2; p.caja(xx, yy, lado, lado, P.fondo, 3 * u, P.tinta); p.raya(xx + lado * .3, cy, xx + lado * .7, cy, P.tinta, 3 * u); if (sg) p.raya(xx + lado / 2, cy - lado * .2, xx + lado / 2, cy + lado * .2, P.tinta, 3 * u); p.zona(id, xx, yy, lado, lado); p.bloque(xx, yy, lado, lado); }
    if (guard) { p.caja(qx, by, qw, bh, P.verde, 3 * u); p.txt(e.hecho, qx + qw / 2, by + bh * .6, { t: (mo ? 18 : 21) * u, p: 700, color: p.modo === 'noche' ? P.claro : '#fff', al: 'center' }); p.zona('otra', qx, by, qw, bh); p.bloque(qx, by, qw, bh); } else boton(p, 'guardar', e.accion, qx, by, qw, bh, u, { color: P.azul, texto: p.modo === 'noche' ? P.claro : '#fff', pal: 1 });
    if (!mo) p.parrafo(e.nota || '', x, Math.min(yc + 44 * u, by + 10 * u), izq, { t: 17 * u, color: P.gris });
  },

  // ---------- dos fuentes frente a frente ----------
  conciliar(p, m, e, est, u, s) {
    const P = p.P, z = marco(p, m, e, u, s), mo = m.movil, x = z.x + (mo ? 16 : 48) * u, W = z.w - (mo ? 32 : 96) * u; let y = z.y + (mo ? 34 : 62) * u; const res = est.resuelto;
    p.txt(e.titulo, x, y, { t: (mo ? 23 : 36) * u, p: 780, f: F.a, max: W, cabe: 1 }); p.bloque(z.x, 0, z.w, y + 14 * u); y += (mo ? 22 : 32) * u; const medio = (mo ? 44 : 150) * u, cw = (W - medio) / 2;
    [e.izq, e.der].forEach((t, i) => { const cx = i ? x + cw + medio : x; p.raya(cx, y, cx + cw, y, P.tinta, 2.5 * u); p.txt(t, cx, y + (mo ? 24 : 32) * u, { t: (mo ? 16 : 20) * u, p: 700, max: cw }); p.bloque(cx, y, cw, 40 * u); }); y += (mo ? 40 : 54) * u;
    const pie = (mo ? 92 : 104) * u, fh = Math.min((mo ? 74 : 92) * u, (z.y + z.h - y - pie) / e.pares.length);
    e.pares.forEach((r, i) => {
      const yy = y + fh * i, dif = r[3] && !res, bx = x + cw + medio; [[x, r[0], r[1]], [bx, r[0], r[3] && res ? r[1] : r[2]]].forEach(([cx, a, b]) => { if (dif) p.caja(cx - 6 * u, yy + 3 * u, cw + 12 * u, fh - 6 * u, p.modo === 'noche' ? '#3A0D16' : '#FDE3E7'); if (mo) { p.txt(a, cx, yy + fh * .4, { t: 13 * u, p: 450, color: P.gris, max: cw }); p.txt(b, cx, yy + fh * .78, { t: 17 * u, p: 700, color: dif ? P.rojo : P.tinta }); } else { p.txt(a, cx + 4 * u, yy + fh * .6, { t: 17 * u, p: 500, max: cw * .56 }); p.txt(b, cx + cw - 4 * u, yy + fh * .6, { t: 19 * u, p: 700, al: 'right', color: dif ? P.rojo : P.tinta }); } p.raya(cx, yy + fh, cx + cw, yy + fh, P.linea); p.bloque(cx, yy, cw, fh); });
      const my = yy + fh * .5, mx = x + cw + medio / 2; if (dif) p.tajo(mx - 11 * u, my - 14 * u, 28 * u, 6 * u, P.rojo); else { p.raya(x + cw + 8 * u, my, bx - 8 * u, my, P.verde, (mo ? 3 : 4) * u); }
    });
    const by = z.y + z.h - (mo ? 80 : 84) * u, bh = (mo ? 56 : 60) * u; if (res) { p.caja(x, by, W, bh, P.verde, 3 * u); p.txt(e.hecho, x + (mo ? W / 2 : 24 * u), by + bh * .62, { t: (mo ? 17 : 20) * u, p: 700, color: p.modo === 'noche' ? P.claro : '#fff', al: mo ? 'center' : 'left', max: W * .94 }); p.zona('otra', x, by, W, bh); } else { if (!mo) p.parrafo(e.causa, x, by + 24 * u, W * .56, { t: 18 * u, p: 480, il: 1.3 }); boton(p, 'resolver', e.accion, mo ? x : x + W * .62, by, mo ? W : W * .38, bh, u, { color: P.azul, texto: p.modo === 'noche' ? P.claro : '#fff' }); }
  },

  // ---------- mensajes que viajan entre sistemas ----------
  flujo(p, m, e, est, u, s) {
    const P = p.P, z = marco(p, m, e, u, s), mo = m.movil, x = z.x + (mo ? 20 : 48) * u, W = z.w - (mo ? 40 : 96) * u; let y = z.y + (mo ? 34 : 62) * u; const ok = est.reenviado;
    p.txt(e.titulo, x, y, { t: (mo ? 23 : 36) * u, p: 780, f: F.a, max: W, cabe: 1 }); p.bloque(z.x, 0, z.w, y + 14 * u); y += (mo ? 24 : 40) * u;
    const n = e.nodos.length, gap = (mo ? 22 : 56) * u, nw = (W - gap * (n - 1)) / n, nh = (mo ? 76 : 116) * u; e.nodos.forEach((t, i) => { const nx = x + (nw + gap) * i, col = [p.modo === 'noche' ? P.barra : P.tinta, P.azul, P.verde, P.ambar][i % 4]; p.caja(nx, y, nw, nh, i === 0 ? col : P.velo, 2 * u); p.caja(nx, y, nw, 6 * u, col); p.parrafo(t, nx + 10 * u, y + (mo ? 34 : 50) * u, nw - 16 * u, { t: (mo ? 13.5 : 21) * u, p: 700, il: 1.12, color: i === 0 ? P.barraT : P.tinta }); p.bloque(nx, y, nw, nh); if (i) { const a = nx - gap, my = y + nh / 2; p.raya(a + 3 * u, my, nx - 3 * u, my, i === e.falla && !ok ? P.rojo : P.tinta, 3 * u); if (i === e.falla && !ok) p.tajo(a + gap / 2 - 10 * u, my - 14 * u, 28 * u, 6 * u, P.rojo); } });
    y += nh + (mo ? 26 : 46) * u; const fh = (mo ? 50 : 58) * u; const pie = (mo ? 90 : 100) * u;
    e.mensajes.forEach((r, i) => { const yy = y + fh * i; if (yy + fh > z.y + z.h - pie) return; const mal = r[3] && !ok; p.raya(x, yy, x + W, yy, P.linea); p.txt(r[0], x, yy + fh * .62, { t: (mo ? 14 : 17) * u, p: 450, color: P.gris }); p.txt(r[1], x + (mo ? 58 : 110) * u, yy + fh * .62, { t: (mo ? 15 : 18) * u, p: 620, max: W * .52 }); p.txt(mal ? r[2] : r[3] ? 'Reenviado' : r[2], x + W, yy + fh * .62, { t: (mo ? 14 : 17) * u, p: 700, color: mal ? P.rojo : P.verde, al: 'right' }); p.bloque(x, yy, W, fh); });
    const by = z.y + z.h - (mo ? 78 : 82) * u, bh = (mo ? 56 : 60) * u; if (ok) { p.caja(x, by, W, bh, P.verde, 3 * u); p.txt(e.hecho, x + W / 2, by + bh * .62, { t: (mo ? 16 : 20) * u, p: 700, color: p.modo === 'noche' ? P.claro : '#fff', al: 'center', max: W * .95 }); p.zona('otra', x, by, W, bh); } else boton(p, 'reenviar', e.accion, x, by, mo ? W : W * .42, bh, u, { color: P.azul, texto: p.modo === 'noche' ? P.claro : '#fff' });
  },

  // ---------- pregunta, respuesta y de dónde salió ----------
  respuesta(p, m, e, est, u, s) {
    const P = p.P, z = marco(p, m, e, u, s), mo = m.movil, x = z.x + (mo ? 20 : 56) * u, W = z.w - (mo ? 40 : 112) * u; let y = z.y + (mo ? 34 : 66) * u; const rol = est.rol || 0, oculta = (k) => e.reservado && e.reservado[rol]?.includes(k);
    const aw = mo ? W : W * .62; y = p.parrafo(e.pregunta, x, y, aw, { t: (mo ? 22 : 36) * u, p: 780, f: F.a, il: 1.08 }); p.bloque(z.x, 0, aw + 60 * u, y); y += (mo ? 4 : 14) * u; p.tajo(x, y - 14 * u, 30 * u, 7 * u, P.rojo); y += (mo ? 46 : 60) * u;
    e.respuesta.forEach((t, i) => { const y0 = y; if (oculta(i)) { const h = (mo ? 48 : 62) * u; p.caja(x, y - 20 * u, aw * .92, h, p.modo === 'noche' ? P.barra : P.tinta); p.txt('Tu perfil no ve este dato', x + 14 * u, y + (mo ? 9 : 17) * u, { t: (mo ? 14 : 17) * u, p: 560, color: P.barraT }); y += h + 14 * u; } else y = p.parrafo(t, x, y, aw, { t: (mo ? 17 : 22) * u, p: 430, il: 1.42 }) + 10 * u; p.bloque(x, y0 - 24 * u, aw, y - y0); });
    const fx = mo ? x : x + W * .7, fw = mo ? W : W * .3; let fy = mo ? y + 4 * u : z.y + 62 * u; p.txt('De dónde salió', fx, fy, { t: (mo ? 14 : 16) * u, p: 650, color: P.gris }); fy += 14 * u;
    e.fuentes.forEach((f, i) => { const h = (mo ? 50 : 84) * u, oc = oculta('f' + i); if (fy + h > z.y + z.h) return; p.raya(fx, fy, fx + fw, fy, P.linea, 1.5 * u); p.txt(oc ? 'Fuente reservada' : f[0], fx, fy + (mo ? 22 : 34) * u, { t: (mo ? 15 : 18) * u, p: 680, max: fw, color: oc ? P.gris : P.tinta }); p.txt(oc ? 'Sin permiso' : f[1], fx, fy + (mo ? 41 : 60) * u, { t: (mo ? 13 : 15) * u, p: 450, color: P.gris, max: fw }); p.bloque(fx, fy, fw, h); fy += h; });
  },

  // ---------- quién cubre qué turno ----------
  turnos(p, m, e, est, u, s) {
    const P = p.P, z = marco(p, m, e, u, s), mo = m.movil, x = z.x + (mo ? 16 : 48) * u, W = z.w - (mo ? 32 : 96) * u; let y = z.y + (mo ? 34 : 62) * u; const ok = est.cubierto;
    p.txt(e.titulo, x, y, { t: (mo ? 23 : 36) * u, p: 780, f: F.a, max: W, cabe: 1 }); p.bloque(z.x, 0, z.w, y + 14 * u); y += (mo ? 18 : 30) * u; const nom = (mo ? 84 : 210) * u, cols = 7, cw = (W - nom) / cols, pie = (mo ? 92 : 104) * u, fh = (z.y + z.h - y - pie - 30 * u) / e.gente.length;
    DIAS.forEach((d, i) => p.txt(d, x + nom + cw * (i + .5), y + 18 * u, { t: (mo ? 14 : 17) * u, p: 650, color: P.gris, al: 'center' })); y += 28 * u; const tc = { m: P.cian, t: P.ambar, n: p.modo === 'noche' ? P.barra : P.tinta };
    e.gente.forEach((g, i) => { const yy = y + fh * i; p.txt(mo ? g[0].split(' ')[0] : g[0], x, yy + fh * .6, { t: (mo ? 14 : 18) * u, p: 600, max: nom - 8 * u }); [...g[1]].forEach((c, k) => { const cx = x + nom + cw * k; let cc = c; if (c === 'x' && ok) cc = 'm'; if (cc === 'x') { p.caja(cx + 2 * u, yy + 3 * u, cw - 4 * u, fh - 6 * u, null, 0, P.rojo); p.tajo(cx + cw / 2 - 8 * u, yy + fh / 2 - 12 * u, 24 * u, 5 * u, P.rojo); p.zona('cubrir', cx, yy, cw, fh); } else if (cc !== '.') { p.caja(cx + 2 * u, yy + 3 * u, cw - 4 * u, fh - 6 * u, tc[cc]); if (!mo || cw > 30 * u) p.txt({ m: '6–14', t: '14–22', n: '22–6' }[cc], cx + cw / 2, yy + fh / 2 + 5 * u, { t: (mo ? 10 : 15) * u, p: 620, color: cc === 'n' ? P.barraT : '#00142F', al: 'center' }); } else p.caja(cx + 2 * u, yy + 3 * u, cw - 4 * u, fh - 6 * u, P.velo); p.bloque(cx, yy, cw, fh); }); });
    const by = z.y + z.h - (mo ? 80 : 84) * u, bh = (mo ? 56 : 60) * u; if (ok) { p.caja(x, by, W, bh, P.verde, 3 * u); p.txt(e.hecho, x + W / 2, by + bh * .62, { t: (mo ? 16 : 20) * u, p: 700, color: p.modo === 'noche' ? P.claro : '#fff', al: 'center', max: W * .95 }); p.zona('otra', x, by, W, bh); } else { if (!mo) p.parrafo(e.causa, x, by + 24 * u, W * .52, { t: 18 * u, p: 480, il: 1.3 }); boton(p, 'cubrir', e.accion, mo ? x : x + W * .56, by, mo ? W : W * .44, bh, u, { color: P.azul, texto: p.modo === 'noche' ? P.claro : '#fff' }); }
  },

  // ---------- qué está corriendo y qué no ----------
  estado(p, m, e, est, u, s) {
    const P = p.P, z = marco(p, m, e, u, s), mo = m.movil, x = z.x + (mo ? 20 : 48) * u, W = z.w - (mo ? 40 : 96) * u; let y = z.y + (mo ? 34 : 62) * u; const ok = est.arreglado;
    p.txt(e.titulo, x, y, { t: (mo ? 23 : 36) * u, p: 780, f: F.a, max: W, cabe: 1 }); p.bloque(z.x, 0, z.w, y + 14 * u); y += (mo ? 20 : 34) * u; const pie = (mo ? 88 : 100) * u, fh = (z.y + z.h - y - pie) / e.lineas.length, nom = mo ? 0 : 250 * u, est0 = mo ? 0 : 130 * u, gw = W - nom - est0;
    e.lineas.forEach((l, i) => { const yy = y + fh * i, mal = l[1] === 'x' && !ok, bh = mo ? fh * .34 : fh * .46, by = mo ? yy + fh * .48 : yy + fh * .28, gx = x + nom; p.txt(l[0], x, mo ? yy + fh * .34 : yy + fh * .6, { t: (mo ? 15 : 18) * u, p: 620, max: mo ? W * .66 : nom - 14 * u }); p.txt(mal ? l[2] : l[1] === 'x' ? 'Recuperado' : l[2], x + W, mo ? yy + fh * .34 : yy + fh * .6, { t: (mo ? 14 : 17) * u, p: 700, color: mal ? P.rojo : P.verde, al: 'right' }); const n = mo ? 26 : 44, sw = gw / n; for (let k = 0; k < n; k++) { const h = .35 + .65 * azar(i * 57 + k), cae = l[1] === 'x' && k > n * .72, c = cae ? (ok && k > n * .86 ? P.verde : P.rojo) : (p.modo === 'noche' ? '#4E6797' : '#9DB2D6'); const hh = bh * (cae && !(ok && k > n * .86) ? .16 : h); p.caja(gx + sw * k, by + bh - hh, sw * .68, hh, c); } p.raya(x, yy + fh, x + W, yy + fh, P.linea); p.bloque(x, yy, W, fh); });
    const by = z.y + z.h - (mo ? 76 : 80) * u, bh = (mo ? 56 : 60) * u; if (ok) { p.caja(x, by, W, bh, P.verde, 3 * u); p.txt(e.hecho, x + W / 2, by + bh * .62, { t: (mo ? 16 : 20) * u, p: 700, color: p.modo === 'noche' ? P.claro : '#fff', al: 'center', max: W * .95 }); p.zona('otra', x, by, W, bh); } else { if (!mo) p.parrafo(e.causa, x, by + 24 * u, W * .56, { t: 18 * u, p: 480, il: 1.3 }); boton(p, 'arreglar', e.accion, mo ? x : x + W * .62, by, mo ? W : W * .38, bh, u, { color: P.azul, texto: p.modo === 'noche' ? P.claro : '#fff' }); }
  },
};

// Lo que va en medio del detalle de «aprobar».
function visual(p, e, f, sel, x, y, w, h, u, listo) {
  const P = p.P;
  if (e.visual === 'calendario') {
    const filas = f.equipo, dias = 14, nom = 96 * u, cw = (w - nom) / dias, fh = (h - 24 * u) / filas.length;
    for (let d = 0; d < dias; d++) { p.txt(DIAS[d % 7], x + nom + cw * (d + .5), y + 14 * u, { t: 14 * u, p: 550, color: P.gris, al: 'center' }); if (d % 7 > 4) p.caja(x + nom + cw * d, y + 22 * u, cw, h - 22 * u, P.velo); }
    filas.forEach((g, i) => { const yy = y + 22 * u + fh * i; p.txt(g[0], x, yy + fh * .64, { t: Math.min(16 * u, fh * .6), p: i ? 450 : 750, color: i ? P.gris : P.tinta, max: nom - 6 * u }); p.raya(x, yy, x + w, yy, P.linea); if (g[1] >= 0) p.caja(x + nom + cw * g[1] + 2, yy + fh * .16, cw * g[2] - 4, fh * .68, i ? (p.modo === 'noche' ? '#2A3B5C' : '#BAC7DC') : (listo === 'si' ? P.verde : P.azul), 2 * u); });
  } else if (e.visual === 'partidas') {
    const n = f.partidas.length, fh = Math.min(h / n, 62 * u); f.partidas.forEach((r, i) => { const yy = y + fh * i + 4 * u; p.raya(x, yy, x + w, yy, P.linea); p.txt(r[0], x, yy + fh * .62, { t: 17 * u, p: 600, max: w * .5 }); p.txt(r[1], x + w * .66, yy + fh * .62, { t: 16 * u, p: 450, color: P.gris, al: 'right', max: w * .2 }); p.txt(r[2], x + w, yy + fh * .62, { t: 18 * u, p: 700, al: 'right' }); });
  } else {
    const n = f.barras.length, fh = h / n; const mx = Math.max(...f.barras.map((b) => b[1])); f.barras.forEach((b, i) => { const yy = y + fh * i; p.txt(b[0], x, yy + fh * .6, { t: 16 * u, p: 520, color: P.gris, max: w * .28 }); const bw = w * .5 * b[1] / mx; p.caja(x + w * .3, yy + fh * .22, bw, fh * .56, i === f.foco ? P.rojo : (p.modo === 'noche' ? '#4E6797' : '#B9C8E0')); p.txt(b[2], x + w, yy + fh * .6, { t: 17 * u, p: 700, al: 'right', color: i === f.foco ? P.rojo : P.tinta }); });
  }
}

// Qué pasa al tocar una zona. Devuelve el nuevo estado.
export function tocar(e, est, id) {
  const n = { ...est };
  if (id.startsWith('fila')) n.sel = +id.slice(4);
  else if (id === 'si' || id === 'no') n.hechas = { ...(est.hechas || {}), [est.sel || 0]: id };
  else if (id === 'sig') { const t = e.filas.length; let k = ((est.sel || 0) + 1) % t; for (let i = 0; i < t && (est.hechas || {})[k]; i++) k = (k + 1) % t; if ((est.hechas || {})[k]) return {}; n.sel = k; }
  else if (id.startsWith('barra')) n.sel = +id.slice(5);
  else if (id === 'mas') n.n = (est.n ?? e.valor) + 1; else if (id === 'menos') n.n = Math.max(0, (est.n ?? e.valor) - 1);
  else if (id === 'guardar') n.guardado = true; else if (id === 'resolver') n.resuelto = true; else if (id === 'reenviar') n.reenviado = true; else if (id === 'cubrir') n.cubierto = true; else if (id === 'arreglar') n.arreglado = true;
  else if (id.startsWith('rol')) n.rol = +id.slice(3); else if (id === 'otra') return {};
  return n;
}
