// Empresa, experiencia, contacto y legales.
import { placa, bot, botB, enl, esc, CORREO, CORREOF, TEL, TELH } from '../dom.js';
import { BaseMuro, TuFrase, REC } from '../escenas.js';
import { Bandas } from '../escenas2.js';
import { pintarLogo, C } from '../lienzos.js';
import { entre, mez, fij } from '../muro.js';
import bloques from '../datos/bloques.json';
import { CREDITOS } from '../datos/creditos.js';
import { franjasListo } from './inicio.js';
import { dice, filas, foco, pila, usa, acor, empieza } from '../piezas.js';

// La ciudad se voltea y detrás está la firma.
class Firma extends BaseMuro {
  entra(m) { this.base(m); this.frase(m, 1, { texto: 'Aquí contesta alguien.', foto: 'oficinas', vela: .05 }, 'frase'); this.pr.tira(4, m.w, m.h, this.kt, (x) => pintarLogo(x, m, REC.logo, 'oficinas')); this.per.llena(1); this.t0 = m.t; }
  mide(m) { this.entra(m); }
  cuadro(m, p, dt) {
    const per = this.per, G = this.G, S = this.s, f = m.quieto ? (p > .4 ? 2 : -1) : (p - .22) / .42, q = this.puntero(m), c0 = (per.cols - 1) / 2, r0 = (per.rens - 1) / 2;
    const g = per.mueve(m, dt, { hueco: f > 1 ? 0 : .003, margen: G.mx, marY: G.my, quiere: (k, cx, cy, c, r) => { const s = S(cx, cy); if (this.tapa(m, s)) return 2; if (q && p < .5) { const dx = c - c0 - q.x, dy = r0 - r - q.y; if (dx * dx + dy * dy < 7) per.ret[k] = m.t + .6; } return s < f || per.ret[k] > m.t ? 4 : 1; }, relieve: (k, cx, cy) => { const o = this.ola(m, per.act[k], cx, cy, per.act[k] === 4 ? 0 : .6) * (per.act[k] === 4 ? .1 : 1); return this.rel[k] += (o - this.rel[k]) * Math.min(1, dt * 7); } });
    REC.son?.piezas(g); per.resto(m); this.camara(m); m.amb.lisa = .9; m.amb.sombra = Math.max(per.cols, per.rens) * .62;
  }
}
const empresa = {
  titulo: 'Empresa', color: '#050A14', fotos: ['oficinas', 'logo'],
  html: () => `<section class="escena" data-esc="e" style="--alto:210"><div class="fijo">${placa([[-1, .34, 'Responsabilidad clara. Especialistas adecuados para cada proyecto.', '', 'h1'], [.34, 1.01, '7 Business Solutions', 'Empezamos a operar en 2026, en México. Coordinamos cada iniciativa desde el contexto de negocio hasta el seguimiento, y formamos el equipo según el alcance.']])}</div></section>
${dice('El equipo se arma alrededor del problema.', 'No al revés. Un punto de contacto responde por el alcance y el seguimiento, y entran los especialistas que ese proyecto necesita: software, SAP, nube, datos o inteligencia artificial.')}
<section class="opaco gente"><h2>Quién contesta</h2><article><h3>Luis Benjamin</h3><p class="cargo">Liderazgo financiero. Corporate Finance &amp; Accounting, Accounts Payable y Accounts Receivable.</p><p>Lidera el control financiero corporativo y supervisa los ciclos de cuentas por pagar y por cobrar. Define criterios, seguimiento y conciliaciones para fortalecer liquidez, trazabilidad y disciplina operativa.</p></article><article><h3>Rabely Jovana</h3><p class="cargo">Responsable de Administración y Operaciones.</p><p>Coordina la atención comercial, la administración y el seguimiento operativo para mantener claros el alcance, los responsables y la comunicación.</p></article></section>
${pila('Cómo trabajamos', [['Una persona da la cara', 'Coordina la atención, el alcance y el seguimiento de principio a fin.'], ['Entra quien hace falta', 'Especialistas senior en software, SAP, nube, datos o inteligencia artificial, según lo que pida el proyecto.'], ['Primero el problema', 'El equipo junta criterio técnico y de operación para resolver tu caso, no para acomodarte una solución hecha.']], ['puente', 'chip', 'oficinas'])}
<section class="opaco acta"><h2>Los datos, para que los verifiques</h2><dl><div><dt>Razón social</dt><dd>7VS BUSINESS SOLUTIONS</dd></div><div><dt>RFC</dt><dd>VBS2607061G9</dd></div><div><dt>Actividad</dt><dd>Servicios de consultoría en computación</dd></div><div><dt>Inicio de operaciones</dt><dd>6 de julio de 2026</dd></div><div><dt>Domicilio</dt><dd>Estado de México, México</dd></div></dl></section>
${empieza('Conversemos sobre el alcance.', 'Cuéntanos qué necesita resolver tu operación y formamos el equipo adecuado.', 'Solicitar diagnóstico', 'torre', bot('Experiencia del equipo', '#/experiencia', 'claro'))}`,
  esc: { e: () => new Firma() },
};

