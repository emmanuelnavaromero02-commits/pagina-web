// Base de las escenas con mundo propio: cámara, luz filmada y arranque.
import * as THREE from 'three';
import { material } from './brazos.js';
export class Propia {
  constructor(o = {}) { this.tipo = 'propia'; this.ti = 0; this.fon = 0x05080f; Object.assign(this, o); }
  inicio(fov = 32, lejos = 120) { this.e = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(fov, 1, .1, lejos); return this.e; }
  calienta(m) { this.arma(m); const t = m.r.toneMapping; m.r.toneMapping = THREE.ACESFilmicToneMapping; try { m.r.compileAsync?.(this.e, this.cam); } catch {} m.r.toneMapping = t; }
  mundos() { return [this]; }
  entra(m) { this.arma(m); } sale() {} mide() {}
  // ox, oy: corre el encuadre para dejar lugar al texto
  filma(m, { fov, pos, mira, ox = 0, oy = 0, exp = 1.05 }) {
    const c = this.cam; c.aspect = m.w / m.h; c.fov = fov; c.position.set(...pos); c.lookAt(...mira); c.updateProjectionMatrix(); c.projectionMatrix.elements[8] = ox; c.projectionMatrix.elements[9] = oy; c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); c.updateMatrixWorld();
    const r = m.r; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = exp; r.setClearColor(this.fon, 1); r.render(this.e, c); r.setClearColor(0, 0); r.toneMapping = THREE.NoToneMapping; r.toneMappingExposure = 1;
  }
  sombra(l, m, cerca = 2, lejos = 30, tam = 1024) { l.castShadow = true; const t = m.movil ? Math.min(1024, tam) : tam; l.shadow.mapSize.set(t, t); l.shadow.bias = -.0004; l.shadow.normalBias = .02; l.shadow.radius = 4; l.shadow.camera.near = cerca; l.shadow.camera.far = lejos; }
}
const unos = (g, n) => { const k = g.attributes.position.count, a = new THREE.BufferAttribute(new Float32Array(k).fill(1), 1); g.setAttribute(n, a); };
let MAT; export const matPieza = () => MAT || (MAT = material({ uLed: { value: new THREE.Vector3(1.2, 2.4, 3) } }));
export const malla = (g, mat = matPieza()) => { unos(g, 'aFa'); unos(g, 'aOn'); const q = new THREE.Mesh(g, mat); q.castShadow = q.receiveShadow = true; return q; };
export const muchas = (g, n, mat = matPieza()) => { for (const k of ['aFa', 'aOn']) g.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(n).fill(1), 1)); const q = new THREE.InstancedMesh(g, mat, n); q.frustumCulled = false; q.castShadow = q.receiveShadow = true; q.instanceMatrix.setUsage(THREE.DynamicDrawUsage); return q; };
