import { Muro, fij } from './muro.js';
import { REC } from './escenas.js';
import { Telon } from './escenas2.js';
import { busca } from './rutas.js';
import { carga } from './fotos.js';
import { luces, olvidaLuz } from './espejo.js';
import { menuHTML, pieHTML } from './chasis.js';
import { prepara } from './mueve.js';
import { FAM } from './piezas.js';
import { cine } from './cine.js';

import { url, cubre as cubreF, foto } from './fotos.js';
const $ = (s) => document.querySelector(s), raiz = $('#contenido'), html = document.documentElement;
let can = $('#muro'); // let: si Chrome le quita la tarjeta de video a la página, se cambia por un lienzo nuevo
const S = { m: null, quieto: matchMedia('(prefers-reduced-motion: reduce)').matches, secs: [], frase: '', escena: (k) => S.secs.find((s) => s.k === k)?.esc || S.hechas[k] };
let quitaCine = null, limpia = null, act = null, telon = null, rutaAct = null, ultVis = false, des = 0; const copia = document.createElement('canvas'); copia.id = 'copia'; can.before(copia); const tras = document.createElement('div'); tras.id = 'tras'; copia.before(tras);
// foto desenfocada detrás de las escenas en 3D
let trasN = null; const desenf = {}; function ponTras(n) { if (n === trasN) return; trasN = n; if (!n) { tras.classList.remove('on'); return; } borrosa(n).then(() => { if (trasN !== n) return; tras.style.backgroundImage = `url(${desenf[n]})`; tras.classList.add('on'); }); }
async function borrosa(n) { await foto(n); if (desenf[n]) return; const c = document.createElement('canvas'); c.width = 400; c.height = 240; const x = c.getContext('2d'); x.filter = 'blur(5px)'; cubreF(x, n, -10, -10, 420, 260); desenf[n] = c.toDataURL('image/jpeg', .8); }

