// Piso pulido que refleja lo que tiene encima, y luz tomada de lugares reales (Poly Haven, CC0).
import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { bytes } from './fotos.js';

// El reflejo se dibuja a menos resolución que la pantalla: va borroso de todos modos.
export function espejo(m, { ancho = 80, fondo = 80, fuerza = .5, color = [.012, .02, .04], cerca = 8, lejos = 34, borra = .012, res = .5, opaco = 0, lineas = 0 } = {}) {
  res *= m.movil ? .7 : .65; const W = Math.round(Math.min(1280, m.w * m.dpr) * res), H = Math.round(Math.min(800, m.h * m.dpr) * res);
  const r = new Reflector(new THREE.PlaneGeometry(ancho, fondo), { textureWidth: W, textureHeight: H, clipBias: .003, multisample: 0, shader: { name: 'piso',
    uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, uF: { value: fuerza }, uC: { value: new THREE.Vector3(...color) }, uR: { value: new THREE.Vector2(cerca, lejos) }, uB: { value: borra }, uO: { value: new THREE.Vector3() }, uOp: { value: opaco }, uL: { value: lineas }, uSol: { value: 1 } },
    vertexShader: 'uniform mat4 textureMatrix; varying vec4 vU; varying vec3 vP; void main(){ vU = textureMatrix*vec4(position,1.); vec4 w = modelMatrix*vec4(position,1.); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uF,uB,uOp,uL,uSol; uniform vec3 uC,uO; uniform vec2 uR; varying vec4 vU; varying vec3 vP;
      float az(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float ru(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(az(i),az(i+vec2(1,0)),f.x),mix(az(i+vec2(0,1)),az(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec2 u = vU.xy/vU.w; float n = ru(vP.xz*.9)*.6+ru(vP.xz*3.7)*.3+ru(vP.xz*15.)*.1; float g = uB*(.45+n*1.1); vec4 s = vec4(0.); float tw=0.; float j = az(gl_FragCoord.xy)*.6;
        for(int i=0;i<10;i++){ float k = (float(i)+j)/10.; float a = k*23.; vec2 o = vec2(cos(a)*.55, sin(a)*1.5)*g*sqrt(k); float w = 1.-k*.55; s += min(texture2D(tDiffuse,u+o),vec4(1.6))*w; tw += w; } s /= tw;
        float d = length(vP.xz-uO.xz); float al = 1.-smoothstep(uR.x,uR.y,d); vec3 V = normalize(cameraPosition-vP); float fr = mix(.32,1.,pow(1.-max(V.y,0.),3.));
        float l = 0.; if(uL>0.){ float q = fract((vP.x-vP.z*.577)*.5); float b = smoothstep(.03,0.,abs(abs(vP.z-uL)-.0)-.1); l = b*smoothstep(.49,.5,q)*(.5+.5*n); }
        vec3 c = uC*(.75+n*.5)*uSol + s.rgb*uF*fr*(.6+.5*n) + vec3(.85,.006,.02)*l*.5*uSol; gl_FragColor = vec4(c, mix(al*max(.35,clamp(s.a*fr+.25,0.,1.)),al,uOp));
#include <tonemapping_fragment>
#include <colorspace_fragment>
      }` } });
  r.material.transparent = true; r.material.depthWrite = false; r.rotation.x = -Math.PI / 2; r.renderOrder = 2; return r;
}

const cache = {}, DAT = {};
// Si se perdió la tarjeta de video, la luz ya armada no sirve: se vuelve a armar con el lienzo nuevo.
export const olvidaLuz = () => { for (const k in cache) delete cache[k]; };
// La luz viene en archivo aparte; se pide cuando se acerca la primera escena que la usa.
export const cargaLuz = (n) => DAT[n] || (DAT[n] = bytes('e-' + n, `recursos/luz/${n}.bin`).then((a) => { DAT[n].a = a; return a; }).catch(() => null));
export const luces = () => Promise.all(['estudio'].map(cargaLuz));
// Entorno de luz: bytes RGBE de un panorama real de 512×256.
export function entorno(m, n) {
  if (cache[n]) return cache[n]; const s = DAT[n]?.a; if (!s) return null; const N = s.length / 4, d = new Float32Array(N * 4), W = 512, H = N / W;
  for (let i = 0; i < N; i++) { const y = (i / W) | 0, j = ((H - 1 - y) * W + i % W) * 4, e = Math.pow(2, s[i * 4 + 3] - 136); for (let k = 0; k < 3; k++) d[j + k] = Math.min(60, s[i * 4 + k] * e); d[j + 3] = 1; }
  const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat, THREE.FloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.colorSpace = THREE.LinearSRGBColorSpace; t.needsUpdate = true;
  const g = new THREE.PMREMGenerator(m.r), e = g.fromEquirectangular(t).texture; g.dispose(); t.dispose(); return (cache[n] = e);
}