const EXP = [
  { a: '«Yo contesto por todo el proyecto.»', b: 'Coordinación técnica', foto: 'puente', color: C.azul, d: 'Coordinación de arquitectura, integración y operaciones para programas de SAP y nube.' },
  { a: '«Eso no cabe en tres meses. Esto sí.»', b: 'Preventa empresarial', foto: 'torre', color: C.cian, d: 'Definición de alcance, arquitectura y modelo de entrega para propuestas empresariales.' },
  { a: '«Para esto necesitas dos, no diez.»', b: 'Organización de equipos', foto: 'oficinas', color: C.verde, d: 'Organización de fábricas de software y equipos especializados en SAP, nube, datos e IA.' },
  { a: '«Antes de tocarlo, vamos a ver quién lo usa.»', b: 'Entrega SAP', foto: 'arco', color: C.ambar, d: 'Alcance de entrega en ECC, S/4HANA, BTP, SuccessFactors, Ariba e IBP, con foco en integración y operaciones.' },
  { a: '«El problema no es SAP. Es el archivo de en medio.»', b: 'Integraciones empresariales', foto: 'cruce', color: C.naranja, d: 'Patrones de integración con Boomi, HCI/CPI, PI/PO, IBM WebSphere y MQ para conectar SAP con sistemas empresariales.' },
  { a: '«Primero enséñame cómo lo haces hoy.»', b: 'Desarrollo a medida', foto: 'chip', color: C.rojo, d: 'Portales internos, aplicaciones operativas y APIs reutilizables en Java, .NET, Node y TypeScript.' },
  { a: '«Si no dice de dónde lo sacó, no sirve.»', b: 'IA aplicada', foto: 'chip', color: '#0E6E8C', d: 'Asistentes internos y copilotos operativos centrados en evidencia, revisión humana y trazabilidad.' },
  { a: '«Ya sé qué es. Dame cinco minutos.»', b: 'Operaciones y soporte', foto: 'cabina', color: C.tinta, d: 'Continuidad operativa con niveles de servicio acordados, monitoreo y lista de evolución.' },
];
const TEC = [['SAP:', ['SAP On-Premise', 'SAP Cloud', 'SAP BTP', 'ECC', 'S/4HANA', 'ABAP', 'RFC', 'IDocs', 'BAPIs']], ['Integración:', ['Boomi', 'HCI / CPI', 'PI / PO', 'IBM WebSphere', 'IBM MQ', 'REST', 'SOAP', 'eventos']], ['Nube:', ['AWS', 'Azure', 'GCP', 'Lambda', 'API Gateway', 'S3 + CloudFront', 'SES', 'Cloud Run', 'BigQuery']], ['Lenguajes:', ['Java', 'J2EE / JSE', 'JRuby', '.NET / C# / ASP.NET', 'TypeScript', 'Python', 'ABAP', 'SQL']], ['Datos:', ['SQL Server', 'Oracle', 'PostgreSQL', 'MySQL', 'Sybase', 'DB2', 'SAP HANA', 'Snowflake', 'BigQuery']], ['Inteligencia artificial:', ['LLM corporativos', 'RAG sobre datos privados', 'machine learning', 'MLOps', 'asistentes internos', 'copilotos operativos']]];
const experiencia = {
  titulo: 'Experiencia', color: '#050A14', fotos: EXP.map((q) => q.foto),
  html: () => `<section class="escena franjas" data-esc="franjas" style="--alto:250" aria-label="Experiencia del equipo"><div class="fijo"><h1 class="fr-t"><span data-paso="-1,.45">Se nota quién ya pasó por ahí.</span><span data-paso=".45,1.01">Esto es lo que saben hacer.</span></h1><ul class="fr-l quieta">${EXP.map((d, i) => `<li><a href="#disciplinas" data-i="${i}" style="--c:${d.color}"><span>${d.a}</span> <b>${d.b}</b></a></li>`).join('')}</ul></div></section>
${dice('La experiencia es de las personas.', 'La empresa se constituyó en 2026. Lo que aquí se describe viene de las carreras de los especialistas en SAP, nube, datos e inteligencia artificial, no de la antigüedad de 7VS Business Solutions.')}
<div id="disciplinas" tabindex="-1">${acor('Ocho disciplinas', EXP.map((q) => ({ t: q.b, s: q.a, d: q.d, foto: q.foto })), 'exp')}</div>
${pila('Cuatro formas de participar', bloques.pistas.map((b) => [b.n, b.d, b.p.join(' ')]), ['cabina', 'racks', 'arco', 'nubes'])}
<section class="opaco tec"><h2>Con qué trabajan</h2>${TEC.map(([a, L]) => `<p class="entra"><b>${a}</b> ${L.join(', ')}.</p>`).join('')}</section>
<section class="opaco foto puente" data-f="escalera"><h2>Las credenciales se enseñan antes de empezar.</h2><p class="gr">No presentamos estudios ni certificaciones personales como si fueran de la empresa. Cuando un proyecto necesita una certificación, queda escrita en la propuesta y se verifica antes de asignar al especialista.</p></section>
${empieza('¿Qué experiencia te hace falta?', 'Dinos qué sistema y qué problema. La experiencia relevante se detalla en el diagnóstico, cuidando la confidencialidad.', 'Pedir un diagnóstico', 'cruce')}`,
  esc: { franjas: () => new Bandas({ filas: EXP, arriba: (m) => m.movil ? 148 : Math.max(168, m.h * .2) }) }, listo(raiz, S) { franjasListo(raiz, S.escena('franjas')); },
};

