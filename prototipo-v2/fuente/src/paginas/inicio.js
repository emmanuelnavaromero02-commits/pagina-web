import { bot, botB, enl, placa, flecha } from '../dom.js';
import { Vuelta, Arma, TuFrase } from '../escenas.js';
import { Bandas, Decide, CAMINOS } from '../escenas2.js';
import { Ciudad } from '../ciudad.js';
import { Brazos, Pelicula } from '../brazos.js';
import { COSAS, VERBOS, DONDE, PORTADA } from '../ejemplos.js';
import { C } from '../lienzos.js';

export const DOMINIOS = [
  { id: 'personas-nomina', foto: 'telar', a: '«Cada quincena alguien revisa la nómina a mano, por si acaso.»', b: 'Personas, talento y nómina', sub: '13 servicios', color: C.azul },
  { id: 'sap-erp', foto: 'turbina', a: '«Nos urge pasar a S/4HANA y nadie se atreve a mover lo que hay.»', b: 'SAP ERP, S/4HANA y transformación', sub: '12 servicios', color: C.cian },
  { id: 'fabrica', foto: 'acero', a: '«Ese reporte lo pedimos en marzo.»', b: 'Fábrica de software e integración', sub: '12 servicios', color: C.verde },
  { id: 'operacion', foto: 'reloj', a: '«El mismo error, otra vez, el último día del mes.»', b: 'Operación, AMS y fuerza laboral', sub: '11 servicios', color: C.ambar },
  { id: 'nube', foto: 'racks', a: '«¿Cuál de los tres reportes es el bueno?»', b: 'Nube, datos y entornos SAP', sub: '12 servicios', color: C.naranja },
  { id: 'privacidad', foto: 'oficinas', a: '«Vendimos una división y sus datos siguen aquí.»', b: 'Privacidad, seguridad y separación de sistemas', sub: '12 servicios', color: C.rojo },
  { id: 'ia', foto: 'chip', a: '«Tenemos toda la información. La decisión tarda igual.»', b: 'IA aplicada e innovación', sub: '12 servicios', color: C.tinta },
];

// La película de la 2, compartida entre inicio y su propia página.
export const peliHTML = (alto = 760, clave = 'dos') => `<section class="escena noche peli" data-esc="${clave}" style="--alto:${alto}" aria-label="Software Factory 2, próximamente"><div class="fijo">
  <p class="peli-t peli-c" data-paso="0,.075">Si la 1 te gustó,<br>la 2 te va a asustar.</p>
  <p class="peli-t peli-f" data-paso=".1,.19">Suelta <span class="d">el mouse</span><span class="mv">el celular</span>.</p>
  <p class="peli-t peli-f" data-paso=".21,.31">Ella sigue.</p>
  <p class="peli-t peli-f" data-paso=".46,.53">Mientras lees <br class="mv">esto,<br class="d"> hace otra.</p>
  <p class="peli-t peli-f" data-paso=".58,.67">Y otra.</p>
  <p class="peli-t peli-f" data-paso=".71,.8">Más autónoma.<br>En tiempo real.</p>
  <div class="peli-fin" data-paso=".92,1.01"><h2>Software<br>Factory</h2><p class="prox">Próximamente</p><div class="peli-b">${bot('Métete en la 2', '#/software-factory-2', 'claro')}</div></div>
  <p class="peli-nota" data-paso=".1,1.01">Animación con pantallas de ejemplo. La versión 2 está en construcción.</p>
</div></section>`;

