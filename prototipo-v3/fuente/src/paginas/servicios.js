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
import { cineHTML } from '../cine.js';
import { COSAS } from '../ejemplos.js';
import { FICHAS } from '../datos/fichas.js';
import datos from '../datos/contenido.json';
import bloques from '../datos/bloques.json';
import { SAP, FAB, INT, NUB, IA, PLANES, AGENTES } from '../datos/propios.js';
import { DOMINIOS, franjasListo, invitaHTML } from './inicio.js';
import { tarjetas, muroHTML, rolesListo } from './ficha.js';
import { dice, filas, foco, pila, corre, queda, hojas, usa, acor, rebs, empieza } from '../piezas.js';

const va = (raiz, S, k, p) => { const r = raiz.querySelector(`[data-esc="${k}"]`).getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * p, behavior: S.quieto ? 'auto' : 'smooth' }); };
const escena = (k, alto, pasos, x = '', tras = '') => `<section class="escena" data-esc="${k}"${tras ? ` data-tras="${tras}"` : ''} style="--alto:${alto}"><div class="fijo">${placa(pasos)}${x}</div></section>`;
const acordeon = (L, fotos) => L.map((b, i) => ({ t: b.n, s: b.t, d: b.d, b: b.p.join(' '), foto: fotos[i % fotos.length] }));

// ---------- índice ----------
const GRANDES = [
  { h: 'sap', a: '«Nuestro SAP ya no aguanta otro parche.»', b: 'SAP', sub: 'Cuatro rutas, nueve frentes', color: C.azul, foto: 'arco' },
  { h: 'software-factory', a: '«Lo que necesitamos no viene en ninguna caja.»', b: 'Software Factory©', sub: 'Aplicaciones, APIs y agentes de IA', color: C.verde, foto: 'racks' },
  { h: 'sap-integrations', a: '«Un sistema dice sí y el otro dice no.»', b: 'Integraciones SAP', sub: 'Dentro, fuera y en la nube', color: C.cian, foto: 'puente' },
  { h: 'cloud-data', a: '«La nube nos salió más cara que el servidor.»', b: 'Nube y datos', sub: 'AWS, Azure, Google Cloud', color: C.naranja, foto: 'nubes' },
  { h: 'enterprise-ai', a: '«Queremos IA. No sabemos para qué.»', b: 'IA empresarial', sub: 'Con fuentes y con permisos', color: C.rojo, foto: 'chip' },
];
const servicios = {
  titulo: 'Servicios', color: '#050A14', fotos: GRANDES.map((g) => g.foto),
  html: () => `<section class="escena franjas" data-esc="franjas" style="--alto:210" aria-label="Servicios"><div class="fijo"><h1 class="fr-t"><span data-paso="-1,.45">Así se oye el problema.</span><span data-paso=".45,1.01">Esto es lo que hacemos.</span></h1><ul class="fr-l">${GRANDES.map((d, i) => `<li><a href="#/servicios/${d.h}" data-i="${i}" style="--c:${d.color}"><span>${d.a}</span> <b>${d.b}</b></a></li>`).join('')}</ul></div></section>
${dice('De la estrategia a la operación.', 'Personas, nómina, SAP, software, nube, datos, seguridad e inteligencia aplicada, con una sola persona a cargo de que todo se conecte.')}
${rebs('Siete áreas, 84 servicios', DOMINIOS.map((d) => ({ t: d.b, s: d.a, foto: d.foto, h: '#/servicios/' + d.id })), 'Cada una trae lo que resuelve, cómo se empieza y lo que recibes.')}
${empieza('¿Qué debería moverse primero?', 'Cuéntanos qué te quita tiempo, dinero o control. De ahí sale un diagnóstico concreto y una primera entrega.', 'Empezar un diagnóstico', 'cruce')}`,
  esc: { franjas: () => new Bandas({ filas: GRANDES, arriba: (m) => m.movil ? 148 : Math.max(168, m.h * .2) }) }, listo(raiz, S) { franjasListo(raiz, S.escena('franjas')); },
};

