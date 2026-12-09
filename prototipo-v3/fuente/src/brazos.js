// Brazos de precisión, blanco perla con acento rojo, que arman pantallas. Geometría propia, articulada con cinemática inversa.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { fij, suave, entre, mez, azar, rgb } from './muro.js';
import { lienzo } from './lienzos.js';
import { pintarPantalla } from './pantallas.js';
import { VACACIONES, PEDIDOS, COSAS } from './ejemplos.js';
import { cubre } from './fotos.js';
import { espejo, entorno } from './espejo.js';

const PI = Math.PI, V3 = THREE.Vector3, A1 = .16, HO = .82, L1 = 1.2, L2 = 1.1, LT = .34;
export const ROJO = [.72, .012, .02], BLANCO = [.8, .81, .835], OSC = [.018, .021, .028], MET = [.55, .57, .6], GOM = [.006, .006, .008];
// ---------- piezas del brazo ----------
export const M = { pin: [0, .34, 1], osc: [.2, .5, 0], met: [1, .26, 0], gom: [0, .8, 0] };
export function pz(g, c, mr, o = {}) {
  g = g.index ? g.toNonIndexed() : g; const x = new THREE.Matrix4().compose(new V3(o.x || 0, o.y || 0, o.z || 0), new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx || 0, o.ry || 0, o.rz || 0)), new V3(1, 1, 1)); g.applyMatrix4(x); const n = g.attributes.position.count, col = new Float32Array(n * 3), q = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { col.set(c, i * 3); q.set([mr[0], mr[1], mr[2], o.em || 0], i * 4); } for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aMR', new THREE.BufferAttribute(q, 4)); return g;
}
export const une = (L) => mergeGeometries(L, false);
function geos(fino) {
  const N = fino ? 28 : 18, n = fino ? 14 : 10, cil = (r1, r2, h, s = N) => new THREE.CylinderGeometry(r1, r2, h, s), caja = (a, b, c, r = .03) => new RoundedBoxGeometry(a, b, c, fino ? 2 : 1, r), torno = (P) => new THREE.LatheGeometry(P.map((p) => new THREE.Vector2(p[0], p[1])), N);
  const perfil = (P, dz, b = .035) => { const s = new THREE.Shape(); P.forEach((p, i) => { if (!i) s.moveTo(p[0], p[1]); else if (p.length === 2) s.lineTo(p[0], p[1]); else s.quadraticCurveTo(p[0], p[1], p[2], p[3]); }); const g = new THREE.ExtrudeGeometry(s, { depth: dz - b * 2, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: fino ? 4 : 2, curveSegments: n }); g.translate(0, 0, -(dz - b * 2) / 2); return g; };
  const tornillos = (R, y, k, r = .018) => Array.from({ length: k }, (_, i) => pz(cil(r, r, .03, 6), MET, M.met, { x: Math.cos(i / k * 2 * PI) * R, y, z: Math.sin(i / k * 2 * PI) * R })), tubo = (P, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map((p) => new V3(...p))), fino ? 36 : 14, r, fino ? 10 : 5);
  return {
    base: une([pz(caja(.92, .07, .92, .02), OSC, M.osc, { y: .035 }), pz(torno([[0, .07], [.4, .07], [.4, .13], [.33, .19], [.33, .3], [.29, .34], [0, .34]]), OSC, M.osc), ...tornillos(.365, .14, fino ? 12 : 6)]),
    col: une([pz(torno([[0, 0], [.3, 0], [.315, .02], [.315, .1], [.27, .17], [.24, .2], [0, .2]]), ROJO, M.pin), pz(perfil([[-.24, .08], [.3, .08], [.36, .08, .37, .3], [.37, .48], [.34, .7, .12, .69], [-.02, .67], [-.22, .5, -.25, .3]], .34), BLANCO, M.pin), pz(cil(.2, .2, .6), OSC, M.osc, { x: A1, y: .48, rx: PI / 2 }), pz(cil(.14, .14, .645), MET, M.met, { x: A1, y: .48, rx: PI / 2 }), pz(cil(.05, .05, .67, 6), OSC, M.osc, { x: A1, y: .48, rx: PI / 2 }), pz(cil(.105, .105, .42), OSC, M.osc, { x: -.29, y: .34 }), pz(cil(.085, .085, .05), MET, M.met, { x: -.29, y: .57 })]),
    bra: une([pz(perfil([[-.17, -.06], [-.12, -.2, .02, -.2], [.16, -.18, .18, -.02], [.15, L1 - .05], [.14, L1 + .14, 0, L1 + .15], [-.12, L1 + .14, -.135, L1 - .02]], .25), BLANCO, M.pin), pz(perfil([[-.075, .24], [.085, .24], [.07, L1 - .26], [-.06, L1 - .26]], .275, .012), OSC, M.osc), pz(cil(.155, .155, .42), OSC, M.osc, { y: L1, rx: PI / 2 }), pz(cil(.105, .105, .45), MET, M.met, { y: L1, rx: PI / 2 }), pz(tubo([[-.2, .02, .16], [-.23, .3, .17], [-.2, .65, .16], [-.21, .95, .17], [-.12, L1 + .06, .2]], .024), GOM, M.gom), pz(tubo([[-.2, -.02, .1], [-.25, .3, .12], [-.22, .65, .1], [-.23, .95, .12], [-.12, L1 + .1, .16]], .018), GOM, M.gom)]),
    ant: une([pz(perfil([[-.2, -.12], [-.2, -.17, .02, -.17], [.2, -.14], [.3, -.11], [.3, .12], [.16, .17], [-.12, .19, -.2, .13]], .33), BLANCO, M.pin), ...[[0, .1], [-.1, -.02], [.1, -.02]].flatMap(([z, y]) => [pz(cil(.058, .058, .2, n), OSC, M.osc, { x: -.28, y: y + .02, z, rz: PI / 2 }), pz(cil(.048, .048, .02, n), MET, M.met, { x: -.39, y: y + .02, z, rz: PI / 2 })]), pz(cil(.085, .138, .62), ROJO, M.pin, { x: .58, rz: -PI / 2 }), pz(cil(.142, .142, .045), MET, M.met, { x: .29, rz: PI / 2 }), pz(cil(.094, .094, .05), OSC, M.osc, { x: .9, rz: PI / 2 }), pz(caja(.24, .13, .035, .015), OSC, M.osc, { x: 1.01, z: .085 }), pz(caja(.24, .13, .035, .015), OSC, M.osc, { x: 1.01, z: -.085 }), pz(cil(.062, .062, .225, n), MET, M.met, { x: L2, rx: PI / 2 }), pz(caja(.19, .022, .012, .004), [1, 1, 1], M.gom, { x: .13, y: .03, z: .172, em: 1 }), pz(caja(.19, .022, .012, .004), [1, 1, 1], M.gom, { x: .13, y: .03, z: -.172, em: 1 }), pz(tubo([[-.1, .2, .1], [.2, .24, .09], [.55, .17, .06], [.9, .15, .05], [1.12, .1, .0]], .018), GOM, M.gom)]),
    mun: une([pz(cil(.062, .062, .12, n), OSC, M.osc, { rx: PI / 2 }), pz(cil(.056, .07, .12, n), ROJO, M.pin, { x: .05, rz: -PI / 2 }), pz(cil(.078, .078, .035, n), MET, M.met, { x: .125, rz: PI / 2 }), pz(caja(.022, .34, .34, .008), OSC, M.osc, { x: .17 }), ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].flatMap(([a, b]) => [pz(cil(.012, .012, .1, 8), MET, M.met, { x: .22, y: a * .13, z: b * .13, rz: PI / 2 }), pz(cil(.02, .042, .045, n), GOM, M.gom, { x: LT - .024, y: a * .13, z: b * .13, rz: PI / 2 })])]),
    marco: (w, h) => { const b = .045; return une([pz(caja(w + b * 2, b, .09, .01), MET, M.met, { y: h / 2 + b / 2 }), pz(caja(w + b * 2, b, .09, .01), MET, M.met, { y: -h / 2 - b / 2 }), pz(caja(b, h, .09, .01), MET, M.met, { x: w / 2 + b / 2 }), pz(caja(b, h, .09, .01), MET, M.met, { x: -w / 2 - b / 2 }), pz(caja(w, h, .03, .004), OSC, M.osc, { z: -.045 }), ...[-1, 1].flatMap((s) => [pz(caja(.05, 1.5, .05, .01), OSC, M.osc, { x: s * w * .36, y: h / 2 + .79, z: -.03 }), pz(caja(.2, .12, .16, .02), OSC, M.osc, { x: s * w * .36, y: h / 2 + 1.56, z: -.03 })])]); },
    mesa: une([-1, 1].flatMap((s) => [pz(caja(1.42, .05, 1.1, .015), [.2, .21, .23], [.9, .42, 0], { x: s * 2.62, y: .6, z: 1.85 }), ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => pz(caja(.05, .58, .05, .01), OSC, M.osc, { x: s * 2.62 + a * .62, y: .29, z: 1.85 + b * .46 }))])),
    riel: (largo) => une([pz(caja(largo, .1, .07, .01), OSC, M.osc, { y: 3.94, z: .07 }), pz(caja(largo, .1, .07, .01), OSC, M.osc, { y: 3.94, z: -.13 }), pz(caja(largo, .05, .34, .01), OSC, M.osc, { y: 4.02, z: -.03 })]),
  };
}
export function material(U) {
  const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, clearcoat: 1, clearcoatRoughness: .08 });
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aMR; varying vec4 vMR; varying float vFa; attribute float aFa; attribute float aOn; varying float vOn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMR = aMR; vFa = aFa; vOn = aOn;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vMR; varying float vFa; varying float vOn; uniform vec3 uLed;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vMR.y;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vMR.x;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vMR.w*uLed*vFa;').replace('#include <opaque_fragment>', 'outgoingLight *= vOn;\n#include <opaque_fragment>').replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat *= vMR.z;\n#endif'); };
  return m;
}

