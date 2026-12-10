/* =====================================================================
   LEO 3D — modelo 3D del oficial (generado con TRELLIS a partir de la
   ilustración) con cara animada.
   ---------------------------------------------------------------------
   - El modelo (leo/leo3d.glb, ~25.000 triángulos) gira siguiendo el cursor.
   - Ojos y boca se pintan en vivo sobre la cara con una proyección frontal:
     los ojos siguen el cursor, parpadean y la boca se mueve con la voz.
   - El brazo que saluda se mueve doblando la malla desde el codo.
   - El lienzo de la cara solo se actualiza cuando cambia algo.

   Este archivo es la FUENTE. La página usa la versión compactada
   leo/leo3d.mjs. Para regenerarla (con Node instalado):
     npm i three esbuild
     npx esbuild fuente/leo3d.src.mjs --bundle --minify --format=esm --outfile=leo/leo3d.mjs
   ===================================================================== */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, ShaderMaterial, CanvasTexture,
  LinearFilter, NoColorSpace, LinearSRGBColorSpace, Vector3, Vector4, Vector2
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

// ----- Medidas del modelo (coordenadas del modelo, alto total = 1) -----
const CARA = [-0.15, 0.12, 0.30, 0.30];      // zona de la cara que se pinta: x, y, ancho, alto
const CODO = [-0.285, -0.115];               // pivote del brazo que saluda
const LIENZO = 512;                          // tamaño del lienzo de la cara
// Posiciones en el lienzo (px de 512)
const OJOS = [[202, 164], [373, 156]];
const BOCA = [290, 312];

const VERT = /* glsl */`
  uniform float uAng; uniform vec2 uPiv;
  varying vec2 vUv; varying vec3 vPos; varying vec3 vN; varying vec3 vNv;
  void main(){
    vUv = uv;
    vec3 p = position; vec3 n = normal;
    // Brazo levantado: peso según la zona (antebrazo y mano)
    float xlim = mix(-0.19, -0.13, smoothstep(0.08, 0.16, p.y));
    float w = smoothstep(-0.12, 0.0, p.y) * (1.0 - smoothstep(xlim - 0.03, xlim, p.x));
    float a = uAng * w; float c = cos(a), s = sin(a);
    vec2 d = p.xy - uPiv;
    p.xy = uPiv + vec2(c*d.x - s*d.y, s*d.x + c*d.y);
    n.xy = vec2(c*n.x - s*n.y, s*n.x + c*n.y);
    vPos = p; vN = n; vNv = normalize(normalMatrix * n);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }`;
const FRAG = /* glsl */`
  uniform sampler2D uMap; uniform sampler2D uCara; uniform vec4 uRect; uniform vec3 uLuz;
  varying vec2 vUv; varying vec3 vPos; varying vec3 vN; varying vec3 vNv;
  void main(){
    vec3 col = texture2D(uMap, vUv).rgb;
    vec2 cu = vec2((vPos.x - uRect.x) / uRect.z, (vPos.y - uRect.y) / uRect.w);
    if (cu.x > 0.0 && cu.x < 1.0 && cu.y > 0.0 && cu.y < 1.0 && vN.z > 0.2 && vPos.z > 0.04) {
      vec4 o = texture2D(uCara, cu);
      col = mix(col, o.rgb, o.a);
    }
    float dif = max(dot(normalize(vNv), normalize(uLuz)), 0.0);
    float borde = pow(1.0 - max(vNv.z, 0.0), 3.0);
    col = col * (0.80 + 0.32 * dif) + vec3(0.30, 0.50, 0.85) * borde * 0.25;
    gl_FragColor = vec4(col, 1.0);
  }`;

function cargarImg(src) {
  return new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = mal; i.src = src; });
}

