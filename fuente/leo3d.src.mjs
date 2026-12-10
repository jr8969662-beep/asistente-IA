/* =====================================================================
   LEO 3D — relieve 3D a partir de la imagen de Leo
   ---------------------------------------------------------------------
   La imagen de Leo se apoya sobre una malla con relieve (mapa de
   profundidad leo-relieve.png): cabeza redondeada, cuerpo con volumen y
   brazo adelante. Se ilumina con una luz suave y gira siguiendo el cursor.
   La cara (ojos, párpados y boca) se dibuja en un lienzo chico que se
   actualiza solo cuando cambia, para que ande fluido en cualquier equipo.

   Este archivo es la FUENTE. La página usa la versión compactada
   leo/leo3d.mjs. Para regenerarla (con Node instalado):
     npm i three esbuild
     npx esbuild fuente/leo3d.src.mjs --bundle --minify --format=esm --outfile=leo/leo3d.mjs
   ===================================================================== */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, PlaneGeometry, ShaderMaterial,
  TextureLoader, CanvasTexture, LinearFilter, LinearMipmapLinearFilter, NoColorSpace,
  LinearSRGBColorSpace, Vector3
} from 'three';

const W = 864, H = 1152;                 // tamaño de la ilustración original
const PROF = 0.17, PROF_BRAZO = 0.07;    // cuánto relieve (en anchos de imagen)
const FR = [345, 240, 180, 165];         // zona de la cara que se redibuja (x, y, ancho, alto)
const FS = 2;                            // escala del lienzo de la cara

const VERT = /* glsl */`
  uniform sampler2D uDepth; uniform float uProf; uniform vec4 uRect; uniform vec2 uImg;
  varying vec2 vUv; varying vec2 vG;
  void main(){
    vUv = uv;
    vec2 px = uRect.xy + vec2(uv.x, 1.0 - uv.y) * uRect.zw;   // píxel en la imagen completa
    vG = vec2(px.x / uImg.x, 1.0 - px.y / uImg.y);
    vec3 p = position;
    p.z += texture2D(uDepth, vG).r * uProf;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }`;
const FRAG = /* glsl */`
  uniform sampler2D uMap; uniform sampler2D uDepth; uniform float uProf; uniform vec3 uLuz; uniform vec2 uTexel;
  varying vec2 vUv; varying vec2 vG;
  void main(){
    vec4 c = texture2D(uMap, vUv);
    if (c.a < 0.6) discard;
    float dx = texture2D(uDepth, vG + vec2(uTexel.x, 0.)).r - texture2D(uDepth, vG - vec2(uTexel.x, 0.)).r;
    float dy = texture2D(uDepth, vG + vec2(0., uTexel.y)).r - texture2D(uDepth, vG - vec2(0., uTexel.y)).r;
    vec3 n = normalize(vec3(-dx * 9.0, -dy * 9.0, 1.0));
    float dif = max(dot(n, normalize(uLuz)), 0.0);
    float borde = pow(1.0 - n.z, 2.0);
    vec3 col = c.rgb * (0.80 + 0.30 * dif) + vec3(0.35, 0.55, 0.85) * borde * 0.35;
    gl_FragColor = vec4(col, 1.0);
  }`;

function cargarImg(src) {
  return new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = mal; i.src = src; });
}

