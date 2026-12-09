// Servicios: el índice, los cinco grandes con su propia escena y los siete dominios.
import { placa, bot, enl } from '../dom.js';
import { Ficha } from '../escenas.js';
import { Bandas } from '../escenas2.js';
import { Turbina } from '../turbina.js';
import { Linea } from '../linea.js';
import { Archivo } from '../archivo.js';
import { Cifras } from '../cifras.js';
import { Brazos } from '../brazos.js';
import { C } from '../lienzos.js';
import { COSAS } from '../ejemplos.js';
import { FICHAS } from '../datos/fichas.js';
import datos from '../datos/contenido.json';
import bloques from '../datos/bloques.json';
import { SAP, FAB, INT, NUB, IA } from '../datos/propios.js';
import { DOMINIOS, franjasListo } from './inicio.js';
import { tarjetas, muroHTML, rolesListo } from './ficha.js';
import { dice, filas, foco, pila, corre, queda, hojas, usa, acor, rebs, empieza } from '../piezas.js';

const va = (raiz, S, k, p) => { const r = raiz.querySelector(`[data-esc="${k}"]`).getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * p, behavior: S.quieto ? 'auto' : 'smooth' }); };
const escena = (k, alto, pasos, x = '', tras = '') => `<section class="escena" data-esc="${k}"${tras ? ` data-tras="${tras}"` : ''} style="--alto:${alto}"><div class="fijo">${placa(pasos)}${x}</div></section>`;
const acordeon = (L, fotos) => L.map((b, i) => ({ t: b.n, s: b.t, d: b.d, b: b.p.join(' '), foto: fotos[i % fotos.length] }));

// ---------- índice ----------
const GRANDES = [
  { h: 'sap', a: '«Nuestro SAP ya no aguanta otro parche.»', b: 'SAP', sub: 'Cuatro rutas, nueve frentes', color: C.azul, foto: 'turbina' },
  { h: 'software-factory', a: '«Lo que necesitamos no viene en ninguna caja.»', b: 'Fábrica de software', sub: 'Aplicaciones, portales y APIs', color: C.verde, foto: 'acero' },
  { h: 'sap-integrations', a: '«Un sistema dice sí y el otro dice no.»', b: 'Integraciones SAP', sub: 'Dentro, fuera y en la nube', color: C.cian, foto: 'puente' },
  { h: 'cloud-data', a: '«La nube nos salió más cara que el servidor.»', b: 'Nube y datos', sub: 'AWS, Azure, Google Cloud', color: C.naranja, foto: 'nubes' },
  { h: 'enterprise-ai', a: '«Queremos IA. No sabemos para qué.»', b: 'IA empresarial', sub: 'Con fuentes y con permisos', color: C.rojo, foto: 'chip' },
];
const servicios = {
  titulo: 'Servicios', color: '#050A14', fotos: GRANDES.map((g) => g.foto),
  html: () => `<section class="escena franjas" data-esc="franjas" style="--alto:260" aria-label="Servicios"><div class="fijo"><h1 class="fr-t"><span data-paso="-1,.45">Así se oye el problema.</span><span data-paso=".45,1.01">Esto es lo que hacemos.</span></h1><ul class="fr-l">${GRANDES.map((d, i) => `<li><a href="#/servicios/${d.h}" data-i="${i}" style="--c:${d.color}"><span>${d.a}</span> <b>${d.b}</b></a></li>`).join('')}</ul></div></section>
${dice('De la estrategia a la operación.', 'Personas, nómina, SAP, software, nube, datos, seguridad e inteligencia aplicada, con una sola persona a cargo de que todo se conecte.')}
${rebs('Siete áreas, 84 servicios', DOMINIOS.map((d) => ({ t: d.b, s: d.a, foto: d.foto, h: '#/servicios/' + d.id })), 'Cada una trae lo que resuelve, cómo se empieza y lo que recibes.')}
${empieza('¿Qué debería moverse primero?', 'Cuéntanos qué te quita tiempo, dinero o control. De ahí sale un diagnóstico concreto y una primera entrega.', 'Empezar un diagnóstico', 'cruce')}`,
  esc: { franjas: () => new Bandas({ filas: GRANDES, arriba: (m) => m.movil ? 148 : Math.max(168, m.h * .2) }) }, listo(raiz, S) { franjasListo(raiz, S.escena('franjas')); },
};