// ---------- mosaico: en qué placas se parte cada pantalla ----------
const MOS = [[0, 0, .1675, 1, 0], [.1675, 0, .289, .108, 0], ...[0, 1, 2, 3].map((i) => [.1675, .108 + .097 * i, .289, .097, 0]), [.1675, .496, .289, .504, 0], [.4565, 0, .5435, .14, 1], [.4565, .14, .5435, .625, 1], [.4565, .765, .1855, .1, 1], [.642, .765, .158, .1, 1], [.8, .765, .2, .1, 1], [.4565, .865, .3165, .135, 1], [.773, .865, .227, .135, 1]];
const NP = MOS.length, PW = 2.5, PH = 1.5625, PY = 1.52, TP = 1.9, T0 = 1.5, TFIN = T0 + 7 * TP, CICLO = TFIN + 4.4, CUAL = MOS.map((b, i) => MOS.slice(0, i).filter((q) => q[4] === b[4]).length);

const Q1 = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), Q3 = new THREE.Quaternion(), EY = new V3(0, 1, 0), EZ = new V3(0, 0, 1), UNO = new V3(1, 1, 1), v1 = new V3(), v2 = new V3(), v3 = new V3(), v4 = new V3(), mA = new THREE.Matrix4(), mB = new THREE.Matrix4();
const ss = (x) => { x = fij(x); return x * x * x * (x * (x * 6 - 15) + 10); };

