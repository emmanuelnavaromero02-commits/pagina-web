// Movimiento atado al recorrido en las secciones de texto y fotografía.
import { url } from './fotos.js';
const fij = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export function prepara(raiz, S) {
  const todo = (s) => [...raiz.querySelectorAll(s)];
  // texto que se enciende palabra por palabra
  const lee = todo('[data-lee]').map((el) => { const w = []; const anda = (n) => { for (const h of [...n.childNodes]) if (h.nodeType === 3) { const f = document.createDocumentFragment(); for (const p of h.textContent.split(/(\s+)/)) { if (!p.trim()) f.append(p); else { const s = document.createElement('span'); s.textContent = p; s.className = 'pl'; w.push(s); f.append(s); } } h.replaceWith(f); } else anda(h); }; anda(el); if (S.quieto) w.forEach((s) => s.classList.add('on')); return { el, w, n: 0 }; });
  // renglones gigantes que cruzan la pantalla
  const pasoX = (c, p, W) => { const L = [...c.t.children], n = L.length - 1, q = p * n, i = Math.min(n - 1, Math.floor(q)), f = q - i, s = f < .3 ? 0 : f > .7 ? 1 : (f - .3) / .4, k = s * s * (3 - 2 * s), o = (e) => e.offsetLeft, m = c.w === W ? c.m : (c.w = W, c.m = parseFloat(getComputedStyle(c.el.querySelector('h2')).left) || 24); L.forEach((e, j) => { e.style.opacity = (1 - Math.min(1, Math.abs(j - i - k)) * .84).toFixed(3); }); return m - (o(L[i]) + (o(L[Math.min(n, i + 1)]) - o(L[i])) * k); };
  const corre = todo('[data-corre]').map((el) => ({ el, t: el.querySelector('.corre-t'), b: el.querySelector('.corre-f'), x: null }));
  // lista en la que manda el renglón que pasa por el centro
  const foco = todo('[data-foco]').map((el) => ({ el, li: [...el.querySelectorAll('li')], on: -1, b: el.querySelector('.foco-f i') }));
  const bg = todo('[data-bg]').map((el) => ({ el, ya: false }));
  // rebanadas de foto que se abren
  const reb = todo('.rebs').map((el) => { const a = [...el.querySelectorAll('a')], r = { el, a, on: -1, mano: 0, t: 0, encima: false }; const pon = (i) => { if (i === r.on) return; r.on = i; a.forEach((q, j) => q.classList.toggle('on', j === i)); }; r.pon = pon; a.forEach((q, i) => { const f = () => { r.mano = performance.now(); pon(i); }; q.addEventListener('pointerenter', f); q.addEventListener('focus', f); }); el.addEventListener('pointerenter', () => { r.encima = true; }); el.addEventListener('pointerleave', () => { r.encima = false; r.mano = performance.now(); }); pon(0); return r; });
  return (t) => {
    const H = innerHeight, W = innerWidth;
    for (const b of bg) if (!b.ya) { const r = b.el.getBoundingClientRect(); if (r.top < H * 2 && r.bottom > -H) { b.ya = true; b.el.style.setProperty('--bg', `url(${url(b.el.dataset.bg)})`); } }
    if (!S.quieto) {
      for (const l of lee) { const r = l.el.getBoundingClientRect(); if (r.top > H || r.bottom < -H) { if (r.bottom < -H && l.n < l.w.length) { l.w.forEach((s) => s.classList.add('on')); l.n = l.w.length; } continue; } const p = fij((H * .84 - r.top) / (r.height + H * .3)), n = Math.round(p * l.w.length); if (n === l.n) continue; for (let i = Math.min(n, l.n); i < Math.max(n, l.n); i++) l.w[i].classList.toggle('on', i < n); l.n = n; }
      for (const c of corre) { const r = c.el.getBoundingClientRect(); if (r.top > H || r.bottom < 0) continue; const p = fij(-r.top / Math.max(1, r.height - H)), x = pasoX(c, p, W); c.x = c.x === null ? x : c.x + (x - c.x) * .14; c.t.style.transform = `translate3d(${c.x.toFixed(1)}px,0,0)`; if (c.b) c.b.style.transform = `scale(1.22) translate3d(${((.5 - p) * 8).toFixed(2)}%,0,0)`; }
      for (const g of reb) if (!g.encima && t - g.mano > 9000 && t - g.t > 6500) { const r = g.el.getBoundingClientRect(); g.t = t; if (r.top < H * .6 && r.bottom > H * .4 && g.mano < t - 9000) g.pon((g.on + 1) % g.a.length); }
    }
    for (const f of foco) { const r = f.el.getBoundingClientRect(); if (r.top > H || r.bottom < 0) continue; let m = 1e9, k = 0; f.li.forEach((l, i) => { const q = l.getBoundingClientRect(), d = Math.abs(q.top + q.height / 2 - H * .5); if (d < m) { m = d; k = i; } }); if (k !== f.on) { f.on = k; f.li.forEach((l, i) => l.classList.toggle('on', i === k)); } if (f.b && !S.quieto) f.b.style.transform = `scale(1.3) translate3d(0,${(fij(-r.top / Math.max(1, r.height - H)) * -16 + 8).toFixed(2)}%,0)`; }
  };
}