// ---------- los cinco grandes ----------
const sap = {
  titulo: 'SAP', fam: 'sap', color: '#050A14', fotos: ['tubos', 'nubes'],
  html: () => escena('t', 700, [[-1, .2, 'Cambiar el motor sin bajar el avión.', 'Tu SAP no puede parar mientras se transforma. Hay cuatro rutas para lograrlo, y la correcta depende de tu negocio.', 'h1'], [.2, .4, 'Todo nuevo, de una vez.', '<b>Greenfield.</b> Un núcleo nuevo, procesos estándar y migración controlada de datos, cuando la prioridad es simplificar de raíz.'], [.4, .6, 'Pieza por pieza, andando.', '<b>Brownfield.</b> Se convierte el sistema actual. Se conservan los procesos útiles, la historia y la continuidad mientras se atiende la deuda técnica.'], [.6, .8, 'Solo lo que hace falta.', '<b>Transición selectiva.</b> Se rediseña una parte y se conserva otra: sociedades, periodos y datos elegidos, con menos volumen.'], [.8, 1.01, 'Y el motor, en la nube.', '<b>SAP Cloud ERP.</b> Nube pública, privada, RISE o GROW, según complejidad, extensiones, regulación y forma de operar.']])
    + dice('¿Cuál te toca?', 'Se decide con tus procesos, tus datos, tu código, el tiempo disponible y cuánta capacidad de cambio tiene tu gente. No por moda.')
    + acor('Nueve frentes de trabajo', SAP.mod, 'sap') + corre('SAP se diseña por procesos completos', SAP.proc, 'puerto') + pila('De la decisión a la mejora', SAP.fases, ['torre', 'arco', 'acero', 'cabina', 'anden', 'viento']) + hojas('Lo que permanece después del proyecto', SAP.entrega, 'tubos')
    + empieza('Empecemos por una decisión concreta.', 'Puede ser la preparación para S/4HANA, la revisión de un proceso, de Basis o del soporte, o una prueba de valor acotada. La primera fase debe dejarte algo que decidir.', 'Definir el diagnóstico SAP', 'turbina', bot('SAP en AWS', '#/servicios/cloud-data/aws', 'claro')),
  esc: { t: () => new Turbina() },
};
const integraciones = {
  titulo: 'Integraciones SAP', fam: 'sap-integrations', color: '#050A14', fotos: ['puerto'],
  html: () => escena('l', 560, [[-1, .24, 'Que SAP hable con todo lo demás.', 'Lo que está en tus servidores, lo que está en la nube y lo que es de alguien más. Conectado sin parar lo que ya trabaja.', 'h1'], [.24, .5, 'Un día, algo se corta.', 'Vence un certificado, cambia un campo, el banco mueve su archivo. Pasa en todas las empresas.'], [.5, .74, 'Aquí nada se pierde. Espera.', '<span id="l-n">Los mensajes se forman en orden</span> y se entera quien debe.'], [.74, 1.01, 'Vuelve la conexión y pasa todo.', 'En el mismo orden en que llegó. ¿No lo crees?', 'h2', '<p class="lig"><button type="button" class="enl" id="l-c">Córtala tú</button></p>']])
    + filas('¿Te suena?', INT.cuando) + acor('Qué hacemos dentro de SAP', acordeon(bloques.sap, ['turbina', 'hilos', 'cruce', 'nubes', 'cabina', 'puente']), 'int')
    + rebs('Ocho maneras de conectar', tarjetas('sap-integrations')) + queda('Con qué te quedas', INT.entrega)
    + empieza('¿Cuál conexión te preocupa?', 'Empezamos por la que más duele: qué riesgo tiene, qué pasa si falla y cómo dejarla vigilada.', 'Revisar una integración', 'puente'),
  esc: { l: () => new Linea() },
  listo(raiz, S) { const e = S.escena('l'), b = raiz.querySelector('#l-c'), n = raiz.querySelector('#l-n'); let c = false; e.alEsperar = (k) => { const t = k > 1 ? `Hay ${k} mensajes formados, en orden,` : 'Los mensajes se forman en orden'; if (n.textContent !== t) n.textContent = t; if (c) b.textContent = k > 0 ? `Reconectar (${k} esperando)` : 'Reconectar'; }; b.addEventListener('click', () => { c = !c; e.corta(c ? true : undefined); b.textContent = c ? 'Reconectar' : 'Córtala tú'; }); },
};
const fabrica = {
  titulo: 'Fábrica de software', fam: 'software-factory', color: '#050A14', fotos: ['acero'],
  html: () => escena('b', 420, [[-1, .3, 'Lo que tu empresa necesita y nadie vende.', 'Aplicaciones, portales, reportes e interfaces, en SAP y fuera de SAP. Hechos alrededor de cómo trabajas de verdad.', 'h1'], [.3, .64, 'Entregas chicas y seguido.', 'Ves avances, los pruebas y corriges a tiempo. ABAP, Fiori, SAPUI5 y OData para SAP; Java, .NET, Node y TypeScript para lo demás.'], [.64, 1.01, 'La calidad va dentro.', 'Revisión técnica, pruebas, rendimiento, seguridad, documentación y liberación controlada en cada entrega. No al final.', 'h2', `<p class="lig">${enl('Lo que viene: Software Factory 2', '#/software-factory-2')}</p>`]])
    + dice('¿Cuándo conviene?', 'Cuando la lista de pendientes crece más rápido que el equipo, cuando un Excel sostiene algo importante o cuando dos sistemas no se hablan y la gente hace de puente.')
    + rebs('Cinco cosas que construimos', tarjetas('software-factory')) + foco('Lo que cambia en tu operación', FAB.mejora, 'obreros') + filas('Señales de que ya te urge', FAB.cuando) + queda('Con qué te quedas', FAB.entrega)
    + empieza('¿Qué llevas meses pidiendo?', 'Dilo como lo dices en la oficina. De ahí sale el alcance.', 'Contarnos qué necesitas', 'acero', bot('Fábrica e integración', '#/servicios/fabrica', 'claro')),
  esc: { b: () => new Brazos() },
};
const nube = {
  titulo: 'Nube y datos', fam: 'cloud-data', color: '#050A14', fotos: ['discos'],
  html: () => escena('c', 520, [[-1, .26, 'Una pregunta. Tres números.', '¿Cuántas personas trabajan aquí? Recursos humanos, nómina y accesos contestan distinto. Los tres están seguros.', 'h1'], [.26, .54, 'Se busca de dónde sale cada uno.', 'Qué cuenta, desde cuándo, quién lo captura y qué se queda fuera.'], [.54, 1.01, 'Y queda uno.', 'Con una regla escrita, un responsable y un camino de regreso hasta su origen. Las cifras son de ejemplo.']], '', 'discos')
    + dice('Nube y datos gobernados.', 'Plataformas con arquitectura clara, seguridad desde el principio y todo lo necesario para que alguien las audite sin sufrir.')
    + rebs('La nube que te convenga y los datos en orden', tarjetas('cloud-data'), 'Elegimos proveedor por lo que el caso necesita, no al revés.') + filas('De la fuente al reporte', NUB.tres) + foco('¿Te suena?', NUB.cuando, 'racks') + queda('Con qué te quedas', NUB.entrega)
    + empieza('¿Cuál es tu número en disputa?', 'Ese es el mejor lugar para empezar. Lo seguimos hasta su origen y te enseñamos qué encontramos.', 'Empezar por ahí', 'tierra'),
  esc: { c: () => new Cifras() },
};
const ia = {
  titulo: 'IA empresarial', fam: 'enterprise-ai', color: '#050A14', fotos: ['biblioteca'],
  html: () => escena('a', 600, [[-1, .22, 'Todo lo que tu empresa sabe. Cerrado con llave.', 'Contratos, políticas, reportes, correos. Está ahí, pero nadie lo encuentra cuando lo necesita.', 'h1'], [.22, .42, 'Alguien pregunta.', '«¿Le podemos dar más crédito a este cliente?»'], [.42, .74, 'La respuesta trae sus fuentes.', 'De qué documento salió, qué página y de qué fecha. Se puede comprobar.'], [.74, 1.01, 'Y lo que no te toca, no se abre.', 'La inteligencia artificial respeta los mismos permisos que tú. Documentos de ejemplo.', 'h2', '<div class="caminos" role="group" aria-label="Quién pregunta"><button type="button" data-q="0" aria-pressed="false" style="--c:#1FB6EE">Pregunta Dirección</button><button type="button" data-q="1" aria-pressed="true" style="--c:#F59A0C">Pregunta Ventas</button></div>']])
    + dice('La inteligencia artificial sirve cuando conoce tu negocio.', 'Tus datos, tus permisos, tus reglas y tus procesos. Sin eso es una demostración bonita.', 'der')
    + rebs('Cinco maneras de ponerla a trabajar', tarjetas('enterprise-ai')) + acor('Cómo se hace en serio', acordeon(bloques.ia.filter((b) => b.id !== 'copilots'), ['biblioteca', 'rayo', 'cabina']), 'ia') + filas('Lo que no negociamos', IA.cuando) + queda('Con qué te quedas', IA.entrega)
    + empieza('¿Qué te gustaría poder preguntar?', 'Con una sola pregunta bien escogida se sabe si vale la pena.', 'Contarnos la pregunta', 'chip2', bot('Inteligencia de Decisión', '#/decision-7', 'claro')),
  esc: { a: () => new Archivo() },
  listo(raiz, S) { const e = S.escena('a'), B = [...raiz.querySelectorAll('[data-q]')]; B.forEach((b) => b.addEventListener('click', () => { e.mano = +b.dataset.q; B.forEach((q) => q.setAttribute('aria-pressed', q === b)); })); },
};