export class Estaciones {
  // sitios: [{x, z, ry, fase}]
  constructor(m, e, { sitios, fino = true, vel = 1, atlas = 2, sombras = true, riel = 24, pant, vertical }) {
    this.m = m; this.vert = vertical; this.S = sitios; this.vel = vel; this.n = sitios.length; this.at = atlas; const n = this.n, G = geos(fino); this.U = { uLed: { value: new V3(1.2, 2.4, 3) }, uPan: { value: 1 } }; const mat = this.mat = material(this.U);
    const ins = (g, k) => { g.setAttribute('aFa', new THREE.InstancedBufferAttribute(new Float32Array(k).fill(1), 1)); g.setAttribute('aOn', new THREE.InstancedBufferAttribute(new Float32Array(k).fill(1), 1)); const i = new THREE.InstancedMesh(g, mat, k); i.frustumCulled = false; i.castShadow = i.receiveShadow = sombras; i.instanceMatrix.setUsage(THREE.DynamicDrawUsage); e.add(i); return i; };
    this.I = { base: ins(G.base, n * 2), col: ins(G.col, n * 2), bra: ins(G.bra, n * 2), ant: ins(G.ant, n * 2), mun: ins(G.mun, n * 2), marco: ins(G.marco(PW, PH), n * 2), mesa: ins(G.mesa, n), riel: ins(G.riel(riel), n) };
    this.mS = sitios.map((s) => new THREE.Matrix4().compose(new V3(s.x, 0, s.z), new THREE.Quaternion().setFromAxisAngle(EY, s.ry || 0), UNO)); this.mS.forEach((q, i) => { this.I.mesa.setMatrixAt(i, q); this.I.riel.setMatrixAt(i, q); for (const k of [0, 1]) { mA.makeTranslation(k ? 1.78 : -1.78, 0, .95); this.I.base.setMatrixAt(i * 2 + k, mA.premultiply(q)); } });
    // placas con su pedazo de pantalla: dos juegos, el que se arma y el que sale
    const g = new THREE.BoxGeometry(1, 1, 1), N = n * NP * 2; this.aR = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); this.aE = new THREE.InstancedBufferAttribute(new Float32Array(N * 2), 2); g.setAttribute('aR', this.aR); g.setAttribute('aE', this.aE); this.atlas(pant);
    const pm = new THREE.MeshPhysicalMaterial({ roughness: .22, metalness: 0, clearcoat: .6, clearcoatRoughness: .05 }); pm.onBeforeCompile = (s) => { s.uniforms.uA = { value: this.tex }; s.uniforms.uPan = this.U.uPan; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aR; attribute vec2 aE; varying vec2 vA; varying vec2 vEn; varying float vFr; varying vec2 vLo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFr = step(.5,normal.z); vA = aR.xy+(position.xy+.5)*aR.zw; vEn = aE; vLo = position.xy;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vA; varying vec2 vEn; varying float vFr; varying vec2 vLo; uniform sampler2D uA; uniform float uPan; vec3 gE;').replace('#include <map_fragment>', 'vec3 im = texture2D(uA,vA).rgb; diffuseColor.rgb = mix(vec3(.05,.055,.065), im*.35, vFr); gE = im*vFr*vEn.x*uPan*vEn.y;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += gE;').replace('#include <opaque_fragment>', 'outgoingLight *= vEn.y;\n#include <opaque_fragment>'); };
    this.P = new THREE.InstancedMesh(g, pm, N); this.P.frustumCulled = false; this.P.castShadow = sombras; this.P.instanceMatrix.setUsage(THREE.DynamicDrawUsage); e.add(this.P); this.t = 0; this.tool = sitios.map(() => [new V3(), new V3()]);
  }
  atlas(L) { const k = this.at, w = k > 2 ? 720 : 1200, h = w * .625, c = lienzo(w * k, h * k), x = c.getContext('2d'); L = L || [VACACIONES, PEDIDOS, COSAS.gastos.autorizar, COSAS.material.autorizar]; this.nA = k * k; for (let i = 0; i < this.nA; i++) { const q = lienzo(w, h), cx = q.getContext('2d'), s = w / 1440; cx.setTransform(s, 0, 0, s, 0, 0); const e = L[i % L.length]; pintarPantalla(cx, { w: 1440, h: 900, movil: false, u: 1.04, seguro: { t: 6, r: 0, b: 0, l: 0 } }, e, { sel: Math.floor(i / L.length) % (e.filas?.length || 1) }, 'noche'); x.drawImage(q, (i % k) * w, Math.floor(i / k) * h); } const t = this.tex = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = this.m.r.capabilities.getMaxAnisotropy(); t.minFilter = THREE.LinearMipmapLinearFilter; }
  prende(i, v) { this.S[i].on = v; for (const k in this.I) { const I = this.I[k], a = I.geometry.attributes.aOn, d = I.count / this.n; for (let j = 0; j < d; j++) a.array[i * d + j] = v; a.needsUpdate = true; } }
  brazo(i, k, mS, T, D, U) { // cinemática inversa de seis ejes
    const I = this.I, bx = k ? 1.78 : -1.78, bz = .95, j = i * 2 + k; v1.copy(T).addScaledVector(D, -LT); const dx = v1.x - bx, dz = v1.z - bz, yaw = Math.atan2(-dz, dx), r = Math.hypot(dx, dz) - A1, h = v1.y - HO, d = Math.min(Math.hypot(r, h), L1 + L2 - .012), phi = Math.atan2(h, r), S = Math.acos(fij((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), E = Math.acos(fij((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1)), a = phi + S, b = a - (PI - E);
    Q1.setFromAxisAngle(EY, yaw); I.col.setMatrixAt(j, mA.compose(v2.set(bx, HO - .48, bz), Q1, UNO).premultiply(mS)); v2.set(A1, HO, 0).applyQuaternion(Q1); v2.x += bx; v2.z += bz; Q2.setFromAxisAngle(EZ, a - PI / 2).premultiply(Q1); I.bra.setMatrixAt(j, mA.compose(v2, Q2, UNO).premultiply(mS)); v3.set(Math.cos(a) * L1, Math.sin(a) * L1, 0).applyQuaternion(Q1).add(v2); Q2.setFromAxisAngle(EZ, b).premultiply(Q1); I.ant.setMatrixAt(j, mA.compose(v3, Q2, UNO).premultiply(mS)); v3.add(v4.set(Math.cos(b) * L2, Math.sin(b) * L2, 0).applyQuaternion(Q1));
    v4.crossVectors(D, U).normalize(); mB.makeBasis(D, U, v4); Q3.setFromRotationMatrix(mB); I.mun.setMatrixAt(j, mA.compose(v3, Q3, UNO).premultiply(mS)); this.tool[i][k].copy(T).applyMatrix4(mS);
  }
  mueve(dt, ganas = 1) {
    this.t += dt * this.vel * ganas; const P = this.P, aR = this.aR.array, aE = this.aE.array, D = new V3(), U = new V3(), T = new V3(), n = new V3(), X = new V3(), esc = new V3(), led = this.I.ant.geometry.attributes.aFa;
    for (let i = 0; i < this.n; i++) {
      const s = this.S[i], t = s.tc !== undefined ? s.tc : this.t + s.fase * CICLO, ciclo = s.tc !== undefined ? 0 : Math.floor(t / CICLO), tc = t - ciclo * CICLO, mS = this.mS[i], sale = ss((tc - TFIN - 2.2) / 2.2), listo = fij((tc - TFIN + .4) / .9), idx = s.cual ?? (ciclo + i * 3) % this.nA, sig = s.cual ?? (ciclo + 1 + i * 3) % this.nA, vt = this.vert, x0 = vt ? 0 : sale * 5.2, x1 = vt ? 0 : -5.2 + sale * 5.2, s1 = ss((tc - TFIN - 2.2) / 1.2), s2 = ss((tc - TFIN - 3.2) / 1.2), y0 = vt ? s1 * 4.4 : 0, y1 = vt ? (1 - s2) * 4.4 : 0;
      for (const j of [0, 1]) { mA.makeTranslation(j ? x1 : x0, PY + (j ? y1 : y0), 0); if (vt && (j ? s2 <= 0 : s1 >= 1)) mA.makeScale(0, 0, 0); this.I.marco.setMatrixAt(i * 2 + j, mA.premultiply(mS)); }
      const ag = [null, null];
      for (const k of [0, 1]) { // tarea de cada brazo
        const sg = k ? 1 : -1, u0 = (tc - T0 + (k ? -TP * .5 : 0)) / TP, q = Math.floor(u0), u = u0 - q, c = q >= 0 && q < 7 ? q : -1, hay = c >= 0, sl = MOS.findIndex((b, z) => b[4] === k && CUAL[z] === (hay ? c : q < 0 ? 0 : 6)), b = MOS[sl], px = (b[0] + b[2] / 2 - .5) * PW, py = PY + (.5 - b[1] - b[3] / 2) * PH, bx = sg * 2.62, by = .66, bz = 1.85;
        const K = [[0, bx, by + .5, bz, 0], [.15, bx, by, bz, 0], [.2, bx, by, bz, 0], [.36, bx, by + .55, bz - .05, .15], [.64, px, py, .5, 1], [.74, px, py, .025, 1], [.78, px, py, .025, 1], [.87, px, py, .45, 1], [1, bx, by + .5, bz, 0]];
        let gi; if (hay) { let z = 0; while (z < K.length - 2 && u > K[z + 1][0]) z++; const a = K[z], d = K[z + 1], w = ss((u - a[0]) / (d[0] - a[0])); gi = mez(a[4], d[4], w); if (z === 3 || z === 7) { const cx = sg * 1.78, cz = .95, r1 = Math.hypot(a[1] - cx, a[3] - cz), r2 = Math.hypot(d[1] - cx, d[3] - cz); let t1 = Math.atan2(a[3] - cz, a[1] - cx), t2 = Math.atan2(d[3] - cz, d[1] - cx); while (t2 - t1 > PI) t2 -= 2 * PI; while (t2 - t1 < -PI) t2 += 2 * PI; const r = mez(r1, r2, w) + Math.sin(PI * w) * .12, tt = mez(t1, t2, w); T.set(cx + Math.cos(tt) * r, mez(a[2], d[2], w) + Math.sin(PI * w) * .22, cz + Math.sin(tt) * r); } else T.set(mez(a[1], d[1], w), mez(a[2], d[2], w), mez(a[3], d[3], w)); if (c === 6 && z === 7) { T.lerp(v1.set(sg * 2.2, 2.3, 1.7), w); gi = mez(1, .5, w); } if (c === 0 && u < .15) { const w0 = ss(u / .15); T.set(mez(sg * 2.2, bx, w0), mez(2.3, by, w0), mez(1.7, bz, w0)); gi = mez(.5, 0, w0); } }
        else { T.set(sg * 2.2, 2.3 + Math.sin(t * 1.3 + k * 2) * .03, 1.7); gi = .5; }
        const al = gi * PI / 2; D.set(0, -Math.cos(al), -Math.sin(al)); U.set(0, Math.sin(al), -Math.cos(al)); if (gi < 1 && hay) { const ya = (1 - gi) * 0; U.applyAxisAngle(D, ya); } this.brazo(i, k, mS, T, D, U); ag[k] = { c, u, hay, T: T.clone(), D: D.clone(), U: U.clone(), q };
        led.array[i * 2 + k] = hay && u > .18 && u < .76 ? 1 : .25;
      }
      for (const j of [0, 1]) for (let z = 0; z < NP; z++) {
        const o = i * NP * 2 + j * NP + z, b = MOS[z], k = b[4], g = ag[k], c = CUAL[z], w = b[2] * PW - .012, h = b[3] * PH - .012, gr = .035; let on = .06, ver = 1; const cual = j ? sig : idx; aR.set([((cual % this.at) + b[0]) / this.at, 1 - (Math.floor(cual / this.at) + b[1] + b[3]) / this.at, b[2] / this.at, b[3] / this.at], o * 4);
        esc.set(w, h, gr); if (j) ver = 0; // el marco nuevo llega vacío
        if (ver) { const puesto = g.q > c || (g.hay && g.c === c && g.u >= .74) || tc > TFIN, mano = g.hay && g.c === c && g.u >= .17 && g.u < .74; if (puesto) { X.set(1, 0, 0); U.set(0, 1, 0); n.set(0, 0, 1); T.set(x0 + (b[0] + b[2] / 2 - .5) * PW, PY + y0 + (.5 - b[1] - b[3] / 2) * PH, 0); if (s1 >= 1 && vt) ver = 0; const desde = tc - (T0 + (k ? TP * .5 : 0) + (c + .74) * TP), fl = Math.exp(-Math.max(0, desde) * 5); on = .34 * fij(desde * 6) + fl * .7 * fij(desde * 30) + .62 * listo * fij((listo * 2.2 - (b[0] + b[1]) * .6) * 2); } else if (mano) { n.copy(g.D).negate(); U.copy(g.U); X.crossVectors(U, n); T.copy(g.T).addScaledVector(g.D, gr / 2); on = .16; } else { const niv = (g.q < 0 ? c : c - g.c - (g.hay && g.u >= .17 ? 1 : 0)); if (niv > 3 || niv < 0) ver = 0; n.set(0, 1, 0); U.set(0, 0, -1); X.set(1, 0, 0); T.set((k ? 1 : -1) * 2.62, .645, 1.85); T.y = .645 - niv * .006; const f = Math.min(1, .8 / w, .66 / h); if (f < 1) esc.set(w, h, gr); on = .1; } mB.makeBasis(X, U, n).setPosition(T); mA.compose(v1.set(0, 0, 0), Q1.identity(), esc); mA.premultiply(mB).premultiply(mS); }
        if (!ver) mA.makeScale(0, 0, 0); P.setMatrixAt(o, mA); aE[o * 2] = on; aE[o * 2 + 1] = s.on ?? 1;
      }
    }
    for (const k of ['col', 'bra', 'ant', 'mun', 'marco']) this.I[k].instanceMatrix.needsUpdate = true; P.instanceMatrix.needsUpdate = this.aR.needsUpdate = this.aE.needsUpdate = led.needsUpdate = true;
  }
}

// Concreto oscuro que recibe sombras; el reflejo va aparte.
export function suelo(e, color = 0x0a0e16) { const s = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.MeshPhysicalMaterial({ color, roughness: .62, metalness: 0, specularIntensity: .22, envMapIntensity: .25 })); s.rotation.x = -PI / 2; s.position.y = -.002; s.receiveShadow = true; e.add(s); return s; }
// Foto real al fondo, desenfocada como la vería un lente.
export function fondo(e, n, r, y, alto, luz, borra = 3) { const b = lienzo(1900, 800), bx = b.getContext('2d'); cubre(bx, n, 50, 0, 900, 800); bx.save(); bx.translate(1900, 0); bx.scale(-1, 1); cubre(bx, n, 50, 0, 901, 800); bx.restore(); bx.drawImage(b, 50, 0, 50, 800, 0, 0, 50, 800); bx.drawImage(b, 1800, 0, 50, 800, 1850, 0, 50, 800); const c = lienzo(1800, 700), x = c.getContext('2d'); x.filter = `blur(${borra}px)`; x.drawImage(b, -50, -50); x.filter = 'none'; for (const [a, b] of [[700, 380], [0, 260]]) { const g = x.createLinearGradient(0, a, 0, b); g.addColorStop(0, 'rgba(4,7,13,1)'); g.addColorStop(1, 'rgba(4,7,13,0)'); x.fillStyle = g; x.fillRect(0, Math.min(a, b), 1800, Math.abs(a - b)); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, alto, 48, 1, true, PI * .5, PI), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, color: new THREE.Color(luz, luz, luz), toneMapped: false })); m.position.y = y; e.add(m); return m; }

