// Faropaso · "The Beacon Step" hero scene
// One persistent WebGL scene, choreographed by scroll.
//   - lime light core (noise-displaced "liquid light") inside a faceted graphite lens
//   - three machined graphite gimbal rings with light beads
//   - a light beam (fake volumetric cone)
//   - 3-state particle field: halo -> staircase -> website wireframe
//   - light / dark theme aware (reads <html data-theme="light|dark">, falls back to system)
//   - adaptive quality, reduced-motion support, clean dispose()
//
// Usage:
//   import { initHeroScene } from './hero-scene.js';
//   const hero = initHeroScene(document.getElementById('hero-gl'));
//   hero.S.hero = 0.3;   // scroll state (0..1), see "Scroll state" below
//   hero.destroy();      // on unmount
//
// Noise: simplex noise by Ashima Arts / Stefan Gustavson (MIT).

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';

/* ------------------------------------------------------------------ */
/* Tunables                                                            */
/* ------------------------------------------------------------------ */
export const CONFIG = {
  particles: { desktop: 9000, mobile: 4500 },
  maxPixels: { desktop: 2.0e6, mobile: 1.0e6 }, // render-pixel budget per frame
  follow: 0.06,          // scroll-pose easing (lower = heavier, smoother)
  morphFollow: 0.08,     // particle morph easing
  introMs: 1700,
  themes: {
    light: {
      bg: '#F5F4EF',          // site --bg (warm ivory)
      ink: '#161816',         // site --text (graphite)
      accent: '#CCFF65',      // electric lime (the light itself)
      accentOnBg: '#86B800',  // lime darkened so particles read on ivory
      shell: '#161816',
      bloomStrength: 0.14,
      bloomThreshold: 1.05,   // > ivory luminance, so only the HDR core blooms
      beamAlpha: 0.2,
    },
    dark: {
      bg: '#0E100E',          // site dark --bg
      ink: '#F5F4EF',
      accent: '#CCFF65',
      accentOnBg: '#CCFF65',
      shell: '#4A4E57',
      bloomStrength: 0.68,
      bloomThreshold: 0.8,
      beamAlpha: 0.36,
    },
  },
};