export const decideHTML = (alto = 620) => `<section class="escena decide" data-esc="decide" data-tras="rayo" style="--alto:${alto}" aria-label="Demostración de Inteligencia de Decisión"><div class="fijo"><div class="rotulos" aria-hidden="true"></div>
  ${placa([[0, .2, 'Esto ya pasó.', 'Horas extra en una planta, semana por semana. Diez semanas de datos.'], [.2, .36, 'Y esta es la causa.', 'En la semana 7 se fueron tres personas del turno de la noche. Lo naranja son las horas que otros cubrieron.'], [.36, .56, 'Esto puede pasar.', 'Tres salidas, cada una con lo que se espera. Van rayadas porque todavía no ocurren.'], [.56, .78, 'Decide una persona. Hoy, tú.', '', 'h2', `<div class="caminos">${CAMINOS.map((c, i) => `<button type="button" data-op="${i}" style="--c:${c.c}">${c.n}</button>`).join('')}</div>`], [.78, 1.01, '¿Funcionó?', '<span class="resultado" aria-live="polite">Pasan las semanas…</span>', 'h2', '<button type="button" class="enl" data-otra>Probar otra salida</button>']], 'ancha')}
</div></section>`;
export function decideListo(raiz, S) {
  const el = raiz.querySelector('.decide'); if (!el) return; const e = S.escena('decide'), res = el.querySelector('.resultado'); e.el = el.querySelector('.rotulos'); const pinta = () => el.querySelectorAll('[data-op]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.op === e.op));
  e.alElegir = () => { pinta(); res.textContent = 'Pasan las semanas…'; }; e.alAcabar = (i) => { res.textContent = i < 0 ? 'Pasan las semanas…' : CAMINOS[i].r; };
  const va = (p) => { const r = el.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * p, behavior: S.quieto ? 'auto' : 'smooth' }); };
  el.addEventListener('click', (ev) => { const b = ev.target.closest('[data-op]'); if (!S.m) { const i = b ? +b.dataset.op : ev.target.closest('[data-otra]') ? ((e.op ?? -1) + 1) % 3 : -1; if (i >= 0) { e.op = i; pinta(); res.textContent = CAMINOS[i].r; } return; } if (b) { e.elige(+b.dataset.op, S.m); setTimeout(() => va(.88), 700); } if (ev.target.closest('[data-otra]')) { e.elige((e.op + 1) % 3, S.m); } });
}