// ======================= LA 1: una estación, de cerca =======================
export class Brazos {
  constructor(o = {}) { this.tipo = 'propia'; Object.assign(this, o); }
  arma(m) {
    if (this.e) return; const e = this.e = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(30, 1, .1, 90); e.environment = entorno(m, 'estudio'); e.environmentIntensity = .2; e.environmentRotation.y = 1.9; fondo(e, 'racks', 19, 6.5, 15, .5); e.fog = new THREE.Fog(0x05080f, 11, 30);
    this.E = new Estaciones(m, e, { sitios: [{ x: 0, z: 0, ry: 0, fase: .22 }], fino: true, vel: 1.12, pant: this.pant });
    const l = this.l = new THREE.SpotLight(0xfff1e0, 150, 30, .5, .8, 1.8); l.position.set(-4.4, 7.5, 5.2); l.target.position.set(0, 1.1, .4); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -.0004; l.shadow.normalBias = .02; l.shadow.radius = 4; l.shadow.camera.near = 2; l.shadow.camera.far = 18; e.add(l, l.target);
    const r = this.r2 = new THREE.SpotLight(0x6fb6ff, 210, 30, .7, .9, 1.8); r.position.set(6.5, 4.6, -5); r.target.position.set(0, 1.3, .5); e.add(r, r.target); const q = new THREE.SpotLight(0xff5a2a, 130, 24, .7, .9, 1.8); q.position.set(-7, 2.2, -3.4); q.target.position.set(-.6, 1.2, .8); e.add(q, q.target);
    suelo(e);
    const p = this.piso = espejo(m, { ancho: 60, fondo: 60, fuerza: .55, color: [0, 0, 0], cerca: 6, lejos: 20, borra: .016, res: m.movil ? .4 : .6, lineas: 3.1 }); p.material.blending = THREE.AdditiveBlending; e.add(p); this.E.mueve(0);
  }
  calienta(m) { this.arma(m); const t = m.r.toneMapping; m.r.toneMapping = THREE.ACESFilmicToneMapping; try { m.r.compileAsync?.(this.e, this.cam); } catch {} m.r.toneMapping = t; }
  mundos() { return [this]; } entra(m) { this.arma(m); } sale() {} mide() {}
  pinta(m, p, dt) {
    const c = this.cam, R = m.raton, mo = m.w < m.h; this.ti = (this.ti || 0) + dt; if (!m.quieto) this.E.mueve(dt); else if (!this.ya) { this.E.mueve(TFIN * .62); this.ya = 1; }
    const a = mez(-.62, .5, suave(p)) + (m.quieto ? 0 : Math.sin(this.ti * .17) * .035) + R.sx * .1, D = (mo ? 12.5 : mez(7.4, 8.8, suave(p))), h = mez(1.5, 2.6, suave(p)) + R.sy * .3 + Math.sin(this.ti * .13) * .05; c.aspect = m.w / m.h; c.fov = mo ? 36 : 32; const ox = this.ox ?? (mo ? 0 : -1.15), oy = mo ? (this.oyM ?? -.35) : -.2; c.position.set(Math.sin(a) * D, h, Math.cos(a) * D); c.lookAt(0, 1.45, .35); c.updateProjectionMatrix(); c.projectionMatrix.elements[8] = ox * -.28; c.projectionMatrix.elements[9] = oy; c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); c.updateMatrixWorld();
    m.r.toneMapping = THREE.ACESFilmicToneMapping; m.r.toneMappingExposure = 1.05; m.r.setClearColor(0x05080f, 1); m.r.render(this.e, c); m.r.setClearColor(0, 0); m.r.toneMapping = THREE.NoToneMapping; m.r.toneMappingExposure = 1;
  }
}

