/* =====================================================================
   LEO 3D — modelo 3D del oficial (generado con TRELLIS a partir de la
   imagen de Leo) con la CARA DE LA IMAGEN pegada encima y animada.
   ---------------------------------------------------------------------
   - El modelo (leo/leo3d.glb, ~25.000 triángulos) gira siguiendo el cursor.
   - La cara de la imagen original (leo/leo-cara.webp) se proyecta de frente
     sobre la cabeza 3D, alineada por ojos y boca (transformación AFIN).
     Encima se animan los ojos (siguen el cursor y parpadean) y la boca.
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
// Imagen (px) -> modelo: alinea ojos y boca de la imagen con los del modelo 3D
const AFIN = [[0.0011199308727418695, -3.837059891757907e-05, -0.4584573510572004], [-3.5794441783949345e-05, -0.0009630235941646934, 0.6124573520281361]];
const CARA_IMG = [325, 215];                 // esquina del recorte leo-cara.webp en la imagen original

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
  const [gltf, imgCara, irisL, irisR] = await Promise.all([
    new Promise((ok, mal) => loader.load(dir + 'leo3d.glb', ok, undefined, mal)),
    cargarImg(dir + 'leo-cara.webp'), cargarImg(dir + 'leo-irisL.webp'), cargarImg(dir + 'leo-irisR.webp')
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

  // ----- Cara: imagen original + ojos y boca animados (en coordenadas de la imagen) -----
  const k = LIENZO / CARA[2], ytop = CARA[1] + CARA[3];
  const T = [k * AFIN[0][0], -k * AFIN[1][0], k * AFIN[0][1], -k * AFIN[1][1], k * (AFIN[0][2] - CARA[0]), k * (ytop - AFIN[1][2])];
  const ojos = { L: { img: irisL, e: G.eyes.L }, R: { img: irisR, e: G.eyes.R } };
  const bbox = p => { const xs = p.map(q => q[0]), ys = p.map(q => q[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
  let ultima = '';
  function dibujarCara(S) {
    const ix = S.gx * 4.5, iy = S.gy * 3;
    const clave = [ix.toFixed(2), iy.toFixed(2), S.parp.toFixed(2), S.ab.toFixed(3), S.an.toFixed(3), S.serio].join('|');
    if (clave === ultima) return; ultima = clave;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, LIENZO, LIENZO);
    ctx.setTransform(...T);
    ctx.drawImage(imgCara, CARA_IMG[0], CARA_IMG[1]);
    for (const n of ['L', 'R']) {
      const { img, e } = ojos[n], b = bbox(e.poly), p = e.patch;
      ctx.save(); ctx.beginPath(); e.poly.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.clip();
      ctx.drawImage(img, p[0] + ix, p[1] + iy, p[2], p[3]);
      if (S.parp > 0.01) {
        const y0 = b[1] - 3, alto = (b[3] - b[1] + 6) * S.parp;
        ctx.fillStyle = '#c98d6c'; ctx.fillRect(b[0] - 3, y0, b[2] - b[0] + 6, alto);
        ctx.strokeStyle = '#3a2418'; ctx.lineWidth = 2.6; ctx.beginPath();
        const yl = y0 + (b[3] + 4 - y0) * S.parp;
        ctx.moveTo(b[0] - 2, yl - 2); ctx.quadraticCurveTo((b[0] + b[2]) / 2, yl + 2, b[2] + 2, yl - 4); ctx.stroke();
      }
      ctx.restore();
    }
    const [bx, by, brot] = G.boca;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(brot * Math.PI / 180); ctx.scale(G.bocaEsc || 1, G.bocaEsc || 1);
    const hw = 27 * S.an, o = S.ab;
    if (o < 0.05) {
      const sag = S.serio ? 1.5 : 6;
      ctx.fillStyle = 'rgba(196,124,112,.9)';
      ctx.beginPath(); ctx.moveTo(-hw, 0); ctx.quadraticCurveTo(0, sag - 5, hw, 0); ctx.quadraticCurveTo(0, sag + 9, -hw, 0); ctx.fill();
      ctx.strokeStyle = '#6e3528'; ctx.lineWidth = 2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-hw, 0); ctx.quadraticCurveTo(0, sag, hw, 0); ctx.stroke();
    } else {
      const h = 3 + o * 27, top = -1 - o * 4;
      const forma = new Path2D(`M${-hw} 0 Q0 ${top} ${hw} 0 Q${hw * .35} ${h} 0 ${h} Q${-hw * .35} ${h} ${-hw} 0Z`);
      ctx.fillStyle = '#4a1a1a'; ctx.fill(forma);
      ctx.save(); ctx.clip(forma);
      ctx.fillStyle = '#fbf7f4'; ctx.fillRect(-30, top - 6, 60, Math.min(9, 4 + o * 6));
      ctx.fillStyle = '#c86a6a'; ctx.beginPath(); ctx.ellipse(0, h - 2, hw * .55, Math.max(0.1, h * .32), 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.strokeStyle = '#a5564c'; ctx.lineWidth = 2.2; ctx.stroke(forma);
    }
    ctx.restore();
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