// ---------- los siete dominios ----------
const DOM = { 'personas-nomina': ['personas-nomina', 'sap-integrations/sap-hcm', 'sap-integrations', ['telar', 'escalera', 'cdmx', 'obreros', 'oficinas']], 'sap-erp': ['sap-erp', 'sap-integrations/on-premise', 'sap', ['turbina', 'tubos', 'torre', 'puerto', 'arco']], fabrica: ['fabrica-integracion', null, 'software-factory', ['acero', 'hilos', 'puente', 'telar', 'cruce']], operacion: ['operacion-ams', 'industrias/internal-support', 'industrias', ['reloj', 'cabina', 'luces', 'obreros', 'anden']], nube: ['nube-datos', 'cloud-data/reporting', 'cloud-data', ['racks', 'discos', 'nubes', 'tierra', 'chip2']], privacidad: ['privacidad-transformacion', 'cloud-data/azure', 'enterprise-ai', ['oficinas', 'escalera', 'biblioteca', 'arco', 'discos']], ia: ['innovacion-inteligencia', 'enterprise-ai/operational-copilots', 'decision', ['chip', 'rayo', 'huracan', 'biblioteca', 'volcan']] };
function dominio(D, i) {
  const [id, esp, fam, fotos] = DOM[D.id], d = datos.dominios.find((q) => q.id === id), F = esp ? FICHAS[esp] : { spec: COSAS.gastos.autorizar, toca: 'Un gasto con su regla, su comprobante y su responsable. Autoriza uno.' }, s = DOMINIOS[(i + 1) % DOMINIOS.length];
  return {
    titulo: d.title, fam, color: '#050A14', fotos: [D.foto],
    html: () => muroHTML(d.title, d.promise, F.toca, F.spec) + dice('Lo que hacemos.', d.description)
      + pila('Lo que resolvemos', d.problems.map((p) => [p.title, p.description]), fotos.slice(1))
      + acor(`${d.services.length} servicios`, d.services.map((q, j) => ({ t: q.title, s: q.outcomes.join('. ') + '.', d: q.description, foto: fotos[(j + 1) % fotos.length] })), 'dom')
      + filas('Cómo empezamos', d.approach.map((p) => [p.title, p.description])) + queda('Lo que recibes', d.deliverables)
      + `<section class="sigue"><a class="sigue-a foto" data-f="${s.foto}" href="#/servicios/${s.id}"><span class="sigue-s">${s.a}</span><span class="sigue-t">Sigue con ${s.b}</span></a><nav class="opaco otras" aria-label="Otras áreas"><p><b>Las otras áreas:</b> ${DOMINIOS.filter((q) => q !== D && q !== s).map((q) => `<a href="#/servicios/${q.id}">${q.b}</a>`).join('; ')}. <a href="#/servicios">Ver todos los servicios</a></p></nav></section>`,
    esc: { f: () => new Ficha({ texto: D.a, foto: D.foto, spec: F.spec, eje: i % 2 ? 2 : 0 }) }, listo(raiz, S) { rolesListo(raiz, S); },
  };
}