/* ------------------------------------------------------------------ */
/* GLSL: simplex noise (Ashima Arts, MIT)                              */
/* ------------------------------------------------------------------ */
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/* ================================================================== */
export function initHeroScene(canvas, options = {}) {
  const cfg = { ...CONFIG, ...options };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = () => innerWidth < 900;
  const root = document.documentElement;

  /* ---------- theme ---------- */
  const readTheme = () => {
    const t = root.dataset.theme;
    if (t === 'dark' || t === 'light') return t;
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };
  const col = {};
  for (const k of ['light', 'dark']) {
    const t = cfg.themes[k];
    col[k] = {
      bg: new THREE.Color(t.bg), ink: new THREE.Color(t.ink),
      accent: new THREE.Color(t.accent), accentOnBg: new THREE.Color(t.accentOnBg),
      shell: new THREE.Color(t.shell),
    };
  }
  let themeTarget = readTheme() === 'dark' ? 1 : 0;
  let themeMix = themeTarget;
  const themeObserver = new MutationObserver(() => { themeTarget = readTheme() === 'dark' ? 1 : 0; });
  themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  const mql = matchMedia('(prefers-color-scheme: dark)');
  const onSystemTheme = () => { themeTarget = readTheme() === 'dark' ? 1 : 0; };
  mql.addEventListener?.('change', onSystemTheme);

  /* ---------- renderer ---------- */
  const renderer = new THREE.WebGLRenderer({
    canvas, antialias: false, powerPreference: 'high-performance', stencil: false,
  });
  // NoToneMapping keeps the scene background identical to the CSS page background.
  renderer.toneMapping = THREE.NoToneMapping;

  let quality = 1; // reduced automatically if frames run long
  const targetDpr = () => {
    const max = isMobile() ? cfg.maxPixels.mobile : cfg.maxPixels.desktop;
    const budget = Math.sqrt(max / (innerWidth * innerHeight));
    return Math.max(0.5, Math.min(devicePixelRatio, isMobile() ? 1.5 : 1.25, budget) * quality);
  };
  renderer.setPixelRatio(targetDpr());
  renderer.setSize(innerWidth, innerHeight, false);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(col[themeTarget ? 'dark' : 'light'].bg);

  const camera = new THREE.PerspectiveCamera(32, innerWidth / innerHeight, 0.1, 100);
  camera.position.set(0, 0, 11);

  /* ---------- studio environment (no HDRI download) ---------- */
  const envTex = (() => {
    const env = new THREE.Scene();
    env.background = new THREE.Color('#060607');
    const box = (w, h, color, intensity, pos) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide }),
      );
      m.position.set(...pos); m.lookAt(0, 0, 0); env.add(m);
    };
    box(10, 3, '#ffffff', 3.0, [0, 8, 2]);       // key softbox above
    box(2, 12, '#CCFF65', 3.6, [-9, 0, -2]);     // lime rim left
    box(1.2, 10, '#CCFF65', 2.0, [8, -1, -4]);   // lime kicker right
    box(6, 6, '#dfe6ee', 0.35, [6, 2, 8]);       // faint cool fill
    box(14, 1, '#ffffff', 1.2, [0, -7, 3]);      // floor strip
    box(3, 3, '#ffffff', 1.4, [-4, 3, 8]);       // sparkle
    const pm = new THREE.PMREMGenerator(renderer);
    const tex = pm.fromScene(env, 0.035).texture;
    pm.dispose();
    env.traverse((o) => { o.geometry?.dispose?.(); o.material?.dispose?.(); });
    return tex;
  })();
  scene.environment = envTex;

  /* ---------- groups ---------- */
  const world = new THREE.Group();
  scene.add(world);
  const coreGroup = new THREE.Group();
  world.add(coreGroup);

  /* ---------- lime light core (noise-displaced) ---------- */
  const coreUniforms = {
    uTime: { value: 0 }, uAmp: { value: 0.1 }, uFreq: { value: 1.1 },
    uAccent: { value: col.dark.accent.clone() }, uIgnite: { value: 0 },
  };
  const coreMat = new THREE.ShaderMaterial({
    uniforms: coreUniforms,
    vertexShader: /* glsl */ `
      uniform float uTime, uAmp, uFreq;
      varying vec3 vN; varying vec3 vV; varying float vNoise;
      ${NOISE}
      void main(){
        float n = snoise(position * uFreq + vec3(0., uTime * .35, uTime * .22));
        n += .3 * snoise(position * uFreq * 2.3 - vec3(uTime * .3));
        vec3 p = position + normal * n * uAmp;
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        vNoise = n;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uAccent; uniform float uIgnite;
      varying vec3 vN; varying vec3 vV; varying float vNoise;
      void main(){
        float f = 1. - abs(dot(normalize(vN), normalize(vV)));
        vec3 c = uAccent * (1.5 + vNoise * .45) + vec3(1.) * pow(f, 2.5) * .55;
        gl_FragColor = vec4(c * uIgnite, 1.);
      }`,
  });
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.62, isMobile() ? 64 : 96, isMobile() ? 48 : 72), coreMat);
  coreGroup.add(core);

  /* ---------- faceted graphite lens (shell) + crisp edges ---------- */
  const shellGeo = new THREE.IcosahedronGeometry(1.45, 1);
  const shellMat = new THREE.MeshStandardMaterial({
    color: col.light.shell, metalness: 0.9, roughness: 0.22, flatShading: true,
    transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.2,
  });
  const shell = new THREE.Mesh(shellGeo, shellMat);
  coreGroup.add(shell);
  const edgeGeo = new THREE.EdgesGeometry(shellGeo, 1);
  const edgeMat = new THREE.LineBasicMaterial({ color: col.light.ink, transparent: true, opacity: 0.55 });
  const edges = new THREE.LineSegments(edgeGeo, edgeMat);
  coreGroup.add(edges);

  /* ---------- machined gimbal rings + light beads ---------- */
  const ringMat = new THREE.MeshStandardMaterial({ color: col.light.shell, metalness: 1, roughness: 0.24, envMapIntensity: 1.5 });
  const mkRing = (r, tube, rx, ry, rz) => {
    const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 14, 220), ringMat);
    m.rotation.set(rx, ry, rz);
    coreGroup.add(m);
    return m;
  };
  const ringA = mkRing(1.95, 0.014, 1.25, 0.2, 0.0);
  const ringB = mkRing(2.25, 0.011, 1.65, -0.5, 0.3);
  const ringC = mkRing(2.6, 0.008, 0.55, 0.7, -0.2);
  const beadMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#CCFF65').multiplyScalar(3.5) });
  const beadGeo = new THREE.SphereGeometry(0.05, 16, 16);
  const beadA = new THREE.Mesh(beadGeo, beadMat);
  const beadB = new THREE.Mesh(beadGeo, beadMat);
  ringA.add(beadA); ringB.add(beadB);
  beadA.position.set(1.95, 0, 0); beadB.position.set(2.25, 0, 0);

  /* ---------- beam (fake volumetric cone) ---------- */
  const beamUniforms = { uColor: { value: col.dark.accent.clone() }, uAlpha: { value: 0.3 } };
  const beamGeo = new THREE.CylinderGeometry(1.7, 0.04, 9.5, 48, 1, true);
  beamGeo.rotateZ(-Math.PI / 2);      // +y -> +x : narrow end at origin, wide end far away
  beamGeo.translate(4.75, 0, 0);
  const beamMat = new THREE.ShaderMaterial({
    uniforms: beamUniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      varying vec3 vN; varying vec3 vV; varying vec2 vUv;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position, 1.);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        vUv = uv;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; uniform float uAlpha;
      varying vec3 vN; varying vec3 vV; varying vec2 vUv;
      void main(){
        float along = vUv.y;
        float fade = pow(1. - along, 1.5) * smoothstep(0., .06, along);
        float soft = pow(abs(dot(normalize(vN), normalize(vV))), 1.6);
        gl_FragColor = vec4(uColor, fade * soft * uAlpha);
      }`,
  });
  const beam = new THREE.Mesh(beamGeo, beamMat);
  const beamPivot = new THREE.Group();
  beamPivot.add(beam);
  coreGroup.add(beamPivot);

  /* ---------- particles: halo -> staircase -> website wireframe ---------- */
  const COUNT = isMobile() ? cfg.particles.mobile : cfg.particles.desktop;
  const posA = new Float32Array(COUNT * 3);
  const posB = new Float32Array(COUNT * 3);
  const posC = new Float32Array(COUNT * 3);
  const rnd = new Float32Array(COUNT * 4);

  // wireframe layout (x, y, w, h) in world units: a stylised landing page
  const RECTS = [
    [-3.5, -2.2, 7.0, 4.4],   // browser frame
    [-3.5, 1.5, 7.0, 0.7],    // header
    [-3.3, -2.0, 1.6, 3.3],   // sidebar
    [-1.4, 0.0, 4.7, 1.3],    // hero block
    [-1.4, -2.0, 1.5, 1.7],   // card 1
    [0.2, -2.0, 1.5, 1.7],    // card 2
    [1.8, -2.0, 1.5, 1.7],    // card 3
  ];
  const perim = RECTS.map(([, , w, h]) => 2 * (w + h));
  const perimTotal = perim.reduce((a, b) => a + b, 0);
  const onRect = (r, t) => {
    const [x, y, w, h] = r;
    let d = t * 2 * (w + h);
    if (d < w) return [x + d, y];
    d -= w; if (d < h) return [x + w, y + d];
    d -= h; if (d < w) return [x + w - d, y + h];
    d -= w; return [x, y + h - d];
  };
  const pickRect = () => {
    let r = Math.random() * perimTotal;
    for (let i = 0; i < RECTS.length; i++) { r -= perim[i]; if (r <= 0) return i; }
    return 0;
  };

  const STEPS = 9, TREAD = 0.7, RISE = 0.42;
  for (let i = 0; i < COUNT; i++) {
    // A: loose halo, flattened like an accretion disk
    const r = 2.7 + Math.pow(Math.random(), 1.6) * 3.4;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    posA.set([
      r * Math.sin(ph) * Math.cos(th),
      r * Math.cos(ph) * 0.28 + (Math.random() - 0.5) * 0.5,
      r * Math.sin(ph) * Math.sin(th),
    ], i * 3);

    // B: staircase (treads + risers)
    const s = Math.floor(Math.random() * STEPS);
    const u = Math.random();
    const v = Math.random() * 2 - 1;
    const riser = Math.random() < 0.28;
    const bx = -3.0 + s * TREAD + (riser ? 0 : u * TREAD);
    const by = -1.7 + (riser ? s * RISE + u * RISE : (s + 1) * RISE);
    posB.set([bx, by, v * 1.4], i * 3);

    // C: website wireframe (points along rectangle outlines)
    const ri = pickRect();
    const [cx, cy] = onRect(RECTS[ri], Math.random());
    posC.set([cx - 0.0, cy, (Math.random() - 0.5) * 0.04], i * 3);

    rnd.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(posA, 3));
  pGeo.setAttribute('posB', new THREE.BufferAttribute(posB, 3));
  pGeo.setAttribute('posC', new THREE.BufferAttribute(posC, 3));
  pGeo.setAttribute('rnd', new THREE.BufferAttribute(rnd, 4));

  const pUniforms = {
    uTime: { value: 0 }, uMorph: { value: 0 }, uPx: { value: renderer.getPixelRatio() },
    uSwirl: { value: 1 }, uAlpha: { value: 1 },
    uBase: { value: col.dark.ink.clone() }, uHot: { value: col.dark.accent.clone() },
  };
  const pMat = new THREE.ShaderMaterial({
    uniforms: pUniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      uniform float uTime, uMorph, uPx, uSwirl;
      attribute vec3 posB; attribute vec3 posC; attribute vec4 rnd;
      varying float vA; varying float vHot;
      ${NOISE}
      mat2 rot(float a){ float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }
      void main(){
        // A: orbiting halo
        vec3 a = position;
        a.xz *= rot(uTime * (.05 + .08 * rnd.x) * uSwirl);
        a.y += sin(uTime * .6 + rnd.y * 6.28) * .06;
        // B: staircase, turned a little so it reads in 3D, gentle float
        vec3 b = posB;
        b.xz *= rot(-.55);
        b.yz *= rot(.12);
        b.y += sin(uTime * .7 + rnd.y * 6.28) * .03;
        // C: wireframe, slight shimmer + tilt
        vec3 c = posC;
        c.z += snoise(vec3(c.xy * .8, uTime * .3)) * .05;
        c.xz *= rot(.16);
        c.yz *= rot(-.04);
        // staggered flight windows driven by a per-particle random
        float m1 = smoothstep(0., 1., clamp(uMorph * 1.6 - rnd.z * .6, 0., 1.));
        float m2 = smoothstep(0., 1., clamp((uMorph - 1.) * 1.6 - rnd.z * .6, 0., 1.));
        vec3 p = mix(a, b, m1);
        p = mix(p, c, m2);
        // turbulence arc mid-flight
        float flight = sin(m1 * 3.1416) + sin(m2 * 3.1416);
        if (flight > .002) p += vec3(snoise(p*.6 + uTime*.3), snoise(p*.6 - uTime*.3), snoise(p*.6 + 7.)) * .35 * flight;
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        float hot = step(.92, rnd.x);
        float sz = 1.1 + rnd.y * 1.7 + hot * 1.4;
        sz = mix(sz, 1.7 + hot * 1.5, m2);
        gl_PointSize = sz * uPx * (9. / -mv.z);
        // light pulses travelling across the wireframe ("the page being lit")
        float pulse = pow(max(0., sin(posC.x * 1.1 + posC.y * .6 - uTime * 2.0)), 16.);
        vA = (.35 + .65 * rnd.x) + m2 * (pulse * 1.6 + .55);
        vHot = clamp(hot + m2 * pulse * .8, 0., 1.);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uBase, uHot; uniform float uAlpha;
      varying float vA; varying float vHot;
      void main(){
        float d = length(gl_PointCoord - .5);
        float a = smoothstep(.5, .0, d);
        a *= a;
        vec3 c = mix(uBase, uHot * 1.5, vHot);
        gl_FragColor = vec4(c, a * vA * uAlpha * .85);
      }`,
  });
  const points = new THREE.Points(pGeo, pMat);
  points.frustumCulled = false;
  world.add(points);

  /* ---------- post: bloom (UnrealBloomPass runs at half resolution) + SMAA ---------- */
  // Anti-aliasing is done with a final SMAA pass (after tone/colour output) instead of MSAA:
  // an MSAA render target combined with the bloom pass rendered a black frame after adaptive
  // resolution changes in testing, while SMAA is stable and cheap. The canvas stays antialias:false.
  const composer = new EffectComposer(
    renderer,
    new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType }),
  );
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.5, 0.65, 0.8);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const smaa = new SMAAPass(innerWidth, innerHeight);
  composer.addPass(smaa);
  let useBloom = true;

  /* ---------- Scroll state (written by your ScrollTriggers) ---------- */
  // hero    0..1  hero scrolls away
  // morphIn 0..1  entering the pinned story section
  // morph   0..2  0 halo, 1 staircase, 2 website wireframe
  // cta     0..1  final call-to-action arrival (beam rises)
  // intro   0..1  load-in
  const S = { hero: 0, morphIn: 0, morph: 0, cta: 0, intro: reduce ? 1 : 0 };
  let active = true;

  const mouse = { x: 0, y: 0, sx: 0, sy: 0, vel: 0 };
  const onPointer = (e) => {
    const nx = (e.clientX / innerWidth) * 2 - 1, ny = (e.clientY / innerHeight) * 2 - 1;
    mouse.vel = Math.min(1, mouse.vel + Math.hypot(nx - mouse.x, ny - mouse.y) * 2);
    mouse.x = nx; mouse.y = ny;
  };
  if (!reduce) addEventListener('pointermove', onPointer, { passive: true });

  /* ---------- resize ---------- */
  function resize() {
    const w = innerWidth, h = innerHeight;
    const pr = targetDpr();
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(1);
    composer.setSize(Math.max(1, Math.round(w * pr)), Math.max(1, Math.round(h * pr))); // integer sizes
    camera.aspect = w / h;
    camera.fov = w / h < 0.8 ? 46 : 32; // keep subject framed on tall screens
    camera.updateProjectionMatrix();
    pUniforms.uPx.value = pr;
  }
  let resizeTimer = 0;
  const onResize = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 100); }; // debounce
  addEventListener('resize', onResize);
  resize();

  /* ---------- frame loop ---------- */
  const clock = new THREE.Clock();
  let t = 0, raf = 0, disposed = false;
  const cur = { x: 2.5, y: 0.1, s: 1, morph: 0, heat: 0, beamRot: 0.32 };

  function applyTheme(dt) {
    themeMix += (themeTarget - themeMix) * Math.min(1, dt * 6); // ~0.4 s cross-fade
    if (Math.abs(themeTarget - themeMix) < 0.001) themeMix = themeTarget;
    const m = themeMix, L = cfg.themes.light, D = cfg.themes.dark;

    scene.background.lerpColors(col.light.bg, col.dark.bg, m);
    shellMat.color.lerpColors(col.light.shell, col.dark.shell, m);
    ringMat.color.copy(shellMat.color);
    edgeMat.color.lerpColors(col.light.ink, col.dark.ink, m);
    edgeMat.opacity = lerp(0.55, 0.28, m);
    pUniforms.uBase.value.lerpColors(col.light.ink, col.dark.ink, m);
    pUniforms.uHot.value.lerpColors(col.light.accentOnBg, col.dark.accentOnBg, m);
    beamUniforms.uColor.value.lerpColors(col.light.accentOnBg, col.dark.accent, m);
    bloom.threshold = lerp(L.bloomThreshold, D.bloomThreshold, m);

    // additive light looks right on dark; on ivory we need normal blending
    const wantBlend = m > 0.5 ? THREE.AdditiveBlending : THREE.NormalBlending;
    if (pMat.blending !== wantBlend) { pMat.blending = wantBlend; pMat.needsUpdate = true; }
    if (beamMat.blending !== wantBlend) { beamMat.blending = wantBlend; beamMat.needsUpdate = true; }
    return m;
  }

  // Where the scene rests: the centre and size of `options.anchor` (a DOM element), mapped from screen to world.
  // This keeps the light beside the hero copy at every width instead of using fixed offsets.
  const ANCHOR_UNITS = 4.9; // approx. world width of the scene at scale 1
  function anchorPose() {
    const el = cfg.anchor;
    if (!el || !el.isConnected) return null;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return null;
    const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * 11;
    const nx = ((r.left + r.width / 2) / innerWidth) * 2 - 1;
    const ny = 1 - ((r.top + r.height / 2) / innerHeight) * 2;
    const pxPerUnit = innerHeight / (2 * halfH);
    return {
      x: nx * halfH * camera.aspect,
      y: ny * halfH,
      s: clamp01((Math.min(r.width, r.height * 1.15) / pxPerUnit / ANCHOR_UNITS - 0.3) / 0.9) * 0.9 + 0.3,
    };
  }

  function frame() {
    if (disposed) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!active || document.hidden) return;
    t += reduce ? dt * 0.15 : dt;

    const m = applyTheme(dt);
    const mob = isMobile();
    const L = cfg.themes.light, D = cfg.themes.dark;

    mouse.sx = lerp(mouse.sx, mouse.x, 0.05);
    mouse.sy = lerp(mouse.sy, mouse.y, 0.05);
    mouse.vel *= 0.94;

    // --- target pose from scroll ---
    const h = ease(clamp01(S.hero));
    const mi = ease(clamp01(S.morphIn));
    const c = ease(clamp01(S.cta));
    const intro = ease(clamp01(S.intro));

    const A = anchorPose(); // rest pose: centred on the page element passed as options.anchor
    let tx = A ? A.x : mob ? 0 : 2.5, ty = A ? A.y : mob ? 1.7 : 0.1, ts = A ? A.s : mob ? 0.8 : 1;
    tx = lerp(tx, mob ? 0 : 3.4, h); ty = lerp(ty, mob ? 2.6 : -0.4, h); ts = lerp(ts, mob ? 0.5 : 0.62, h);
    tx = lerp(tx, mob ? 0 : 2.2, mi); ty = lerp(ty, mob ? 1.9 : 0, mi); ts = lerp(ts, mob ? 0.55 : 0.92, mi);
    const fab = ease(clamp01(cur.morph - 1)) * mi; // wireframe is wide: pull in
    tx -= fab * (mob ? 0 : 0.4); ts *= 1 - fab * (mob ? 0.1 : 0.12);
    tx = lerp(tx, 0, c); ty = lerp(ty, mob ? -2.2 : -2.15, c); ts = lerp(ts, mob ? 0.95 : 1.25, c);
    ts *= lerp(0.6, 1, intro);

    const k = cfg.follow;
    cur.x = lerp(cur.x, tx, k); cur.y = lerp(cur.y, ty, k); cur.s = lerp(cur.s, ts, k);
    cur.morph = lerp(cur.morph, S.morph * (1 - c), cfg.morphFollow);

    world.position.set(cur.x, cur.y, 0);
    world.scale.setScalar(cur.s);

    // core shrinks into a lantern for the staircase, then gives way to the wireframe
    const mm = cur.morph;
    const coreScale = mm < 1 ? lerp(1, 0.5, ease(clamp01(mm))) : lerp(0.5, 0.0001, ease(clamp01(mm - 1)));
    coreGroup.scale.setScalar(Math.max(coreScale, 0.0001));
    coreGroup.visible = coreScale > 0.01;

    // rotation: idle + damped pointer parallax + scroll twist
    coreGroup.rotation.y = t * 0.16 + mouse.sx * 0.3 + h * 1.2;
    coreGroup.rotation.x = mouse.sy * 0.22 + Math.sin(t * 0.3) * 0.07;
    shell.rotation.y = -t * 0.08; edges.rotation.y = shell.rotation.y;
    shell.rotation.x = t * 0.05;  edges.rotation.x = shell.rotation.x;
    ringA.rotation.z = t * 0.45; ringB.rotation.z = -t * 0.32; ringC.rotation.z = t * 0.2;

    // beam sweeps like a lighthouse, then rises straight up for the CTA
    const sweep = Math.sin(t * 0.35) * 0.12;
    cur.beamRot = lerp(cur.beamRot, lerp(0.32 + sweep, 1.5, c), 0.06);
    beamPivot.rotation.z = cur.beamRot;
    beamUniforms.uAlpha.value = lerp(L.beamAlpha, D.beamAlpha, m) * intro * (1 - ease(clamp01(mm)) * 0.7) * lerp(1, 1.4, c);

    // liquid light: calm by default, agitated by pointer speed and the CTA
    coreUniforms.uTime.value = t;
    coreUniforms.uAmp.value = lerp(coreUniforms.uAmp.value, 0.1 + mouse.vel * 0.14 + c * 0.05, 0.06);
    coreUniforms.uAccent.value.lerpColors(col.light.accentOnBg, col.dark.accent, m).lerp(col.dark.accent, 0.6);
    coreUniforms.uIgnite.value = ease(clamp01((S.intro - 0.35) / 0.65)); // light ignites last

    pUniforms.uTime.value = t;
    pUniforms.uMorph.value = mm;
    pUniforms.uSwirl.value = 1 + h * 2;
    pUniforms.uAlpha.value = intro * lerp(1.35, 1, m);

    camera.position.x = mouse.sx * 0.25;
    camera.position.y = -mouse.sy * 0.18;
    camera.lookAt(0, 0, 0);

    bloom.strength = lerp(L.bloomStrength, D.bloomStrength, m) * lerp(1, 1.15, c);
    bloom.enabled = useBloom;  // same pipeline either way, so the look stays consistent when bloom is shed
    composer.render();
    adapt(dt);
  }

  // Adaptive quality: if frames keep running long, drop resolution first, then bloom.
  let acc = 0, frames = 0, settle = 0;
  function adapt(dt) {
    if (settle > 0) { settle -= dt; return; }
    acc += dt; frames++;
    if (acc < 1.5) return;
    const avg = acc / frames; acc = 0; frames = 0;
    if (avg > 1 / 50) {
      if (quality > 0.6) { quality = Math.max(0.6, quality * 0.8); resize(); }
      else if (useBloom) useBloom = false;
      settle = 0.6;
    }
  }

  // Load-in: core grows, light ignites last
  function intro() {
    if (reduce) { S.intro = 1; return; }
    const start = performance.now();
    const step = (now) => {
      S.intro = Math.min(1, (now - start) / cfg.introMs);
      if (S.intro < 1 && !disposed) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  frame();

  /* ---------- public API ---------- */
  function destroy() {
    disposed = true;
    cancelAnimationFrame(raf);
    clearTimeout(resizeTimer);
    removeEventListener('resize', onResize);
    removeEventListener('pointermove', onPointer);
    themeObserver.disconnect();
    mql.removeEventListener?.('change', onSystemTheme);
    scene.traverse((o) => {
      o.geometry?.dispose?.();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
    });
    envTex.dispose();
    composer.passes.forEach((p) => p.dispose?.());
    composer.dispose();
    renderer.dispose();
  }

  return { S, intro, destroy, setActive: (v) => { active = v; }, renderer, scene, camera };
}