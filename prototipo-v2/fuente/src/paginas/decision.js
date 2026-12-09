// Inteligencia de Decisión (Decisión 7) y Software Factory 2.
import { placa, bot, enl } from '../dom.js';
import { Ficha } from '../escenas.js';
import { Bandas, Decide } from '../escenas2.js';
import { Tren, VIAS } from '../tren.js';
import { Adentro } from '../ciudad.js';
import { C } from '../lienzos.js';
import { FICHAS } from '../datos/fichas.js';
import { DEC } from '../datos/propios.js';
import { decideHTML, decideListo, franjasListo } from './inicio.js';
import { muroHTML, rolesListo } from './ficha.js';
import { dice, filas, foco, pila, corre, queda, hojas, acor, rebs, empieza, sigue } from '../piezas.js';

const SUB = [
  { k: 'how-it-works', t: 'Qué resuelve', s: 'De información repartida a una decisión útil.', foto: 'huracan' },
  { k: 'impact', t: 'Qué cambia', s: 'El mismo trabajo, antes y después.', foto: 'telar' },
  { k: 'demo', t: 'Demostración', s: 'Toma tú la decisión y mira si funcionó.', foto: 'rayo' },
  { k: 'use-cases', t: 'Casos de uso', s: 'Seis lugares para empezar.', foto: 'puerto' },
  { k: 'security', t: 'Seguridad', s: 'Quién ve qué. Y quién lo autorizó.', foto: 'torre' },
  { k: 'pilot', t: 'Piloto', s: 'Primero pruébalo en uno.', foto: 'volcan' },
].map((q) => ({ ...q, h: '#/decision-7/' + q.k }));
const prox = (k) => { const i = SUB.findIndex((q) => q.k === k), s = SUB[(i + 1) % SUB.length]; return sigue({ h: s.h, t: s.t, s: s.s, foto: s.foto, de: 'Inteligencia de Decisión', otras: [['el producto', '#/decision-7'], ...SUB.filter((q) => q.k !== k && q !== s).map((q) => [q.t.toLowerCase(), q.h])] }); };
const base = { fam: 'decision', color: '#050A14' };

const producto = {
  ...base, titulo: 'Inteligencia de Decisión', fotos: ['viento'],
  html: () => `<section class="escena tren" data-esc="t" style="--alto:820"><div class="fijo">${placa([[-1, .2, 'Lo que ya pasó no se decide. Lo que sigue, sí.', 'Inteligencia de Decisión separa una cosa de la otra, enseña las salidas y te acompaña hasta ver si funcionó.', 'h1'], [.2, .38, 'Llegas a un punto donde hay que escoger.', 'Tu planta gasta de más en horas extra porque el turno de la noche se quedó corto. Eso ya pasó y no cambia.'], [.38, .56, 'Adelante todavía no hay vía.', 'Hay tres salidas. Son de luz porque todavía no ocurren: contratar gente, mover gente de otro turno o subir el tope de horas extra.'], [.56, .74, 'Mueve la palanca.', 'El sistema propone y explica. Decide una persona.', 'h2', `<div class="caminos">${VIAS.map((v, i) => `<button type="button" data-via="${i}" aria-pressed="false" style="--c:${v.c}">${v.n}</button>`).join('')}</div>`], [.74, 1.01, 'Y no te suelta en el camino.', 'Cada luz verde es algo que se comprobó. Si una no prende, te enteras a tiempo y se decide otra vez.', 'h2', '<p class="lig"><button type="button" class="enl" id="otra-via">Escoger otra vía</button></p>']])}</div></section>
${dice('Tus sistemas ya saben qué pasó.', 'Lo que falta es saber por qué, qué puede pasar ahora, qué opciones hay y qué resultó de la última vez que decidieron. Eso hace Inteligencia de Decisión, sobre los sistemas que ya tienes.')}
${foco('Por qué las decisiones tardan', DEC.duele, 'cruce')}
${rebs('Míralo por partes', SUB)}
${empieza('¿Qué decisión se te está atorando?', 'Con una fuente, una decisión concreta y un reporte que ya uses alcanza para probarlo.', 'Pedir una evaluación', 'cabina')}`,
  esc: { t: () => new Tren() },
  listo(raiz, S) {
    const e = S.escena('t'), B = [...raiz.querySelectorAll('[data-via]')], el = raiz.querySelector('.tren'), ir = (p) => { const r = el.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * p, behavior: S.quieto ? 'auto' : 'smooth' }); };
    e.alElegir = (k) => B.forEach((b, i) => b.setAttribute('aria-pressed', i === k)); B.forEach((b, i) => b.addEventListener('click', () => { e.elige(i); setTimeout(() => ir(.95), 900); })); raiz.querySelector('#otra-via').addEventListener('click', () => ir(.66));
  },
};

