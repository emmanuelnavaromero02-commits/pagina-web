// Videos de capítulo: cargan solo cuando se acercan a la pantalla, empiezan sin sonido,
// con botón de sonido y subtítulos propios (español por defecto, inglés o apagados).
// Los subtítulos viven en el código, no en archivos .vtt, para que también funcionen al abrir con doble clic.
import { VIDEOS } from './datos/videos.js';

const BASE = 'medios/web/';
const IDIOMA = ['es', 'en', ''], NOMBRE = { es: 'Subtítulos: español', en: 'Subtitles: English', '': 'Sin subtítulos' };
let idioma = 'es'; // se recuerda entre capítulos mientras dure la visita

export const cineHTML = (k, cl = '') => {
  const v = VIDEOS[k]; if (!v?.ya) return '';
  return `<section class="cine${v.ancho ? ' cine-ancho' : ''}${v.marca ? ' cine-marca' : ''} ${cl}" data-cine="${k}" aria-label="Video: ${v.t}"><div class="cine-m"><video muted playsinline loop preload="none" poster="${BASE}${k}.webp" aria-label="${v.t}. ${v.d}"></video><p class="cine-s" aria-hidden="true"></p><div class="cine-b"><button type="button" class="cine-son" aria-pressed="false">Activar sonido</button><button type="button" class="cine-sub">${NOMBRE[idioma]}</button></div><button type="button" class="cine-play" hidden aria-label="Reproducir el video">Ver video</button></div></section>`;
};

export function cine(raiz, S) {
  const L = [...raiz.querySelectorAll('[data-cine]')]; if (!L.length) return null;
  const chico = innerWidth < 800, quieto = () => S.quieto;
  const pon = (el) => { if (el.dataset.puesto) return; el.dataset.puesto = 1; const vd = el.querySelector('video'), k = el.dataset.cine, n = chico ? `${k}-720` : k; vd.innerHTML = `<source src="${BASE}${n}.webm" type="video/webm"><source src="${BASE}${n}.mp4" type="video/mp4">`; vd.load(); };
  const subtitula = (el) => { const vd = el.querySelector('video'), p = el.querySelector('.cine-s'), C = VIDEOS[el.dataset.cine].sub, t = vd.currentTime, q = idioma && C.find((c) => t >= c[0] && t < c[1]), tx = q ? q[idioma === 'en' ? 2 : 3] : ''; if (p.textContent !== tx) { p.textContent = tx; p.classList.toggle('on', !!tx); } };
  const cerca = new IntersectionObserver((E) => E.forEach((e) => { if (e.isIntersecting) { pon(e.target); cerca.unobserve(e.target); } }), { rootMargin: '600px 0px' });
  const ve = new IntersectionObserver((E) => E.forEach((e) => { const vd = e.target.querySelector('video'); if (e.isIntersecting && e.intersectionRatio >= .45) { pon(e.target); if (!quieto()) vd.play().catch(() => {}); else e.target.querySelector('.cine-play').hidden = false; } else if (!vd.paused) vd.pause(); }), { threshold: [0, .45] });
  for (const el of L) {
    const vd = el.querySelector('video'), son = el.querySelector('.cine-son'), sub = el.querySelector('.cine-sub'), play = el.querySelector('.cine-play');
    cerca.observe(el); ve.observe(el); vd.addEventListener('timeupdate', () => subtitula(el));
    son.addEventListener('click', () => { pon(el); vd.muted = !vd.muted; son.setAttribute('aria-pressed', String(!vd.muted)); son.textContent = vd.muted ? 'Activar sonido' : 'Silenciar'; if (!vd.muted) { vd.currentTime = 0; vd.play().catch(() => {}); play.hidden = true; } });
    sub.addEventListener('click', () => { idioma = IDIOMA[(IDIOMA.indexOf(idioma) + 1) % IDIOMA.length]; raiz.querySelectorAll('.cine-sub').forEach((b) => { b.textContent = NOMBRE[idioma]; }); L.forEach(subtitula); });
    play.addEventListener('click', () => { pon(el); vd.play().catch(() => {}); play.hidden = true; });
  }
  return () => { cerca.disconnect(); ve.disconnect(); L.forEach((el) => { const vd = el.querySelector('video'); vd.pause(); vd.removeAttribute('src'); vd.innerHTML = ''; vd.load(); }); };
}
