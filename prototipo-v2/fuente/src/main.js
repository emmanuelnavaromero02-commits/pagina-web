import { Muro, fij } from './muro.js';
import { REC } from './escenas.js';
import { Telon } from './escenas2.js';
import { busca } from './rutas.js';
import { carga } from './fotos.js';
import { menuHTML, pieHTML } from './chasis.js';
import { prepara } from './mueve.js';
import { FAM } from './piezas.js';

import { url, cubre as cubreF, foto } from './fotos.js';
const $ = (s) => document.querySelector(s), raiz = $('#contenido'), can = $('#muro'), html = document.documentElement;
const S = { m: null, quieto: matchMedia('(prefers-reduced-motion: reduce)').matches, secs: [], frase: '', escena: (k) => S.secs.find((s) => s.k === k)?.esc || S.hechas[k] };
let limpia = null, act = null, telon = null, rutaAct = null, ultVis = false, des = 0; const copia = document.createElement('canvas'); copia.id = 'copia'; can.before(copia); const tras = document.createElement('div'); tras.id = 'tras'; copia.before(tras);
// foto desenfocada detrás de las escenas en 3D
let trasN = null; const desenf = {}; function ponTras(n) { if (n === trasN) return; trasN = n; if (!n) { tras.classList.remove('on'); return; } borrosa(n).then(() => { if (trasN !== n) return; tras.style.backgroundImage = `url(${desenf[n]})`; tras.classList.add('on'); }); }
async function borrosa(n) { await foto(n); if (desenf[n]) return; const c = document.createElement('canvas'); c.width = 400; c.height = 240; const x = c.getContext('2d'); x.filter = 'blur(5px)'; cubreF(x, n, -10, -10, 420, 260); desenf[n] = c.toDataURL('image/jpeg', .8); }