const IMP = [C.azul, C.cian, C.verde, C.ambar, C.naranja, C.rojo];
const FA = DEC.antes.map((q, i) => ({ ...q, color: IMP[i] }));
const impacto = {
  ...base, titulo: 'Qué cambia', fotos: FA.map((q) => q.foto),
  html: () => `<section class="escena franjas" data-esc="franjas" style="--alto:300" aria-label="Antes y después"><div class="fijo"><h1 class="fr-t"><span data-paso="-1,.45">Así se trabaja hoy.</span><span data-paso=".45,1.01">Así con Inteligencia de Decisión.</span></h1><ul class="fr-l quieta">${FA.map((d, i) => `<li><a href="#/decision-7/impact" data-i="${i}" tabindex="-1" style="--c:${d.color}"><span>${d.sub}. Antes: ${d.a}</span> <b>Después: ${d.b}</b></a></li>`).join('')}</ul></div></section>
${dice('No es una promesa de ahorro.', 'Son situaciones ilustrativas. Lo que cambie en tu caso depende de las fuentes, la calidad de los datos, los permisos y el alcance que se valide contigo.')}
${pila('Qué ve cada quien', DEC.rol, ['torre', 'discos', 'biblioteca', 'escalera', 'puerto', 'obreros'])}${prox('impact')}`,
  esc: { franjas: () => new Bandas({ filas: FA, arriba: (m) => m.movil ? 148 : Math.max(168, m.h * .2) }) }, listo(raiz, S) { franjasListo(raiz, S.escena('franjas')); raiz.querySelectorAll('.fr-l a').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); })); },
};
const muro = (k, titulo, frase, foto, spec, h, p, toca, cuerpo) => ({ ...base, titulo, fotos: [foto], html: () => muroHTML(h, p, toca, spec) + cuerpo() + prox(k), esc: { f: () => new Ficha({ texto: frase, foto, spec }) }, listo(raiz, S) { rolesListo(raiz, S); } });
const resuelve = muro('how-it-works', 'Qué resuelve', '«Lo vimos venir, pero nadie lo dijo.»', 'huracan', FICHAS['enterprise-ai/machine-learning'].spec, 'Convierte información repartida en una decisión útil.', 'Reúne los datos, el conocimiento y el análisis para que entiendas qué pide atención y decidas con control.', 'Lo que puede fallar, ordenado por riesgo. Toca una barra.', () => pila('Seis cosas que hace por ti', DEC.seis, ['tierra', 'rayo', 'biblioteca', 'cruce', 'cabina', 'arco']) + dice('Y una que no hace.', 'Decidir por ti.'));
const demo = {
  ...base, titulo: 'Demostración', fotos: ['rayo', 'oficinas'],
  html: () => `<section class="opaco puente foto alto" data-f="rayo"><h1>Toma tú la decisión.</h1><p class="gr">Una planta, diez semanas de horas extra y tres salidas. Baja, escoge una y mira qué pasó después. Los datos son de ejemplo.</p></section>
${decideHTML(640)}
${foco('Otro caso: un cierre que no cuadra', DEC.caso, 'oficinas')}${filas('Lo que hay detrás', DEC.siete)}${prox('demo')}`,
  esc: { decide: () => new Decide() }, listo(raiz, S) { decideListo(raiz, S); },
};
const FC = DEC.casos.map((q, i) => ({ ...q, color: IMP[i] }));
const casos = {
  ...base, titulo: 'Casos de uso', fotos: FC.map((q) => q.foto),
  html: () => `<section class="escena franjas" data-esc="franjas" style="--alto:300" aria-label="Casos de uso"><div class="fijo"><h1 class="fr-t"><span data-paso="-1,.45">Aquí empieza.</span><span data-paso=".45,1.01">Y en esto se convierte.</span></h1><ul class="fr-l quieta">${FC.map((d, i) => `<li><a href="#casos" data-i="${i}" style="--c:${d.color}"><span>${d.a}</span> <b>${d.b}</b></a></li>`).join('')}</ul></div></section>
<div id="casos" tabindex="-1">${acor('Seis escenarios concretos', FC.map((q) => ({ t: q.b, s: q.a, d: q.d, foto: q.foto })), 'cas')}</div>${corre('Las áreas donde más ayuda', DEC.areas, 'cruce')}${prox('use-cases')}`,
  esc: { franjas: () => new Bandas({ filas: FC, arriba: (m) => m.movil ? 148 : Math.max(168, m.h * .2) }) }, listo(raiz, S) { franjasListo(raiz, S.escena('franjas')); },
};
const SUELDOS = { tipo: 'respuesta', app: 'Consulta', menu: ['Preguntar', 'Guardadas', 'Registro'], pregunta: '¿Cuánto nos cuesta el turno de la noche?', respuesta: ['Trabajan 38 personas de noche, tres menos que en noviembre. Las horas extra subieron desde entonces.', 'El costo de diciembre fue de 1.12 millones. Dos sueldos están fuera de su tabulador.'], fuentes: [['Turnos', 'Actualizado hoy 06:00'], ['Horas extra', 'Cierre de la quincena'], ['Sueldos', 'Solo con permiso']], reservado: { 1: [1, 'f2'] } };
const seguridad = muro('security', 'Seguridad', '«¿Y quién puede ver los sueldos?»', 'torre', SUELDOS, 'Solo quien debe.', 'Se respetan los permisos de tus sistemas, se registra cada consulta y lo delicado lo autoriza una persona.', 'La misma pregunta, dos personas distintas. Cambia quién pregunta.', () => foco('Cuatro principios', DEC.prin, 'escalera') + filas('Seis controles', DEC.cont));
const piloto = muro('pilot', 'Piloto', '«Primero pruébalo en uno.»', 'volcan', FICHAS['enterprise-ai/operational-copilots'].spec, 'Un piloto chico, en tus propios sistemas.', 'Una fuente, un caso claro y un reporte que ya usas como referencia. Lo crítico siempre lo aprueba una persona.', 'Tres salidas con lo que se espera de cada una. Elige.', () => pila('Qué se conecta', DEC.con, ['racks', 'hilos', 'oficinas']) + filas('Qué se puede probar', DEC.prob) + queda('Cómo sabremos si sirvió', DEC.crit) + dice('¿Cuánto tarda?', 'Se estima después del diagnóstico, porque depende de las fuentes, el acceso a los datos, los permisos y la complejidad. La propuesta lo deja por escrito.') + empieza('¿Definimos el tuyo?', 'Dinos la fuente, el caso y el reporte de referencia. Te regresamos una propuesta con calendario, alcance y criterios.', 'Solicitar un piloto', 'fuego'));

