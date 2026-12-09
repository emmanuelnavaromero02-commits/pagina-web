// Secciones que comparten las páginas de adentro. El contenido siempre es el real del sitio.
import { bot, enl, flecha } from './dom.js';
import { FICHAS } from './datos/fichas.js';
export const FAM = {
  sap: { t: 'SAP', c: '#1B5BE0', l: '#7FACFF', x: '#fff' },
  'software-factory': { t: 'Fábrica de software', c: '#3F9A1B', l: '#86E05A', x: '#00142F' },
  'sap-integrations': { t: 'Integraciones SAP', c: '#009FD6', l: '#4CCBFF', x: '#00142F' },
  'cloud-data': { t: 'Nube y datos', c: '#EF5B13', l: '#FF9259', x: '#00142F' },
  'enterprise-ai': { t: 'IA empresarial', c: '#DC0220', l: '#FF6476', x: '#fff' },
  industrias: { t: 'Industrias', c: '#F59A0C', l: '#FFBE4F', x: '#00142F' },
  decision: { t: 'Inteligencia de Decisión', c: '#DCE6F7', l: '#DCE6F7', x: '#00142F' },
};
// entrada corrida: el título es el principio de la frase
export const dice = (a, t, cl = '') => `<section class="opaco dice ${cl}"><p class="lee" data-lee><b>${a}</b> ${t}</p></section>`;
export const filas = (h, L, cl = '') => `<section class="opaco filas ${cl}"><h2>${h}</h2><ul>${L.map((q) => `<li class="entra">${Array.isArray(q) ? `<b>${q[0]}</b><span>${q[1]}</span>` : `<span>${q}</span>`}</li>`).join('')}</ul></section>`;
export const foco = (h, L, foto) => `<section class="opaco foco" data-foco><div class="foco-f" data-bg="${foto}" aria-hidden="true"><i></i></div><div class="foco-l"><h2>${h}</h2><ul>${L.map((q) => `<li>${Array.isArray(q) ? `${q[0]}<span>${q[1]}</span>` : q}</li>`).join('')}</ul></div></section>`;
export const pila = (h, L, F = ['cruce']) => `<section class="opaco pila"><h2>${h}</h2><ol>${L.map(([a, b, c], i) => `<li data-bg="${F[i % F.length]}" style="--i:${i};--k:${(i / Math.max(1, L.length - 1)).toFixed(2)}"><h3>${a}</h3><p>${b}</p>${c ? `<p class="pila-c">${c}</p>` : ''}</li>`).join('')}</ol></section>`;
export const corre = (h, L, foto, alto) => `<section class="corre" data-corre style="--alto:${alto || 130 + L.length * 42}"><div class="corre-v"><div class="corre-f" data-bg="${foto}" aria-hidden="true"></div><h2>${h}</h2><ul class="corre-t">${L.map((q) => `<li>${Array.isArray(q) ? `${q[0]}<span>${q[1]}</span>` : q.replace(/\.$/, '')}</li>`).join('')}</ul></div></section>`;
export const queda = (h, L, cl = '') => `<section class="opaco queda ${cl}"><h2>${h}</h2><ul>${L.map((q) => `<li class="entra">${q}</li>`).join('')}</ul></section>`;
export const hojas = (h, L, foto) => `<section class="opaco foto hojas" data-f="${foto}"><h2>${h}</h2><ul>${L.map((q) => `<li class="entra">${q}</li>`).join('')}</ul></section>`;
export const usa = (a, L) => `<section class="opaco usa"><p><b>${a}</b> ${L.join(', ').replace(/ · /g, ', ')}.</p></section>`;
export const conD7 = (t) => `<section class="opaco cond"><p class="gr">${t}</p><p>${bot('Conoce Inteligencia de Decisión', '#/decision-7')}</p></section>`;
export const acor = (h, L, id) => `<section class="opaco acor"><h2>${h}</h2>${L.map((q, i) => `<details name="${id}" data-bg="${q.foto}"${i ? '' : ' open'}><summary><span>${q.t}</span>${q.s ? `<em>${q.s}</em>` : ''}</summary><div><p>${q.d}</p>${q.b ? `<p class="acor-b">${q.b}</p>` : ''}${q.x || ''}</div></details>`).join('')}</section>`;
export const rebs = (h, L, p = '') => `<section class="opaco rebs-s">${h ? `<div class="rebs-h"><h2>${h}</h2>${p ? `<p class="gr">${p}</p>` : ''}</div>` : ''}<nav class="rebs" aria-label="${h || 'Páginas'}" style="--n:${L.length}">${L.map((q) => `<a href="${q.h}" data-bg="${q.foto}"><i aria-hidden="true">${q.t}</i><span><b>${q.t}</b><em>${q.s}</em></span></a>`).join('')}</nav></section>`;
export const sigue = ({ h, t, s, foto, otras = [], de = '' }) => `<section class="sigue"><a class="sigue-a foto" data-f="${foto}" href="${h}"><span class="sigue-s">${s}</span><span class="sigue-t">Sigue: ${t} ${flecha}</span></a>${otras.length ? `<nav class="opaco otras" aria-label="${de}"><p><b>También en ${de}:</b> ${otras.map(([a, b]) => `<a href="${b}">${a}</a>`).join(', ')}.</p></nav>` : ''}</section>`;
export const empieza = (h, p, b = 'Cuéntanos tu caso', foto = 'cdmx', x = '') => `<section class="opaco puente foto empieza" data-f="${foto}"><h2>${h}</h2><p class="gr">${p}</p><p class="botes">${bot(b, '#/contacto', 'rojo')}${x}</p></section>`;
export const deFicha = (k) => FICHAS[k];