// ---------- los cinco grandes ----------
const sap = {
  titulo: 'SAP', fam: 'sap', color: '#050A14', fotos: ['discos', 'nubes'],
  html: () => escena('t', 420, [[-1, .2, 'Cambiar el motor sin bajar el avión.', 'Tu SAP no puede parar mientras se transforma. Hay cuatro rutas para lograrlo, y la correcta depende de tu negocio.', 'h1'], [.2, .4, 'Todo nuevo, de una vez.', '<b>Greenfield.</b> Un núcleo nuevo, procesos estándar y migración controlada de datos, cuando la prioridad es simplificar de raíz.'], [.4, .6, 'Pieza por pieza, andando.', '<b>Brownfield.</b> Se convierte el sistema actual. Se conservan los procesos útiles, la historia y la continuidad mientras se atiende la deuda técnica.'], [.6, .8, 'Solo lo que hace falta.', '<b>Transición selectiva.</b> Se rediseña una parte y se conserva otra: sociedades, periodos y datos elegidos, con menos volumen.'], [.8, 1.01, 'Y el motor, en la nube.', '<b>SAP Cloud ERP.</b> Nube pública, privada, RISE o GROW, según complejidad, extensiones, regulación y forma de operar.']])
    + dice('¿Cuál te toca?', 'Se decide con tus procesos, tus datos, tu código, el tiempo disponible y cuánta capacidad de cambio tiene tu gente. No por moda.')
    + acor('Nueve frentes de trabajo', SAP.mod, 'sap') + corre('SAP se diseña por procesos completos', SAP.proc, 'cruce') + pila('De la decisión a la mejora', SAP.fases, ['torre', 'arco', 'racks', 'cabina', 'escalera', 'viento']) + hojas('Lo que permanece después del proyecto', SAP.entrega, 'discos')
    + empieza('Empecemos por una decisión concreta.', 'Puede ser la preparación para S/4HANA, la revisión de un proceso, de Basis o del soporte, o una prueba de valor acotada. La primera fase debe dejarte algo que decidir.', 'Definir el diagnóstico SAP', 'arco', bot('SAP en AWS', '#/servicios/cloud-data/aws', 'claro')),
  esc: { t: () => new Turbina() },
};
const integraciones = {
  titulo: 'Integraciones SAP', fam: 'sap-integrations', color: '#050A14', fotos: ['cruce'],
  html: () => escena('l', 360, [[-1, .24, 'Que SAP hable con todo lo demás.', 'Lo que está en tus servidores, lo que está en la nube y lo que es de alguien más. Conectado sin parar lo que ya trabaja.', 'h1'], [.24, .5, 'Un día, algo se corta.', 'Vence un certificado, cambia un campo, el banco mueve su archivo. Pasa en todas las empresas.'], [.5, .74, 'Aquí nada se pierde. Espera.', '<span id="l-n">Los mensajes se forman en orden</span> y se entera quien debe.'], [.74, 1.01, 'Vuelve la conexión y pasa todo.', 'En el mismo orden en que llegó. ¿No lo crees?', 'h2', '<p class="lig"><button type="button" class="enl" id="l-c">Córtala tú</button></p>']])
    + filas('¿Te suena?', INT.cuando) + acor('Qué hacemos dentro de SAP', acordeon(bloques.sap, ['arco', 'chip', 'cruce', 'nubes', 'cabina', 'puente']), 'int')
    + rebs('Ocho maneras de conectar', tarjetas('sap-integrations')) + queda('Con qué te quedas', INT.entrega)
    + empieza('¿Cuál conexión te preocupa?', 'Empezamos por la que más duele: qué riesgo tiene, qué pasa si falla y cómo dejarla vigilada.', 'Revisar una integración', 'puente'),
  esc: { l: () => new Linea() },
  listo(raiz, S) { const e = S.escena('l'), b = raiz.querySelector('#l-c'), n = raiz.querySelector('#l-n'); let c = false; e.alEsperar = (k) => { const t = k > 1 ? `Hay ${k} mensajes formados, en orden,` : 'Los mensajes se forman en orden'; if (n.textContent !== t) n.textContent = t; if (c) b.textContent = k > 0 ? `Reconectar (${k} esperando)` : 'Reconectar'; }; b.addEventListener('click', () => { c = !c; e.corta(c ? true : undefined); b.textContent = c ? 'Reconectar' : 'Córtala tú'; }); },
};
// ---------- Software Factory©: planes, términos y agentes (sin cifras: van en la propuesta) ----------
const conFrase = (b, f) => b.replace('<a ', `<a data-frase="${f}" `);
const planesHTML = () => `<section class="opaco planes" id="planes" aria-labelledby="planes-h"><div class="planes-h"><h2 id="planes-h">Tres planes.<br>Escoge cuánto sueltas.</h2><p class="gr">Los tres entregan rápido. Cada uno suma una capa de servicio sobre el anterior, y Ultra se encarga de todo, de punta a punta.</p></div>
<div class="planes-g">${PLANES.map((p) => `<article class="plan ${p.k}" aria-labelledby="pl-${p.k}">${p.k2 ? `<p class="plan-k">${p.k2}</p>` : ''}<h3 class="plan-n" id="pl-${p.k}">${p.n}</h3><p class="plan-l">${p.lema}</p><p class="plan-p">${p.p}</p>${p.base ? `<p class="plan-b">${p.base}</p>` : ''}<ul>${p.da.map((d) => `<li>${d}</li>`).join('')}</ul><p class="botes">${conFrase(bot('Cotizar ' + p.n, '#/contacto', p.k === 'ultra' ? 'rojo' : 'claro'), `Quiero cotizar Software Factory© ${p.n}.`)}</p></article>`).join('')}</div>
<p class="pol">Todos los planes están sujetos a políticas de uso. Las revisamos contigo al contactarnos.</p></section>`;
const agentesHTML = () => `<section class="opaco agentes" id="agentes" aria-labelledby="ag-h"><div class="ag-h"><p class="ag-k">Agentes de IA</p><h2 id="ag-h">Trabajan para ti. Tú pones las reglas.</h2><p class="gr">Hacen el trabajo repetitivo que hoy se come las horas de tu gente. Tú decides qué pueden ver, qué pueden hacer y qué necesita la firma de una persona.</p><div class="ag-r"><b>Con reglas claras</b><ul>${AGENTES.reglas.map((r) => `<li>${r}</li>`).join('')}</ul></div><p class="botes">${conFrase(bot('Hablemos', '#/contacto', 'rojo'), 'Quiero un agente de IA que ')}</p></div>
<ol class="ag-l">${AGENTES.L.map(([a, b]) => `<li class="entra"><b>${a}</b><span>${b}</span></li>`).join('')}</ol></section>`;
const planesListo = (raiz, S) => {
  raiz.querySelectorAll('[data-frase]').forEach((a) => a.addEventListener('click', () => { S.frase = a.dataset.frase; }));
  raiz.querySelectorAll('[data-abre]').forEach((a) => a.addEventListener('click', () => { const d = raiz.querySelector('#' + a.dataset.abre); if (d) d.open = true; }));
};
const fabrica = {
  titulo: 'Software Factory©', fam: 'software-factory', color: '#050A14', fotos: ['racks'],
  html: () => escena('b', 300, [[-1, .3, '<span class="kick">Software Factory© 1</span> Lo que tu empresa necesita y nadie vende.', 'Aplicaciones, portales, reportes e interfaces, en SAP y fuera de SAP. Hechos con agentes de IA y especialistas, alrededor de cómo trabajas de verdad.', 'h1'], [.3, .64, 'Entregas chicas y seguido.', 'Ves avances, los pruebas y corriges a tiempo. ABAP, Fiori, SAPUI5 y OData para SAP; Java, .NET, Node y TypeScript para lo demás.'], [.64, 1.01, 'La calidad va dentro.', 'Revisión técnica, pruebas, rendimiento, seguridad, documentación y liberación controlada en cada entrega. No al final.']])
    + invitaHTML() + cineHTML('sf')
    + dice('¿Cuándo conviene?', 'Cuando la lista de pendientes crece más rápido que el equipo, cuando un Excel sostiene algo importante o cuando dos sistemas no se hablan y la gente hace de puente.')
    + rebs('Cinco cosas que construimos', tarjetas('software-factory')) + cineHTML('planes') + planesHTML() + cineHTML('agentes') + agentesHTML() + foco('Lo que cambia en tu operación', FAB.mejora, 'oficinas') + filas('Señales de que ya te urge', FAB.cuando) + queda('Con qué te quedas', FAB.entrega)
    + empieza('¿Qué llevas meses pidiendo?', 'Dilo como lo dices en la oficina. De ahí sale el alcance.', 'Contarnos qué necesitas', 'racks', bot('Software a la medida e integración', '#/servicios/fabrica', 'claro')),
  esc: { b: () => new Brazos() }, listo(raiz, S) { planesListo(raiz, S); },
};
const nube = {
  titulo: 'Nube y datos', fam: 'cloud-data', color: '#050A14', fotos: ['discos'],
  html: () => escena('c', 320, [[-1, .26, 'Una pregunta. Tres números.', '¿Cuántas personas trabajan aquí? Recursos humanos, nómina y accesos contestan distinto. Los tres están seguros.', 'h1'], [.26, .54, 'Se busca de dónde sale cada uno.', 'Qué cuenta, desde cuándo, quién lo captura y qué se queda fuera.'], [.54, 1.01, 'Y queda uno.', 'Con una regla escrita, un responsable y un camino de regreso hasta su origen.<small class="ilus">Cifras ilustrativas.</small>']], '', 'discos')
    + dice('Nube y datos gobernados.', 'Plataformas con arquitectura clara, seguridad desde el principio y todo lo necesario para que alguien las audite sin sufrir.')
    + rebs('La nube que te convenga y los datos en orden', tarjetas('cloud-data'), 'Elegimos proveedor por lo que el caso necesita, no al revés.') + filas('De la fuente al reporte', NUB.tres) + foco('¿Te suena?', NUB.cuando, 'racks') + queda('Con qué te quedas', NUB.entrega)
    + empieza('¿Cuál es tu número en disputa?', 'Ese es el mejor lugar para empezar. Lo seguimos hasta su origen y te enseñamos qué encontramos.', 'Empezar por ahí', 'tierra'),
  esc: { c: () => new Cifras() },
};
const ia = {
  titulo: 'IA empresarial', fam: 'enterprise-ai', color: '#050A14', fotos: ['biblioteca'],
  html: () => escena('a', 360, [[-1, .22, 'Todo lo que tu empresa sabe. Cerrado con llave.', 'Contratos, políticas, reportes, correos. Está ahí, pero nadie lo encuentra cuando lo necesita.', 'h1'], [.22, .42, 'Alguien pregunta.', '«¿Le podemos dar más crédito a este cliente?»'], [.42, .74, 'La respuesta trae sus fuentes.', 'De qué documento salió, qué página y de qué fecha. Se puede comprobar.'], [.74, 1.01, 'Y lo que no te toca, no se abre.', 'La inteligencia artificial respeta los mismos permisos que tú.<small class="ilus">Documentos ilustrativos.</small>', 'h2', '<div class="caminos" role="group" aria-label="Quién pregunta"><button type="button" data-q="0" aria-pressed="false" style="--c:#1FB6EE">Pregunta Dirección</button><button type="button" data-q="1" aria-pressed="true" style="--c:#F59A0C">Pregunta Ventas</button></div>']])
    + dice('La inteligencia artificial sirve cuando conoce tu negocio.', 'Tus datos, tus permisos, tus reglas y tus procesos. Sin eso, solo luce bien en una presentación.', 'der')
    + rebs('Cinco maneras de ponerla a trabajar', tarjetas('enterprise-ai')) + acor('Cómo se hace en serio', acordeon(bloques.ia.filter((b) => b.id !== 'copilots'), ['biblioteca', 'rayo', 'cabina']), 'ia') + filas('Lo que no negociamos', IA.cuando) + queda('Con qué te quedas', IA.entrega)
    + empieza('¿Qué te gustaría poder preguntar?', 'Con una sola pregunta bien escogida se sabe si vale la pena.', 'Contarnos la pregunta', 'chip2', bot('ΩΜΕΓΑ©', '#/plataforma', 'claro')),
  esc: { a: () => new Archivo() },
  listo(raiz, S) { const e = S.escena('a'), B = [...raiz.querySelectorAll('[data-q]')]; B.forEach((b) => b.addEventListener('click', () => { e.mano = +b.dataset.q; B.forEach((q) => q.setAttribute('aria-pressed', q === b)); })); },
};