export async function iniciarLeo3D(stage, G, dir = 'leo/') {
  const [imgBase, imgIrisL, imgIrisR] = await Promise.all(
    ['leo-base.webp', 'leo-irisL.webp', 'leo-irisR.webp'].map(f => cargarImg(dir + f)));
  const tl = new TextureLoader();
  const cargarTex = f => new Promise((ok, mal) => tl.load(dir + f, ok, undefined, mal));
  const [texBase, texDepth, texBrazo, texDepthBrazo] = await Promise.all(
    ['leo-base.webp', 'leo-relieve.png', 'leo-brazo.webp', 'leo-brazo-relieve.png'].map(cargarTex));
  for (const t of [texBase, texDepth, texBrazo, texDepthBrazo]) { t.colorSpace = NoColorSpace; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; }

  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = LinearSRGBColorSpace;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.5 : 1.75));
  renderer.setClearColor(0x000000, 0);
  const cv = renderer.domElement; cv.className = 'leo3d';
  stage.appendChild(cv);

  const scene = new Scene();
  const cam = new PerspectiveCamera(26, 1, 0.1, 20);
  const raiz = new Group(); scene.add(raiz);
  const luz = new Vector3(-0.35, 0.55, 1);

  // Convierte un píxel de la imagen a coordenadas del mundo (ancho de imagen = 1)
  const mundo = (x, y) => [(x - W / 2) / W, (H / 2 - y) / W];

  const material = (map, depth, prof, rect, texel) => new ShaderMaterial({
    uniforms: {
      uMap: { value: map }, uDepth: { value: depth }, uProf: { value: prof }, uLuz: { value: luz },
      uRect: { value: rect }, uImg: { value: [rect.imgW, rect.imgH] }, uTexel: { value: texel }
    },
    vertexShader: VERT, fragmentShader: FRAG
  });
  const rect = (x, y, w, h, imgW, imgH) => Object.assign([x, y, w, h], { imgW, imgH });

  // Cuerpo completo
  const rCuerpo = rect(0, 0, W, H, W, H);
  const cuerpo = new Mesh(new PlaneGeometry(1, H / W, 110, 146), material(texBase, texDepth, PROF, rCuerpo, [1 / 432, 1 / 576]));
  raiz.add(cuerpo);

  // Cara animada (lienzo chico encima, con el mismo relieve)
  const lienzo = document.createElement('canvas'); lienzo.width = FR[2] * FS; lienzo.height = FR[3] * FS;
  const ctx = lienzo.getContext('2d');
  const texCara = new CanvasTexture(lienzo); texCara.colorSpace = NoColorSpace; texCara.minFilter = LinearFilter;
  const rCara = rect(FR[0], FR[1], FR[2], FR[3], W, H);
  const cara = new Mesh(new PlaneGeometry(FR[2] / W, FR[3] / W, 30, 27), material(texCara, texDepth, PROF, rCara, [1 / 432, 1 / 576]));
  const [cxw, cyw] = mundo(FR[0] + FR[2] / 2, FR[1] + FR[3] / 2);
  cara.position.set(cxw, cyw, 0.0015); raiz.add(cara);

  // Brazo que saluda (gira sobre el codo)
  const [ax, ay, aw, ah] = G.arm, [px, py] = G.piv;
  const pivote = new Group(); const [pxw, pyw] = mundo(px, py);
  pivote.position.set(pxw, pyw, 0.03); raiz.add(pivote);
  const rBrazo = rect(0, 0, aw, ah, aw, ah);
  const brazo = new Mesh(new PlaneGeometry(aw / W, ah / W, 24, 54), material(texBrazo, texDepthBrazo, PROF_BRAZO, rBrazo, [1 / aw, 1 / ah]));
  const [bcx, bcy] = mundo(ax + aw / 2, ay + ah / 2);
  brazo.position.set(bcx - pxw, bcy - pyw, 0); pivote.add(brazo);

  // Encuadre: de la gorra a la cintura
  let visY = 900;
  function medir() {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); cam.aspect = w / h;
    visY = w > h * 1.2 ? 700 : 900;
    const altoVis = visY / W, anchoVis = 0.82;
    const t = Math.tan((cam.fov / 2) * Math.PI / 180);
    const dist = Math.max((altoVis / 2) / t, (anchoVis / 2) / (t * cam.aspect)) * 1.04 + PROF;
    const yc = (H / 2 - visY / 2) / W + 0.01;
    cam.position.set(0, yc, dist); cam.lookAt(0, yc, 0); cam.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(medir); ro.observe(stage); medir();

  // Dibujo de la cara en el lienzo (solo cuando cambia algo)
  const ojos = { L: { img: imgIrisL, e: G.eyes.L }, R: { img: imgIrisR, e: G.eyes.R } };
  const bbox = p => { const xs = p.map(q => q[0]), ys = p.map(q => q[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
  let ultima = '';
  function dibujarCara(S) {
    const clave = [S.ix.toFixed(2), S.iy.toFixed(2), S.parp.toFixed(2), S.ab.toFixed(3), S.an.toFixed(3), S.serio].join('|');
    if (clave === ultima) return; ultima = clave;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, lienzo.width, lienzo.height);
    ctx.setTransform(FS, 0, 0, FS, -FR[0] * FS, -FR[1] * FS);
    ctx.drawImage(imgBase, FR[0], FR[1], FR[2], FR[3], FR[0], FR[1], FR[2], FR[3]);
    for (const k of ['L', 'R']) {
      const { img, e } = ojos[k], b = bbox(e.poly), p = e.patch;
      ctx.save(); ctx.beginPath(); e.poly.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.clip();
      ctx.drawImage(img, p[0] + S.ix, p[1] + S.iy, p[2], p[3]);
      if (S.parp > 0.01) {
        const y0 = b[1] - 3, alto = (b[3] - b[1] + 6) * S.parp;
        ctx.fillStyle = '#c98d6c'; ctx.fillRect(b[0] - 3, y0, b[2] - b[0] + 6, alto);
        ctx.strokeStyle = '#3a2418'; ctx.lineWidth = 2.6; ctx.beginPath();
        const yl = y0 + (b[3] + 4 - y0) * S.parp;
        ctx.moveTo(b[0] - 2, yl - 2); ctx.quadraticCurveTo((b[0] + b[2]) / 2, yl + 2, b[2] + 2, yl - 4); ctx.stroke();
      }
      ctx.restore();
    }
    // Boca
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

  // Un cuadro: recibe el estado de la animación (mirada, boca, parpadeo, brazo)
  function render(S) {
    raiz.rotation.y = S.gx * 0.32 + Math.sin(S.t * 0.45) * 0.03;
    raiz.rotation.x = S.gy * 0.10;
    raiz.position.y = S.resp * 0.0025;
    raiz.scale.set(1 + S.resp * 0.003, 1 + S.resp * 0.005, 1);
    pivote.rotation.z = -S.ang * Math.PI / 180;
    luz.set(-0.35 - S.gx * 0.3, 0.55, 1);
    dibujarCara(S);
    renderer.render(scene, cam);
  }
  return { render, canvas: cv, dispose() { ro.disconnect(); renderer.dispose(); cv.remove(); } };
}
