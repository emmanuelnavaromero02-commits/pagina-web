import { bot, botB, enl, placa, flecha } from '../dom.js';
import { Vuelta, Arma, TuFrase } from '../escenas.js';
import { Bandas, Decide, CAMINOS } from '../escenas2.js';
import { COSAS, VERBOS, DONDE, PORTADA } from '../ejemplos.js';
import { C } from '../lienzos.js';
import { cineHTML } from '../cine.js';

export const DOMINIOS = [
  { id: 'personas-nomina', foto: 'luces', a: '«Cada quincena alguien revisa la nómina a mano, por si acaso.»', b: 'Personas, talento y nómina', sub: '13 servicios', color: C.azul },
  { id: 'sap-erp', foto: 'arco', a: '«Nos urge pasar a S/4HANA y nadie se atreve a mover lo que hay.»', b: 'SAP ERP, S/4HANA y transformación', sub: '12 servicios', color: C.cian },
  { id: 'fabrica', foto: 'racks', a: '«Ese reporte lo pedimos en marzo.»', b: 'Software a la medida e integración', sub: '12 servicios', color: C.verde },
  { id: 'operacion', foto: 'reloj', a: '«El mismo error, otra vez, el último día del mes.»', b: 'Operación, AMS y fuerza laboral', sub: '11 servicios', color: C.ambar },
  { id: 'nube', foto: 'racks', a: '«¿Cuál de los tres reportes es el bueno?»', b: 'Nube, datos y entornos SAP', sub: '12 servicios', color: C.naranja },
  { id: 'privacidad', foto: 'oficinas', a: '«Vendimos una división y sus datos siguen aquí.»', b: 'Privacidad, seguridad y separación de sistemas', sub: '12 servicios', color: C.rojo },
  { id: 'ia', foto: 'chip', a: '«Tenemos toda la información. La decisión tarda igual.»', b: 'IA aplicada e innovación', sub: '12 servicios', color: C.tinta },
];

// Lo primero que se ve: lo que hacemos, en las franjas del 7. La Software Factory© va primero porque es la principal.
export const ENTRADA = [
  { h: '#/software-factory', a: '«Ese reporte lo pedimos en marzo.»', b: 'Software Factory©', sub: 'La principal: software a la medida con agentes de IA', color: C.azul, foto: 'racks' },
  { h: '#/plataforma', a: '«Tenemos toda la información. La decisión tarda igual.»', b: 'OMEGA©', sub: 'Tus datos, vueltos decisiones', color: C.cian, foto: 'rayo' },
  { h: '#/servicios/sap', a: '«Nuestro SAP ya no aguanta otro parche.»', b: 'SAP ERP y S/4HANA', sub: 'Implementación, migración y soporte', color: C.verde, foto: 'arco' },
  { h: '#/servicios/personas-nomina', a: '«Cada quincena alguien revisa la nómina a mano.»', b: 'Personas, talento y nómina', sub: 'SAP HCM y SuccessFactors', color: C.ambar, foto: 'luces' },
  { h: '#/servicios/sap-integrations', a: '«Un sistema dice sí y el otro dice no.»', b: 'Integraciones SAP', sub: 'Dentro, fuera y en la nube', color: C.naranja, foto: 'puente' },
  { h: '#/servicios/cloud-data', a: '«¿Cuál de los tres reportes es el bueno?»', b: 'Nube y datos', sub: 'AWS, Azure y Google Cloud', color: C.rojo, foto: 'racks' },
  { h: '#/servicios/enterprise-ai', a: '«Queremos IA. No sabemos para qué.»', b: 'IA empresarial', sub: 'Con fuentes y con permisos', color: C.tinta, foto: 'chip' },
];
// Alto de la parte de arriba de la entrada (título); las franjas llenan el resto. Igual que en estilos.css.
export const arribaEntrada = (m) => Math.max(m.movil ? 262 : 250, m.h * .38);
export const entradaHTML = () => `<section class="escena franjas entrada" data-esc="entrada" style="--alto:100" aria-label="Lo que hacemos"><div class="fijo">
  <div class="ent-t"><h1>Entra una frase. Sale una aplicación SAP.</h1><p>Consultoría SAP, software a la medida, datos e inteligencia artificial. En México.</p><p class="ent-g">Toca un servicio, o baja: primero la Software Factory©, después OMEGA©. <a href="#/servicios">Todos los servicios</a></p></div>
  <ul class="fr-l entrada-serv">${ENTRADA.map((d, i) => `<li><a href="${d.h}" data-i="${i}" style="--c:${d.color}"><b>${d.b}</b> <span>${d.sub}</span></a></li>`).join('')}</ul>
</div></section>`;
export const capituloHTML = (n, t, p, id, x = '') => `<section class="opaco capitulo" id="${id}" aria-label="Capítulo ${n}: ${t}"><p class="cap-n">Capítulo ${n}</p><h2>${t}</h2><p class="gr">${p}</p>${x}</section>`;
export const invitaHTML = () => `<section class="opaco puente foto invita" data-f="cruce"><p class="cap-n">Software Factory© 2</p><h2>¿Quieres ver la 2?</h2><p class="gr">Si la 1 te convenció, la 2 te va a sorprender. Más autónoma. En tiempo real. Todavía no sale, pero ya te la enseñamos.</p><p class="botes">${bot('Sí, enséñame la 2', '#/software-factory-2', 'rojo')}</p></section>`;