// ---------- cada escena se prepara cuando su capítulo se acerca; las lejanas ni se arman ----------
// Una a la vez, en fila: primero trae sus fotos y su luz, después arma y compila aparte, y hasta entonces se deja ver.
let turno = 0, ocupa = 0, sube = 0, cola = Promise.resolve(), sucio = 30, Pact = null;
const ensucia = () => { sucio = 14; };
function pide(s) {
  if (s.prep || !s.esc) return; const t = turno, P = Pact, vale = () => t === turno && !!S.m;
  s.prep = cola = cola.then(async () => {
    if (!vale()) return; ocupa++;
    try {
      const e = s.esc, propia = !!e.pinta; await Promise.all([carga(e.fotos ?? P.fotos, 15000), propia ? luces() : null]); if (!vale()) return;
      const n = s.el.dataset.tras; if (n && !S.quieto) await borrosa(n);
      if (propia) { if (!S.quieto) await S.m.alista(e, vale); else for (const q of e.mundos?.() || []) q.arma(S.m); }
      else if (e.adelanta && !S.quieto && s !== act) await S.m.alista(e, vale);
      if (vale()) { s.listo = true; ensucia(); }
    } catch (err) { if (vale()) s.listo = true; } finally { ocupa--; }
  });
}
// Al salir de una página se sueltan sus mundos en 3D: la tarjeta de video no carga con lo que ya no se ve.
function suelta(e) {
  try { for (const q of e?.mundos?.() || []) q.e?.traverse((o) => { if (o.isReflector) { o.dispose(); return; } o.geometry?.dispose(); for (const mt of [o.material].flat().filter(Boolean)) { for (const v of [...Object.values(mt), ...Object.values(mt.uniforms || {}).map((u) => u?.value)]) if (v?.isTexture && !v.isRenderTargetTexture && !v.compartida) v.dispose(); mt.dispose(); } }); } catch {}
}
// Fotos y luz de la página: se traen sin prisa cuando ya se ve la primera pantalla.
function adelanta(P) { const t = turno; setTimeout(() => { if (t !== turno) return; carga(P.fotos, 30000); if (P.esc && Object.values(P.esc).length) luces(); }, 1500); }
// ---------- páginas ----------
function monta(ruta, primera) {
  const P = busca(ruta); try { limpia?.(); } catch {} limpia = null; for (const s of S.secs) if (s.esc !== S.m?.esc) suelta(s.esc); turno++; Pact = P; S.desde = rutaAct || ''; raiz.innerHTML = P.html(S); document.title = P.titulo + ' | 7 Business Solutions'; S.hechas = {}; rutaAct = ruta; html.dataset.pag = P.clase || ''; const fa = FAM[P.fam] || FAM.sap; raiz.style.setProperty('--fam', fa.c); raiz.style.setProperty('--pil', P.fam === 'decision' ? '#0A4FC4' : fa.c); raiz.style.setProperty('--pilx', P.fam === 'decision' ? '#fff' : fa.x); raiz.style.setProperty('--faml', fa.l); raiz.style.setProperty('--famx', fa.x); if (!S.m) raiz.querySelectorAll('.escena .fijo').forEach((q, i) => { const n = q.parentElement.dataset.tras || P.fotos?.[i] || P.fotos?.[0]; if (n) q.style.backgroundImage = `linear-gradient(rgba(5,10,20,.35),rgba(5,10,20,.7)),url(${url(n)})`; });
  S.secs = [...raiz.querySelectorAll('.escena')].map((el) => { const k = el.dataset.esc, e = P.esc?.[k]?.(S); S.hechas[k] = e; return { el, k, esc: e, ps: 0, pasos: [...el.querySelectorAll('[data-paso]')].map((q) => { const [a, b] = q.dataset.paso.split(',').map(Number); if (a <= 0) q.classList.add('on'); return { el: q, a, b, on: null }; }), marca: el.querySelector('.marca'), sig: el.nextElementSibling?.classList.contains('escena'), ant: el.previousElementSibling?.classList.contains('escena') }; });
  act = null; ponTras(null); S.fo = [...raiz.querySelectorAll('[data-f]')].map((el) => { const i = document.createElement('div'); i.className = 'foto-i'; i.setAttribute('aria-hidden', 'true'); el.prepend(i); return { el, i, n: el.dataset.f, ya: false }; }); scrollTo({ top: 0, behavior: 'instant' }); S.anda = prepara(raiz, S); limpia = P.listo?.(raiz, S) || null; try { quitaCine?.(); } catch {} quitaCine = cine(raiz, S);
  document.querySelectorAll('.cab-nav a,.menu a').forEach((a) => { const h = a.getAttribute('href').slice(1), on = h === ruta || (h !== '/' && ruta.startsWith(h + '/')) || (h === '/software-factory' && /^\/(software-factory-2|servicios\/software-factory)/.test(ruta)) || (h === '/plataforma' && ruta.startsWith('/decision-7')); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  ensucia(); adelanta(P); if (!primera) { raiz.focus({ preventScroll: true }); $('#voz').textContent = P.titulo; } revela(); return P;
}
const obs = 'IntersectionObserver' in window ? new IntersectionObserver((L) => L.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('ve'); obs.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' }) : null;
function revela() { raiz.querySelectorAll('.entra').forEach((e) => obs && !S.quieto ? obs.observe(e) : e.classList.add('ve')); }

function ve(ruta) {
  if (ruta === rutaAct) return; cierraMenu(); const P = busca(ruta); if (!S.m || S.quieto) { carga(P.primeras ?? P.fotos).then(() => monta(ruta)); return; } if (telon) { telon.ruta = ruta; return; }
  if (ultVis) { copia.width = can.width; copia.height = can.height; S.m.cuadro(0, act.ps); copia.getContext('2d').drawImage(can, 0, 0); copia.className = act.esc.tipo === 'ciudad' ? 'on noche' : 'on'; copia.style.transform = can.style.transform; } des = 0; can.style.transform = '';
  const t = new Telon(P.color || '#00204F'); telon = { t, ruta, fase: 0, ya: false }; const tl = telon; carga(P.primeras ?? P.fotos).then(() => { tl.ya = true; }); can.classList.add('frente'); S.m.cambia(t, 0);
}
function avanzaTelon(dt) {
  const m = S.m; m.cuadro(dt, 0); if (!telon.t.listo || !telon.ya) return;
  if (telon.fase === 0) {
    const P = monta(telon.ruta), s = S.secs[0], pri = s && raiz.firstElementChild === s.el && s.esc?.desde; copia.className = '';
    if (pri) { can.classList.remove('frente'); s.prep = Promise.resolve(); s.listo = true; m.cambia(s.esc, 0); s.esc.desde(m, P.color || '#00204F'); act = s; telon = null; ultVis = true; m.cuadro(0, 0); } else { telon.fase = .5; telon.P = P; telon.t1 = performance.now(); if (s) pide(s); }
  } else if (telon.fase === .5) { // el telón espera cerrado a que la primera escena de la página esté lista
    const s = S.secs[0]; if (s && raiz.firstElementChild === s.el && !s.listo && performance.now() - telon.t1 < 2500) return;
    telon.fase = 1; telon.t = new Telon(telon.P.color || '#00204F', true); m.cambia(telon.t, 0); m.cuadro(0, 0);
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
for (const ev of ['scroll', 'pointerdown', 'pointermove', 'keydown', 'input', 'click']) addEventListener(ev, ensucia, { passive: true, capture: true });
addEventListener('pointermove', mueve, { passive: true }); addEventListener('pointerdown', mueve, { passive: true }); html.addEventListener('mouseleave', () => { if (S.m) { S.m.raton.activo = 0; S.m.raton.x = S.m.raton.y = 0; } });

// ---------- cabecera ----------
const cab = $('#cab'); let sy = 0; addEventListener('scroll', () => { const y = scrollY, d = y - sy; if (Math.abs(d) > 6 || y < 80) { cab.classList.toggle('sube', d > 0 && y > innerHeight * .25); sy = y; } }, { passive: true });

// ---------- cuadro a cuadro ----------
let u = 0, med = 16, cu = 0, esp = 0;
function cuadro(t) {
  requestAnimationFrame(cuadro); const dt = fij((t - u) / 1000, .001, .05), real = t - u; u = t; window.FR = (window.FR || 0) + 1; const H = innerHeight; let mejor = null, mv = 2;
  for (const s of S.secs) { const r = s.el.getBoundingClientRect(), v = Math.min(r.bottom, H) - Math.max(r.top, 0); s.r = r; s.v = v; if (v > mv + (s === act ? -H * .08 : 0)) { if (!mejor || v > mv) { mv = v; mejor = s; } } }
  for (const s of S.secs) { if (s.v < -H) continue; const p = fij(-s.r.top / Math.max(1, s.r.height - H)); s.p = p; if (S.quieto || s.v < 2) s.ps = p; else { s.ps += (p - s.ps) * Math.min(1, dt * 8); if (Math.abs(p - s.ps) < .00005) s.ps = p; } for (const q of s.pasos) { const on = s.ps >= q.a && s.ps < q.b; if (on !== q.on) { q.on = on; q.el.classList.toggle('on', on); q.el.classList.toggle('fue', !on && s.ps >= q.b); q.el.inert = !on && !!S.m; if (on && q.el.className.startsWith('paso') && S.m) q.el.parentElement.style.height = q.el.offsetHeight + 'px'; } } if (s.marca) s.marca.style.setProperty('--p', s.ps.toFixed(4)); }
  for (const f of S.fo || []) { const r = f.el.getBoundingClientRect(); if (r.top > H * 1.8 || r.bottom < -H * .8) continue; if (!f.ya) { f.ya = true; f.i.style.backgroundImage = `url(${url(f.n)})`; } if (!S.quieto) { const k = (r.top + r.height / 2 - H / 2) / H; f.i.style.transform = `translate3d(0,${(-k * 5).toFixed(2)}%,0) scale(1.16)`; } }
  cab.classList.toggle('chica', cab.classList.contains('sube') && !S.secs.some((s) => s.r.top < 60 && s.r.bottom > 60)); S.anda?.(t); const m = S.m; if (!m) return;
  for (const s of S.secs) if (!s.prep && s.esc && s.r && s.r.top < H * 1.75 && s.r.bottom > -H * .75) pide(s);
  if (telon) { avanzaTelon(dt); return; }
  // una escena que todavía no está lista no se dibuja: se queda la que estaba, o nada
  if (mejor?.esc && !mejor.listo) { can.classList.add('espera'); mejor = act && act.v > 0 && act.listo ? act : null; } else can.classList.remove('espera');
  html.classList.toggle('a-oscuras', !!mejor && mejor.esc?.tipo === 'ciudad');
  if (!mejor?.esc) { ultVis = false; return; }
  // entre dos secciones sólidas, la escena sube y baja con su sección
  const q = mejor.r, o = !mejor.sig && q.bottom < H ? q.bottom - H : !mejor.ant && q.top > 0 ? q.top : 0; if (o !== des) { des = o; can.style.transform = o ? `translateY(${o}px)` : ''; }
  ponTras(mejor.el.dataset.tras || null); if (mejor !== act) { m.cambia(mejor.esc, ultVis ? 1.2 : 0); act = mejor; ensucia(); }
  // con «reducir movimiento» solo se dibuja cuando algo cambia: al bajar, al tocar o al escribir
  if (S.quieto && sucio <= 0 && Math.abs(mejor.ps - (mejor.psD ?? -1)) < 1e-4 && ultVis) return; sucio--; mejor.psD = mejor.ps; ultVis = true; m.cuadro(dt, mejor.ps);
  // si la máquina no da, se baja la resolución
  med += (Math.min(real, 100) - med) * .04; if (ocupa) { med = 16; cu = 0; } if (++cu > 90) { cu = 0; const baja = med > 25 && m.dpr > .76, alza = med < 17.5 && m.dpr < dpr() - .01 && sube < 2 && ++esp > 6; if (baja || alza) { if (alza) sube++; esp = 0; m.mide(m.w, m.h, baja ? Math.max(.75, m.dpr - .25) : Math.min(dpr(), m.dpr + .25)); med = 16; m.cuadro(0, mejor.ps); } }
}

function mideTodo() { ensucia(); const w = innerWidth, h = can.clientHeight || innerHeight, m = S.m; if (!m || (w === m.w && Math.abs(h - m.h) < 2)) return; m.movil = w <= 800; m.mide(w, h, dpr()); m.mezcla = 1; act?.esc?.mide?.(m); for (const s of S.secs) for (const q of s.pasos) if (q.on && q.el.className.startsWith('paso')) q.el.parentElement.style.height = q.el.offsetHeight + 'px'; }
// Se dibuja a 1.5 como máximo aunque la pantalla dé más (la de Emmanuel da 2.25): casi no se nota y es mucho menos trabajo.
const dpr = () => Math.min(devicePixelRatio || 1, 1.5);
// ---------- si Chrome le quita la tarjeta de video a la página (muchas pestañas abiertas, o video y 3D a la vez), el 3D se vuelve a armar solo ----------
// Antes se quedaba sin 3D para siempre y la página se acortaba: parecía que «ya se acabó» al bajar.
let vidas = 4, muerto = null;
function vigila() { can.addEventListener('webglcontextlost', (e) => { e.preventDefault(); pierde(); }, { once: true }); }
function sin3D() { html.classList.add('sin-muro'); document.querySelectorAll('#contenido [inert]').forEach((e) => { e.inert = false; }); }
function pierde() {
  muerto = S.m; S.m = null; telon = null; copia.className = ''; can.classList.remove('frente', 'espera'); can.style.visibility = 'hidden';
  if (vidas-- > 0) setTimeout(renace, 350); else sin3D();
}
function renace() {
  if (document.hidden) { addEventListener('visibilitychange', renace, { once: true }); return; }
  if (S.m) return; try { muerto?.r?.dispose(); } catch {} muerto = null;
  const y = scrollY, nuevo = document.createElement('canvas'); nuevo.id = can.id; for (const a of ['aria-hidden', 'role']) if (can.hasAttribute(a)) nuevo.setAttribute(a, can.getAttribute(a));
  can.replaceWith(nuevo); can = nuevo; olvidaLuz();
  try { S.m = new Muro(can, { movil: innerWidth <= 800, quieto: S.quieto }); S.m.mide(innerWidth, can.clientHeight || innerHeight, dpr()); } catch { S.m = null; sin3D(); return; }
  vigila(); act = null; ultVis = false; des = 0; const r = rutaAct; rutaAct = null; monta(r, true); scrollTo({ top: y, behavior: 'instant' }); ensucia();
}
async function inicia() {
  await Promise.race([Promise.all(['Archivo', '"Archivo Ancha"', '"Archivo Angosta"'].map((f) => document.fonts.load('800 20px ' + f, 'aá«2Ω'))), new Promise((r) => setTimeout(r, 2500))]); 
  try { S.m = new Muro(can, { movil: innerWidth <= 800, quieto: S.quieto }); S.m.mide(innerWidth, can.clientHeight || innerHeight, dpr()); } catch (e) { S.m = null; html.classList.add('sin-muro'); }
  if (S.quieto) html.classList.add('quieto'); if (S.m) vigila();
  const P0 = busca(lee() || '/'); await carga(P0.primeras ?? P0.fotos); monta(lee() || '/', true); html.classList.add('listo'); u = performance.now(); requestAnimationFrame(cuadro); let tm; addEventListener('resize', () => { clearTimeout(tm); tm = setTimeout(mideTodo, 120); });
}
// ---------- el © de software registrado (ΩΜΕΓΑ©, Software Factory©): chiquito y arriba, en cualquier texto que se pinte ----------
function marcasC(r0) {
  const w = document.createTreeWalker(r0, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.data.includes('©') && n.parentElement && !n.parentElement.closest('.regc,script,style,textarea,option,title,svg') ? 1 : 3) });
  const L = []; while (w.nextNode()) L.push(w.currentNode);
  for (const n of L) { const f = document.createDocumentFragment(); n.data.split('©').forEach((p, i) => { if (i) { const s = document.createElement('span'); s.className = 'regc'; s.textContent = '©'; f.append(s); } if (p) f.append(p); }); n.replaceWith(f); }
}
new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) { if (n.nodeType === 3) { if (n.data.includes('©') && n.parentElement) marcasC(n.parentElement); } else if (n.nodeType === 1 && !n.classList.contains('regc') && n.textContent.includes('©')) marcasC(n); } }).observe(document.body, { childList: true, subtree: true });
marcasC(document.body);
window.S7 = S; inicia();