const AREAS = ['Software Factory©', 'Integración empresarial', 'Nube y datos gobernados', 'IA operacional', 'ΩΜΕΓΑ©', 'Software Factory© 2', 'Diagnóstico inicial'];
// El formulario va al servicio de contacto del sitio (API Gateway + Lambda + SES, en infra/). Si no responde, se ofrece mandarlo por correo con el mensaje listo.
const ENVIO = 'https://api.7businesssolutions.com/v1/contact';
const SERVICIO = { 'Software Factory©': 'software-factory', 'Software Factory© 2': 'software-factory', 'Integración empresarial': 'enterprise-integration', 'Nube y datos gobernados': 'cloud-data', 'IA operacional': 'operational-ai', 'ΩΜΕΓΑ©': 'enterprise-copilot', 'Diagnóstico inicial': 'initial-diagnosis' };
// el área se llena sola según la página de la que vienes
const areaDe = (r = '') => r.startsWith('/software-factory-2') ? 'Software Factory© 2' : /^\/(plataforma|decision-7)/.test(r) ? 'ΩΜΕΓΑ©' : /software-factory|fabrica/.test(r) ? 'Software Factory©' : /integrations|sap-erp|servicios\/sap/.test(r) ? 'Integración empresarial' : /cloud-data|nube/.test(r) ? 'Nube y datos gobernados' : /enterprise-ai|\/ia$/.test(r) ? 'IA operacional' : 'Diagnóstico inicial';
const campo = (id, t, x = '', op = '') => `<p class="campo"><label for="c-${id}">${t}${op ? ` <span>${op}</span>` : ''}</label><input id="c-${id}" name="${id}" ${x}></p>`;
const contacto = {
  titulo: 'Contacto', color: '#050A14', fotos: ['tierra'], clase: 'contacto',
  html: (S) => `<section class="escena cont" data-esc="c"><div class="cont-p"><h1>Dilo como lo dices en la oficina.</h1><p class="gr">Lo que escribas en el mensaje aparece en la pared. Con el proceso, lo que lo frena y lo que necesitas lograr, basta para empezar.</p>
<form id="cf" novalidate><p class="campo"><label for="c-msj">¿Qué necesitas?</label><textarea id="c-msj" name="msj" rows="4" maxlength="1200" required placeholder="Necesito…">${esc(S.frase || '')}</textarea></p>${campo('nom', 'Tu nombre', 'required minlength="2" maxlength="120" autocomplete="name"')}${campo('emp', 'Tu empresa', 'required minlength="2" maxlength="160" autocomplete="organization"')}${campo('cor', 'Correo corporativo', 'type="email" required maxlength="254" autocomplete="email"')}${campo('tel', 'Teléfono', 'type="tel" maxlength="30" autocomplete="tel"', 'si quieres que te llamemos')}
<p class="campo"><label for="c-area">Área de interés</label><select id="c-area" name="area">${AREAS.map((a) => `<option${a === areaDe(S.desde) ? ' selected' : ''}>${a}</option>`).join('')}</select></p>
<p class="acepta"><input type="checkbox" id="c-ok" name="ok" required><label for="c-ok">He leído el <a href="#/privacidad">aviso de privacidad</a> y entiendo el tratamiento necesario para responder esta solicitud.</label></p>
<p class="err" role="alert" hidden></p>${botB('Solicitar diagnóstico', 'c-env', 'rojo', 'submit')}</form>
<div class="listo" tabindex="-1" hidden><h2>Gracias por escribirnos.</h2><p class="gr">Nuestro objetivo es responder en un día hábil.</p><button type="button" class="enl" id="c-otra">Escribir otro</button></div></div></section>
<section class="opaco directo"><h2>O directo</h2><p class="dir-g"><a href="mailto:${CORREO}">${CORREO}</a></p><p>Proyectos, servicios y diagnósticos</p><p class="dir-g"><a href="${TELH}">${TEL}</a></p><p class="dir-g dir-s"><a href="mailto:${CORREOF}">${CORREOF}</a></p><p>Facturación y operaciones financieras</p></section>
${filas('Qué sigue después', [['Entendemos el caso', 'Revisamos el contexto e identificamos el bloqueo principal.'], ['Definimos el alcance', 'Acordamos el objetivo, las fuentes necesarias y una ruta viable.'], ['Proponemos el siguiente paso', 'Un piloto concreto o una ruta por fases.']])}`,
  esc: { c: (S) => { const t = new TuFrase({ guia: 'Aquí va tu frase.', foto: 'tierra', seguro: (m) => m.movil ? { t: 90, r: 22, b: m.h * .58, l: 22 } : { t: 120, r: m.w * .5, b: 80, l: m.w * .042 } }); t.txt = S.frase || ''; return t; } },
  listo(raiz, S) {
    const $ = (q) => raiz.querySelector(q), f = $('#cf'), e = S.escena('c'), er = $('.err'), bt = $('#c-env'), t0 = Date.now(), N = { msj: 'qué necesitas', nom: 'tu nombre', emp: 'tu empresa', cor: 'un correo válido', tel: 'un teléfono válido', ok: 'la casilla del aviso de privacidad' }; $('#c-msj').addEventListener('input', (v) => { S.frase = v.target.value; S.m && e.escribe(S.m, v.target.value); });
    f.addEventListener('submit', async (v) => {
      v.preventDefault(); if (bt.disabled) return;
      const d = Object.fromEntries(new FormData(f)), tel = (d.tel || '').trim(), cor = (d.cor || '').trim();
      $('#c-tel').setCustomValidity(tel && !/^[+0-9 ().-]{6,30}$/.test(tel) ? 'Teléfono no válido' : '');
      $('#c-cor').setCustomValidity(cor && !/^[^@ ]+@[^@ ]+[.][^@ ]+$/.test(cor) ? 'Correo no válido' : '');
      const mal = [...f.elements].filter((q) => q.name && !q.checkValidity()); [...f.elements].forEach((q) => q.name && q.setAttribute('aria-invalid', mal.includes(q))); if (mal.length) { er.hidden = false; er.textContent = 'Falta ' + mal.map((q) => N[q.name]).filter(Boolean).join(', ').replace(/, ([^,]*)$/, ' y $1') + '.'; mal[0].focus(); return; }
      er.hidden = true;
      const area = d.area || 'Diagnóstico inicial', nom = d.nom.trim(), emp = d.emp.trim(), msj = `Área de interés: ${area}

${d.msj.trim()}`;
      const datos = { name: nom, company: emp, email: cor, ...(tel ? { phone: tel } : {}), service: SERVICIO[area] || 'initial-diagnosis', message: msj, locale: 'es', privacyAccepted: true, website: '', formStartedAt: t0 };
      const L = bt.querySelectorAll('.bot-a,.bot-b'), t1 = L[0].textContent; bt.disabled = true; L.forEach((x) => { x.textContent = 'Enviando…'; });
      let st = 0; try { st = (await fetch(ENVIO, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) })).status; } catch { st = 0; }
      bt.disabled = false; L.forEach((x) => { x.textContent = t1; });
      if (st === 200) { f.hidden = true; const l = $('.listo'); l.hidden = false; l.focus(); return; }
      const cuerpo = `${msj}

${nom}
${emp}
${cor}${tel ? `
${tel}` : ''}`, a = `mailto:${CORREO}?subject=${encodeURIComponent('Solicitud de diagnóstico: ' + area)}&body=${encodeURIComponent(cuerpo)}`;
      const pre = { 400: 'Revisa tus datos e inténtalo de nuevo, o ', 403: 'No pudimos validar el envío. Espera unos segundos e inténtalo de nuevo, o ', 429: 'Hay muchas solicitudes en este momento. Inténtalo en unos minutos, o ' }[st];
      er.hidden = false; er.innerHTML = (pre || 'No pudimos enviar tu solicitud desde aquí. ') + `<a href="${a}">${pre ? 'mándala' : 'Mándala'} por correo con tu mensaje listo</a>.`;
    });
    $('#c-otra').addEventListener('click', () => { f.hidden = false; $('.listo').hidden = true; f.reset(); $('#c-msj').value = ''; S.frase = ''; S.m && e.escribe(S.m, ''); $('#c-msj').focus(); });
  },
};