// ---------- lo que sigue se prepara mientras lees ----------
let turno = 0, ocupa = false, sube = 0; async function alista() { try { ocupa = true; await alista2(); } finally { ocupa = false; } } async function alista2() { const t = ++turno, vale = () => t === turno && !!S.m && !telon, e = (q) => new Promise((r) => setTimeout(r, q)); if (!S.m || S.quieto) return; await e(900); for (const s of S.secs) { while (telon && t === turno) await e(200); if (!vale()) return; const n = s.el.dataset.tras; if (n) await borrosa(n); if (s !== act) await S.m.alista(s.esc, vale); await e(160); } }
// ---------- páginas ----------
function monta(ruta, primera) {
  const P = busca(ruta); try { limpia?.(); } catch {} limpia = null; S.desde = rutaAct || ''; raiz.innerHTML = P.html(S); document.title = P.titulo + ' | 7 Business Solutions'; S.hechas = {}; rutaAct = ruta; html.dataset.pag = P.clase || ''; const fa = FAM[P.fam] || FAM.sap; raiz.style.setProperty('--fam', fa.c); raiz.style.setProperty('--pil', P.fam === 'decision' ? '#0A4FC4' : fa.c); raiz.style.setProperty('--pilx', P.fam === 'decision' ? '#fff' : fa.x); raiz.style.setProperty('--faml', fa.l); raiz.style.setProperty('--famx', fa.x); if (!S.m) raiz.querySelectorAll('.escena .fijo').forEach((q, i) => { const n = q.parentElement.dataset.tras || P.fotos?.[i] || P.fotos?.[0]; if (n) q.style.backgroundImage = `linear-gradient(rgba(5,10,20,.35),rgba(5,10,20,.7)),url(${url(n)})`; });
  S.secs = [...raiz.querySelectorAll('.escena')].map((el) => { const k = el.dataset.esc, e = P.esc?.[k]?.(S); S.hechas[k] = e; return { el, k, esc: e, ps: 0, pasos: [...el.querySelectorAll('[data-paso]')].map((q) => { const [a, b] = q.dataset.paso.split(',').map(Number); if (a <= 0) q.classList.add('on'); return { el: q, a, b, on: null }; }), marca: el.querySelector('.marca'), sig: el.nextElementSibling?.classList.contains('escena'), ant: el.previousElementSibling?.classList.contains('escena') }; });
  act = null; ponTras(null); S.fo = [...raiz.querySelectorAll('[data-f]')].map((el) => { const i = document.createElement('div'); i.className = 'foto-i'; i.setAttribute('aria-hidden', 'true'); el.prepend(i); return { el, i, n: el.dataset.f, ya: false }; }); scrollTo({ top: 0, behavior: 'instant' }); S.anda = prepara(raiz, S); limpia = P.listo?.(raiz, S) || null;
  document.querySelectorAll('.cab-nav a,.menu a').forEach((a) => { const h = a.getAttribute('href').slice(1), on = h === ruta || (h !== '/' && ruta.startsWith(h + '/')); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  alista(); if (!primera) { raiz.focus({ preventScroll: true }); $('#voz').textContent = P.titulo; } revela(); return P;
}
const obs = 'IntersectionObserver' in window ? new IntersectionObserver((L) => L.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('ve'); obs.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' }) : null;
function revela() { raiz.querySelectorAll('.entra').forEach((e) => obs && !S.quieto ? obs.observe(e) : e.classList.add('ve')); }

function ve(ruta) {
  if (ruta === rutaAct) return; cierraMenu(); const P = busca(ruta); if (!S.m || S.quieto) { carga(P.fotos).then(() => monta(ruta)); return; } if (telon) { telon.ruta = ruta; return; }
  if (ultVis) { copia.width = can.width; copia.height = can.height; S.m.cuadro(0, act.ps); copia.getContext('2d').drawImage(can, 0, 0); copia.className = act.esc.tipo === 'ciudad' ? 'on noche' : 'on'; copia.style.transform = can.style.transform; } des = 0; can.style.transform = '';
  const t = new Telon(P.color || '#00204F'); telon = { t, ruta, fase: 0, ya: false }; const tl = telon; carga(P.fotos).then(() => { tl.ya = true; }); can.classList.add('frente'); S.m.cambia(t, 0);
}
function avanzaTelon(dt) {
  const m = S.m; m.cuadro(dt, 0); if (!telon.t.listo || !telon.ya) return;
  if (telon.fase === 0) {
    const P = monta(telon.ruta), s = S.secs[0], pri = s && raiz.firstElementChild === s.el && s.esc?.desde; copia.className = '';
    if (pri) { can.classList.remove('frente'); m.cambia(s.esc, 0); s.esc.desde(m, P.color || '#00204F'); act = s; telon = null; ultVis = true; m.cuadro(0, 0); } else { telon.fase = 1; telon.t = new Telon(P.color || '#00204F', true); m.cambia(telon.t, 0); m.cuadro(0, 0); }
  } else { can.classList.remove('frente'); telon = null; m.cambia(null, 0); m.r.clear(); act = null; ultVis = false; }
}

// ---------- menú ----------
const menu = $('#menu'), abre = $('#abre'); menu.innerHTML = menuHTML(); $('#pie').innerHTML = pieHTML();
function cierraMenu() { if (menu.hidden) return; menu.classList.remove('on'); abre.setAttribute('aria-expanded', 'false'); abre.firstElementChild.textContent = 'Menú'; html.classList.remove('con-menu'); setTimeout(() => { menu.hidden = true; }, S.quieto ? 0 : 420); }
abre.addEventListener('click', () => { if (abre.getAttribute('aria-expanded') === 'true') return cierraMenu(); menu.hidden = false; menu.offsetWidth; menu.classList.add('on'); abre.setAttribute('aria-expanded', 'true'); abre.firstElementChild.textContent = 'Cerrar'; html.classList.add('con-menu'); menu.querySelector('a')?.focus({ preventScroll: true }); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { cierraMenu(); abre.focus(); } });

// ---------- enlaces: funciona igual en archivo local y dentro de un visor ----------
const lee = () => { const h = decodeURIComponent(location.hash.slice(1)); return h.startsWith('/') ? h.replace(/\/$/, '') || '/' : null; };
addEventListener('hashchange', () => { const r = lee(); if (r) ve(r); });
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]'); if (a) { const h = a.getAttribute('href').slice(1); if (h.startsWith('/')) { if (h === rutaAct) { e.preventDefault(); cierraMenu(); scrollTo({ top: 0, behavior: S.quieto ? 'auto' : 'smooth' }); } } else { e.preventDefault(); const d = document.getElementById(h); cierraMenu(); d?.scrollIntoView({ behavior: S.quieto ? 'auto' : 'smooth' }); d?.focus({ preventScroll: true }); } return; }
  if (!S.m || !act || telon || e.target.closest('a,button,input,select,textarea,label,.placa,.cab,.opaco,.pie,.menu')) return; act.esc.alUsar?.(); act.esc.toca?.(S.m, e.clientX, e.clientY - des);
});

