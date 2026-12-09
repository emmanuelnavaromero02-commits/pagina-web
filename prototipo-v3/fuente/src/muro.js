// Motor del muro: piezas sólidas con dos caras impresas.
import * as THREE from 'three';
import { espejo } from './espejo.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const CARAS = 6;
const PI = Math.PI, S2 = Math.SQRT1_2;
export const fij = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const suave = (x) => { x = fij(x); return x * x * (3 - 2 * x); };
export const entre = (a, b, x) => suave((x - a) / (b - a));
export const mez = (a, b, k) => a + (b - a) * k;
export const azar = (n) => { const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
const golpe = (x) => { x = fij(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }; // giro con peso
const lin = (c) => c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4);
const cacheCol = {};
export const rgb = (h) => cacheCol[h] || (cacheCol[h] = [1, 3, 5].map((i) => lin(parseInt(h.slice(i, i + 2), 16) / 255)));

const CAMPOS = { px: 0, py: 0, pz: 0, qx: 0, qy: 0, qz: 0, qw: 1, sx: 1, sy: 1, sz: 1, tr: 1, tg: 1, tb: 1, im: 0, luz: 0, tra: 0 };

const espera = (t) => new Promise((r) => setTimeout(r, t));
export class Muro {
  constructor(canvas, { movil, quieto }) {
    this.canvas = canvas; this.quieto = quieto; this.movil = movil;
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); this.r.debug.checkShaderErrors = false;
    r.setClearColor(0, 0); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.SRGBColorSpace;
    this.e = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(30, 1, .5, 900);
    this.N = movil ? 1150 : 1900; this.t = 0; this.dt = .016; this.raton = { x: 0, y: 0, vx: 0, vy: 0, activo: 0, sx: 0, sy: 0 };
    this.estudio(); this.piezas(); this.suelo();
    this.vista = { x: 0, y: 0, z: 60, tx: 0, ty: 0, tz: 0, fov: 30, par: 1, giro: 0 }; this.vAnt = null; this.mezcla = 1; this.luzK = 1; this.esc = null;
  }
  estudio() { // luz de estudio: cajas de luz grandes y una tira diagonal
    const s = new THREE.Scene(), bas = (c) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c, c, c), side: THREE.DoubleSide });
    s.add(new THREE.Mesh(new THREE.BoxGeometry(20, 20, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(.5, .52, .56), side: THREE.BackSide })));
    const pl = (w, h, x, y, z, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), bas(i)); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    pl(10, 8, -6, 8, 5, 3.2); pl(4, 12, 9, 2, 3, 1.5); pl(14, 4, 0, -9, 4, .5); pl(1.2, 14, -2, 3, 9.5, 2.6);
    const g = new THREE.PMREMGenerator(this.r); this.e.environment = g.fromScene(s, .04).texture; g.dispose();
    const l = this.sol = new THREE.DirectionalLight(0xffffff, 1.9); l.castShadow = true; const tam = 1024; l.shadow.mapSize.set(tam, tam); l.shadow.bias = -.0006; l.shadow.normalBias = .03; l.shadow.radius = 5; this.e.add(l, l.target);
    this.e.environmentIntensity = .62;
  }
  piezas() {
    const N = this.N, g = new RoundedBoxGeometry(1, 1, 1, 1, .032) /* un solo segmento por esquina: a este tamaño no se distingue y son menos de la mitad de triángulos */, ins = (n) => new THREE.InstancedBufferAttribute(new Float32Array(N * n), n).setUsage(THREE.DynamicDrawUsage);
    g.clearGroups();
    this.aCel = ins(4); this.aCar = ins(4); this.aTin = ins(4); this.aLuz = ins(1);
    g.setAttribute('aCel', this.aCel); g.setAttribute('aCar', this.aCar); g.setAttribute('aTin', this.aTin); g.setAttribute('aLuz', this.aLuz);
    const bl = document.createElement('canvas'); bl.width = bl.height = 4; const cx = bl.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, 4, 4);
    this.tex = []; this.prom = []; for (let i = 0; i < CARAS; i++) { this.tex.push(this.nuevaTex(bl)); this.prom.push(null); }
    this.uni = { uCanto: { value: new THREE.Color(.035, .055, .1) }, uFoco: { value: new THREE.Vector4(0, 0, 40, 0) }, uLisa: { value: 0 } }; this.tex.forEach((t, i) => { this.uni['uT' + i] = { value: t }; });
    const m = this.mat = new THREE.MeshPhysicalMaterial({ roughness: .42, metalness: 0, specularIntensity: .17 });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.uni);
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
        attribute vec4 aCel; attribute vec4 aCar; attribute vec4 aTin; attribute float aLuz;
        varying vec3 vLoc; varying vec3 vNl; varying vec4 vCel; flat varying vec4 vCar; varying vec4 vTin; varying float vLz; varying vec3 vMun; varying vec3 vPlana;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
        vLoc = position; vNl = normal; vCel = aCel; vCar = aCar; vTin = aTin; vLz = aLuz; vMun = (modelMatrix*instanceMatrix*vec4(position,1.)).xyz; vPlana = normalMatrix*normalize(mat3(instanceMatrix)*vec3(0.,0.,1.));`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        uniform sampler2D uT0,uT1,uT2,uT3,uT4,uT5; uniform vec3 uCanto;
        varying vec3 vLoc; varying vec3 vNl; varying vec4 vCel; flat varying vec4 vCar; varying vec4 vTin; varying float vLz;
        vec3 cara(float f, vec2 u, vec2 a, vec2 b){ vec3 r = vec3(0.); if(f<.5) r = textureGrad(uT0,u,a,b).rgb; else if(f<1.5) r = textureGrad(uT1,u,a,b).rgb; else if(f<2.5) r = textureGrad(uT2,u,a,b).rgb; else if(f<3.5) r = textureGrad(uT3,u,a,b).rgb; else if(f<4.5) r = textureGrad(uT4,u,a,b).rgb; else r = textureGrad(uT5,u,a,b).rgb; return r; }
        varying vec3 vMun; varying vec3 vPlana; uniform vec4 uFoco; uniform float uLisa; vec3 gLuz;`)
        .replace('#include <map_fragment>', `
        bool atras = vNl.z < -.2; vec2 q = vLoc.xy;
        if(atras) q = vCar.z<.5 ? vec2(q.x,-q.y) : vCar.z<1.5 ? vec2(-q.x,q.y) : vec2(q.y,q.x);
        vec2 uvq = vCel.xy + (q+.5)*vCel.zw; vec2 gx = dFdx(uvq), gy = dFdy(uvq);
        float raya = 0.; if(vCar.w>.01){ float f = (vMun.x+vMun.z-vMun.y*.577)*1.35, w = fwidth(f), t = abs(fract(f)-.5)*2.; raya = smoothstep(1.-vCar.w-w*2., 1.-vCar.w+w*2., t); }
        vec3 imp = cara(atras?vCar.y:vCar.x, uvq, gx, gy);
        float fr = smoothstep(mix(.35,.02,uLisa),mix(.8,.12,uLisa),abs(vNl.z));
        vec3 base = mix(vTin.rgb, imp, vTin.a); base = mix(base, vec3(.02,.035,.075), raya);
        vec3 lado = mix(mix(vTin.rgb*.92, vec3(.02,.035,.075), raya), mix(uCanto, base, .25), vTin.a);
        vec2 df = (vMun.xy-uFoco.xy)/uFoco.z; float caida = 1.-uFoco.w*smoothstep(.15,1.25,length(df)); diffuseColor.rgb = mix(lado, base, fr)*caida; gLuz = diffuseColor.rgb*vLz*mix(.25,1.,fr);`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        if(uLisa>0. && abs(vNl.z)>.08){ normal = normalize(mix(normal, normalize(vPlana)*sign(vNl.z), uLisa*step(.08,abs(vNl.z)))); }`)
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += gLuz;');
    };
    const im = this.im = new THREE.InstancedMesh(g, m, N); im.frustumCulled = false; im.castShadow = im.receiveShadow = true; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.e.add(im);
    this.A = {}; this.B = {}; for (const k in CAMPOS) { this.A[k] = new Float32Array(N).fill(CAMPOS[k]); this.B[k] = new Float32Array(N).fill(CAMPOS[k]); } this.A.sx.fill(0); this.A.sy.fill(0); this.A.sz.fill(0);
    // cursor rojo con la inclinación de la V
    const gr = new THREE.BoxGeometry(1, 1, 1), po = gr.attributes.position; for (let i = 0; i < po.count; i++) po.setX(i, po.getX(i) + po.getY(i) * .577 * 26); gr.computeVertexNormals();
    this.tajo = new THREE.Mesh(gr, new THREE.MeshStandardMaterial({ color: new THREE.Color(...rgb('#EE0320')), roughness: .35, emissive: new THREE.Color(...rgb('#EE0320')), emissiveIntensity: .35 })); this.tajo.castShadow = true; this.tajo.visible = false; this.e.add(this.tajo);
  }
  ponTajo(x, y, z, alto, ver = 1) { const t = this.tajo; t.visible = ver > .01; if (!t.visible) return; const a = alto * ver; t.position.set(x + a * .2885, y + a / 2, z); t.scale.set(a / 26, a, alto / 26); } // x,y: el pie del tajo
  nuevaTex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = this.r.capabilities.getMaxAnisotropy(); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; }
  // Imprime un lienzo en la ranura i. cols/rens sirven para saber el color de cada pieza cuando vuela.
  imprime(i, c, cols = 24, rens = 24) {
    const v = this.tex[i]; if (v.image.width === c.width && v.image.height === c.height) { v.image = c; v.needsUpdate = true; } else { v.dispose(); this.tex[i] = this.uni['uT' + i].value = this.nuevaTex(c); }
    this.prom[i] = c.prom || this.promedio(c, cols, rens); c.prom = null;
    this.r.initTexture(this.tex[i]);
  }
  promedio(c, cols, rens) { const k = document.createElement('canvas'); k.width = cols; k.height = rens; const x = k.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, cols, rens); const d = x.getImageData(0, 0, cols, rens).data, p = new Float32Array(cols * rens * 3); for (let j = 0; j < cols * rens; j++) for (let q = 0; q < 3; q++) p[j * 3 + q] = lin(d[j * 4 + q] / 255); return (c.prom = { p, cols, rens }); }
  // Deja lista una escena antes de que se vea: compila aparte y la dibuja una vez en una esquina, para que no se trabe al llegar.
  async alista(esc, vale) {
    if (!this.lisM && this.piso) { this.lisM = true; const r = this.r, rt = this.rtv || (this.rtv = new THREE.WebGLRenderTarget(4, 4)), v = this.piso.visible, L = []; this.piso.visible = true; try { L.push(r.compileAsync(this.e, this.cam)); r.setRenderTarget(rt); L.push(r.compileAsync(this.e, this.cam)); } catch {} r.setRenderTarget(null); this.piso.visible = v; await Promise.race([Promise.all(L).catch(() => {}), espera(3000)]); }
    if (!esc || esc.lista) return; if (esc.adelanta) { esc.lista = true; await esc.adelanta(this, vale); return; } if (!esc.pinta || !esc.mundos) return; esc.lista = true; const r = this.r, rt = this.rtv || (this.rtv = new THREE.WebGLRenderTarget(4, 4));
    for (const q of esc.mundos()) { if (!vale()) return; q.arma(this); await espera(60); if (!vale()) return; const T = r.toneMapping, L = []; try { r.toneMapping = q.sinTono ? T : THREE.ACESFilmicToneMapping; L.push(r.compileAsync(q.e, q.cam)); r.setRenderTarget(rt); L.push(r.compileAsync(q.e, q.cam)); } catch {} r.setRenderTarget(null); r.toneMapping = T; await Promise.race([Promise.all(L).catch(() => {}), espera(4000)]); await espera(60); }
    for (const p of esc.muestras || [.02]) { if (!vale() || this.esc === esc) return; r.setViewport(0, 0, 4, 4); try { esc.pinta(this, p, 0); } catch {} r.setViewport(0, 0, this.w, this.h); if (this.esc) this.cuadro(0, this.up || 0); await espera(90); }
  }
  suelo() { this.w = innerWidth; this.h = innerHeight; this.dpr = 1; const s = this.piso = espejo(this, { ancho: 400, fondo: 400, fuerza: .6, color: [.003, .006, .014], cerca: 14, lejos: 46, borra: .014, res: this.movil ? .7 : .7 }); s.visible = false; this.e.add(s); }
  mide(w, h, dpr) { this.w = w; this.h = h; this.r.setPixelRatio(dpr); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.dpr = dpr; }

  // ---------- escritura por pieza ----------
  pon(i, x, y, z, sx, sy, sz, c, im = 0, luz = 0, tra = 0) { const B = this.B; B.px[i] = x; B.py[i] = y; B.pz[i] = z; B.qx[i] = B.qy[i] = B.qz[i] = 0; B.qw[i] = 1; B.sx[i] = sx; B.sy[i] = sy; B.sz[i] = sz; B.tr[i] = c[0]; B.tg[i] = c[1]; B.tb[i] = c[2]; B.im[i] = im; B.luz[i] = luz; B.tra[i] = tra; }
  gira(i, ang, eje) { const s = Math.sin(ang / 2), B = this.B; B.qw[i] = Math.cos(ang / 2); if (eje === 0) { B.qx[i] = s; B.qy[i] = B.qz[i] = 0; } else if (eje === 1) { B.qy[i] = s; B.qx[i] = B.qz[i] = 0; } else { B.qx[i] = s * S2; B.qy[i] = s * S2; B.qz[i] = 0; } }
  giraY(i, a) { const B = this.B; B.qx[i] = 0; B.qz[i] = 0; B.qy[i] = Math.sin(a / 2); B.qw[i] = Math.cos(a / 2); }
  giraE(i, ax, ay, az) { const c1 = Math.cos(ax / 2), s1 = Math.sin(ax / 2), c2 = Math.cos(ay / 2), s2 = Math.sin(ay / 2), c3 = Math.cos(az / 2), s3 = Math.sin(az / 2), B = this.B; B.qx[i] = s1 * c2 * c3 + c1 * s2 * s3; B.qy[i] = c1 * s2 * c3 - s1 * c2 * s3; B.qz[i] = c1 * c2 * s3 + s1 * s2 * c3; B.qw[i] = c1 * c2 * c3 - s1 * s2 * s3; }
  esconde(i, x = 0, y = 0, z = 0) { const B = this.B; B.px[i] = x; B.py[i] = y; B.pz[i] = z; B.sx[i] = B.sy[i] = B.sz[i] = 0; B.qx[i] = B.qy[i] = B.qz[i] = 0; B.qw[i] = 1; B.luz[i] = B.tra[i] = 0; }
  celda(i, u, v, w, h) { const a = this.aCel.array, k = i * 4; a[k] = u; a[k + 1] = v; a[k + 2] = w; a[k + 3] = h; }
  caras(i, f, b, eje) { const a = this.aCar.array, k = i * 4; a[k] = f; a[k + 1] = b; a[k + 2] = eje; }

  // ---------- cambio de escena: las mismas piezas vuelan a su nuevo lugar ----------
  cambia(esc, dur = 1.15) {
    if (esc === this.esc) return; const vieja = this.esc; vieja?.sale?.(this);
    if (vieja && !vieja.pinta && !esc?.pinta && this.vReal && dur > 0 && !this.quieto) { this.foto(); this.mezcla = 0; this.durM = dur; this.vAnt = { ...this.vReal }; this.luzAnt = this.ambReal; } else this.mezcla = 1;
    this.esc = esc; this.ponTajo(0, 0, 0, 1, 0); esc?.entra?.(this);
  }
  foto() { // congela lo que se ve, ya con el color promedio de cada pieza
    const A = this.A, S = this.S || (this.S = {}); for (const k in CAMPOS) S[k] = Float32Array.from(this.V?.[k] || A[k]);
    const ca = this.aCar.array, ce = this.aCel.array; for (let i = 0; i < this.N; i++) if (S.im[i] > .02) { const p = this.prom[Math.abs(S.qw[i]) > S2 ? ca[i * 4] : ca[i * 4 + 1]]; if (p) { const x = fij(Math.floor((ce[i * 4] + ce[i * 4 + 2] / 2) * p.cols), 0, p.cols - 1), y = fij(Math.floor((1 - ce[i * 4 + 1] - ce[i * 4 + 3] / 2) * p.rens), 0, p.rens - 1), j = (y * p.cols + x) * 3; S.tr[i] = p.p[j]; S.tg[i] = p.p[j + 1]; S.tb[i] = p.p[j + 2]; } S.im[i] = 0; }
  }
  cuadro(dt, p) {
    this.up = p; this.dt = dt; this.t += dt; const R = this.raton; R.sx += (R.x * .5 - R.sx) * Math.min(1, dt * 2.2); R.sy += (R.y * .5 - R.sy) * Math.min(1, dt * 2.2); if (!this.esc) return; if (this.esc.pinta) { this.esc.pinta(this, p, dt); return; }
    this.amb = { sol: 2.15, env: .68, piso: 0, pisoY: 0, sombra: 34, sx: -11, sy: 15, sz: 17, fx: -12, fy: 9, fr: 44, fk: .1, lisa: 0 };
    this.esc.cuadro(this, p, dt);
    if (this.mezcla < 1) this.mezcla = Math.min(1, this.mezcla + dt / this.durM);
    const B = this.B, M = this.im.instanceMatrix.array, T = this.aTin.array, L = this.aLuz.array, Cc = this.aCar.array, k0 = this.mezcla, S = this.S; let V = B;
    if (k0 < 1) {
      V = this.V2 || (this.V2 = Object.fromEntries(Object.keys(CAMPOS).map((k) => [k, new Float32Array(this.N)])));
      for (let i = 0; i < this.N; i++) {
        const d = azar(i) * .35, k = golpe((k0 * 1.35 - d)), j = 1 - k, sb = Math.sin(PI * k);
        V.px[i] = S.px[i] * j + B.px[i] * k; V.py[i] = S.py[i] * j + B.py[i] * k; V.pz[i] = S.pz[i] * j + B.pz[i] * k + sb * (2 + azar(i + 9) * 5) * (this.vuelo ?? 1);
        let d2 = S.qx[i] * B.qx[i] + S.qy[i] * B.qy[i] + S.qz[i] * B.qz[i] + S.qw[i] * B.qw[i]; const sg = d2 < 0 ? -1 : 1; let x = S.qx[i] * j * sg + B.qx[i] * k, y = S.qy[i] * j * sg + B.qy[i] * k + sb * .35 * (azar(i + 3) - .5), z = S.qz[i] * j * sg + B.qz[i] * k + sb * .3 * (azar(i + 5) - .5), w = S.qw[i] * j * sg + B.qw[i] * k; const n = 1 / (Math.hypot(x, y, z, w) || 1); V.qx[i] = x * n; V.qy[i] = y * n; V.qz[i] = z * n; V.qw[i] = w * n;
        for (const c of ['sx', 'sy', 'sz', 'tr', 'tg', 'tb', 'luz', 'tra']) V[c][i] = S[c][i] * j + B[c][i] * k; V.im[i] = B.im[i] * fij((k - .55) / .4);
      }
    }
    this.V = V;
    for (let i = 0, o = 0, q = 0; i < this.N; i++, o += 16, q += 4) {
      const x = V.qx[i], y = V.qy[i], z = V.qz[i], w = V.qw[i], x2 = x + x, y2 = y + y, z2 = z + z, xx = x * x2, xy = x * y2, xz = x * z2, yy = y * y2, yz = y * z2, zz = z * z2, wx = w * x2, wy = w * y2, wz = w * z2, a = V.sx[i], b = V.sy[i], c = V.sz[i];
      M[o] = (1 - yy - zz) * a; M[o + 1] = (xy + wz) * a; M[o + 2] = (xz - wy) * a; M[o + 4] = (xy - wz) * b; M[o + 5] = (1 - xx - zz) * b; M[o + 6] = (yz + wx) * b; M[o + 8] = (xz + wy) * c; M[o + 9] = (yz - wx) * c; M[o + 10] = (1 - xx - yy) * c; M[o + 12] = V.px[i]; M[o + 13] = V.py[i]; M[o + 14] = V.pz[i]; M[o + 15] = 1;
      T[q] = V.tr[i]; T[q + 1] = V.tg[i]; T[q + 2] = V.tb[i]; T[q + 3] = V.im[i]; L[i] = V.luz[i]; Cc[q + 3] = V.tra[i];
    }
    this.im.instanceMatrix.needsUpdate = this.aTin.needsUpdate = this.aLuz.needsUpdate = this.aCar.needsUpdate = this.aCel.needsUpdate = true;
    // cámara y luz
    const v = this.vista, u = k0 < 1 && this.vAnt ? suave(k0 * 1.15) : 1, c = this.vReal = {}; for (const k of ['x', 'y', 'z', 'tx', 'ty', 'tz', 'fov', 'par', 'giro']) c[k] = u < 1 ? mez(this.vAnt[k], v[k], u) : v[k];
    const am = this.ambReal = {}; for (const k in this.amb) am[k] = u < 1 && this.luzAnt ? mez(this.luzAnt[k], this.amb[k], u) : this.amb[k];
    const D = Math.hypot(c.x - c.tx, c.y - c.ty, c.z - c.tz), pr = this.quieto ? 0 : c.par; this.cam.fov = c.fov; this.cam.up.set(Math.sin(c.giro), Math.cos(c.giro), 0); this.cam.position.set(c.x + R.sx * D * .075 * pr, c.y + R.sy * D * .05 * pr, c.z); this.cam.lookAt(c.tx, c.ty, c.tz); this.cam.updateProjectionMatrix(); this.cam.updateMatrixWorld();
    const l = this.sol; l.intensity = am.sol; this.e.environmentIntensity = am.env; l.target.position.set(c.tx, c.ty, c.tz); const ss = am.sombra; l.position.set(c.tx + am.sx * ss / 20, c.ty + am.sy * ss / 20, c.tz + am.sz * ss / 20); const oc = l.shadow.camera; if (oc.right !== ss) { oc.left = -ss; oc.right = ss; oc.top = ss; oc.bottom = -ss; oc.near = .5; oc.far = ss * 6; oc.updateProjectionMatrix(); }
    this.piso.visible = am.piso > .01; this.piso.material.uniforms.uF.value = am.piso; this.piso.material.uniforms.uO.value.set(c.tx, 0, c.tz); this.piso.material.uniforms.uR.value.set(am.sombra * .5, am.sombra * 1.6); this.piso.position.y = am.pisoY;
    this.uni.uFoco.value.set(am.fx, am.fy, am.fr, am.fk); this.uni.uLisa.value = am.lisa;
    this.r.render(this.e, this.cam);
  }
  rayo(x, y, z0 = 0) { // punto del plano z=z0 bajo un pixel de pantalla
    const v = this._v || (this._v = new THREE.Vector3()); v.set(x / this.w * 2 - 1, 1 - y / this.h * 2, .5).unproject(this.cam).sub(this.cam.position); const k = (z0 - this.cam.position.z) / v.z; return { x: this.cam.position.x + v.x * k, y: this.cam.position.y + v.y * k };
  }
  proyecta(x, y, z) { const v = this._p || (this._p = new THREE.Vector3()); v.set(x, y, z).project(this.cam); return { x: (v.x + 1) / 2 * this.w, y: (1 - v.y) / 2 * this.h, z: v.z }; }
}

// ---------- rejilla de piezas que se voltean solas cuando les toca otra cara ----------
export class Persiana {
  constructor(cols, rens, base = 0) { this.base = base; this.arma(cols, rens); this.ritmo = 1; this.eje = 2; this.golpes = 0; }
  arma(c, r) { const n = this.n = c * r; this.cols = c; this.rens = r; this.act = new Uint8Array(n); this.sig = new Uint8Array(n); this.v = new Float32Array(n); this.ret = new Float32Array(n); this.onda = new Float32Array(n); this.vel = new Float32Array(n); for (let i = 0; i < n; i++) this.vel[i] = .85 + azar(i) * .35; }
  llena(f) { this.act.fill(f); this.sig.fill(f); this.v.fill(0); }
  // quiere(i, cx, cy) -> ranura; pos(i, cx, cy) -> {x,y,z,s}; celdas en fracción de la imagen
  mueve(m, dt, o) {
    const { cols, rens, base } = this, { x = 0, y = 0, z = 0, paso = 1, grueso = .42, hueco = .016, quiere, relieve, margen = 0, marY = margen, luz = 0, alza = .62 } = o; const iw = o.iw || cols - margen * 2, ih = o.ih || rens - marY * 2, rit = m.quieto ? 80 : this.ritmo; let g = 0; const bl = [1, 1, 1];
    for (let r = 0, k = 0; r < rens; r++) for (let c = 0; c < cols; c++, k++) {
      const i = base + k, cx = (c + .5 - margen) / iw, cy = (r + .5 - marY) / ih;
      if (this.v[k] === 0) { const q = quiere(k, cx, cy, c, r); if (q !== this.act[k]) { this.sig[k] = q; this.v[k] = .0001; g++; } }
      if (this.v[k] > 0) { this.v[k] += dt * 1.75 * rit * this.vel[k]; if (this.v[k] >= 1) { this.v[k] = 0; this.act[k] = this.sig[k]; } }
      const a = golpe(this.v[k]), al = Math.sin(PI * a); let on = this.onda[k]; if (on) { this.onda[k] = on = Math.abs(on) < .004 ? 0 : on * Math.exp(-dt * 5); }
      const rel = relieve ? relieve(k, cx, cy, c, r) : 0;
      m.pon(i, x + (c - (cols - 1) / 2) * paso, y - (r - (rens - 1) / 2) * paso, z + (al * alza + rel - on) * paso, paso * (1 - hueco), paso * (1 - hueco), paso * grueso, bl, 1, luz);
      m.gira(i, PI * a, this.eje); m.caras(i, this.act[k], this.v[k] > 0 ? this.sig[k] : this.act[k], this.eje);
      m.celda(i, (c - margen) / iw, 1 - (r + 1 - marY) / ih, 1 / iw, 1 / ih);
    }
    this.golpes = g; return g;
  }
  resto(m, desde = this.base + this.n) { for (let i = desde; i < m.N; i++) m.esconde(i, (azar(i) - .5) * 40, (azar(i + 1) - .5) * 24, -14); }
}