// ---------- legales ----------
const legal = (titulo, h, intro, cuerpo) => ({ titulo, color: '#050A14', html: () => `<article class="opaco legal"><header><h1>${h}</h1><p class="gr">${intro}</p></header><div>${cuerpo}<p class="fecha">Última actualización: 14 de julio de 2026.</p></div></article>` });
const s = (h, ...P) => `<section><h2>${h}</h2>${P.map((p) => Array.isArray(p) ? `<ul>${p.map((q) => `<li>${q}</li>`).join('')}</ul>` : `<p>${p}</p>`).join('')}</section>`, co = `<a href="mailto:${CORREO}">${CORREO}</a>`;
const privacidad = legal('Aviso de privacidad', 'Cómo tratamos sus datos personales', 'Información sobre el tratamiento de datos personales de visitantes y prospectos de 7 Business Solutions.',
  s('1. Responsable', '7VS BUSINESS SOLUTIONS, con RFC VBS2607061G9 y domicilio en Estado de México, México, es responsable del tratamiento de los datos recibidos mediante este sitio.', `Contacto de privacidad: ${co}.`)
  + s('2. Datos que tratamos', 'El formulario solicita nombre, empresa, correo corporativo, teléfono opcional, área de interés y mensaje. Para proteger el servicio también se procesan temporalmente dirección IP, fecha, agente de usuario y señales técnicas de seguridad. No solicitamos datos sensibles.')
  + s('3. Finalidades y bases jurídicas', ['Responder solicitudes, preparar diagnósticos o propuestas y coordinar reuniones: medidas precontractuales solicitadas por la persona interesada e interés legítimo en atender consultas B2B.', 'Prevenir abuso, fraude y ataques: interés legítimo en proteger el sitio y sus usuarios.', 'Cumplir obligaciones legales, fiscales o de atención de derechos: cumplimiento de obligaciones aplicables.'], 'No utilizamos el formulario para suscribir a comunicaciones promocionales ni realizamos decisiones automatizadas o perfiles con efectos jurídicos.')
  + s('4. Proveedores, destinatarios y transferencias', 'AWS presta infraestructura, protección y envío transaccional; Google Workspace recibe y conserva el correo comercial. Estos proveedores actúan bajo sus contratos y medidas de protección de datos. Los datos pueden tratarse fuera de México con las garantías contractuales y legales aplicables. No vendemos datos ni los cedemos para publicidad de terceros.')
  + s('5. Conservación', 'Las consultas que no generen una relación comercial se eliminan o anonimizan 12 meses después de la última interacción. Si existe relación contractual, se conservan durante los plazos legales aplicables. Los registros técnicos se conservan hasta 30 días y no incluyen el contenido del formulario.')
  + s('6. Derechos', 'En México puede ejercer derechos de acceso, rectificación, cancelación y oposición, limitar el uso o divulgación y revocar el consentimiento cuando sea la base aplicable.', `Envíe la solicitud a ${co}, indicando el derecho que desea ejercer, información para localizar la consulta y un medio para recibir respuesta. México contempla una respuesta inicial máxima de 20 días hábiles y, cuando proceda, 15 días adicionales para hacerla efectiva.`, 'También puede presentar una reclamación ante la Secretaría Anticorrupción y Buen Gobierno en México.')
  + s('7. Seguridad, incidentes y cambios', 'Aplicamos controles de acceso, cifrado en tránsito, validación, limitación de solicitudes y registro técnico minimizado. Si un incidente pudiera afectar significativamente sus derechos, se realizarán las comunicaciones exigidas. Los cambios a este aviso se publicarán en esta misma URL con una nueva fecha de versión.')
  + s('8. Marco normativo', 'Este aviso se preparó con referencia a la legislación vigente aplicable: la LFPDPPP.', 'Consulte también nuestra <a href="#/cookies">política de cookies y tecnologías de seguridad</a>.'));