// ---------- puntero ----------
const mueve = (e) => { const m = S.m; if (!m) return; const R = m.raton; R.px = e.clientX; R.py = e.clientY - des; R.x = e.clientX / innerWidth * 2 - 1; R.y = 1 - e.clientY / innerHeight * 2; R.activo = e.target?.closest?.('.placa,.cab,.opaco,.menu,.pie') ? 0 : 1; R.t = m.t; if (act?.esc && !telon && e.pointerType === 'mouse') { const z = R.activo && act.esc.enZona?.(m, R.px, R.py); act.el.style.cursor = z ? 'pointer' : ''; } };
addEventListener('pointermove', mueve, { passive: true }); addEventListener('pointerdown', mueve, { passive: true }); html.addEventListener('mouseleave', () => { if (S.m) { S.m.raton.activo = 0; S.m.raton.x = S.m.raton.y = 0; } });

// ---------- cabecera ----------
const cab = $('#cab'); let sy = 0; addEventListener('scroll', () => { const y = scrollY, d = y - sy; if (Math.abs(d) > 6 || y < 80) { cab.classList.toggle('sube', d > 0 && y > innerHeight * .25); sy = y; } }, { passive: true });

// ---------- cuadro a cuadro ----------
let u = 0, med = 16, cu = 0, esp = 0;
function cuadro(t) {
  requestAnimationFrame(cuadro); const dt = fij((t - u) / 1000, .001, .05), real = t - u; u = t; window.FR = (window.FR || 0) + 1; const H = innerHeight; let mejor = null, mv = 2;
  for (const s of S.secs) { const r = s.el.getBoundingClientRect(), v = Math.min(r.bottom, H) - Math.max(r.top, 0); s.r = r; s.v = v; if (v > mv + (s === act ? -H * .08 : 0)) { if (!mejor || v > mv) { mv = v; mejor = s; } } }
  for (const s of S.secs) { if (s.v < -H) continue; const p = fij(-s.r.top / Math.max(1, s.r.height - H)); s.p = p; if (S.quieto || s.v < 2) s.ps = p; else { s.ps += (p - s.ps) * Math.min(1, dt * 8); if (Math.abs(p - s.ps) < .00005) s.ps = p; } for (const q of s.pasos) { const on = s.ps >= q.a && s.ps < q.b; if (on !== q.on) { q.on = on; q.el.classList.toggle('on', on); q.el.classList.toggle('fue', !on && s.ps >= q.b); q.el.inert = !on && !!S.m; if (on && q.el.className.startsWith('paso') && S.m) q.el.parentElement.style.height = q.el.offsetHeight + 'px'; } } if (s.marca) s.marca.style.setProperty('--p', s.ps.toFixed(4)); }
  for (const f of S.fo || []) { const r = f.el.getBoundingClientRect(); if (r.top > H * 1.8 || r.bottom < -H * .8) continue; if (!f.ya) { f.ya = true; f.i.style.backgroundImage = `url(${url(f.n)})`; } if (!S.quieto) { const k = (r.top + r.height / 2 - H / 2) / H; f.i.style.transform = `translate3d(0,${(-k * 7).toFixed(2)}%,0) scale(${(1.16 + Math.sin(t * .00012) * .03).toFixed(4)})`; } }
  cab.classList.toggle('chica', cab.classList.contains('sube') && !S.secs.some((s) => s.r.top < 60 && s.r.bottom > 60)); S.anda?.(t); const m = S.m; if (!m) return; if (telon) { avanzaTelon(dt); return; }
  html.classList.toggle('a-oscuras', !!mejor && mejor.esc?.tipo === 'ciudad');
  if (!mejor?.esc) { ultVis = false; return; }
  // entre dos secciones sólidas, la escena sube y baja con su sección
  const q = mejor.r, o = !mejor.sig && q.bottom < H ? q.bottom - H : !mejor.ant && q.top > 0 ? q.top : 0; if (o !== des) { des = o; can.style.transform = o ? `translateY(${o}px)` : ''; }
  ponTras(mejor.el.dataset.tras || null); if (mejor !== act) { m.cambia(mejor.esc, ultVis ? 1.2 : 0); act = mejor; } ultVis = true; m.cuadro(dt, mejor.ps);
  // si la máquina no da, se baja la resolución
  med += (Math.min(real, 100) - med) * .04; if (ocupa) { med = 16; cu = 0; } if (++cu > 90) { cu = 0; const baja = med > 25 && m.dpr > .8, alza = med < 17.5 && m.dpr < dpr() - .01 && sube < 2 && ++esp > 6; if (baja || alza) { if (alza) sube++; esp = 0; m.mide(m.w, m.h, baja ? Math.max(.8, m.dpr - .25) : Math.min(dpr(), m.dpr + .25)); med = 16; m.cuadro(0, mejor.ps); } }
}