// La película de la 2, compartida entre inicio y su propia página.
export const peliHTML = (alto = 760, clave = 'dos', fin = bot('Métete en la 2', '#/software-factory-2', 'claro'), tit = 'h2') => `<section class="escena noche peli" data-esc="${clave}" style="--alto:${alto}" aria-label="Software Factory© 2, próximamente"><div class="fijo">
  <p class="peli-t peli-c" data-paso="0,.075">Si la 1 te convenció,<br>la 2 te va a sorprender.</p>
  <p class="peli-t peli-f" data-paso=".1,.19">Suelta <span class="d">el mouse</span><span class="mv">el celular</span>.</p>
  <p class="peli-t peli-f" data-paso=".21,.31">Ella sigue.</p>
  <p class="peli-t peli-f" data-paso=".46,.53">Mientras lees <br class="mv">esto,<br class="d"> hace otra.</p>
  <p class="peli-t peli-f" data-paso=".58,.67">Y otra.</p>
  <p class="peli-t peli-f" data-paso=".71,.8">Más autónoma.<br>En tiempo real.</p>
  <div class="peli-fin" data-paso=".92,1.01"><${tit}>Software <br>Factory<span class="sr"> 2</span></${tit}><p class="prox">Próximamente</p><div class="peli-b">${fin}</div></div>
  <p class="peli-nota" data-paso=".1,1.01">Pantallas ilustrativas. La versión 2 está en construcción.</p>
</div></section>`;

export const decideHTML = (alto = 620) => `<section class="escena decide" data-esc="decide" data-tras="rayo" style="--alto:${alto}" aria-label="Mesa de decisión de OMEGA©"><div class="fijo"><div class="rotulos" aria-hidden="true"></div>
  ${placa([[0, .2, 'Indicadores: esto ya pasó.', 'Tema: rotación de personal en el turno de noche. Horas extra, semana por semana. Diez semanas de datos.'], [.2, .36, 'La causa raíz, con su evidencia.', 'En la semana 7 se fueron tres personas del turno de la noche. Lo naranja son las horas que otros cubrieron.'], [.36, .56, 'Predicciones: esto puede pasar.', 'Tres alternativas, cada una con lo que se espera. Van rayadas porque todavía no ocurren. Solo se enseñan si las respalda un modelo real.'], [.56, .78, 'La mesa de decisión. Hoy decides tú.', '', 'h2', `<div class="caminos">${CAMINOS.map((c, i) => `<button type="button" data-op="${i}" style="--c:${c.c}">${c.n}</button>`).join('')}</div>`], [.78, 1.01, 'Queda vigilada.', '<span class="resultado" aria-live="polite">Pasan las semanas…</span> <span class="umbral">Lo rojo quedó arriba de lo esperado.</span>', 'h2', '<button type="button" class="enl" data-otra>Probar otra alternativa</button>']], 'ancha')}
</div></section>`;
export function decideListo(raiz, S) {
  const el = raiz.querySelector('.decide'); if (!el) return; const e = S.escena('decide'), res = el.querySelector('.resultado'); e.el = el.querySelector('.rotulos'); const pinta = () => el.querySelectorAll('[data-op]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.op === e.op));
  e.alElegir = () => { pinta(); res.textContent = 'Pasan las semanas…'; }; e.alAcabar = (i) => { res.textContent = i < 0 ? 'Pasan las semanas…' : CAMINOS[i].r; };
  const va = (p) => { const r = el.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * p, behavior: S.quieto ? 'auto' : 'smooth' }); };
  el.addEventListener('click', (ev) => { const b = ev.target.closest('[data-op]'); if (!S.m) { const i = b ? +b.dataset.op : ev.target.closest('[data-otra]') ? ((e.op ?? -1) + 1) % 3 : -1; if (i >= 0) { e.op = i; pinta(); res.textContent = CAMINOS[i].r; } return; } if (b) { e.elige(+b.dataset.op, S.m); setTimeout(() => va(.88), 700); } if (ev.target.closest('[data-otra]')) { e.elige((e.op + 1) % 3, S.m); } });
}

