// Una turbina que no se detiene: cuatro formas de cambiarle el corazón a SAP.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { fij, suave, entre, mez, azar } from './muro.js';
import { lienzo } from './lienzos.js';
import { espejo, entorno } from './espejo.js';
import { fondo, suelo } from './brazos.js';
import { Propia } from './propia.js';
const PI = Math.PI, V2 = THREE.Vector2;
// Álabe torcido, con perfil de ala.
function alabe({ r0, r1, nR = 18, nC = 18, cuerda, giro, gr = .09, comba = .12, flecha = () => 0 }) {
  const P = [], I = []; for (let a = 0; a <= nR; a++) { const u = a / nR, r = mez(r0, r1, u), c = cuerda(u), t = giro(u), g = c * gr * mez(1.5, .55, u), s = flecha(u), cx = Math.sin(t), cz = Math.cos(t); for (let b = 0; b < nC; b++) { const f = b / nC * PI * 2, x = Math.cos(f) * .5, q = x * c + s, h = Math.sin(f) * .5 * g * (1 - x * .5) + comba * c * (1 - 4 * x * x) * .5; P.push(cx * q + cz * h, r, cz * q - cx * h); } }
  for (let a = 0; a < nR; a++) for (let b = 0; b < nC; b++) { const i = a * nC + b, j = a * nC + (b + 1) % nC; I.push(i, i + nC, j, j, i + nC, j + nC); } const c = P.length / 3; P.push(0, r1, 0); for (let b = 0; b < nC; b++) I.push(c, nR * nC + (b + 1) % nC, nR * nC + b);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
const torno = (L, n = 64) => { const g = new THREE.LatheGeometry(L.map((p) => new V2(p[0], p[1])), n); g.rotateX(PI / 2); return g; };
export class Turbina extends Propia {
  arma(m) {
    if (this.e) return; const e = this.inicio(); e.environment = entorno(m, 'estudio'); e.environmentIntensity = .5; e.environmentRotation.y = 2.4; e.fog = new THREE.Fog(0x05080f, 14, 34); const N = this.N = 22, R = 2.12;
    this.f1 = fondo(e, 'discos', 22, 5.5, 17, .42, 3); this.f2 = fondo(e, 'nubes', 21.5, 6, 20, .8, 2); for (const f of [this.f1, this.f2]) f.material.transparent = true; this.f2.material.opacity = 0;
    const tit = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: .27, side: THREE.DoubleSide, clearcoat: .4, clearcoatRoughness: .2 }); const G = this.G = new THREE.Group(); G.position.y = 2.9; e.add(G);
    const al = alabe({ r0: .5, r1: R, cuerda: (u) => mez(.56, 1.02, Math.sin(u * PI * .62)), giro: (u) => mez(.42, 1.12, Math.pow(u, .8)), flecha: (u) => -.16 * Math.sin(u * PI) + .2 * u * u, comba: .1 }); const A = this.A = new THREE.InstancedMesh(al, tit, N); A.frustumCulled = false; A.castShadow = A.receiveShadow = true; for (let i = 0; i < N; i++) A.setColorAt(i, new THREE.Color(.5, .52, .55)); G.add(A); this.n = new Float32Array(N); this.sal = new Float32Array(N);
    // cono con la espiral que avisa que está girando
    const c = lienzo(1024, 512), x = c.getContext('2d'); x.fillStyle = '#0A1428'; x.fillRect(0, 0, 1024, 512); x.fillStyle = '#EE0320'; for (let k = -1; k < 2; k++) { x.beginPath(); for (let i = 0; i <= 60; i++) { const u = i / 60; x.lineTo(1024 * (k + u * 1.05), 512 * (.1 + .8 * u)); } for (let i = 60; i >= 0; i--) { const u = i / 60; x.lineTo(1024 * (k + u * 1.05 + .13 * (1 - u * .4)), 512 * (.1 + .8 * u)); } x.fill(); } const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = THREE.RepeatWrapping; tx.anisotropy = 8;
    const L = []; for (let i = 0; i <= 26; i++) { const u = i / 26; L.push([Math.max(.001, .56 * Math.pow(u, .62)), .98 - u * 1.12]); } const cono = this.cono = new THREE.Mesh(torno(L, 56), new THREE.MeshPhysicalMaterial({ map: tx, roughness: .3, clearcoat: 1, clearcoatRoughness: .06, side: THREE.DoubleSide })); cono.castShadow = true; G.add(cono);
    const osc = new THREE.MeshStandardMaterial({ color: 0x0a0d13, metalness: .6, roughness: .5, side: THREE.DoubleSide }), N2 = this.na = new THREE.Group(); G.add(N2);
    N2.add(new THREE.Mesh(torno([[R + .05, .62], [R + .03, .2], [R + .03, -.5], [R - .02, -1.2], [R - .1, -2.2]]), osc)); const lab = new THREE.Mesh(torno([[R + .05, .62], [R + .07, .82], [R + .14, .98], [R + .24, 1.05], [R + .35, 1.0], [R + .43, .86], [R + .48, .66]]), new THREE.MeshPhysicalMaterial({ color: 0xc9ced6, metalness: 1, roughness: .12, side: THREE.DoubleSide })); lab.castShadow = true; N2.add(lab);
    const cap = new THREE.Mesh(torno([[R + .48, .66], [R + .56, .2], [R + .62, -.6], [R + .6, -1.6], [R + .46, -2.8], [R + .2, -3.9]]), new THREE.MeshPhysicalMaterial({ color: 0x021a52, roughness: .42, metalness: .2, clearcoat: .8, clearcoatRoughness: .12, envMapIntensity: .5, side: THREE.DoubleSide })); cap.castShadow = true; N2.add(cap); const fra = new THREE.Mesh(torno([[R + .595, -.1], [R + .612, -.3], [R + .62, -.42]]), new THREE.MeshPhysicalMaterial({ color: 0xee0320, roughness: .3, clearcoat: 1, side: THREE.DoubleSide })); fra.scale.set(1.004, 1.004, 1); N2.add(fra);
    const pil = new THREE.Mesh(new RoundedBoxGeometry(.5, 3, 2.6, 3, .08), osc); pil.position.set(0, 3.7, -1.3); N2.add(pil);
    // álabes fijos y núcleo encendido
    const es = alabe({ r0: .7, r1: R - .02, nR: 5, nC: 8, cuerda: () => .5, giro: () => -.35, gr: .12 }), E = new THREE.InstancedMesh(es, new THREE.MeshStandardMaterial({ color: 0x2a303b, metalness: .9, roughness: .4, side: THREE.DoubleSide }), 40); const q = new THREE.Matrix4(); for (let i = 0; i < 40; i++) { q.makeRotationZ(i / 40 * PI * 2).setPosition(0, 0, -1.35); E.setMatrixAt(i, q); } E.frustumCulled = false; G.add(E); const nu = new THREE.Mesh(torno([[.001, -.6], [.72, -.6], [.74, -2.4]]), osc); G.add(nu);
    const br = this.br = new THREE.Mesh(new THREE.RingGeometry(.72, R, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(.5, .085, .012), toneMapped: true })); br.position.z = -2.1; G.add(br); const lu = this.lu = new THREE.PointLight(0xff6a1a, 60, 9, 1.8); lu.position.z = -1.7; G.add(lu);
    const l = this.l = new THREE.SpotLight(0xfff0de, 420, 40, .5, .8, 1.8); l.position.set(-6, 9, 8); l.target.position.set(0, 2.6, 0); this.sombra(l, m, 3, 26); e.add(l, l.target); const r = new THREE.SpotLight(0x6fb6ff, 300, 40, .8, .9, 1.8); r.position.set(9, 3, 3); r.target.position.set(0, 3, 0); e.add(r, r.target);
    this.su = suelo(e, 0x070a11); const p = espejo(m, { ancho: 60, fondo: 60, fuerza: .6, color: [0, 0, 0], cerca: 8, lejos: 24, borra: .016, res: m.movil ? .4 : .6 }); p.material.blending = THREE.AdditiveBlending; e.add(p); this.giro = 0; this.vel = 1;
  }
  pinta(m, p, dt) {
    this.arma(m); this.ti += dt; const N = this.N, k = p < .2 ? 0 : p < .4 ? 1 : p < .6 ? 2 : p < .8 ? 3 : 4, q = k ? (p - .2 * k) / .2 : 0, nub = entre(.81, .93, p), M1 = this.m1 || (this.m1 = new THREE.Matrix4()), M2 = this.m2 || (this.m2 = new THREE.Matrix4()), M3 = this.m3 || (this.m3 = new THREE.Matrix4()), co = this.co || (this.co = new THREE.Color()); let fuera = 0;
    for (let i = 0; i < N; i++) { const o = i / N; let t = 0; if (k === 1) t = q > .12 && q < .97 ? 1 : 0; else if (k === 2) t = q * 1.35 > o + .08 && q < .97 ? 1 : 0; else if (k === 3) t = i % 3 === 0 && q > .12 && q < .97 ? 1 : 0; else if (k === 4) t = 1; const v = m.quieto ? 60 : k === 1 ? 1.5 : 3.2; this.n[i] += fij(t - this.n[i], -dt * v, dt * v); const sa = k === 1 ? Math.sin(PI * suave(this.n[i])) : 0; this.sal[i] += (sa - this.sal[i]) * Math.min(1, dt * 12); fuera = Math.max(fuera, this.sal[i]); }
    const vo = mez(mez(1.5, .35, fuera), 2.1, nub); this.vel += (vo - this.vel) * Math.min(1, dt * 2); if (!m.quieto) this.giro -= dt * this.vel;
    for (let i = 0; i < N; i++) { const s = suave(this.n[i]), sa = this.sal[i]; M1.makeRotationZ(i / N * PI * 2 + this.giro); M2.makeTranslation(0, sa * 1.1, sa * 1.5); M3.makeRotationY(s * PI * 2); M1.multiply(M2).multiply(M3); this.A.setMatrixAt(i, M1); co.setRGB(mez(.4, .86, s), mez(.42, .015, s), mez(.46, .035, s)); this.A.setColorAt(i, co); } this.A.instanceMatrix.needsUpdate = this.A.instanceColor.needsUpdate = true; this.cono.rotation.z = this.giro;
    this.na.position.z = -nub * 9; this.na.scale.setScalar(1 + nub * .3); this.na.visible = nub < .98; this.f2.material.opacity = nub; this.f1.material.opacity = 1 - nub; this.G.position.y = 2.9 + nub * .25 + Math.sin(this.ti * .8) * .05 * nub; this.e.environmentIntensity = mez(.5, .8, nub); this.br.visible = nub < .3; this.lu.intensity = 26 + Math.sin(this.ti * 13) * 4 + Math.sin(this.ti * 31) * 3;
    const mo = m.w < m.h, R = m.raton, a = mez(mez(.5, -.42, suave(p / .8)), .3, nub) + (m.quieto ? 0 : Math.sin(this.ti * .19) * .035) + R.sx * .09, D = mo ? 17 : mez(11.6, 10.6, entre(0, .2, p)) + fuera * 1.6; this.filma(m, { fov: mo ? 38 : 34, pos: [Math.sin(a) * D, 2.7 + R.sy * .3 + Math.sin(this.ti * .15) * .07, Math.cos(a) * D], mira: [0, 2.85, -.2], ox: mo ? 0 : -.36, oy: mo ? -.3 : -.1, exp: 1 });
  }
}