// ---------- industrias ----------
const IND = ['finance', 'operations', 'hr-payroll', 'executive-reporting', 'sap-integrations', 'process-automation', 'internal-support', 'data-governance'], CI = [C.azul, C.cian, C.verde, C.ambar, C.naranja, C.rojo, '#5B3FD0', C.tinta], TI = tarjetas('industrias'), FI = ['oficinas', 'puerto', 'obreros', 'crateres', 'cruce', 'acero', 'chip', 'biblioteca'];
const BI = IND.map((s, i) => { const t = TI.find((q) => q.h.endsWith('/' + s)); return { a: t.s, b: t.t, sub: i < 4 ? 'Área' : 'Cruza toda la empresa', color: CI[i] === '#5B3FD0' ? '#0E6E8C' : CI[i], foto: FI[i], h: t.h }; });
const industrias = {
  titulo: 'Industrias', fam: 'industrias', color: '#050A14', fotos: FI,
  html: () => `<section class="escena franjas" data-esc="franjas" style="--alto:330" aria-label="Industrias y áreas"><div class="fijo"><h1 class="fr-t"><span data-paso="-1,.45">Se oye en todas las empresas.</span><span data-paso=".45,1.01">Y tiene dónde resolverse.</span></h1><ul class="fr-l">${BI.map((d, i) => `<li><a href="${d.h}" data-i="${i}" style="--c:${d.color}"><span>${d.a}</span> <b>${d.b}</b></a></li>`).join('')}</ul></div></section>
${dice('El giro cambia. El dolor se parece.', 'Por eso entramos por el área: qué le pasa, qué sistemas toca, qué se puede resolver y con qué se queda tu gente.')}
${acor('Las ocho, una por una', BI.map((b) => { const d = datos.fichas[b.h.slice(2)]; return { t: b.b, s: d.capabilities.slice(0, 4).join(', '), d: d.intro, foto: b.foto, x: enl('Ver ' + b.b, b.h) }; }), 'ind')}
${empieza('¿En qué área te duele?', 'Dinos cuál y qué pasa ahí los días malos.', 'Contarnos', 'puerto')}`,
  esc: { franjas: () => new Bandas({ filas: BI, arriba: (m) => m.movil ? 148 : Math.max(168, m.h * .2) }) }, listo(raiz, S) { franjasListo(raiz, S.escena('franjas')); },
};
export const rutasServicios = () => ({ '/servicios': servicios, '/servicios/sap': sap, '/servicios/sap-integrations': integraciones, '/servicios/software-factory': fabrica, '/servicios/cloud-data': nube, '/servicios/enterprise-ai': ia, '/industrias': industrias, ...Object.fromEntries(DOMINIOS.map((d, i) => ['/servicios/' + d.id, dominio(d, i)])) });