function mideTodo() { const w = innerWidth, h = can.clientHeight || innerHeight, m = S.m; if (!m || (w === m.w && Math.abs(h - m.h) < 2)) return; m.movil = w <= 800; m.mide(w, h, dpr()); m.mezcla = 1; act?.esc?.mide?.(m); for (const s of S.secs) for (const q of s.pasos) if (q.on && q.el.className.startsWith('paso')) q.el.parentElement.style.height = q.el.offsetHeight + 'px'; }
const dpr = () => Math.min(devicePixelRatio || 1, innerWidth <= 800 ? 2 : 1.75);
async function inicia() {
  await Promise.race([Promise.all(['Archivo', '"Archivo Ancha"', '"Archivo Angosta"'].map((f) => document.fonts.load('800 20px ' + f, 'aá«2'))), new Promise((r) => setTimeout(r, 2500))]); const im = $('#logo-grande'); await im.decode().catch(() => {}); REC.logo = im;
  try { S.m = new Muro(can, { movil: innerWidth <= 800, quieto: S.quieto }); S.m.mide(innerWidth, can.clientHeight || innerHeight, dpr()); } catch (e) { S.m = null; html.classList.add('sin-muro'); }
  if (S.quieto) html.classList.add('quieto'); if (S.m) can.addEventListener('webglcontextlost', () => { S.m = null; html.classList.add('sin-muro'); document.querySelectorAll('#contenido [inert]').forEach((e) => { e.inert = false; }); });
  await carga(busca(lee() || '/').fotos); monta(lee() || '/', true); html.classList.add('listo'); u = performance.now(); requestAnimationFrame(cuadro); let tm; addEventListener('resize', () => { clearTimeout(tm); tm = setTimeout(mideTodo, 120); });
}
window.S7 = S; inicia();
