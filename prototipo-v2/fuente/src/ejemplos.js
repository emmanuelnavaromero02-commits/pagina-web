// Datos inventados para las demostraciones.
const eq = (n, a, d, otros) => [[n, a, d], ...otros];
export const VACACIONES = {
  tipo: 'aprobar', app: 'Vacaciones', rubro: 'por autorizar', accion: 'Autorizar', hecho: 'Autorizadas. Ya le llegó el aviso.', nohecho: 'Rechazadas. Ya le llegó el aviso.', visual: 'calendario',
  filas: [
    { n: 'Mariana Ortega', s: 'Almacén, segundo turno', a: '12 al 16 de enero', v: '5 días', d: [['Tiene', '8 días'], ['Pide', '5 días'], ['Le quedan', '3 días']], equipo: eq('Mariana', 0, 5, [['Julio', 7, 4], ['Teresa', -1, 0], ['Iván', 10, 2], ['Paola', -1, 0]]) },
    { n: 'Julio Cárdenas', s: 'Almacén, segundo turno', a: '19 al 22 de enero', v: '4 días', d: [['Tiene', '12 días'], ['Pide', '4 días'], ['Le quedan', '8 días']], equipo: eq('Julio', 7, 4, [['Mariana', 0, 5], ['Teresa', -1, 0], ['Iván', 10, 2], ['Paola', -1, 0]]) },
    { n: 'Teresa Luna', s: 'Embarques, primer turno', a: '23 de enero', v: '1 día', d: [['Tiene', '2 días'], ['Pide', '1 día'], ['Le queda', '1 día']], equipo: eq('Teresa', 11, 1, [['Mariana', 0, 5], ['Julio', 7, 4], ['Iván', 10, 2], ['Paola', -1, 0]]) },
    { n: 'Iván Robles', s: 'Calidad, primer turno', a: '22 y 23 de enero', v: '2 días', d: [['Tiene', '6 días'], ['Pide', '2 días'], ['Le quedan', '4 días']], equipo: eq('Iván', 10, 2, [['Mariana', 0, 5], ['Julio', 7, 4], ['Teresa', 11, 1], ['Paola', -1, 0]]) },
    { n: 'Paola Serrano', s: 'Compras', a: '26 al 30 de enero', v: '5 días', d: [['Tiene', '9 días'], ['Pide', '5 días'], ['Le quedan', '4 días']], equipo: eq('Paola', 3, 5, [['Mariana', 0, 5], ['Julio', 7, 4], ['Teresa', 11, 1], ['Iván', 10, 2]]) },
    { n: 'Héctor Nieto', s: 'Mantenimiento', a: '2 al 4 de febrero', v: '3 días', d: [['Tiene', '3 días'], ['Pide', '3 días'], ['Le quedan', '0 días']], equipo: eq('Héctor', 5, 3, [['Mariana', 0, 5], ['Julio', 7, 4], ['Teresa', 11, 1], ['Iván', 10, 2]]) },
  ],
};
export const PEDIDOS = {
  tipo: 'aprobar', app: 'Pedidos de compra', rubro: 'por liberar', accion: 'Liberar pedido', rechazo: 'Devolver', hecho: 'Liberado. Compras ya lo tiene.', nohecho: 'Devuelto a compras con tu nota.', visual: 'partidas', menu: ['Por liberar', 'Liberados', 'Proveedores'],
  filas: [
    { n: 'Aceros del Bajío', s: 'Pedido 45-1180, planta Toluca', a: 'Llega el 14 de enero', v: '$184,200', d: [['Total', '$184,200'], ['Presupuesto libre', '$310,000'], ['Contrato', 'Vigente']], partidas: [['Lámina calibre 14', '40 hojas', '$96,000'], ['Perfil tubular 2"', '120 tramos', '$61,200'], ['Solera 1/4"', '60 tramos', '$27,000']] },
    { n: 'Empaques Lerma', s: 'Pedido 45-1184, embarques', a: 'Llega el 9 de enero', v: '$22,750', d: [['Total', '$22,750'], ['Presupuesto libre', '$48,000'], ['Contrato', 'Vigente']], partidas: [['Caja corrugada 40×30', '2,500 pzas', '$16,250'], ['Cinta impresa', '130 rollos', '$6,500']] },
    { n: 'Rodamientos Vega', s: 'Pedido 45-1191, mantenimiento', a: 'Urgente, para mañana', v: '$9,480', d: [['Total', '$9,480'], ['Presupuesto libre', '$12,900'], ['Contrato', 'Sin contrato']], partidas: [['Rodamiento 6205', '24 pzas', '$5,280'], ['Grasa industrial', '6 cubetas', '$4,200']] },
    { n: 'Químicos del Valle', s: 'Pedido 45-1196, producción', a: 'Llega el 20 de enero', v: '$76,000', d: [['Total', '$76,000'], ['Presupuesto libre', '$81,500'], ['Contrato', 'Vigente']], partidas: [['Desengrasante', '20 tambos', '$52,000'], ['Sellador', '12 tambos', '$24,000']] },
    { n: 'Uniformes Norte', s: 'Pedido 45-1203, personal', a: 'Llega el 30 de enero', v: '$41,300', d: [['Total', '$41,300'], ['Presupuesto libre', '$60,000'], ['Contrato', 'Vigente']], partidas: [['Camisola', '140 pzas', '$25,900'], ['Pantalón', '140 pzas', '$15,400']] },
  ],
};
export const BANCO = {
  tipo: 'conciliar', app: 'Conciliación', menu: ['Hoy', 'Partidas abiertas', 'Reglas'], titulo: 'Banco contra contabilidad, 5 de enero', izq: 'Banco', der: 'SAP', causa: 'La comisión del 5 de enero no está registrada. Ya está lista la póliza por $348.', accion: 'Registrar y cerrar', hecho: 'Cuadrado. Diferencia: $0',
  pares: [['Depósito 8841', '$52,400', '$52,400'], ['Transferencia 3310', '$18,960', '$18,960'], ['Comisión bancaria', '$348', '$0', 1], ['Depósito 8846', '$7,215', '$7,215'], ['Pago proveedor 119', '$91,000', '$91,000'], ['Depósito 8850', '$33,480', '$33,480']],
};
const GASTOS = {
  tipo: 'aprobar', app: 'Gastos de viaje', rubro: 'por revisar', accion: 'Pagar', rechazo: 'Preguntar', hecho: 'Se paga en la siguiente dispersión.', nohecho: 'Le preguntamos por ese gasto.', visual: 'barras', menu: ['Por revisar', 'Pagados', 'Política'],
  filas: [
    { n: 'Raúl Espejel', s: 'Ventas, viaje a Monterrey', a: '3 noches, 11 comprobantes', v: '$14,380', foco: 2, barras: [['Hotel', 7200, '$7,200'], ['Vuelo', 4150, '$4,150'], ['Comidas', 2430, '$2,430'], ['Taxis', 600, '$600']], d: [['Total', '$14,380'], ['Fuera de política', '$530'], ['Facturas', '11 de 11']] },
    { n: 'Lucía Ferrer', s: 'Auditoría, viaje a Mérida', a: '2 noches, 7 comprobantes', v: '$9,120', foco: -1, barras: [['Hotel', 4100, '$4,100'], ['Vuelo', 3900, '$3,900'], ['Comidas', 880, '$880'], ['Taxis', 240, '$240']], d: [['Total', '$9,120'], ['Fuera de política', '$0'], ['Facturas', '7 de 7']] },
    { n: 'Óscar Plata', s: 'Servicio, ruta Querétaro', a: '1 día, 4 comprobantes', v: '$1,965', foco: 1, barras: [['Gasolina', 980, '$980'], ['Casetas', 720, '$720'], ['Comida', 265, '$265']], d: [['Total', '$1,965'], ['Fuera de política', '$0'], ['Facturas', '3 de 4']] },
    { n: 'Nadia Bernal', s: 'Compras, feria en Guadalajara', a: '2 noches, 9 comprobantes', v: '$11,040', foco: -1, barras: [['Hotel', 5600, '$5,600'], ['Autobús', 1900, '$1,900'], ['Comidas', 2100, '$2,100'], ['Entrada', 1440, '$1,440']], d: [['Total', '$11,040'], ['Fuera de política', '$0'], ['Facturas', '9 de 9']] },
  ],
};
const SALIDAS = {
  tipo: 'aprobar', app: 'Salidas de almacén', rubro: 'por autorizar', accion: 'Autorizar salida', rechazo: 'Detener', hecho: 'Autorizada. El almacén ya puede surtir.', nohecho: 'Detenida. Se avisó al almacén.', visual: 'barras', menu: ['Por autorizar', 'Surtidas', 'Existencias'],
  filas: [
    { n: 'Aceite hidráulico', s: 'Lo pide Mantenimiento, línea 3', a: '6 cubetas para hoy', v: '6', foco: 0, barras: [['Hay', 8, '8'], ['Pide', 6, '6'], ['Mínimo', 4, '4']], d: [['Quedarían', '2'], ['Mínimo', '4'], ['Próxima entrega', '3 días']] },
    { n: 'Guante de nitrilo', s: 'Lo pide Producción, turno 2', a: '10 cajas para hoy', v: '10', foco: -1, barras: [['Hay', 64, '64'], ['Pide', 10, '10'], ['Mínimo', 20, '20']], d: [['Quedarían', '54'], ['Mínimo', '20'], ['Próxima entrega', '12 días']] },
    { n: 'Banda 1200 mm', s: 'La pide Mantenimiento, línea 1', a: '1 pieza, paro programado', v: '1', foco: -1, barras: [['Hay', 2, '2'], ['Pide', 1, '1'], ['Mínimo', 1, '1']], d: [['Quedaría', '1'], ['Mínimo', '1'], ['Próxima entrega', '9 días']] },
  ],
};
const tab = (o) => ({ tipo: 'tablero', menu: ['Hoy', 'Por área', 'Detalle'], ...o });
const cap = (o) => ({ tipo: 'captura', menu: ['Nuevo', 'De hoy', 'Pendientes'], ...o });

