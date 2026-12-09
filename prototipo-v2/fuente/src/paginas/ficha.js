// Páginas de detalle: la frase que se oye, la pantalla que la resuelve y el contenido real.
import { placa } from '../dom.js';
import { Ficha } from '../escenas.js';
import { FICHAS } from '../datos/fichas.js';
import datos from '../datos/contenido.json';
import { FAM, dice, filas, foco, corre, queda, hojas, usa, conD7, sigue, acor, pila } from '../piezas.js';
import { AWS } from '../datos/propios.js';
export const TIT = { 'industrias/hr-payroll': 'Recursos humanos y nómina', 'sap-integrations/abap-rfc-idocs': 'ABAP, RFC e IDocs', 'cloud-data/gcp': 'Google Cloud', 'cloud-data/data-pipelines': 'Flujos de datos', 'cloud-data/reporting': 'Reportes trazables', 'industrias/executive-reporting': 'Reportes ejecutivos' };
const BASE = (k) => k.startsWith('industrias/') ? '#/' + k : '#/servicios/' + k;
export const titulo = (k) => TIT[k] || datos.fichas[k].title;
export const deFam = (f) => Object.keys(datos.fichas).filter((k) => k.startsWith(f + '/'));
export const tarjetas = (f) => deFam(f).map((k) => ({ t: titulo(k), s: FICHAS[k].frase, foto: FICHAS[k].foto, h: BASE(k) }));
const ROLES = ['Dirección', 'Ventas'];
export const roles = (spec) => spec.tipo === 'respuesta' ? `<div class="caminos roles" role="group" aria-label="Quién pregunta">${ROLES.map((r, i) => `<button type="button" data-rol="${i}" aria-pressed="${!i}" style="--c:${i ? '#F59A0C' : '#1FB6EE'}">Pregunta ${r}</button>`).join('')}</div>` : '';
export function rolesListo(raiz, S, k = 'f') { raiz.querySelector('.roles')?.addEventListener('click', (e) => { const b = e.target.closest('[data-rol]'); if (!b) return; raiz.querySelectorAll('[data-rol]').forEach((q) => q.setAttribute('aria-pressed', q === b)); S.m && S.escena(k).accion(S.m, 'rol' + b.dataset.rol); }); }
export const muroHTML = (h, p, toca, spec, alto = 260) => `<section class="escena" data-esc="f" style="--alto:${alto}"><div class="fijo">${placa([[-1, .3, h, p, 'h1'], [.3, 1.01, spec.tipo === 'tablero' || spec.tipo === 'flujo' ? 'Ahora sí se ve.' : 'Así se ve resuelto.', toca + ' <span class="ej">Datos de ejemplo.</span>', 'h2', roles(spec)]])}</div></section>`;
// cada familia cuenta lo mismo en otro orden y con otra forma
const CUERPO = {
  'software-factory': (d, f2) => [dice('Lo que pasa hoy.', d.problem), filas('Lo que hacemos', d.whatWeDo), corre('Dónde se usa', d.useCases, f2), queda('Con qué te quedas', d.deliverables), usa('Se construye con', d.capabilities)],
  'sap-integrations': (d, f2, f1) => [foco('Lo que hacemos', d.whatWeDo, f2), dice('Lo que pasa hoy.', d.problem, 'der'), hojas('Con qué te quedas', d.deliverables, f1), filas('Dónde se usa', d.useCases), usa('Conecta', d.capabilities)],
  'cloud-data': (d, f2) => [dice('Lo que pasa hoy.', d.problem), corre('Dónde se usa', d.useCases, f2), filas('Lo que hacemos', d.whatWeDo), usa('Se construye con', d.capabilities), queda('Con qué te quedas', d.deliverables)],
  'enterprise-ai': (d, f2, f1) => [dice('Lo que pasa hoy.', d.problem, 'der'), foco('Lo que hacemos', d.whatWeDo, f2), queda('Con qué te quedas', d.deliverables), corre('Dónde se usa', d.useCases, f1), usa('Se construye con', d.capabilities)],
  industrias: (d, f2) => [dice('Lo que pasa hoy.', d.problem), foco('Lo que hacemos', d.whatWeDo, f2), filas('Dónde empieza', d.useCases), usa('Toca', d.capabilities), queda('Con qué te quedas', d.deliverables)],
};
const FOTO2 = { hilos: 'telar', oficinas: 'torre', telar: 'hilos', luces: 'cruce', reloj: 'fuego', turbina: 'tubos', nubes: 'tierra', arco: 'puente', cruce: 'luces', puente: 'arco', anden: 'cruce', escalera: 'oficinas', cdmx: 'obreros', tierra: 'cdmx', racks: 'nubes', torre: 'escalera', ojo: 'huracan', discos: 'chip2', tubos: 'turbina', viento: 'rayo', biblioteca: 'escalera', rayo: 'viento', flama: 'acero', cabina: 'luces', volcan: 'fuego', puerto: 'anden', obreros: 'cdmx', crateres: 'ojo', acero: 'fuego', chip: 'chip2' };
export function ficha(k) {
  const fam = k.slice(0, k.lastIndexOf('/')), d = datos.fichas[k], F = FICHAS[k], L = deFam(fam), i = L.indexOf(k), s = L[(i + 1) % L.length], f2 = FOTO2[F.foto] || 'tierra', T = titulo(k), ind = fam === 'industrias';
  const cuerpo = k === 'cloud-data/aws' ? [dice('Lo que pasa hoy.', d.problem), acor('Un servicio completo', AWS.cap, 'aws'), pila('No todo se migra igual', AWS.rutas, ['puerto', 'tubos', 'chip2', 'crateres']), filas('Cinco decisiones, en orden', AWS.fases), queda('Con qué te quedas', AWS.entrega)] : CUERPO[fam](d, f2, F.foto);
  return {
    titulo: T, fam, color: '#050A14', fotos: [F.foto],
    html: () => muroHTML(T, d.intro, F.toca, F.spec) + cuerpo.join('') + conD7(d.copilot) + sigue({ h: BASE(s), t: titulo(s), s: FICHAS[s].frase, foto: FICHAS[s].foto, de: FAM[fam].t, otras: [...L.filter((q) => q !== k && q !== s).map((q) => [titulo(q), BASE(q)]), [ind ? 'ver todas' : 'ver todo', ind ? '#/industrias' : '#/servicios/' + fam]] }),
    esc: { f: () => new Ficha({ texto: F.frase, foto: F.foto, spec: F.spec, eje: i % 2 ? 0 : 2 }) }, listo(raiz, S) { rolesListo(raiz, S); },
  };
}
export const rutasFichas = () => Object.fromEntries(Object.keys(datos.fichas).map((k) => [BASE(k).slice(1), ficha(k)]));