const aviso = legal('Aviso legal', 'Condiciones de uso del sitio', 'Identidad del titular, condiciones de uso y responsabilidades del sitio de 7 Business Solutions.',
  s('1. Titular del sitio', 'Este sitio es operado por 7VS BUSINESS SOLUTIONS. Servicios de consultoría en computación. RFC: VBS2607061G9. Estado de México, México.', `Correo de contacto: ${co}. Teléfono: <a href="${TELH}">${TEL}</a>.`)
  + s('2. Finalidad del sitio', 'El sitio presenta servicios de consultoría, desarrollo de software, integración, datos e inteligencia artificial y permite solicitar información o un diagnóstico. Su contenido es informativo y comercial; no constituye por sí mismo una oferta contractual vinculante.')
  + s('3. Condiciones de uso', ['Debe utilizar el sitio de forma lícita, sin dañar su disponibilidad, seguridad o contenido.', 'No está permitido introducir código malicioso, automatizar envíos abusivos ni intentar acceder a áreas o datos restringidos.', 'Al enviar el formulario declara que la información facilitada es legítima y suficiente para responder a su solicitud.'])
  + s('4. Propiedad intelectual e industrial', 'Los textos, diseños, código, gráficos, marcas y demás elementos son propiedad de su titular o se utilizan con autorización. No se concede licencia distinta de la necesaria para consultar el sitio. La reproducción, modificación o explotación comercial requiere autorización previa por escrito.')
  + s('5. Disponibilidad y responsabilidad', 'Se procura mantener la información correcta y el sitio disponible, pero pueden existir interrupciones, actualizaciones o errores. Nada en este aviso excluye responsabilidades que no puedan limitarse legalmente. Las decisiones empresariales deben basarse en una propuesta, alcance y contrato formal, no únicamente en contenido general del sitio.')
  + s('6. Enlaces externos', 'Los enlaces a sitios de terceros se ofrecen como referencia. Sus titulares controlan sus contenidos, disponibilidad y políticas; acceder a ellos implica aceptar sus propias condiciones.')
  + s('7. Ley aplicable', 'La entidad operadora está establecida en México y el lanzamiento actual del sitio se dirige al mercado mexicano. Se aplicará la legislación mexicana. Los contratos comerciales definirán la jurisdicción y mecanismos de solución de controversias aplicables a cada relación.')
  + s('8. Alcance territorial', 'La información comercial y el formulario de este sitio se ofrecen actualmente para atender solicitudes del mercado mexicano.')
  + `<section class="creditos"><h2>Créditos de las fotografías</h2><p>${CREDITOS}</p></section>`);
