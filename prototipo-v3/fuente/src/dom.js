// Piezas de HTML que se repiten.
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
export const flecha = '<svg class="fle" viewBox="0 0 34 20" aria-hidden="true"><path d="M0 8.4h24.6L18 1.8 19.8 0 30 10 19.8 20 18 18.2l6.6-6.6H0z" fill="currentColor"/></svg>';
// Botón con dos caras, como las piezas del muro.
export const bot = (t, href, cl = '') => `<a class="bot ${cl}" href="${href}"><span class="bot-c"><span class="bot-a">${t}</span><span class="bot-b" aria-hidden="true">${t}</span></span></a>`;
export const botB = (t, id, cl = '', tipo = 'button') => `<button class="bot ${cl}" type="${tipo}" id="${id}"><span class="bot-c"><span class="bot-a">${t}</span><span class="bot-b" aria-hidden="true">${t}</span></span></button>`;
export const enl = (t, href) => `<a class="enl" href="${href}">${t}</a>`;
// Placa con pasos: cada paso vive en un tramo del recorrido.
export const placa = (pasos, cl = '') => `<div class="placa ${cl}"><i class="marca" aria-hidden="true"></i><div class="pasos">${pasos.map(([de, a, h, p = '', t = 'h2', x = '']) => `<div class="paso" data-paso="${de},${a}"><${t}>${h}</${t}>${p ? `<p>${p}</p>` : ''}${x}</div>`).join('')}</div></div>`;
export const CORREO = 'ventas@7businesssolutions.com', CORREOF = 'finance.operations@7businesssolutions.com', TEL = '+52 55 2610 7403', TELH = 'tel:+525526107403';