// ---------- Software Factory 2 ----------
const CAMBIA = [['Avanza por entregas.', 'Avanzará sola entre una revisión y la siguiente.'], ['Ves la pantalla cuando está lista para revisarse.', 'La verás armarse en tiempo real.'], ['Un cambio entra en la siguiente entrega.', 'Un cambio entrará mientras se construye.'], ['Trabaja lo que le pides.', 'También te avisará de lo que falta.']];
const sf2 = {
  titulo: 'Software Factory 2, próximamente', fam: 'enterprise-ai', color: '#000205', fotos: ['acero'],
  html: () => `<section class="escena noche peli" data-esc="dos2" style="--alto:760" aria-label="Software Factory 2 por dentro"><div class="fijo">
  <div class="peli-fin" data-paso="-1,.12"><h1>Software<br>Factory<span class="sr"> 2</span></h1><p class="prox">Próximamente</p><div class="peli-b">${bot('Quiero verla primero', '#/contacto', 'claro')}</div></div>
  <p class="peli-t peli-f" data-paso=".17,.3">Acércate.</p>
  <p class="peli-t peli-f" data-paso=".33,.47">No es un número.<br>Son aplicaciones.</p>
  <p class="peli-t peli-f" data-paso=".5,.64">Más autónoma.<br>En tiempo real.</p>
  <p class="peli-t peli-f" data-paso=".67,.8">Mientras ves <br class="mv">una, <br class="d">se hacen <br class="mv">las demás.</p>
  <div class="peli-fin" data-paso=".88,1.01"><h2 class="med">Esta puede<br>ser la tuya.</h2></div>
  <p class="peli-nota" data-paso="-1,1.01">Animación con pantallas de ejemplo. La versión 2 está en construcción.</p>
</div></section>
<section class="opaco puente asusta"><h2>Si la 1 te gustó,<br>la 2 te va a asustar.</h2></section>
<section class="opaco unodos"><div class="ud-h"><p>Hoy, la 1</p><p>Próximamente, la 2</p></div><ol>${CAMBIA.map(([a, b]) => `<li class="entra"><p>${a}</p><p>${b}</p></li>`).join('')}</ol></section>
<section class="opaco foto puente igual" data-f="fuego"><h2>Una cosa no cambia: nada llega a producción sin que lo autorice una persona.</h2></section>
${acor('Lo que nos van a preguntar', [{ t: '¿Cuándo sale?', d: 'Cuando esté lista. Todavía no hay fecha pública.', foto: 'reloj' }, { t: '¿Puedo empezar hoy?', d: 'Sí. La versión actual ya construye aplicaciones, reportes, formularios e interfaces, dentro de SAP y fuera de SAP.', foto: 'acero', x: enl('Cómo trabaja hoy', '#/servicios/software-factory') }, { t: '¿Y lo que haga con la 1?', d: 'Es tuyo: la solución, su documentación y la evidencia de sus pruebas.', foto: 'biblioteca' }, { t: '¿Cómo me entero?', d: 'Escríbenos y te buscamos antes de enseñarla en público.', foto: 'luces', }], 'sf2')}${empieza('Que no te la cuenten.', 'Deja tus datos y te la enseñamos antes que a nadie.', 'Quiero verla primero', 'volcan')}`,
  esc: { dos2: () => new Adentro() },
};
export const rutasDecision = () => ({ '/decision-7': producto, '/decision-7/impact': impacto, '/decision-7/how-it-works': resuelve, '/decision-7/demo': demo, '/decision-7/use-cases': casos, '/decision-7/security': seguridad, '/decision-7/pilot': piloto, '/software-factory-2': sf2 });