// ---------- los siete dominios ----------
const DOM = { 'personas-nomina': ['personas-nomina', 'sap-integrations/sap-hcm', 'sap-integrations', ['luces', 'escalera', 'cdmx', 'oficinas', 'rayo']], 'sap-erp': ['sap-erp', 'sap-integrations/on-premise', 'sap', ['arco', 'discos', 'torre', 'cruce', 'chip2']], fabrica: ['fabrica-integracion', null, 'software-factory', ['racks', 'chip', 'puente', 'luces', 'cruce']], operacion: ['operacion-ams', 'industrias/internal-support', 'industrias', ['reloj', 'cabina', 'luces', 'oficinas', 'torre']], nube: ['nube-datos', 'cloud-data/reporting', 'cloud-data', ['racks', 'discos', 'nubes', 'tierra', 'chip2']], privacidad: ['privacidad-transformacion', 'cloud-data/azure', 'enterprise-ai', ['oficinas', 'escalera', 'biblioteca', 'arco', 'discos']], ia: ['innovacion-inteligencia', 'enterprise-ai/operational-copilots', 'decision', ['chip', 'rayo', 'huracan', 'biblioteca', 'volcan']] };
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
const IND = ['finance', 'operations', 'hr-payroll', 'executive-reporting', 'sap-integrations', 'process-automation', 'internal-support', 'data-governance'], CI = [C.azul, C.cian, C.verde, C.ambar, C.naranja, C.rojo, '#5B3FD0', C.tinta], TI = tarjetas('industrias'), FI = ['oficinas', 'cruce', 'tierra', 'crateres', 'luces', 'racks', 'chip', 'biblioteca'];
const BI = IND.map((s, i) => { const t = TI.find((q) => q.h.endsWith('/' + s)); return { a: t.s, b: t.t, sub: i < 4 ? 'Área' : 'Cruza toda la empresa', color: CI[i] === '#5B3FD0' ? '#0E6E8C' : CI[i], foto: FI[i], h: t.h }; });
const industrias = {
  titulo: 'Industrias', fam: 'industrias', color: '#050A14', fotos: FI,
  html: () => `<section class="escena franjas" data-esc="franjas" style="--alto:250" aria-label="Industrias y áreas"><div class="fijo"><h1 class="fr-t"><span data-paso="-1,.45">Se oye en todas las empresas.</span><span data-paso=".45,1.01">Y tiene dónde resolverse.</span></h1><ul class="fr-l">${BI.map((d, i) => `<li><a href="${d.h}" data-i="${i}" style="--c:${d.color}"><span>${d.a}</span> <b>${d.b}</b></a></li>`).join('')}</ul></div></section>
${dice('El giro cambia. El dolor se parece.', 'Por eso entramos por el área: qué le pasa, qué sistemas toca, qué se puede resolver y con qué se queda tu gente.')}
${acor('Las ocho, una por una', BI.map((b) => { const d = datos.fichas[b.h.slice(2)]; return { t: b.b, s: d.capabilities.slice(0, 4).join(', '), d: d.intro, foto: b.foto, x: enl('Ver ' + b.b, b.h) }; }), 'ind')}
${empieza('¿En qué área te duele?', 'Dinos cuál y qué pasa ahí los días malos.', 'Contarnos', 'cruce')}`,
  esc: { franjas: () => new Bandas({ filas: BI, arriba: (m) => m.movil ? 148 : Math.max(168, m.h * .2) }) }, listo(raiz, S) { franjasListo(raiz, S.escena('franjas')); },
};
export const rutasServicios = () => ({ '/servicios': servicios, '/servicios/sap': sap, '/servicios/sap-integrations': integraciones, '/software-factory': fabrica, '/servicios/software-factory': fabrica, '/servicios/cloud-data': nube, '/servicios/enterprise-ai': ia, '/industrias': industrias, ...Object.fromEntries(DOMINIOS.map((d, i) => ['/servicios/' + d.id, dominio(d, i)])) });