// Verbo × cosa: cada combinación arma una aplicación distinta.
export const COSAS = {
  vacaciones: { txt: 'vacaciones', autorizar: VACACIONES,
    registrar: cap({ app: 'Vacaciones', titulo: 'Pedir vacaciones', codigo: 'SOLICITUD 0412', campos: [['Desde', 'Lunes 12 de enero'], ['Autoriza', 'Laura Méndez'], ['Te quedan', '8 días']], unidad: 'días', valor: 5, accion: 'Enviar', hecho: 'Enviada. Laura ya la tiene.', nota: 'Nadie más de tu turno pidió esa semana.' }),
    consultar: tab({ app: 'Vacaciones', titulo: 'Quién falta esta quincena', cifras: [['Fuera hoy', '7'], ['Pendientes de autorizar', '6', 'rojo'], ['Turnos sin cubrir', '1', 'rojo']], barras: [['L 12', 6], ['M 13', 7], ['M 14', 7], ['J 15', 9], ['V 16', 12], ['L 19', 8], ['M 20', 8], ['M 21', 5], ['J 22', 10], ['V 23', 11]], foco: 4, columnas: ['Área', 'Personas', 'Fuera', 'Cobertura'], renglones: [['Almacén', '24', '4', '83%'], ['Embarques', '11', '1', '91%'], ['Calidad', '8', '2', '75%', 'rojo'], ['Compras', '6', '0', '100%']] }) },
  pedidos: { txt: 'pedidos de compra', autorizar: PEDIDOS,
    registrar: cap({ app: 'Pedidos', titulo: 'Pedir material', codigo: 'MAT 100-4471', campos: [['Material', 'Caja corrugada 40×30'], ['Proveedor', 'Empaques Lerma'], ['Precio', '$6.50 por pieza']], unidad: 'cientos de piezas', valor: 25, accion: 'Crear pedido', hecho: 'Pedido creado. Va a liberación.', nota: 'Con esta cantidad alcanza para 18 días.' }),
    consultar: tab({ app: 'Pedidos', titulo: 'Pedidos que no han llegado', cifras: [['Abiertos', '38'], ['Atrasados', '5', 'rojo'], ['Llegan hoy', '4']], barras: [['Sem 1', 12], ['Sem 2', 9], ['Sem 3', 14], ['Sem 4', 11], ['Sem 5', 8], ['Sem 6', 17], ['Sem 7', 10]], foco: 5, columnas: ['Proveedor', 'Pedido', 'Prometido', 'Atraso'], renglones: [['Aceros del Bajío', '45-1162', '28 dic', '8 días', 'rojo'], ['Rodamientos Vega', '45-1170', '2 ene', '3 días', 'rojo'], ['Empaques Lerma', '45-1184', '9 ene', 'A tiempo', 'verde'], ['Químicos del Valle', '45-1196', '20 ene', 'A tiempo', 'verde']] }) },
  gastos: { txt: 'gastos de viaje', autorizar: GASTOS,
    registrar: cap({ app: 'Gastos', titulo: 'Subir un gasto', codigo: 'FACTURA A-9921', campos: [['Comercio', 'Hotel Centro, Monterrey'], ['Importe', '$2,400 por noche'], ['Viaje', 'Visita a clientes']], unidad: 'noches', valor: 3, accion: 'Agregar al viaje', hecho: 'Agregado. Total del viaje: $14,380', nota: 'La factura ya está validada.' }),
    consultar: tab({ app: 'Gastos', titulo: 'En qué se va el dinero de viajes', cifras: [['Este mes', '$212,400'], ['Contra presupuesto', '94%'], ['Por comprobar', '$18,700', 'rojo']], barras: [['Ventas', 96, null, '$96k'], ['Servicio', 54, null, '$54k'], ['Auditoría', 31, null, '$31k'], ['Compras', 20, null, '$20k'], ['Dirección', 11, null, '$11k']], foco: 0, columnas: ['Persona', 'Viaje', 'Total', 'Estado'], renglones: [['Raúl Espejel', 'Monterrey', '$14,380', 'Por revisar', 'rojo'], ['Lucía Ferrer', 'Mérida', '$9,120', 'Pagado', 'verde'], ['Nadia Bernal', 'Guadalajara', '$11,040', 'Pagado', 'verde']] }) },
  material: { txt: 'material del almacén', autorizar: SALIDAS,
    registrar: cap({ app: 'Almacén', titulo: 'Contar lo que hay', codigo: '750 1031 4471', campos: [['Material', 'Aceite hidráulico'], ['Ubicación', 'Pasillo 4, nivel 2'], ['Sistema dice', '9 cubetas']], unidad: 'cubetas que ves', valor: 8, accion: 'Guardar conteo', hecho: 'Guardado. Falta 1 cubeta.', nota: 'Hay una salida de ayer sin registrar por 1 cubeta.' }),
    consultar: tab({ app: 'Almacén', titulo: 'Lo que se va a acabar primero', cifras: [['Materiales', '1,284'], ['Bajo mínimo', '9', 'rojo'], ['Sin moverse en un año', '112']], barras: [['Aceite', 2, 'rojo'], ['Banda', 4, 'rojo'], ['Grasa', 6], ['Filtro', 9], ['Guante', 12], ['Cinta', 15], ['Caja', 18]], foco: 0, columnas: ['Material', 'Hay', 'Mínimo', 'Alcanza para'], renglones: [['Aceite hidráulico', '2', '4', '2 días', 'rojo'], ['Banda 1200 mm', '1', '1', '4 días', 'rojo'], ['Grasa industrial', '6', '5', '6 días'], ['Filtro de línea', '22', '12', '9 días']] }) },
};
export const VERBOS = { autorizar: 'autorizar', registrar: 'registrar', consultar: 'consultar' };
export const DONDE = { celular: 'el celular', compu: 'la computadora' };

export const PORTADA = [
  { frase: '«Necesito autorizar vacaciones desde el celular.»', claves: ['autorizar', 'vacaciones', 'celular'], app: VACACIONES, foto: 'acero', ent: 'Quién pide, quién autoriza y qué pasa cuando ya no quedan días.', toca: 'Es un ejemplo con datos inventados. Autoriza unas vacaciones.' },
  { frase: '«El banco y SAP no cuadran y nadie sabe por qué.»', claves: ['banco', 'sap', 'cuadran'], app: BANCO, foto: 'oficinas', ent: 'Qué movimientos se comparan, con qué regla y quién cierra la diferencia.', toca: 'Es un ejemplo con datos inventados. Cierra la diferencia.' },
  { frase: '«Quiero saber qué se va a acabar en el almacén.»', claves: ['saber', 'acabar', 'almacén'], app: COSAS.material.consultar, foto: 'discos', ent: 'Qué hay, cuánto se gasta al día y cuánto tarda en llegar más.', toca: 'Es un ejemplo con datos inventados. Toca cualquier barra.' },
];