const cookies = legal('Cookies', 'Seguridad sin seguimiento publicitario', 'Información sobre las tecnologías estrictamente necesarias para proteger el sitio y el formulario.',
  s('Configuración actual', 'El sitio no utiliza cookies de publicidad, perfiles, remarketing ni redes sociales. Tampoco almacena los datos del formulario en el navegador.')
  + s('Tecnología estrictamente necesaria', '<b>Proveedor:</b> AWS WAF.', '<b>Finalidad:</b> validar que el envío del formulario no procede de tráfico automatizado abusivo.', '<b>Duración:</b> hasta cinco minutos después de un desafío de seguridad.', 'Esta tecnología es necesaria para la seguridad y disponibilidad del formulario. No se utiliza para publicidad ni para seguir la navegación entre sitios.')
  + s('Analítica', 'La analítica de audiencia no está activa en esta versión. Si se habilita una solución sin cookies, este documento y el aviso de privacidad se actualizarán antes de activarla. Cualquier tecnología no esencial requerirá una evaluación y, cuando corresponda, consentimiento previo.')
  + s('Contacto y cambios', `Puede escribir a ${co} para resolver dudas. Consulte también el <a href="#/privacidad">aviso de privacidad</a>.`));
export const nada = { titulo: 'No está aquí', color: '#050A14', fotos: ['crateres'], html: () => `<section class="opaco puente foto alto" data-f="crateres"><h1>Aquí no hay nada.</h1><p class="gr">La página que buscas no existe o cambió de lugar.</p><p class="botes">${bot('Ir al inicio', '#/', 'claro')}</p><p>${enl('Ver los servicios', '#/servicios')}</p></section>` };
export const rutasEmpresa = () => ({ '/empresa': empresa, '/experiencia': experiencia, '/contacto': contacto, '/privacidad': privacidad, '/legal': aviso, '/cookies': cookies });