export async function iniciarLeo3D(stage, G, dir = 'leo/') {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const [gltf, imgCara] = await Promise.all([
    new Promise((ok, mal) => loader.load(dir + 'leo3d.glb', ok, undefined, mal)),
    cargarImg(dir + 'leo3d-cara.webp')
  ]);

  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = LinearSRGBColorSpace;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.5 : 1.75));
  renderer.setClearColor(0x000000, 0);
  const cv = renderer.domElement; cv.className = 'leo3d';
  stage.appendChild(cv);

  const scene = new Scene();
  const cam = new PerspectiveCamera(24, 1, 0.05, 20);
  const raiz = new Group(); scene.add(raiz);
  const luz = new Vector3(-0.4, 0.6, 1);

  // Lienzo de la cara
  const lienzo = document.createElement('canvas'); lienzo.width = lienzo.height = LIENZO;
  const ctx = lienzo.getContext('2d');
  const texCara = new CanvasTexture(lienzo); texCara.colorSpace = NoColorSpace; texCara.minFilter = LinearFilter;

  let malla = null;
  gltf.scene.traverse(o => { if (o.isMesh && !malla) malla = o; });
  if (!malla) throw new Error('El modelo no tiene malla');
  const mapa = malla.material.map; if (mapa) mapa.colorSpace = NoColorSpace;
  malla.geometry.computeVertexNormals();
  const uniformes = {
    uMap: { value: mapa }, uCara: { value: texCara }, uLuz: { value: luz },
    uRect: { value: new Vector4(...CARA) }, uAng: { value: 0 }, uPiv: { value: new Vector2(...CODO) }
  };
  malla.material = new ShaderMaterial({ uniforms: uniformes, vertexShader: VERT, fragmentShader: FRAG });
  raiz.add(gltf.scene);

  // Encuadre: de la gorra a la cintura (en pantallas anchas y bajas, hasta el pecho)
  function medir() {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); cam.aspect = w / h;
    const ancho = w > h * 1.2;
    const arriba = 0.53, abajo = ancho ? -0.08 : -0.30;
    const altoVis = arriba - abajo, anchoVis = 0.78;
    const t = Math.tan((cam.fov / 2) * Math.PI / 180);
    const dist = Math.max((altoVis / 2) / t, (anchoVis / 2) / (t * cam.aspect)) * 1.02 + 0.18;
    const yc = (arriba + abajo) / 2;
    cam.position.set(0, yc, dist); cam.lookAt(0, yc, 0); cam.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(medir); ro.observe(stage); medir();

  // ----- Dibujo de ojos y boca -----
  const PIEL = '#b98c74';
  function ojo([x, y], ix, iy, parp) {
    ctx.save();
    ctx.beginPath(); ctx.ellipse(x, y, 33, 26, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#f3efeb'; ctx.fill();
    ctx.clip();
    const cx = x + ix, cy = y + 2 + iy;
    const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, 18);
    g.addColorStop(0, '#7a5232'); g.addColorStop(.75, '#4a2e19'); g.addColorStop(1, '#2a180c');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#120a06'; ctx.beginPath(); ctx.arc(cx, cy, 8.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.beginPath(); ctx.arc(cx - 6, cy - 7, 4.2, 0, Math.PI * 2); ctx.fill();
    const sg = ctx.createLinearGradient(0, y - 26, 0, y - 8);
    sg.addColorStop(0, 'rgba(60,35,25,.45)'); sg.addColorStop(1, 'rgba(60,35,25,0)');
    ctx.fillStyle = sg; ctx.fillRect(x - 35, y - 27, 70, 20);
    if (parp > 0.01) { ctx.fillStyle = PIEL; ctx.fillRect(x - 36, y - 28, 72, 56 * parp); }
    ctx.restore();
    ctx.lineCap = 'round';
    const yl = y - 24 + 48 * parp;
    ctx.strokeStyle = '#2b1a12'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x - 34, y - 2 + 4 * parp); ctx.quadraticCurveTo(x, yl - 8 * (1 - parp), x + 34, y - 4 + 4 * parp); ctx.stroke();
    if (parp < .8) { ctx.strokeStyle = 'rgba(90,55,40,.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 26, y + 18); ctx.quadraticCurveTo(x, y + 28, x + 26, y + 18); ctx.stroke(); }
  }
  function boca(o, an, serio) {
    const [bx, by] = BOCA, k = 1.9;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(-3 * Math.PI / 180); ctx.scale(k, k);
    const hw = 27 * an;
    if (o < 0.05) {
      ctx.strokeStyle = '#6e3326'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-hw, 0); ctx.quadraticCurveTo(0, serio ? 1.5 : 7, hw, 0); ctx.stroke();
    } else {
      const h = 3 + o * 27, top = -1 - o * 4;
      const f = new Path2D(`M${-hw} 0 Q0 ${top} ${hw} 0 Q${hw * .35} ${h} 0 ${h} Q${-hw * .35} ${h} ${-hw} 0Z`);
      ctx.fillStyle = '#4e1818'; ctx.fill(f);
      ctx.save(); ctx.clip(f);
      ctx.fillStyle = '#f7f2ee'; ctx.fillRect(-30, top - 6, 60, Math.min(9, 4 + o * 6));
      ctx.fillStyle = '#c0605f'; ctx.beginPath(); ctx.ellipse(0, h - 2, hw * .55, Math.max(0.1, h * .32), 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.strokeStyle = '#4a1e18'; ctx.lineWidth = 1.6; ctx.stroke(f);
    }
    ctx.restore();
  }
  let ultima = '';
  function dibujarCara(S) {
    const ix = S.gx * 9, iy = S.gy * 5;
    const clave = [ix.toFixed(1), iy.toFixed(1), S.parp.toFixed(2), S.ab.toFixed(3), S.an.toFixed(3), S.serio].join('|');
    if (clave === ultima) return; ultima = clave;
    ctx.clearRect(0, 0, LIENZO, LIENZO);
    ctx.drawImage(imgCara, 0, 0, LIENZO, LIENZO);
    OJOS.forEach(p => ojo(p, ix, iy, S.parp));
    boca(S.ab, S.an, S.serio);
    texCara.needsUpdate = true;
  }

  function render(S) {
    raiz.rotation.y = S.gx * 0.42 + Math.sin(S.t * 0.45) * 0.04;
    raiz.rotation.x = S.gy * 0.12;
    raiz.position.y = S.resp * 0.003;
    raiz.scale.set(1 + S.resp * 0.003, 1 + S.resp * 0.005, 1 + S.resp * 0.003);
    uniformes.uAng.value = -S.ang * Math.PI / 180 * 1.3;
    luz.set(-0.4 - S.gx * 0.3, 0.6, 1);
    dibujarCara(S);
    renderer.render(scene, cam);
  }
  return { render, canvas: cv, dispose() { ro.disconnect(); renderer.dispose(); cv.remove(); } };
}
