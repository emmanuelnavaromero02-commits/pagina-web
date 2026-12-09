// Software Factory© 2: una ciudad de pantallas que se construye sola. Desde arriba es un 2.
import * as THREE from 'three';
import { fij, suave, entre, mez, azar } from './muro.js';
import { lienzo, F } from './lienzos.js';
import { pintarPantalla } from './pantallas.js';
import { COSAS, BANCO } from './ejemplos.js';

const CC = 4, CR = 4; // pantallas del atlas
const ATLAS = {}; // la película y la vista de cerca usan el mismo atlas: se pinta una sola vez
export class Ciudad {
  constructor() { this.tipo = 'ciudad'; this.q = 0; this.auto = 0; }
  arma(m) {
    if (this.e) return; const e = this.e = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(38, 1, .02, 400);
    // atlas de pantallas, de noche
    const w = m.movil ? 384 : 512, h = Math.round(w * 1.25); let t = ATLAS[w]; if (!t) { const at = lienzo(w * CC, h * CR), x = at.getContext('2d'), L = []; for (const k in COSAS) for (const v of ['autorizar', 'consultar', 'registrar']) L.push(COSAS[k][v]); L.push(BANCO); const ord = [0, 1, 3, 12, 4, 7, 10, 2, 6, 9, 5, 11, 8, 12, 3, 1];
    for (let i = 0; i < CC * CR; i++) { const c = lienzo(w, h), cx = c.getContext('2d'), k = w / 400; cx.setTransform(k, 0, 0, k, 0, 0); const s = L[ord[i] % L.length]; pintarPantalla(cx, { w: 400, h: 500, movil: true, u: .84, seguro: { t: 0, r: 0, b: 0, l: 0 } }, s, { sel: i > 11 ? 1 : 0 }, 'noche'); x.drawImage(c, (i % CC) * w, Math.floor(i / CC) * h); }
    t = ATLAS[w] = new THREE.CanvasTexture(at); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8, m.r.capabilities.getMaxAnisotropy()); t.minFilter = THREE.LinearMipmapLinearFilter; } this.tex = t;
    // planta: el número 2 hecho manzanas
    const gw = m.movil ? 34 : 46, gh = Math.round(gw * 1.28), g = lienzo(gw, gh), gx = g.getContext('2d', { willReadFrequently: true }); gx.fillStyle = '#fff'; gx.font = `900 ${gh * 1.36}px ${F.a}, Arial`; gx.textAlign = 'center'; gx.textBaseline = 'alphabetic'; const me = gx.measureText('2'), an = me.actualBoundingBoxRight + me.actualBoundingBoxLeft, al = me.actualBoundingBoxAscent + me.actualBoundingBoxDescent; gx.save(); gx.translate(gw / 2, gh); gx.scale(gw / an, gh / al); gx.fillText('2', (me.actualBoundingBoxLeft - me.actualBoundingBoxRight) / 2, -me.actualBoundingBoxDescent); gx.restore();
    const d = gx.getImageData(0, 0, gw, gh).data, P = []; const paso = this.paso = m.movil ? 1.36 : 1; for (let r = 0; r < gh; r++) for (let c = 0; c < gw; c++) if (d[(r * gw + c) * 4 + 3] > 120) P.push([(c - (gw - 1) / 2) * paso, (r - gh + 1) * paso, c, r]);
    this.W = gw * paso; this.H = gh * paso; const n = this.n = P.length, G = new THREE.BoxGeometry(1, 1, 1); G.translate(0, .5, 0); const a = new Float32Array(n * 4), b = new Float32Array(n * 4);
    // la torre protagonista: la del frente, cerca del centro
    let best = 0, bd = 1e9; P.forEach((p, i) => { const dd = Math.abs(p[0] + gw * .04) + Math.abs(p[1]) * 30; if (dd < bd) { bd = dd; best = i; } }); this.foco = P[best];
    P.forEach((p, i) => { const ba = azar(Math.floor(p[2] / 5) * 31 + Math.floor(p[3] / 5) * 17 + 3); let al = 1.08 + Math.round(Math.pow(azar(i * 3 + 1), 1.7) * 3 + ba * 1.3 + (azar(i * 7) > .93 ? 2.4 : 0)) * 1.075; if (i === best) al = 4 * 1.075; else if (Math.hypot(p[0] - this.foco[0], p[1] - this.foco[1]) < 1.6 * paso) al = Math.min(al, 3 * 1.075); a.set([p[0], p[1], al, azar(i + 50)], i * 4); b.set([i === best ? 1 : 0, azar(i * 5 + 2), Math.hypot(p[0] - this.foco[0], p[1] - this.foco[1]) / this.H, (p[0] / this.W + .5) * .6 + (1 + p[1] / this.H) * .4], i * 4); });
    G.setAttribute('aT', new THREE.InstancedBufferAttribute(a, 4)); G.setAttribute('aX', new THREE.InstancedBufferAttribute(b, 4));
    const ig = new THREE.InstancedBufferGeometry(); ig.index = G.index; for (const k in G.attributes) ig.setAttribute(k, G.attributes[k]); ig.instanceCount = n;
    const U = this.U = { uA: { value: t }, uT: { value: 0 }, uQ: { value: 0 }, uTecho: { value: 0 }, uFoco: { value: 0 }, uEsp: { value: 1 }, uCam: { value: new THREE.Vector3() }, uNiebla: { value: 40 }, uRaton: { value: new THREE.Vector2(99, 99) }, uPaso: { value: paso }, uFade: { value: 1 } };
    const mat = (esp) => new THREE.ShaderMaterial({ uniforms: { ...U, uEsp: { value: esp } }, side: esp < 0 ? THREE.BackSide : THREE.FrontSide, vertexShader: `
      attribute vec4 aT, aX; uniform float uT,uEsp,uTecho,uPaso; uniform vec2 uRaton; varying vec3 vP; varying vec3 vN; varying vec2 vC; varying vec4 vX; varying vec4 vTi; varying float vAl;
      void main(){ float h = aT.z; float o = sin(uT*(.5+aT.w*.7)+aT.w*40.)*.5+.5; h *= 1. + (o-.3)*.3*(1.-aX.x)*smoothstep(.0,.6,uTecho); float dr = length(aT.xy-uRaton); h += 2.6*exp(-dr*dr*.05)*uTecho; vAl = h;
        vec3 p = vec3(position.x*.86*uPaso, position.y*h, position.z*.86*uPaso); vec3 w = vec3(p.x+aT.x, p.y, p.z+aT.y); vP = w; vN = normal; vX = aX; vTi = aT;
        float lado = abs(normal.x)>.5 ? -position.z*sign(normal.x) : position.x*sign(normal.z+.0001); vC = vec2(lado+.5, p.y/(1.075*uPaso)); w.y *= uEsp; gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }`, fragmentShader: `
      uniform sampler2D uA; uniform float uT,uQ,uTecho,uFoco,uEsp,uNiebla,uFade; uniform vec3 uCam; varying vec3 vP; varying vec3 vN; varying vec2 vC; varying vec4 vX; varying vec4 vTi; varying float vAl;
      float az(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      void main(){
        vec3 col = vec3(.0025,.004,.009); float cara = step(abs(vN.y),.5);
        float prende = smoothstep(vX.z-.01, vX.z+.03, uQ*1.25);
        if(cara>.5){
          vec2 c = vC; float piso = floor(c.y); vec2 f = vec2(c.x, fract(c.y)); float id = az(vec2(vTi.w*91.+piso, vN.x*3.+vN.z*7.+piso*1.7));
          bool es = vX.x>.5 && piso>.5 && piso<1.5 && vN.z>.5; if(es) prende = 1.; else prende *= step(.001,uQ);
          float ciclo = 5.+id*7., tt = uT+id*60.; float n = floor(tt/ciclo), av = fract(tt/ciclo); if(es){ av = min(uFoco,.9); n = 0.; id = .0; }
          float cual = floor(az(vec2(id*37.,n))*16.); if(es) cual = 0.; else if(vX.x>.5) cual = mod(piso*5.+3.+n,11.)+1.;
          vec2 cel = vec2(mod(cual,4.), floor(cual/4.)); vec2 m = (f-.5)/vec2(.93,.93)+.5; float den = step(0.,m.x)*step(m.x,1.)*step(0.,m.y)*step(m.y,1.);
          vec2 uv = (cel + vec2(m.x, 1.-m.y))/4.; uv.y = 1.-uv.y; vec3 im = textureGrad(uA, uv, dFdx(vC*vec2(1.,-1.))/4., dFdy(vC*vec2(1.,-1.))/4.).rgb;
          vec2 pz = floor(m*vec2(16.,20.)); float ord = (1.-pz.y/20.)*.7 + az(pz+n)*.3; float con = smoothstep(.0,.62,av)*1.12; float esta = step(ord, con); float borde = smoothstep(.05,0.,abs(ord-con))*step(con,1.05);
          vec2 fp = abs(fract(m*vec2(16.,20.))-.5); float junta = 1.-.35*smoothstep(.44,.5,max(fp.x,fp.y))*(1.-smoothstep(.8,1.,con));
          float sal = 1.-smoothstep(.96,1.,av)*(vX.x>.5?0.:1.);
          col += (im*1.15*esta*junta + vec3(.75,.86,1.)*borde*.9 + vec3(.0045,.0075,.016)*(1.-esta)*(es?smoothstep(0.,.06,uFoco):1.))*den*prende*sal; col = col*prende + vec3(.006,.009,.018)*(1.-den)*(es?smoothstep(0.,.2,uQ):prende);
        } else if(vN.y>.5) {
          float bl = fract(vTi.w*9.+floor(uT*.6+vTi.w*9.)*.37); float ola = smoothstep(vX.w-.02,vX.w+.06,uTecho*1.15); float frente = exp(-pow((vX.w-uTecho*1.15)*9.,2.))*step(uTecho,.99); vec3 luz = mix(vec3(.80,.87,1.), vec3(1.), vTi.w)*(.72+.28*step(.25,bl)); if(vX.x>.5) luz = vec3(1.25,.01,.02)*(.65+.35*step(.5,fract(uT*.9)));
          float pa = fract(uT*.075)*2.4-.7, dg = vX.w-pa; float en = smoothstep(0.,.03,dg)*(1.-smoothstep(.455,.465,dg))*smoothstep(.97,1.,uTecho); float bn = floor(clamp(dg/.46,0.,.999)*6.); vec3 cl = bn<1.?vec3(.0,.06,.55):bn<2.?vec3(.0,.42,.82):bn<3.?vec3(.06,.42,.02):bn<4.?vec3(1.,.42,.01):bn<5.?vec3(.95,.14,.01):vec3(.95,.004,.016); if(vX.x<.5) luz = mix(luz, cl*(.8+.35*vTi.w), en); col += luz*ola + vec3(.7,.85,1.)*frente*.8; col += vec3(.004,.006,.012);
        }
        if(uQ<.001){ if(cara<.5 || vX.x<.5) col = vec3(0.); else col *= smoothstep(0.,.06,uFoco); }
        if(uEsp<0.){ float dist = vP.y; col *= .34*exp(-dist*.55); }
        float d = length(vP*vec3(1.,uEsp,1.)-uCam); col *= exp(-pow(d/uNiebla,2.2)); gl_FragColor = vec4(col*uFade,1.);
#include <colorspace_fragment>
      }` });
    const A = new THREE.Mesh(ig, mat(1)), R = new THREE.Mesh(ig, mat(-1)); A.frustumCulled = R.frustumCulled = false; this.R = R; e.add(A, R);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position,1.); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }', fragmentShader: 'varying vec3 vP; void main(){ vec2 g = abs(fract(vP.xz*.5)-.5); float l = smoothstep(.49,.5,max(g.x,g.y)); gl_FragColor = vec4(vec3(.002,.004,.010)+l*.006, .62); }' })); s.rotation.x = -Math.PI / 2; s.position.y = -.002; s.renderOrder = 2; e.add(s);
  }
  mundos() { this.sinTono = true; return [this]; } mide() {}
  calienta(m) { this.arma(m); try { m.r.compileAsync?.(this.e, this.cam); m.r.initTexture(this.tex); } catch {} }
  entra(m) { this.arma(m); this.q = 0; this.auto = this.auto || 0; m.canvas.style.background = '#000205'; }
  sale(m) { m.canvas.style.background = ''; }
  // q: avance de la película, 0 a 1
  pinta(m, q, dt, fade = 1) {
    this.arma(m); this.U.uFade.value = fade; const U = this.U, c = this.cam, f = this.foco, mo = m.w < m.h, R = m.raton; this.t = (this.t || 0) + dt; U.uT.value = this.t + 20; const z0 = f[1] + .43 * this.paso, y0 = 1.5 * 1.075 * this.paso;
    U.uFoco.value = fij((q - .135) / .2); U.uQ.value = entre(.34, .6, q) * 1.1; const te = entre(.74, .92, q); U.uTecho.value = te * (this.luz ?? 1);
    c.aspect = m.w / m.h; c.fov = mo ? 52 : 38; const tf = Math.tan(c.fov * Math.PI / 360);
    const vh = mo ? Math.max(.86 * this.paso * 1.1 / c.aspect, 1.075 * this.paso * 1.5) : 1.075 * this.paso * 1.2, llena = vh * .5 / tf; // una sola pantalla entera en la vista
    const ox = mo ? 0 : -vh * c.aspect * .225, oy = mo ? vh * .035 : vh * .03;
    // tramos de cámara: pegada al vidrio, atrás por la calle, arriba, y encima
    const cz = -this.H * .5, K = [
      [0, f[0] + ox, y0 + oy, z0 + llena, f[0] + ox, y0 + oy, z0], [.34, f[0] + ox, y0 + oy, z0 + llena * 1.05, f[0] + ox, y0 + oy, z0],
      [.48, f[0] - .4, 1.15, z0 + 4.6, f[0] - .2, 1.75, z0 - 1], [.62, f[0] + 6, .9, z0 + 11.5, f[0] + 1, 2.9, z0 - 8],
      [.76, 7, 25, z0 + 24, 0, 0, cz + 6], [.93, 0, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0, 0]];
    const cor = fij((780 - m.h) / 110), alt = mo ? Math.max(this.W * .6 / (tf * c.aspect), this.H / tf * mez(.98, 1.16, cor)) : this.H * .6 / tf; const dx = mo ? 0 : -this.W * .5, dz = mo ? this.H * mez(.25, .38, cor) : 0; K[5] = [.93, dx, alt, cz + dz + 9, dx, 0, cz + dz]; K[6] = [1, dx, alt * .98, cz + dz + 7, dx, 0, cz + dz];
    let i = 0; while (i < K.length - 2 && q > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], k = suave((q - a[0]) / (b[0] - a[0])), g = (j) => { if (j < 4 && i > 0 && i < 4) { const l = mez(Math.log(Math.abs(a[j]) + 1), Math.log(Math.abs(b[j]) + 1), k); if (j === 2) return Math.exp(l) - 1; } return mez(a[j], b[j], k); };
    const pa = m.quieto ? 0 : entre(.36, .5, q), D = Math.hypot(g(1) - g(4), g(2) - g(5), g(3) - g(6)); const de = Math.sin(this.t * .13) * .02 * te; c.position.set(g(1) + (R.sx * .05 + de) * D * pa, g(2) + R.sy * .03 * D * pa, g(3) - R.sy * .03 * D * pa * te); c.up.set(0, 1 - te * .999, -te).normalize(); c.lookAt(g(4), g(5), g(6)); c.updateProjectionMatrix(); c.updateMatrixWorld(); U.uCam.value.copy(c.position); U.uNiebla.value = mez(26, alt * 2.4, entre(.58, .8, q)); this.R.visible = te < .9;
    if (te > .5 && R.activo && m.t - (R.t ?? -9) < 3) { const v = new THREE.Vector3(R.px / m.w * 2 - 1, 1 - R.py / m.h * 2, .5).unproject(c).sub(c.position), s = -c.position.y / v.y; const X = c.position.x + v.x * s, Z = c.position.z + v.z * s, u = U.uRaton.value; if (u.x > 90) u.set(X, Z); u.x += (X - u.x) * Math.min(1, dt * 6); u.y += (Z - u.y) * Math.min(1, dt * 6); }
    m.r.setClearColor(0x000205, 1); m.r.render(this.e, c); m.r.setClearColor(0, 0);
  }
}

// La página de la 2 hace el viaje al revés: del número a la calle y de la calle a una sola aplicación.
export class Adentro extends Ciudad {
  muestras = [.02, .3, .6, .97];
  entra(m) { super.entra(m); this.ve = m.quieto ? 9 : 0; }
  pinta(m, p, dt) { this.ve += dt; this.luz = suave(fij((this.ve - .25) / 2.6)); const T = [[0, 1], [.1, .94], [.3, .78], [.48, .64], [.66, .5], [.88, .345], [1, .335]]; let i = 0; while (i < T.length - 2 && p > T[i + 1][0]) i++; super.pinta(m, mez(T[i][1], T[i + 1][1], fij((p - T[i][0]) / (T[i + 1][0] - T[i][0]))), dt); }
}