const palabra = (g, k, t) => `<button type="button" class="pal" data-g="${g}" data-k="${k}" aria-pressed="false">${t}</button>`;
export default {
  titulo: 'Entra una frase. Sale una aplicación SAP.', color: '#050A14', fotos: ['acero', 'oficinas', 'discos', 'telar', 'turbina', 'reloj', 'racks', 'chip', 'tierra'],
  html: () => `
<section class="escena" data-esc="hero" style="--alto:680"><div class="fijo">${placa([[-1, .03, 'Entra una frase.<br>Sale una aplicación SAP.', 'Consultoría SAP, software a la medida, datos e inteligencia artificial. En México.', 'h1'], [.03, .2, 'Se entiende.', '<span id="h-ent"></span>'], [.2, .36, 'Se dibuja.', 'Ves la pantalla antes de que exista. Aquí todavía es fácil cambiarla.'], [.36, .62, 'Se construye dentro de tu SAP.', 'Con tus datos, tus permisos y tus reglas.'], [.62, .77, 'Se prueba.', 'Con casos buenos y con casos malos. Y queda la evidencia.'], [.77, 1.01, 'Ya funciona. Tócala.', '<span id="h-toca"></span>']])}</div></section>
<section class="escena arma" data-esc="arma" data-tras="oficinas" style="--alto:190"><div class="fijo"><div class="arma-t" data-paso=".004,2"><h2>Arma la tuya.</h2><div class="oracion" role="group" aria-label="Elige qué necesitas"><p><span>Necesito</span></p><p>${Object.entries(VERBOS).map(([k, t]) => palabra('v', k, t)).join(' ')}</p><p>${Object.entries(COSAS).map(([k, c]) => palabra('c', k, c.txt)).join(' ')}</p><p><span>desde</span> ${Object.entries(DONDE).map(([k, t]) => palabra('d', k, t)).join(' ')}</p></div><p class="arma-n">La pantalla responde: tócala. Los datos son de ejemplo.</p></div></div></section>
<section class="escena" data-esc="la1" style="--alto:340" aria-label="La Software Factory hoy"><div class="fijo">${placa([[.004, .36, 'La Software Factory ya trabaja.', 'Convierte lo que tu área necesita en aplicaciones, reportes, formularios e interfaces, dentro de SAP y fuera de SAP.'], [.36, .68, 'Tú pones el problema.', 'Con tus palabras, y a alguien que conozca el proceso. Nosotros ponemos el diseño, la construcción, las pruebas y la puesta en marcha.'], [.68, 1.01, 'Te quedas con todo.', 'La solución funcionando, su documentación, la evidencia de sus pruebas y quien la cuide después.', 'h2', `<p>${enl('Cómo trabaja hoy la Software Factory', '#/servicios/software-factory')}</p>`]])}</div></section>
${peliHTML(900)}
<section class="opaco puente foto" data-f="huracan"><h2>Los sistemas ya te dicen qué pasó. Falta saber qué hacer con eso.</h2><p class="gr">Para eso está Inteligencia de Decisión. Separa lo que ya ocurrió de lo que puede ocurrir, enseña la causa y las salidas, deja que una persona decida y le da seguimiento hasta ver si funcionó.</p></section>
${decideHTML(620)}
<section class="opaco puente dec-sig"><p class="gr">Así trabaja con nómina, inventario, cobranza o mantenimiento: la misma disciplina, tus datos.</p><p>${bot('Conoce Inteligencia de Decisión', '#/decision-7')}</p></section>
<section class="escena franjas" data-esc="franjas" style="--alto:330" aria-label="Lo que hacemos"><div class="fijo"><h2 class="fr-t"><span data-paso=".004,.45">Así se oye el problema.</span><span data-paso=".45,1.01">Así se llama el servicio.</span></h2><ul class="fr-l">${DOMINIOS.map((d, i) => `<li><a href="#/servicios/${d.id}" data-i="${i}" style="--c:${d.color}"><span>${d.a}</span> <b>${d.b}</b></a></li>`).join('')}</ul></div></section>
<section class="opaco escalera"><h2>Así se empieza.</h2><ol><li><b>Encontrar dónde duele</b><span>Una revisión breve para ubicar el problema que cuesta tiempo, dinero o control.</span></li><li><b>Conectar lo necesario</b><span>Solo las fuentes y los procesos de ese caso. Nada más.</span></li><li><b>Construir</b><span>Una automatización, una integración, un reporte o una aplicación, sin detener la operación.</span></li><li><b>Medir y seguir</b><span>Se revisan los indicadores acordados y se decide qué sigue.</span></li></ol></section>
<section class="escena tufrase" data-esc="tu" style="--alto:130"><div class="fijo"><form class="placa tu-f" id="tu"><i class="marca" aria-hidden="true"></i><div><h2><label for="tu-t">¿Y tu frase?</label></h2><div class="tu-c"><input id="tu-t" maxlength="140" autocomplete="off" placeholder="Necesito…">${botB('Llevarla a contacto', 'tu-b', 'rojo', 'submit')}</div></div></form></div></section>`,
  esc: {
    hero: () => new Vuelta({}), arma: () => { const a = new Arma(); a.e = COSAS.vacaciones.autorizar; return a; }, la1: () => new Brazos(), dos: () => new Pelicula(new Ciudad()), decide: () => new Decide(),
    franjas: () => new Bandas({ filas: DOMINIOS, arriba: (m) => m.movil ? 148 : Math.max(168, m.h * .2) }), tu: () => new TuFrase({ guia: 'Escríbela. Aquí se ve.', foto: 'tierra' }),
  },
  listo(raiz, S) {
    const $ = (s) => raiz.querySelector(s), hero = S.escena('hero'), arma = S.escena('arma'), fr = S.escena('franjas'), tu = S.escena('tu'); let k = -1;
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