const palabra = (g, k, t) => `<button type="button" class="pal" data-g="${g}" data-k="${k}" aria-pressed="false">${t}</button>`;
export default {
  titulo: 'Entra una frase. Sale una aplicación SAP.', color: '#050A14', fotos: ['racks', 'oficinas', 'discos', 'arco', 'reloj', 'chip', 'tierra', 'huracan', 'cruce', 'rayo', 'luces', 'puente', 'chip2'], primeras: [],
  html: () => `${entradaHTML()}
${cineHTML('entrada')}
${capituloHTML(1, 'Software Factory©', 'La principal. Tú dices lo que necesitas, con tus palabras, y nuestros agentes de IA y especialistas lo convierten en una aplicación que funciona dentro de tu SAP. Baja despacio y mírala trabajar.', 'cap-sf')}
<section class="escena" data-esc="hero" style="--alto:460" aria-label="Software Factory© 1"><div class="fijo">${placa([[-1, .03, 'Todo empieza con una frase.', 'Lo que tu área necesita, dicho como lo dices en la oficina. Mírala convertirse en aplicación.'], [.03, .2, 'Se entiende.', '<span id="h-ent"></span>'], [.2, .36, 'Se dibuja.', 'Ves la pantalla antes de que exista. Aquí todavía es fácil cambiarla.'], [.36, .62, 'Se construye dentro de tu SAP.', 'Con tus datos, tus permisos y tus reglas.'], [.62, .77, 'Se prueba.', 'Con casos buenos y con casos malos. Y queda la evidencia.'], [.77, 1.01, 'Ya funciona. Tócala.', '<span id="h-toca"></span><small class="ilus">Datos ilustrativos.</small>']])}</div></section>
<section class="escena arma" data-esc="arma" data-tras="oficinas" style="--alto:190"><div class="fijo"><div class="arma-t" data-paso=".004,2"><h2>Arma la tuya.</h2><div class="oracion" role="group" aria-label="Elige qué necesitas"><p><span>Necesito</span></p><p>${Object.entries(VERBOS).map(([k, t]) => palabra('v', k, t)).join(' ')}</p><p>${Object.entries(COSAS).map(([k, c]) => palabra('c', k, c.txt)).join(' ')}</p><p><span>desde</span> ${Object.entries(DONDE).map(([k, t]) => palabra('d', k, t)).join(' ')}</p></div><p class="arma-n">La pantalla responde: tócala.<small class="ilus">Datos ilustrativos.</small></p></div></div></section>
<section class="opaco filas sf-hoy" aria-label="La Software Factory© hoy"><h2>La Software Factory© ya trabaja.</h2><p class="gr">Convierte lo que tu área necesita en aplicaciones, reportes, formularios e interfaces, dentro de SAP y fuera de SAP.</p><ul><li class="entra"><b>Tú pones el problema.</b><span>Con tus palabras, y a alguien que conozca el proceso. Nosotros ponemos el diseño, la construcción, las pruebas y la puesta en marcha.</span></li><li class="entra"><b>Te quedas con todo.</b><span>La solución funcionando y comprobada, su documentación y quien la cuide después.</span></li></ul><p class="sf-hoy-b">${enl('Cómo trabaja hoy la Software Factory©', '#/software-factory')}</p></section>
${invitaHTML()}
<section class="opaco puente foto capitulo cap-foto" data-f="huracan" id="cap-plataforma" aria-label="Capítulo 2: OMEGA©"><p class="cap-n">Capítulo 2</p><h2><span class="omega-logo" role="img" aria-label="OMEGA©"></span></h2><p class="gr"><b>Los sistemas ya te dicen qué pasó. Falta saber qué hacer con eso.</b> OMEGA© toma tus datos y los vuelve conocimiento por temas, como la rotación de personal. En cada tema separa los indicadores, lo que ya pasó, de las predicciones, lo que puede pasar. Con eso arma una mesa de decisión y vigila cada decisión hasta ver si funcionó.</p></section>
${decideHTML(420)}
<section class="opaco puente dec-sig"><p class="gr">Así trabaja con nómina, inventario, cobranza o mantenimiento: la misma disciplina, tus datos.</p><p>${bot('Conoce OMEGA©', '#/plataforma')}</p></section>
<section class="opaco escalera"><h2>Así se empieza.</h2><ol><li><b>Encontrar dónde duele</b><span>Una revisión breve para ubicar el problema que cuesta tiempo, dinero o control.</span></li><li><b>Conectar lo necesario</b><span>Solo las fuentes y los procesos de ese caso. Nada más.</span></li><li><b>Construir</b><span>Una automatización, una integración, un reporte o una aplicación, sin detener la operación.</span></li><li><b>Medir y seguir</b><span>Se revisan los indicadores acordados y se decide qué sigue.</span></li></ol></section>
<section class="escena tufrase" data-esc="tu" style="--alto:130"><div class="fijo"><form class="placa tu-f" id="tu"><i class="marca" aria-hidden="true"></i><div><h2><label for="tu-t">¿Y tu frase?</label></h2><div class="tu-c"><input id="tu-t" maxlength="140" autocomplete="off" placeholder="Necesito…">${botB('Llevarla a contacto', 'tu-b', 'rojo', 'submit')}</div></div></form></div></section>`,
  esc: {
    entrada: () => new Bandas({ filas: ENTRADA, nombres: true, fotos: [], arriba: arribaEntrada }),
    hero: () => { const v = new Vuelta({}); v.primera = false; return v; }, arma: () => { const a = new Arma(); a.e = COSAS.vacaciones.autorizar; return a; }, decide: () => new Decide(),
    tu: () => new TuFrase({ guia: 'Escríbela. Aquí se ve.', foto: 'tierra' }),
  },
  listo(raiz, S) {
    const $ = (s) => raiz.querySelector(s), hero = S.escena('hero'), arma = S.escena('arma'), fr = S.escena('entrada'), tu = S.escena('tu'); let k = -1;
    hero.dom = { fase: (f, n) => { if (n !== k) { k = n; $('#h-ent').textContent = PORTADA[n].ent; $('#h-toca').textContent = PORTADA[n].toca; } } };
    // arma la tuya
    const sel = { v: 'autorizar', c: 'vacaciones', d: 'celular' }; let mano = false; const pinta = () => raiz.querySelectorAll('.pal').forEach((b) => b.setAttribute('aria-pressed', sel[b.dataset.g] === b.dataset.k)); const pon = (g, v) => { if (sel[g] === v) return; sel[g] = v; pinta(); arma.cambia(S.m, COSAS[sel.c][sel.v], sel.d); }; pinta();
    $('.oracion').addEventListener('click', (e) => { const b = e.target.closest('.pal'); if (b) { mano = true; pon(b.dataset.g, b.dataset.k); } }); arma.alUsar = () => { mano = true; };
    const ruta = [['v', 'consultar'], ['c', 'material'], ['d', 'compu'], ['v', 'registrar'], ['c', 'gastos'], ['d', 'celular'], ['v', 'autorizar'], ['c', 'pedidos'], ['d', 'compu'], ['c', 'vacaciones'], ['d', 'celular']]; let j = 0; const iv = setInterval(() => { if (!mano && arma.en && S.m && S.m.esc === arma && !S.quieto) pon(...ruta[j++ % ruta.length]); }, 2900);
    decideListo(raiz, S); franjasListo(raiz, fr);
    $('#tu-t').addEventListener('input', (e) => S.m && tu.escribe(S.m, e.target.value)); $('#tu').addEventListener('submit', (e) => { e.preventDefault(); S.frase = $('#tu-t').value.trim(); location.hash = '#/contacto'; });
    return () => { clearInterval(iv); };
  },
};
export function franjasListo(raiz, fr) { raiz.querySelectorAll('.fr-l a').forEach((a) => { const on = () => { fr.sobre = +a.dataset.i; }, off = () => { if (fr.sobre === +a.dataset.i) fr.sobre = -1; }; a.addEventListener('mouseenter', on); a.addEventListener('focus', on); a.addEventListener('mouseleave', off); a.addEventListener('blur', off); }); }