// ======================= LA 2: la nave completa, a oscuras =======================
export class Nave {
  constructor() { this.tipo = 'ciudad'; }
  arma(m) {
    if (this.e) return; const e = this.e = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(40, 1, .1, 120); e.environment = entorno(m, 'estudio'); e.environmentIntensity = .15; e.environmentRotation.y = .6; e.fog = new THREE.Fog(0x040a16, 9, 64);
    const F = this.F = m.movil ? 7 : 11, paso = this.paso = 6.3, S = []; for (let f = 0; f < F; f++) for (const l of [-1, 1]) S.push({ x: l * 5.6, z: -f * paso, ry: -l * (PI / 2 - .42), fase: azar(f * 7 + l * 3 + 9), f, l }); this.meta = S.findIndex((s) => s.f === Math.min(5, F - 2) && s.l === 1); S[this.meta].cual = 0; S[this.meta].tc = 0;
    const L = []; for (const k of ['vacaciones', 'pedidos', 'gastos', 'material']) L.push(COSAS[k].autorizar); this.E = new Estaciones(m, e, { sitios: S, fino: false, vel: 1.75, atlas: 4, sombras: false, riel: 3.4, pant: L, vertical: true }); this.E.U.uLed.value.set(5, .12, .2); this.E.U.uPan.value = 1.35;
    const d = this.d = new THREE.DirectionalLight(0xbfd8ff, 2); d.position.set(-2, 9, -12); e.add(d); const d2 = this.d2 = new THREE.DirectionalLight(0xffffff, .9); d2.position.set(3, 8, 10); e.add(d2);
    const p = this.piso = espejo(m, { ancho: 60, fondo: 220, fuerza: .8, color: [.0012, .002, .004], cerca: 200, lejos: 260, borra: .012, res: m.movil ? .35 : .5, opaco: 1 }); p.position.z = -60; e.add(p);
    // lámparas del techo: se prenden por filas
    const g = new THREE.BoxGeometry(.16, .05, 4.4), lm = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: true }); this.lam = new THREE.InstancedMesh(g, lm, F * 2); this.lam.frustumCulled = false; for (let i = 0; i < F * 2; i++) { mA.makeTranslation((i % 2 ? 1 : -1) * 3.1, 5.6, -((i / 2) | 0) * paso); this.lam.setMatrixAt(i, mA); this.lam.setColorAt(i, new THREE.Color(0, 0, 0)); } e.add(this.lam); this.E.t = 40; this.E.mueve(0);
  }
  calienta(m) { this.arma(m); const t = m.r.toneMapping; m.r.toneMapping = THREE.ACESFilmicToneMapping; try { m.r.compileAsync?.(this.e, this.cam); m.r.initTexture(this.E.tex); } catch {} m.r.toneMapping = t; }
  mundos() { return [this]; } entra(m) { this.arma(m); } sale() {} mide() {}
  pinta(m, q, dt) {
    this.arma(m); const E = this.E, c = this.cam, R = m.raton, mo = m.w < m.h, me = E.S[this.meta]; this.ti = (this.ti || 0) + dt; const ola = entre(.09, .36, q) * (this.F + 1.5) - .4, co = this.co || (this.co = new THREE.Color());
    E.S.forEach((s, i) => { const v = fij((ola - s.f) * 1.6), par = v > 0 && v < .9 ? (azar(Math.floor(this.ti * 24) + i) > .45 ? 1 : .15) : 1, o = v * par + (s.f === 0 ? .05 * (1 - v) : 0); if (o !== s.on) E.prende(i, o); this.lam.setColorAt(s.f * 2 + (s.l > 0 ? 1 : 0), co.setScalar(v * par * 1.5)); }); this.lam.instanceColor.needsUpdate = true;
    me.tc = mez(TFIN * .45, TFIN + 1.6, entre(.45, .86, q)); E.mueve(dt, m.quieto ? 0 : entre(.06, .2, q));
    // cámara: por el pasillo y después de frente a una pantalla
    const zf = me.z, k = entre(.0, .72, q), g = entre(.6, .97, q), z0 = mez(7.5, zf + 2.2, k * .55 + entre(.1, .74, q) * .45), y0 = mez(1.05, 2.5, Math.sin(PI * entre(.1, .75, q))), x0 = mo ? -2.6 : Math.sin(q * 5) * .7, an = 2 * Math.tan((mo ? 46 : 38) * PI / 360), cabe = Math.max(PH / an, PW / an / (m.w / m.h)) * (mo ? 1.04 : .8), nx = Math.sin(me.ry), nz = Math.cos(me.ry), px = me.x + nx * cabe, pz = zf + nz * cabe;
    c.fov = mo ? 58 : mez(46, 38, g); if (mo) c.fov = mez(58, 46, g); c.aspect = m.w / m.h; const pr = (1 - g), X = mez(x0, px, g) + R.sx * .35 * pr, Y = mez(y0, PY, g) + R.sy * .2 * pr + Math.sin(this.ti * .4) * .02 * pr, Z = mez(z0, pz, g); c.position.set(X, Y, Z); const gi = suave(g * 1.25); c.lookAt(mez(mo ? 3.1 : X * .2, me.x, gi), mez(1.75, PY, gi), mez(Z - (mo ? 9 : 14), zf, gi)); c.updateProjectionMatrix(); c.updateMatrixWorld();
    m.r.toneMapping = THREE.ACESFilmicToneMapping; m.r.toneMappingExposure = 1.25 * (1 - entre(.965, 1, q)); m.r.setClearColor(0x040a16, 1); m.r.render(this.e, c); m.r.setClearColor(0, 0); m.r.toneMapping = THREE.NoToneMapping; m.r.toneMappingExposure = 1;
  }
}
// La película completa: la nave y después la ciudad.
export class Pelicula {
  constructor(ciudad) { this.tipo = 'ciudad'; this.a = new Nave(); this.b = ciudad; }
  muestras = [.02, .2, .42, .5, .97]; mundos() { this.b.sinTono = true; return [this.a, this.b]; }
  entra(m) { this.a.entra(m); this.b.entra(m); } sale(m) { this.b.sale(m); } mide() {}
  pinta(m, p, dt) { if (p < .44) this.a.pinta(m, p / .44, dt); else this.b.pinta(m, .3 + (p - .44) / .56 * .7, dt, entre(.44, .46, p)); }
}
