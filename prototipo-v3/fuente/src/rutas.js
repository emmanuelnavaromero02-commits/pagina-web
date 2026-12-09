// Todas las páginas del prototipo. El control está en CONTROL.md.
import inicio from './paginas/inicio.js';
import { rutasFichas } from './paginas/ficha.js';
import { rutasServicios } from './paginas/servicios.js';
import { rutasDecision } from './paginas/decision.js';
import { rutasEmpresa, nada } from './paginas/empresa.js';
const R = { '/': inicio, ...rutasServicios(), ...rutasFichas(), ...rutasDecision(), ...rutasEmpresa() };
export const busca = (r) => R[r] || nada;
export const todas = () => Object.keys(R);
