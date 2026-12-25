// Three.js 演出舞台：透明 WebGL 画布 + UnrealBloom + 自定义合成 pass + 粒子图集
// 对外只暴露 Stage（Fx 在 client.js 里负责 DSL / 物理 / 时序），不依赖 React。
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

export const QUALITY = {
  saver:    { name: '省电',   scale: 0.5,  bloom: 0.55, radius: 0.40, threshold: 0.30, particles: 0.45, fps: 30, glow: false },
  balanced: { name: '均衡',   scale: 0.75, bloom: 0.72, radius: 0.50, threshold: 0.20, particles: 0.70, fps: 60 },
  high:     { name: '高画质', scale: 1.0,  bloom: 0.90, radius: 0.55, threshold: 0.12, particles: 1.00, fps: 60 },
  ultra:    { name: '极致',   scale: 'dpr', bloom: 1.05, radius: 0.60, threshold: 0.10, particles: 1.25, fps: 60 },
};
export const QUALITY_ORDER = ['saver', 'balanced', 'high', 'ultra'];

const TAU = Math.PI * 2;
const MAX_POINTS = 5200;
const WHITE = new THREE.Color('#ffffff');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rndFn = (seed) => (i) => { const v = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453; return v - Math.floor(v); };
const color = (hex) => new THREE.Color(hex);

/* ─────────────── 颜色 / 粒子图集 ─────────────── */

const SPRITES = ['ember', 'spark', 'debris', 'dust', 'smoke', 'scale', 'venom', 'blood', 'moonblade', 'drop', 'shard', 'petal', 'heart', 'butterfly', 'note', 'leaf', 'claw', 'serpent', 'crescent', 'mist', 'thunder', 'glow'];
const SPR_ID = Object.fromEntries(SPRITES.map((n, i) => [n, i]));
const SPR_SPAN = { ember: 1.6, spark: 2.5, debris: 2.0, dust: 4.2, smoke: 4.4, scale: 1.9, venom: 2.3, blood: 1.7, moonblade: 3.3, drop: 1.9, shard: 2.0, petal: 2.0, heart: 2.1, butterfly: 2.1, note: 1.9, leaf: 1.9, claw: 2.3, serpent: 2.9, crescent: 2.3, mist: 5.2, thunder: 2.5, glow: 2.7 };
const DEF_SHAPE = { sun: 'thunder', flame: 'ember', water: 'drop', thunder: 'thunder', wind: 'serpent', mist: 'mist', insect: 'butterfly', flower: 'butterfly', stone: 'shard', serpent: 'serpent', beast: 'serpent', moon: 'crescent', sound: 'crescent', love: 'heart' };

function solidArc(ctx, x, y, r, a0, a1) { ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke(); }
function makeAtlas() {
  const CELL = 64, COLS = 8, SIZE = 512;
  const cv = document.createElement('canvas'); cv.width = cv.height = SIZE;
  const ctx = cv.getContext('2d');
  const draw = {
    ember(c, x, y, r) {
      const g = c.createRadialGradient(x, y, 0, x, y, r * 0.92); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.85)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 0.92, 0, TAU); c.fill();
    },
    glow(c, x, y, r) { draw.ember(c, x, y, r); },
    dust(c, x, y, r) {
      const g = c.createRadialGradient(x, y, 0, x, y, r * 0.96); g.addColorStop(0, 'rgba(255,255,255,0.5)'); g.addColorStop(0.55, 'rgba(255,255,255,0.3)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 0.96, 0, TAU); c.fill();
    },
    mist(c, x, y, r) {
      const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,0.55)'); g.addColorStop(0.5, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    },
    smoke(c, x, y, r) { draw.dust(c, x, y, r); c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.arc(x - r * 0.3, y - r * 0.5, r * 0.55, 0, TAU); c.fill(); },
    spark(c, x, y, r) {
      c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 2.2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - r * 0.9, y); c.lineTo(x + r * 0.9, y); c.moveTo(x, y - r * 0.9); c.lineTo(x, y + r * 0.9); c.stroke();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, r * 0.28, 0, TAU); c.fill();
    },
    debris(c, x, y, r) {
      c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.moveTo(x - r * 0.75, y - r * 0.35); c.lineTo(x + r * 0.55, y - r * 0.55); c.lineTo(x + r * 0.8, y + r * 0.3); c.lineTo(x - r * 0.4, y + r * 0.55); c.closePath(); c.fill();
    },
    shard(c, x, y, r) { draw.debris(c, x, y, r); },
    scale(c, x, y, r) {
      c.fillStyle = 'rgba(255,255,255,0.95)';
      c.save(); c.translate(x, y); c.rotate(0.5); c.beginPath(); c.ellipse(-r * 0.32, 0, r * 0.55, r * 0.24, 0, 0, TAU); c.fill(); c.restore();
      c.save(); c.translate(x, y); c.rotate(-0.5); c.beginPath(); c.ellipse(r * 0.32, 0, r * 0.55, r * 0.24, 0, 0, TAU); c.fill(); c.restore();
    },
    venom(c, x, y, r) {
      c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = r * 0.26; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - r * 0.5, y - r * 0.7); c.quadraticCurveTo(x + r * 0.6, y - r * 0.1, x + r * 0.15, y + r * 0.75); c.stroke();
    },
    blood(c, x, y, r) { c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.ellipse(x, y, r * 0.36, r * 0.62, 0, 0, TAU); c.fill(); },
    moonblade(c, x, y, r) {
      c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = r * 0.34; c.lineCap = 'round'; solidArc(c, x, y, r * 0.62, -2.2, 0.9);
      c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = r * 0.1; solidArc(c, x, y, r * 0.5, -2.0, 0.7);
    },
    drop(c, x, y, r) {
      c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.moveTo(x, y + r * 0.9); c.bezierCurveTo(x - r * 0.7, y + r * 0.15, x - r * 0.42, y - r * 0.6, x, y - r * 0.75); c.bezierCurveTo(x + r * 0.42, y - r * 0.6, x + r * 0.7, y + r * 0.15, x, y + r * 0.9); c.fill();
    },
    petal(c, x, y, r) { c.fillStyle = 'rgba(255,255,255,0.95)'; c.save(); c.translate(x, y); c.rotate(0.5); c.beginPath(); c.ellipse(0, 0, r * 0.78, r * 0.32, 0, 0, TAU); c.fill(); c.restore(); },
    heart(c, x, y, r) {
      c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.moveTo(x, y + r * 0.55);
      c.bezierCurveTo(x - r * 1.25, y - r * 0.25, x - r * 0.4, y - r, x, y - r * 0.38);
      c.bezierCurveTo(x + r * 0.4, y - r, x + r * 1.25, y - r * 0.25, x, y + r * 0.55); c.fill();
    },
    butterfly(c, x, y, r) {
      c.fillStyle = 'rgba(255,255,255,0.9)';
      c.save(); c.translate(x, y); c.rotate(0.45); c.beginPath(); c.ellipse(-r * 0.38, 0, r * 0.62, r * 0.3, 0, 0, TAU); c.fill(); c.restore();
      c.save(); c.translate(x, y); c.rotate(-0.45); c.beginPath(); c.ellipse(r * 0.38, 0, r * 0.62, r * 0.3, 0, 0, TAU); c.fill(); c.restore();
    },
    note(c, x, y, r) {
      c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 3;
      c.beginPath(); c.arc(x - r * 0.2, y + r * 0.35, r * 0.34, 0, TAU); c.stroke();
      c.beginPath(); c.moveTo(x + r * 0.14, y + r * 0.35); c.lineTo(x + r * 0.14, y - r * 0.75); c.lineTo(x + r * 0.6, y - r * 0.45); c.stroke();
    },
    leaf(c, x, y, r) { c.fillStyle = 'rgba(255,255,255,0.95)'; c.save(); c.translate(x, y); c.rotate(0.4); c.beginPath(); c.ellipse(0, 0, r * 0.82, r * 0.35, 0, 0, TAU); c.fill(); c.restore(); },
    claw(c, x, y, r) {
      c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 3; c.lineCap = 'round';
      for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(x - r * 0.75, y + r * 0.5 + k * r * 0.34); c.quadraticCurveTo(x - r * 0.1, y - r * 0.3 + k * r * 0.3, x + r * 0.75, y - r * 0.65 + k * r * 0.34); c.stroke(); }
    },
    serpent(c, x, y, r) {
      c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = r * 0.22; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - r * 0.85, y + r * 0.35); c.bezierCurveTo(x - r * 0.3, y - r * 0.9, x + r * 0.3, y + r * 0.9, x + r * 0.85, y - r * 0.35); c.stroke();
    },
    crescent(c, x, y, r) { c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 3.4; c.lineCap = 'round'; solidArc(c, x + r * 0.15, y, r * 0.62, -2.5, 1.3); },
    thunder(c, x, y, r) {
      c.strokeStyle = 'rgba(255,255,255,0.97)'; c.lineWidth = 3; c.lineJoin = 'round'; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - r * 0.75, y + r * 0.25); c.lineTo(x - r * 0.15, y - r * 0.55); c.lineTo(x - r * 0.3, y + r * 0.15); c.lineTo(x + r * 0.75, y - r * 0.2); c.stroke();
    },
  };
  SPRITES.forEach((name, id) => {
    const col = id % COLS, row = Math.floor(id / COLS); const x = col * CELL + CELL / 2, y = row * CELL + CELL / 2;
    ctx.save(); ctx.beginPath(); ctx.rect(col * CELL, row * CELL, CELL, CELL); ctx.clip();
    draw[name](ctx, x, y, CELL * 0.36); ctx.restore();
  });
  const tex = new THREE.CanvasTexture(cv); tex.flipY = false; tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true;
  return tex;
}

/* ─────────────── 基础几何 ─────────────── */

function quadYDown(centered = false) {
  const g = new THREE.BufferGeometry();
  if (centered) {
    g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
  } else {
    g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0], 3));
  }
  g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  return g;
}

// 多条 ribbon 拼进一个 geometry；uv.x 沿条带 0..1，uv.y 横向 ±1，aA 为条带透明度
class GeoAcc {
  constructor() { this.p = []; this.u = []; this.a = []; this.i = []; this.v = 0; }
  strip(pts, hw, alpha = 1, closed = false) {
    const n = pts.length; if (n < 2) return;
    const base = this.v;
    for (let k = 0; k < n; k++) {
      const prev = pts[closed ? (k - 1 + n) % n : Math.max(0, k - 1)];
      const next = pts[closed ? (k + 1) % n : Math.min(n - 1, k + 1)];
      let tx = next.x - prev.x, ty = next.y - prev.y; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
      const nx = -ty, ny = tx;
      const w = (Array.isArray(hw) ? hw[k] : hw);
      this.p.push(pts[k].x + nx * w, pts[k].y + ny * w, 0, pts[k].x - nx * w, pts[k].y - ny * w, 0);
      const t = closed ? k / n : k / (n - 1);
      this.u.push(t, 1, t, -1);
      this.a.push(alpha, alpha);
    }
    const segs = closed ? n : n - 1;
    for (let s = 0; s < segs; s++) {
      const a = base + s * 2, b = a + 1, c = base + ((s + 1) % n) * 2, d = c + 1;
      this.i.push(a, b, c, b, d, c);
    }
    this.v += n * 2;
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    g.setAttribute('aA', new THREE.Float32BufferAttribute(this.a, 1));
    g.setIndex(this.i);
    return g;
  }
}

const RIBON_VERT = `
attribute float aA; varying vec2 vUv; varying float vA;
void main(){ vUv = uv; vA = aA; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const RIBON_FRAG = `
uniform vec3 uColorA, uColorB, uCore; uniform float uAlpha, uReveal, uSeed, uTime, uSoft, uCoreK;
varying vec2 vUv; varying float vA;
void main(){
  float v = abs(vUv.y);
  float edge = smoothstep(1.0, 0.25 + uSoft * 0.35, v);
  float core = smoothstep(0.58, 0.0, v);
  float front = 1.0 - smoothstep(uReveal - 0.14, uReveal + 0.015, vUv.x);
  float back = smoothstep(0.0, 0.05, vUv.x + (1.0 - uReveal) * 0.999);
  float flick = 0.9 + 0.1 * sin(vUv.x * 46.0 + uSeed * 3.1 + uTime * 7.0 + vUv.y * 3.0);
  vec3 grad = mix(uColorA, uColorB, smoothstep(0.05, 0.95, vUv.x));
  vec3 col = mix(grad, uCore, core * 0.60);
  col *= (0.80 + core * 1.25 * uCoreK) * flick;
  float a = edge * front * back * vA * uAlpha;
  gl_FragColor = vec4(col * a, a);
}`;

function ribonMat(colA, colB, core, soft = 0.15, coreK = 1.0) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColorA: { value: colA.clone() }, uColorB: { value: colB.clone() }, uCore: { value: core.clone() },
      uAlpha: { value: 1 }, uReveal: { value: 1 }, uSeed: { value: Math.random() * 10 }, uTime: { value: 0 }, uSoft: { value: soft }, uCoreK: { value: coreK },
    },
    vertexShader: RIBON_VERT, fragmentShader: RIBON_FRAG,
    transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
  });
}
function coreOf(colA) { return colA.clone().lerp(WHITE, 0.78); }
function ribbonView(acc, cA, cB, { soft = 0.15, coreK = 1.0 } = {}) {
  const cA3 = color(cA), cB3 = color(cB || cA);
  const mat = ribonMat(cA3, cB3, coreOf(cA3), soft, coreK);
  const mesh = new THREE.Mesh(acc.geometry(), mat); mesh.frustumCulled = false;
  return { mesh, obj: mesh, mat, kind: 'ribbon', dispose: () => { mesh.geometry.dispose(); mat.dispose(); } };
}

/* ─────────────── 各种特效的几何 ─────────────── */

function slashStrips(e, W, H) {
  const len = Math.min(W, H) * 1.2 * (e.len || 1);
  const a = e.a || 0, dx = Math.cos(a), dy = -Math.sin(a), nx = Math.sin(a), ny = Math.cos(a);
  const cx = e.x, cy = e.y, bend = (e.bend || 0) * len * 0.34;
  const A = { x: cx - dx * len * 0.52, y: cy - dy * len * 0.52 }, B = { x: cx + dx * len * 0.52, y: cy + dy * len * 0.52 };
  const base = e.style || 'flame', rnd = rndFn(e.seed || 1.7), w0 = Math.max(1.5, e.width || 12);
  const at = (t) => { const u = 1 - t; return { x: u * u * A.x + 2 * u * t * (cx + nx * bend) + t * t * B.x, y: u * u * A.y + 2 * u * t * (cy + ny * bend) + t * t * B.y }; };
  const prof = (t, mul = 1) => (w0 * mul * 0.5) * (0.26 + 0.74 * Math.pow(Math.sin(Math.PI * clamp(t, 0, 1)), 0.55)) * (0.78 + 0.22 * t);
  const curve = (N, jitter = 0, t0 = 0, t1 = 1, wmul = 1, seedOff = 0) => {
    const pts = [], hw = [];
    for (let i = 0; i < N; i++) {
      const t = t0 + (t1 - t0) * i / (N - 1); const p = at(t);
      if (jitter) { const j = (rnd(i * 2.3 + seedOff) - 0.5) * jitter; p.x += nx * j; p.y += ny * j; }
      pts.push(p); hw.push(prof(t, wmul));
    }
    return { pts, hw };
  };
  const strips = [];
  const add = (N, jit, t0, t1, mul, alpha, seedOff = 0) => { const c = curve(N, jit, t0, t1, mul, seedOff); strips.push({ pts: c.pts, hw: c.hw, alpha }); };
  const push = (pts, hw, alpha) => strips.push({ pts, hw, alpha });
  const offCurve = (off, t0, t1, mul, alpha, N = 28) => {
    const pts = [], hw = [];
    for (let i = 0; i < N; i++) {
      const t = t0 + (t1 - t0) * i / (N - 1); const p = at(t); const o = off * Math.sin(Math.PI * t);
      pts.push({ x: p.x + nx * o, y: p.y + ny * o }); hw.push(prof(t, mul));
    }
    push(pts, hw, alpha);
  };
  if (base === 'bolt') {
    const jag = (N, seedOff, amp) => {
      const pts = [], hw = [];
      for (let i = 0; i < N; i++) { const t = i / (N - 1); const p = at(t); const j = (i === 0 || i === N - 1) ? 0 : (rnd(i * 1.7 + seedOff) - 0.5) * amp; pts.push({ x: p.x + nx * j, y: p.y + ny * j }); hw.push(prof(t, 0.52) * (0.7 + 0.3 * rnd(i + 5))); }
      push(pts, hw, 1);
    };
    jag(22, 1, 46); add(18, 40, 0.1, 0.85, 0.34, 0.65, 9);
  } else if (base === 'rock') {
    const c = curve(26, 3, 0, 1, 1.15, 4); const hw = c.hw.map((_, i) => prof(i / 25, 1.15) * (0.72 + 0.28 * Math.round(i / 5) / 5)); push(c.pts, hw, 1);
    add(22, 0, 0.05, 0.9, 0.4, 0.55, 7);
  } else if (base === 'snake') {
    for (let s = 0; s < 2; s++) {
      const pts = [], hw = [], N = 34;
      for (let i = 0; i < N; i++) { const t = i / (N - 1); const p = at(t); const o = Math.sin(t * Math.PI * 3.1 + s * 1.7 + rnd(1) * 2) * (9 + s * 5) * Math.sin(Math.PI * t) + (s ? 13 : 0); pts.push({ x: p.x + nx * o, y: p.y + ny * o }); hw.push(prof(t, s ? 0.42 : 0.9)); }
      push(pts, hw, s ? 0.65 : 1);
    }
  } else if (base === 'claw') {
    for (let c = -1; c <= 1; c++) {
      const pts = [], hw = [], N = 22;
      for (let i = 0; i < N; i++) { const t = 0.06 + 0.88 * i / (N - 1); const p = at(t); const o = c * w0 * 1.28 * Math.sin(Math.PI * t) + c * 2; pts.push({ x: p.x + nx * o, y: p.y + ny * o }); hw.push(prof(t, 0.5)); }
      push(pts, hw, c === 0 ? 1 : 0.8);
    }
  } else if (base === 'sound') {
    add(30, 0, 0, 1, 0.8, 1);
    offCurve(w0 * 1.5, 0.04, 0.92, 0.34, 0.6); offCurve(-w0 * 1.5, 0.1, 0.96, 0.34, 0.5);
  } else if (base === 'petal' || base === 'butterfly') {
    add(30, 0, 0, 1, 0.72, 1);
    offCurve(w0 * 1.1, 0.12, 0.86, 0.4, 0.55); offCurve(-w0 * 1.1, 0.2, 0.92, 0.36, 0.45);
  } else if (base === 'gale' || base === 'water' || base === 'flame') {
    add(34, 0, 0, 1, 1, 1);
    offCurve(w0 * 0.65, 0.06, 0.9, 0.4, 0.55); if (base !== 'water') offCurve(-w0 * 0.8, 0.18, 0.96, 0.34, 0.45);
  } else if (base === 'haze' || base === 'mist') {
    add(28, 0, 0, 1, 1.35, 0.8); offCurve(w0 * 0.9, 0.1, 0.9, 0.6, 0.35);
  } else if (base === 'crescent') {
    add(32, 0, 0, 1, 1.12, 1); offCurve(-w0 * 0.5, 0.1, 0.9, 0.35, 0.4);
  } else {
    add(32, 0, 0, 1, 1, 1);
  }
  const acc = new GeoAcc(); for (const s of strips) acc.strip(s.pts, s.hw, s.alpha);
  return acc;
}

function arcStrips(e) {
  let { a0, a1 } = e; if (Math.abs(a1 - a0) < 0.05) a1 = a0 + 0.05;
  const span = a1 - a0, N = Math.max(12, Math.ceil(Math.abs(span) / TAU * 90)), r = e.r || 150, w0 = e.width || 10;
  const pts = [], hw = [];
  for (let i = 0; i < N; i++) { const th = a0 + span * i / (N - 1); pts.push({ x: Math.cos(th) * r, y: Math.sin(th) * r }); hw.push(w0 * 0.5 * (0.55 + 0.45 * Math.pow(Math.sin(Math.PI * clamp(i / (N - 1), 0, 1)), 0.35))); }
  const acc = new GeoAcc(); acc.strip(pts, hw, 1, Math.abs(span) >= TAU - 0.05);
  return acc;
}

function beamStrips(e, W, H) {
  const a = e.a ?? 0, dx = Math.cos(a), dy = -Math.sin(a), nx = Math.sin(a), ny = Math.cos(a);
  const L = e.len || 300, w0 = e.width || 14, rnd = rndFn(e.seed || 2.3);
  const strips = [], N = 30;
  const build = (span0, span1, mul, alpha, jag) => {
    const pts = [], hw = [];
    for (let i = 0; i < N; i++) {
      const t = span0 + (span1 - span0) * i / (N - 1); let ox = dx * L * t, oy = dy * L * t;
      if (jag) { const j = (i === 0 || i === N - 1) ? 0 : (rnd(i * 2.1 + span0 * 10) - 0.5) * jag; ox += nx * j; oy += ny * j; }
      pts.push({ x: e.x + ox, y: e.y + oy }); hw.push(w0 * mul * 0.5 * (0.55 + 0.45 * Math.pow(1 - t, 0.6)));
    }
    strips.push({ pts, hw, alpha });
  };
  build(0, 1, 1, 1, e.lightning ? 34 : 0);
  if (e.lightning) build(0.06, 0.72, 0.4, 0.6, 52);
  const acc = new GeoAcc(); for (const s of strips) acc.strip(s.pts, s.hw, s.alpha);
  return acc;
}

// 单段闪电：一道从头到尾的不规则折线闪电（主雷 + 分叉），用于雷之呼吸连发链条
function boltSegStrips(e) {
  const a = e.a ?? 0, dx = Math.cos(a), dy = -Math.sin(a), nx = Math.sin(a), ny = Math.cos(a);
  const L = e.len || 120, w0 = e.width || 7, rnd = rndFn(e.seed || 4.7);
  const N = 9, zig = e.zig ?? 1;
  // 横向偏移：随机游走，偶尔大幅折角，整体再逐渐收回终点形成自然的雷击折线
  // zig 调小（如 0.15）时只剩很轻的抖，用作「一道直线闪电」
  const off = [0]; let cur = 0;
  for (let k = 1; k < N - 1; k++) {
    cur += (rnd(k * 5.3) - 0.5) * (rnd(k * 2.1 + 0.4) < 0.5 ? 0.44 : 0.12) * L * zig;
    cur = Math.max(-0.24 * L * zig, Math.min(0.24 * L * zig, cur)); off.push(cur);
  }
  off.push(0);
  for (let k = 1; k < N - 1; k++) { const t = k / (N - 1); off[k] *= 1 - Math.pow(t, 2.2) * 0.95; }
  const taper = [1, 0.92, 1.04, 0.94, 0.86, 0.8, 0.68, 0.56, 0.42];
  const ts = [0, 0.1 + rnd(1) * 0.04, 0.23 + rnd(2) * 0.04, 0.37 + rnd(3) * 0.04, 0.5, 0.63 + rnd(4) * 0.04, 0.77 + rnd(5) * 0.04, 0.9 + rnd(6) * 0.03, 1];
  const s0pts = [], s0hw = [];
  for (let k = 0; k < N; k++) { s0pts.push({ x: e.x + dx * L * ts[k] + nx * off[k], y: e.y + dy * L * ts[k] + ny * off[k] }); s0hw.push(w0 * 0.5 * taper[k]); }
  const acc = new GeoAcc(); acc.strip(s0pts, s0hw, 1);
  // 分叉：从第 2、5 个拐点岔出两条更细的短雷，增强雷击感
  for (const [k, side, lMul] of [[2, 1, 0.34], [5, -1, 0.28]]) {
    const base = s0pts[k];
    const endP = { x: base.x + dx * L * lMul * 1.5 + nx * side * L * 0.14 * zig, y: base.y + dy * L * lMul * 1.5 + ny * side * L * 0.14 * zig };
    const midP = { x: (base.x + endP.x) / 2 + nx * side * L * 0.05 * zig, y: (base.y + endP.y) / 2 + ny * side * L * 0.05 * zig };
    acc.strip([base, midP, endP], [w0 * 0.3, w0 * 0.2, w0 * 0.05], 0.45);
  }
  return acc;
}

function burstStrips(e) {
  const n = e.ok === false ? 7 : 12, acc = new GeoAcc();
  for (let i = 0; i < n; i++) {
    const a = i * TAU / n + 0.2, r0 = 0.18, r1 = (i % 2 ? 0.78 : 1.05), mx = Math.cos(a), my = Math.sin(a);
    const pts = [{ x: mx * r0, y: my * r0 }, { x: mx * r1, y: my * r1 }], hw = [0.035, 0.012];
    acc.strip(pts, hw, 1);
  }
  return acc;
}

function speedStrips(e) {
  const acc = new GeoAcc(), rnd = rndFn(e.seed || 5.1), N = 5;
  for (let i = 0; i < 16; i++) {
    const a = rnd(i) * TAU, r0 = 80 + rnd(i + 9) * 180, len = 40 + rnd(i + 23) * 55, dx = Math.cos(a), dy = Math.sin(a);
    const pts = [], hw = [];
    for (let k = 0; k < N; k++) { const t = k / (N - 1); pts.push({ x: dx * (r0 + len * t), y: dy * (r0 + len * t) }); hw.push(1.2 * (0.4 + 0.6 * Math.sin(Math.PI * t))); }
    acc.strip(pts, hw, 0.55 + rnd(i + 37) * 0.45);
  }
  return acc;
}

/* ─────────────── 招式标志图形（每个招式一个可辨认的图形动机） ─────────────── */

function mpArcPts(cx, cy, r, a0, a1, n = 24, rx = 1, ry = 1) {
  const o = []; for (let i = 0; i < n; i++) { const t = a0 + (a1 - a0) * i / (n - 1); o.push([cx + Math.cos(t) * r * rx, cy + Math.sin(t) * r * ry]); } return o;
}
function mpSpiralPts(cx, cy, r0, r1, turns, a0 = 0, n = 46, rx = 1, ry = 1) {
  const o = []; for (let i = 0; i < n; i++) { const t = i / (n - 1); const a = a0 + t * turns * TAU; const r = r0 + (r1 - r0) * t; o.push([cx + Math.cos(a) * r * rx, cy + Math.sin(a) * r * ry]); } return o;
}
function mpZigPts(x0, y0, x1, y1, n, amp, seed = 1) {
  const rnd = rndFn(seed), o = [[x0, y0]]; const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  for (let i = 1; i < n; i++) { const t = i / n; const a = (rnd(i) - 0.5) * 2 * amp; o.push([x0 + dx * t + nx * a, y0 + dy * t + ny * a]); }
  o.push([x1, y1]); return o;
}
function mpHeartPts(cx, cy, s, n = 44) {
  const o = []; for (let i = 0; i < n; i++) { const t = i / (n - 1) * TAU; o.push([cx + 16 * Math.pow(Math.sin(t), 3) / 17 * s, cy - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17 * s]); } return o;
}
function mpCrescentPts(cx, cy, r, a0, a1, thick = 0.55, n = 18) {
  const o1 = mpArcPts(cx, cy, r, a0, a1, n); const o2 = mpArcPts(cx + Math.cos((a0 + a1) / 2) * r * 0.35, cy + Math.sin((a0 + a1) / 2) * r * 0.35, r * 0.72, a1, a0, n);
  return o1.concat(o2);
}

const MOTIF_BUILD = {
  dragon(H) {
    const body = [], bw = [];
    for (let i = 0; i < 34; i++) { const t = i / 33; body.push([-0.95 + 1.72 * t, 0.30 * Math.sin(t * 4.4 + 0.4) * (0.35 + 0.65 * t)]); bw.push(0.018 + 0.115 * Math.pow(Math.sin(Math.PI * t), 0.6)); }
    H.add(body, bw, 1);
    for (let k = 0; k < 6; k++) { const t = 0.16 + k * 0.11, x = -0.95 + 1.72 * t, y = 0.30 * Math.sin(t * 4.4 + 0.4) * (0.35 + 0.65 * t); H.add([[x - 0.04, y - 0.05], [x + 0.02, y - 0.16 - 0.04 * Math.sin(k)], [x + 0.07, y - 0.05]], 0.03, 0.85); }
    H.add([[0.72, -0.06], [0.98, -0.14], [1.12, 0.0], [0.98, 0.02], [0.78, 0.06]], 0.055, 1);
    H.add([[0.76, 0.10], [1.0, 0.16], [1.1, 0.10], [0.95, 0.26], [0.74, 0.24]], 0.04, 0.9);
    H.add([[0.80, -0.12], [0.70, -0.34], [0.84, -0.28]], 0.025, 0.85); H.add([[0.9, -0.5], [1.05, -0.22]], 0.02, 0.8);
    H.add([[0.90, -0.02], [0.86, -0.22]], 0.02, 0.8);
    H.arc(1.0, 0.08, 0.14, -0.3, 1.2, 0.018, 0.7, 10); H.arc(0.0, -0.02, 0.14, 2.0, 3.4, 0.03, 0.8, 10);
    H.add([[0.05, 0.18], [0.02, 0.34], [0.12, 0.4]], 0.035, 0.8);
  },
  sun(H) {
    H.arc(0, 0, 0.46, 0, TAU, 0.055, 1, 40); H.arc(0, 0, 0.30, 0, TAU, 0.03, 0.75, 32); H.spiral(0, 0, 0.05, 0.26, 1.6, 0.4, 0.03, 0.85, 28);
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + 0.1, r0 = 0.56, r1 = i % 2 ? 0.86 : 1.06; H.line(Math.cos(a) * r0, Math.sin(a) * r0, Math.cos(a) * r1, Math.sin(a) * r1, i % 2 ? 0.028 : 0.045, 0.9); }
  },
  parhelion(H) {
    [[-0.62, 0.08, 0.24], [0.62, 0.08, 0.24], [0, -0.12, 0.4]].forEach(([x, y, r]) => { H.arc(x, y, r, 0, TAU, 0.04, 0.9, 26); });
    for (let i = 0; i < 3; i++) H.arc(0, 0.15, 0.95 - i * 0.08, -2.7, -0.45, 0.04 - i * 0.006, 0.75 - i * 0.15, 26, 1, 1);
    H.line(-1.05, 0.08, 1.05, 0.08, 0.028, 0.7);
  },
  settingsun(H) {
    H.arc(0.1, 0.25, 0.52, Math.PI, TAU, 0.06, 1, 30); H.arc(0.1, 0.25, 0.34, Math.PI, TAU, 0.03, 0.8, 20);
    for (let i = 0; i < 6; i++) { const a = Math.PI + (i + 0.5) * Math.PI / 6; H.line(0.1 + Math.cos(a) * 0.62, 0.25 + Math.sin(a) * 0.62, 0.1 + Math.cos(a) * 0.95, 0.25 + Math.sin(a) * 0.95, 0.035, 0.85); }
    H.line(-0.95, 0.25, 1.0, 0.25, 0.03, 0.8); H.arc(0, 0.27, 0.85, 0.2, 0.9, 0.025, 0.5, 18, 1, 0.3);
  },
  wheel(H) {
    H.arc(0, 0, 0.92, 0, TAU, 0.055, 1, 44); H.arc(0, 0, 0.62, 0, TAU, 0.03, 0.8, 36); H.arc(0, 0, 0.18, 0, TAU, 0.035, 0.95, 20);
    for (let i = 0; i < 8; i++) { const a = i * TAU / 8; H.line(Math.cos(a) * 0.18, Math.sin(a) * 0.18, Math.cos(a) * 0.92, Math.sin(a) * 0.92, 0.038, 0.85); }
    for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + 0.24; H.line(Math.cos(a) * 0.93, Math.sin(a) * 0.93, Math.cos(a) * 1.08, Math.sin(a) * 1.08, 0.03, 0.7); }
  },
  vortex(H) {
    for (let k = 0; k < 3; k++) H.spiral(0, 0, 0.06, 0.95, 1.9, k * TAU / 3, 0.05, 0.95 - k * 0.15, 40);
    H.arc(0, 0, 0.55, 0, TAU, 0.028, 0.6, 34); H.arc(0, 0, 0.16, 0, TAU, 0.05, 0.9, 18);
  },
  tide(H) {
    for (let k = 0; k < 4; k++) { const y = 0.42 - k * 0.24, pts = []; for (let i = 0; i < 30; i++) { const t = i / 29, x = -1.05 + 2.1 * t; pts.push([x, y + 0.09 * Math.sin((t + k * 0.13) * TAU * 1.5) - (t > 0.86 ? (t - 0.86) * 1.6 : 0) * (k % 2 ? 1 : -1) * 0 + 0.12 * Math.sin((t + k * 0.1) * TAU * 1.5)]); } H.add(pts, 0.05 - k * 0.006, 0.95 - k * 0.14); }
    for (let k = 0; k < 4; k++) { const x = -0.95 + k * 0.55; H.arc(x, 0.36 - (k % 2) * 0.1, 0.12, -2.6, -0.6, 0.03, 0.7, 12); }
  },
  wall(H) {
    H.line(-1.0, 0.62, 1.0, 0.62, 0.035, 0.9);
    for (let i = 0; i < 11; i++) { const x = -0.9 + i * 0.18, h = 0.55 + 0.34 * Math.sin(i * 1.7 + 0.4) + 0.14 * Math.sin(i * 3.1); const pts = []; for (let k = 0; k < 9; k++) { const t = k / 8; pts.push([x + 0.07 * Math.sin(t * 5.2 + i * 1.3), 0.62 - h * t]); } H.add(pts, 0.04 + 0.02 * Math.sin(i), 0.75 + 0.2 * (i % 2)); }
    H.line(-0.95, 0.64, 0.95, 0.64, 0.05, 0.65);
  },
  tiger(H) {
    H.arc(0, -0.02, 0.62, 0.15, TAU - 0.15, 0.055, 1, 40, 1, 0.92); H.arc(0, 0.02, 0.34, 0, TAU, 0.03, 0.75, 26);
    H.add([[-0.62, -0.32], [-0.7, -0.78], [-0.24, -0.58]], 0.055, 0.95); H.add([[0.62, -0.32], [0.7, -0.78], [0.24, -0.58]], 0.055, 0.95);
    H.add([[-0.38, 0.02], [-0.14, 0.14], [-0.36, 0.1]], 0.03, 0.95); H.add([[0.38, 0.02], [0.14, 0.14], [0.36, 0.1]], 0.03, 0.95);
    H.add([[-0.12, 0.28], [0.12, 0.28], [0, 0.4]], 0.035, 0.95); H.arc(0, 0.45, 0.3, 0.15, 0.85, 0.04, 0.9, 16);
    H.line(-0.34, 0.16, -0.7, 0.08, 0.026, 0.75); H.line(0.34, 0.16, 0.7, 0.08, 0.026, 0.75); H.line(-0.3, 0.3, -0.68, 0.34, 0.026, 0.7); H.line(0.3, 0.3, 0.68, 0.34, 0.026, 0.7);
    for (let k = -1; k <= 1; k++) H.line(k * 0.16, -0.62, k * 0.12, -0.38, 0.036, 0.8);
    H.line(-0.5, 0.02, -0.62, -0.14, 0.04, 0.8); H.line(0.5, 0.02, 0.62, -0.14, 0.04, 0.8);
  },
  waterfall(H) {
    const main = [], mw = []; for (let i = 0; i < 24; i++) { const t = i / 23; main.push([0.06 * Math.sin(t * 3.2), -0.95 + 1.72 * t]); mw.push(0.05 + 0.055 * Math.sin(Math.PI * t)); } H.add(main, mw, 1);
    for (let k = 0; k < 5; k++) { const x = -0.34 + k * 0.17; H.add([[x, -0.8 + (k % 2) * 0.12], [x + 0.04 * Math.sin(k), 0.55], [x - 0.02, 0.72]], 0.024, 0.7); }
    H.arc(0, 0.76, 0.52, 0.15, 2.95, 0.06, 0.9, 26, 1, 0.32); H.arc(0, 0.78, 0.3, 0.2, 2.9, 0.035, 0.7, 20, 1, 0.3);
  },
  rain(H) {
    for (let i = 0; i < 20; i++) { const x = -0.95 + (i % 7) * 0.31 + ((i * 37) % 11) * 0.02, y = -0.85 + Math.floor(i / 7) * 0.5 + ((i * 53) % 10) * 0.03; H.line(x + 0.12, y, x - 0.04, y + 0.28 + (i % 3) * 0.05, 0.018 + (i % 4) * 0.004, 0.55 + (i % 3) * 0.15); }
    H.add([[0.38, 0.22], [0.45, 0.34], [0.38, 0.42], [0.31, 0.34], [0.38, 0.22]], 0.035, 0.9);
    H.arc(-0.6, 0.55, 0.2, 0, TAU, 0.022, 0.6, 14);
  },
  bolt(H) {
    H.add(mpZigPts(-0.15, -1.0, 0.12, 1.0, 12, 0.22, 3.3), [0.028, 0.05, 0.036, 0.06, 0.04, 0.055, 0.034, 0.05, 0.03, 0.045, 0.04, 0.03, 0.02], 1);
    H.add(mpZigPts(0.02, -0.25, 0.72, 0.35, 7, 0.16, 7.1), 0.026, 0.75);
    H.add(mpZigPts(-0.08, 0.2, -0.68, 0.72, 7, 0.16, 9.4), 0.026, 0.7);
  },
  boltfan(H, e) {
    const n = Math.max(3, Math.min(12, e.n || 6));
    for (let i = 0; i < n; i++) { const a = -0.85 + i * 1.7 / (n - 1), x1 = Math.cos(a) * 1.15, y1 = Math.sin(a) * 0.95; H.add(mpZigPts(-0.15, 0, x1, y1, 8, 0.14, i * 3.1 + 1.2), [0.03, 0.045, 0.032, 0.045, 0.03, 0.04, 0.028, 0.02, 0.018], 0.95 - (i % 2) * 0.15); }
  },
  boltring(H) {
    H.arc(0, 0, 0.62, 0, TAU, 0.032, 0.85, 36);
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12, r = 0.62, x = Math.cos(a) * r, y = Math.sin(a) * r; H.add(mpZigPts(x, y, Math.cos(a) * 1.05, Math.sin(a) * 1.05, 4, 0.09, i + 2.2), 0.03, 0.9); }
    H.arc(0, 0, 0.28, 0, TAU, 0.03, 0.6, 20);
  },
  claw(H) {
    for (let k = 0; k < 4; k++) { const o = (k - 1.5) * 0.24, pts = []; for (let i = 0; i < 16; i++) { const t = i / 15; pts.push([-0.8 + 1.6 * t, -0.72 + 1.44 * t + o + 0.16 * Math.sin(t * Math.PI)]); } H.add(pts, [0.012, 0.04, 0.05, 0.055, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.045, 0.035, 0.012], 0.9 - k * 0.08); }
  },
  fang(H) {
    H.arc(0, -0.25, 0.72, 0.3, 2.84, 0.06, 1, 28, 1, 0.55);
    for (let k = 0; k < 6; k++) { const x = -0.62 + k * 0.248; H.add([[x - 0.1, -0.55], [x, -0.28 - (k % 2) * 0.08], [x + 0.1, -0.55]], 0.032, 0.95); }
    for (let k = 0; k < 6; k++) { const x = -0.55 + k * 0.22; H.add([[x - 0.09, 0.56], [x, 0.3 + (k % 2) * 0.06], [x + 0.09, 0.56]], 0.032, 0.9); }
  },
  gale(H) {
    for (let k = 0; k < 4; k++) { const r = 0.3 + k * 0.2, a0 = k * 0.9; H.arc(0, 0, r, a0, a0 + 2.3, 0.055 - k * 0.008, 0.95 - k * 0.15, 24); H.arc(0, 0, r, Math.PI + a0, Math.PI + a0 + 2.3, 0.055 - k * 0.008, 0.95 - k * 0.15, 24); }
    H.spiral(0, 0, 0.04, 0.26, 1.1, 0.3, 0.035, 0.85, 22);
  },
  tornado(H) {
    for (let k = 0; k < 7; k++) { const t = k / 6, r = 0.88 - t * 0.6, y = -0.8 + t * 1.6; H.spiral(0, y, r, r * 0.82, 1.25, k * 0.7, 0.04 - t * 0.012, 0.95 - t * 0.1, 30, 1, 0.3); }
    H.arc(0, 0.84, 0.62, 0.2, 2.94, 0.045, 0.75, 24, 1, 0.28); H.arc(0, 0.86, 0.36, 0.15, 2.99, 0.03, 0.55, 18, 1, 0.28);
  },
  tree(H) {
    H.line(0, 0.94, 0.03, -0.15, [0.07, 0.06, 0.055, 0.05, 0.04, 0.03], 0.95);
    [[-0.55, -0.52], [0.55, -0.48], [-0.38, -0.15], [0.3, -0.05], [0.0, -0.72]].forEach(([x, y], i) => { H.add([[0.02, 0.25 - i * 0.16], [x * 0.5, (0.25 - i * 0.16) * 0.4 + y * 0.6], [x, y]], 0.042, 0.85); H.arc(x + (x < 0 ? -0.12 : 0.12), y, 0.2, 0.2, 2.8, 0.03, 0.65, 12, 1, 0.7); });
    H.arc(0, 0.9, 0.55, 0.25, 2.9, 0.04, 0.7, 20, 1, 0.26);
  },
  mist(H) {
    for (let k = 0; k < 5; k++) { const y = -0.55 + k * 0.27, pts = []; for (let i = 0; i < 22; i++) { const t = i / 21; pts.push([-1.05 + 2.1 * t, y + 0.1 * Math.sin(t * 5.2 + k * 1.3)]); } H.add(pts, 0.16 - k * 0.012, 0.42 + (k % 2) * 0.14); }
    H.arc(0, -0.05, 0.55, 0.3, 2.8, 0.035, 0.65, 22); H.arc(0, -0.05, 0.55, Math.PI + 0.3, Math.PI + 2.8, 0.035, 0.65, 22);
  },
  butterfly(H) {
    H.line(0, -0.42, 0, 0.52, 0.06, 1); H.arc(0, -0.38, 0.09, 0, TAU, 0.05, 1, 14);
    [[-1, 1]].forEach(() => { [-1, 1].forEach((s) => { H.arc(s * 0.46, -0.28, 0.4, 0, TAU, 0.05, 0.95, 26, 0.9, 0.72); H.arc(s * 0.36, 0.28, 0.28, 0, TAU, 0.045, 0.85, 22, 0.85, 0.9); H.arc(s * 0.48, -0.28, 0.18, 0, TAU, 0.025, 0.7, 16, 0.9, 0.72); }); });
    H.add([[-0.05, -0.44], [-0.28, -0.74], [-0.42, -0.68]], 0.022, 0.8); H.add([[0.05, -0.44], [0.28, -0.74], [0.42, -0.68]], 0.022, 0.8);
  },
  hex(H) {
    [[-0.35, -0.32, 0.32], [0.36, -0.26, 0.27], [-0.1, 0.26, 0.38], [0.5, 0.4, 0.22], [-0.62, 0.46, 0.2]].forEach(([x, y, r]) => { const pts = []; for (let i = 0; i < 7; i++) { const a = i * TAU / 6 + Math.PI / 6; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } H.add(pts, 0.045, 0.9); });
    H.arc(0, -0.02, 0.08, 0, TAU, 0.06, 0.9, 14);
  },
  centipede(H) {
    const body = [], bw = []; for (let i = 0; i < 26; i++) { const t = i / 25; body.push([-0.9 + 1.8 * t, 0.34 * Math.sin(t * TAU * 1.15 + 0.2)]); bw.push(0.03 + 0.07 * Math.sin(Math.PI * t)); } H.add(body, bw, 1);
    for (let k = 0; k < 12; k++) { const t = (k + 1) / 13, x = -0.9 + 1.8 * t, y = 0.34 * Math.sin(t * TAU * 1.15 + 0.2); H.line(x, y, x - 0.08, y + (k % 2 ? 0.22 : -0.22), 0.028, 0.7); H.arc(x, y, 0.1, 0, TAU, 0.028, 0.6, 10); }
    H.add([[0.88, 0.0], [1.02, -0.1], [1.02, 0.1]], 0.035, 0.9); H.add([[0.88, 0.0], [1.0, 0.02]], 0.025, 0.8);
  },
  flower(H) {
    for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + 0.2; H.arc(Math.cos(a) * 0.48, Math.sin(a) * 0.48, 0.34, a - 1.25, a + 1.25, 0.05, 0.95, 18, 1, 0.62); }
    H.arc(0, 0, 0.22, 0, TAU, 0.04, 0.9, 22); H.spiral(0, 0, 0.03, 0.14, 1.2, 0.3, 0.03, 0.8, 16);
  },
  plum(H) {
    for (let i = 0; i < 5; i++) { const a = i * TAU / 5 - Math.PI / 2; H.arc(Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0.24, 0, TAU, 0.045, 0.95, 18); }
    H.arc(0, 0, 0.08, 0, TAU, 0.04, 0.8, 12);
    H.add([[-0.95, 0.75], [-0.5, 0.45], [0, 0.2], [0.55, 0.0], [0.95, -0.25]], [0.055, 0.05, 0.04, 0.035, 0.028, 0.018], 0.8);
    H.arc(0.8, -0.4, 0.16, 0.4, 2.6, 0.03, 0.7, 12); H.arc(0.72, -0.4, 0.14, 0.5, 2.6, 0.028, 0.6, 12);
  },
  spiderlily(H) {
    for (let i = 0; i < 6; i++) { const a = i * TAU / 6 - 1.3; const pts = []; for (let k = 0; k < 14; k++) { const t = k / 13; const r = 0.2 + 0.8 * Math.sin(t * 2.3); const aa = a + (t - 0.5) * (i % 2 ? 1.1 : -0.8); pts.push([Math.cos(aa) * r, Math.sin(aa) * r]); } H.add(pts, 0.035, 0.9); }
    for (let i = 0; i < 8; i++) { const a = -2.4 + i * 0.65; H.add([[0, 0], [Math.cos(a) * 1.0, Math.sin(a) * 0.6], [Math.cos(a) * 1.15, Math.sin(a) * 0.62 + 0.16]], 0.02, 0.75); }
    H.arc(0, 0, 0.1, 0, TAU, 0.05, 0.9, 12);
  },
  eye(H) {
    H.add([[-1.0, 0], [-0.6, -0.36], [0, -0.46], [0.6, -0.36], [1.0, 0], [0.6, 0.36], [0, 0.46], [-0.6, 0.36], [-1.0, 0]], 0.06, 1);
    H.arc(0, 0, 0.3, 0, TAU, 0.05, 0.95, 24); H.arc(0, 0, 0.12, 0, TAU, 0.06, 0.95, 14);
    for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + 0.2; H.line(Math.cos(a) * 0.34, Math.sin(a) * 0.34, Math.cos(a) * 0.56, Math.sin(a) * 0.56, 0.024, 0.6); }
  },
  rockpillars(H) {
    const cols = [-0.78, -0.4, 0.0, 0.42, 0.8];
    cols.forEach((x, i) => { const h = 0.72 + (i % 2) * 0.3 + (i === 2 ? 0.22 : 0); const pts = [[x - 0.19, 0.85], [x - 0.15, 0.85 - h * 0.75], [x - 0.04, 0.85 - h], [x + 0.1, 0.85 - h * 0.86], [x + 0.18, 0.85 - h * 0.4], [x + 0.2, 0.85]]; H.add(pts, 0.045, 0.9); H.line(x - 0.06, 0.85 - h * 0.5, x + 0.03, 0.85 - h * 0.62, 0.022, 0.65); });
    H.line(-1.0, 0.85, 1.0, 0.85, 0.035, 0.85);
  },
  rockfall(H) {
    [[-0.45, -0.5, 0.3], [0.2, -0.35, 0.24], [-0.1, 0.15, 0.34], [0.55, 0.25, 0.21], [-0.6, 0.45, 0.2]].forEach(([x, y, r], i) => { H.add([[x - r, y - r * 0.3], [x - r * 0.2, y - r], [x + r * 0.8, y - r * 0.45], [x + r, y + r * 0.4], [x + r * 0.1, y + r], [x - r * 0.8, y + r * 0.5], [x - r, y - r * 0.3]], 0.045, 0.9); H.line(x - r * 0.6, y - r * 1.3, x - r * 0.2, y - r * 0.8, 0.022, 0.55); H.line(x + r * 0.1, y - r * 1.4, x + r * 0.3, y - r * 0.9, 0.022, 0.5); });
  },
  mountain(H) {
    H.add([[-1.0, 0.8], [-0.45, -0.55], [-0.12, 0.1], [0.35, -0.72], [1.0, 0.8]], 0.055, 1);
    H.add([[-0.72, 0.8], [-0.45, 0.1], [-0.3, 0.52], [-0.05, 0.1], [0.15, 0.8]], 0.028, 0.65);
    H.line(0.35, -0.72, 0.22, -0.2, 0.03, 0.75); H.line(0.3, -0.35, 0.48, 0.0, 0.026, 0.65); H.line(0.35, -0.1, 0.14, 0.35, 0.024, 0.6);
    H.line(-1.0, 0.8, 1.0, 0.8, 0.04, 0.9);
  },
  snake(H) {
    const body = [], bw = []; for (let i = 0; i < 32; i++) { const t = i / 31; body.push([-0.95 + 1.72 * t, 0.3 * Math.sin(t * TAU * 1.35 - 0.3)]); bw.push(0.02 + 0.1 * Math.sin(Math.PI * t)); } H.add(body, bw, 1);
    for (let k = 0; k < 6; k++) { const t = (k + 1) / 7, x = -0.95 + 1.72 * t, y = 0.3 * Math.sin(t * TAU * 1.35 - 0.3); H.line(x, y - 0.07, x + 0.05, y + 0.07, 0.026, 0.65); }
    H.add([[0.74, 0.0], [0.95, -0.14], [1.1, -0.02], [0.95, 0.1], [0.78, 0.1]], 0.045, 0.95);
    H.add([[1.06, 0.0], [1.2, -0.08], [1.22, 0.04]], 0.02, 0.85); H.add([[1.22, 0.04], [1.15, -0.14], [1.26, -0.1]], 0.02, 0.8); H.dot(0.9, -0.03);
  },
  twinsnake(H) {
    [-1, 1].forEach((s) => { const body = [], bw = []; for (let i = 0; i < 22; i++) { const t = i / 21; body.push([s * (0.08 + 0.85 * t), 0.32 * Math.sin(t * TAU * 1.3) * (1 - t * 0.3)]); bw.push(0.03 + 0.08 * Math.sin(Math.PI * (0.1 + 0.85 * t))); } H.add(body, bw, 0.95); H.add([[s * 0.92, 0], [s * 0.76, -0.28], [s * 0.66, -0.14], [s * 0.74, 0.06], [s * 0.92, 0.08]], 0.045, 0.95); H.add([[s * 0.68, -0.12], [s * 0.55, -0.22], [s * 0.54, -0.08]], 0.02, 0.8); });
    H.arc(0, 0, 0.12, 0, TAU, 0.04, 0.9, 14); H.arc(0, 0, 0.3, 0.4, 2.74, 0.03, 0.65, 16);
  },
  chain(H) {
    for (let i = 0; i < 7; i++) { const t = i / 6, x = -0.9 + 1.8 * t, y = 0.55 - 1.0 * t + 0.18 * Math.sin(t * TAU * 1.2), a = (i % 2 ? 1 : -1) * 0.9; H.arc(x, y, 0.2, a, a + TAU, 0.045, 0.9, 18, 1, 0.55); }
    H.arc(-0.95, 0.62, 0.12, 0, TAU, 0.04, 0.9, 14); H.arc(0.95, -0.45, 0.12, 0, TAU, 0.04, 0.9, 14);
  },
  note(H) {
    H.arc(-0.25, 0.45, 0.26, 0, TAU, 0.065, 1, 20, 1, 0.75); H.line(0.0, 0.42, 0.0, -0.65, 0.055, 0.95); H.add([[0.0, -0.65], [0.52, -0.42], [0.48, -0.08], [0.3, -0.22]], 0.055, 0.9);
    H.arc(0.55, 0.52, 0.16, 0, TAU, 0.04, 0.8, 14); H.line(0.7, 0.5, 0.7, -0.02, 0.035, 0.8); H.arc(0, 0, 0.95, 0.3, 2.84, 0.032, 0.6, 26); H.arc(0, 0, 0.95, Math.PI + 0.3, Math.PI + 2.84, 0.032, 0.6, 26);
  },
  heart(H) {
    H.add(mpHeartPts(0, 0.02, 0.8), [0.065], 1); H.add(mpHeartPts(0, 0.02, 0.55), [0.03], 0.7);
    H.arc(0.1, 0.3, 0.98, -2.3, -0.35, 0.045, 0.8, 26); H.arc(0.1, 0.32, 0.9, Math.PI - 0.8, Math.PI + 0.9, 0.03, 0.6, 22);
    H.add(mpHeartPts(-0.78, -0.5, 0.2), [0.03], 0.75); H.add(mpHeartPts(0.8, -0.42, 0.16), [0.026], 0.65);
  },
  cat(H) {
    const head = [[-0.62, 0.3], [-0.66, -0.18], [-0.78, -0.72], [-0.32, -0.48], [0, -0.54], [0.32, -0.48], [0.78, -0.72], [0.66, -0.18], [0.62, 0.3], [0.3, 0.58], [0, 0.64], [-0.3, 0.58], [-0.62, 0.3]];
    H.add(head, 0.055, 1); H.arc(-0.26, 0.06, 0.1, 0.1, Math.PI - 0.1, 0.035, 0.95, 12); H.arc(0.26, 0.06, 0.1, 0.1, Math.PI - 0.1, 0.035, 0.95, 12);
    H.add([[-0.06, 0.22], [0.06, 0.22], [0, 0.3]], 0.03, 0.9); H.arc(0, 0.36, 0.18, 0.2, 0.8, 0.032, 0.85, 12); H.arc(0, 0.36, 0.18, 2.34, 2.94, 0.032, 0.85, 12);
    [-1, 1].forEach((s) => { H.line(s * 0.2, 0.3, s * 0.82, 0.18, 0.024, 0.75); H.line(s * 0.2, 0.35, s * 0.8, 0.4, 0.024, 0.75); H.line(s * 0.18, 0.26, s * 0.78, 0.02, 0.022, 0.6); });
    H.arc(0.8, 0.6, 0.26, -1.2, 1.0, 0.05, 0.85, 16); H.arc(0.86, 0.18, 0.16, 1.4, 3.0, 0.035, 0.6, 10);
  },
  paw(H) {
    H.arc(0, 0.36, 0.42, 0, TAU, 0.055, 0.95, 28, 1, 0.78);
    [[-0.48, -0.2], [-0.17, -0.44], [0.17, -0.44], [0.48, -0.2]].forEach(([x, y]) => H.arc(x, y, 0.15, 0, TAU, 0.05, 0.9, 18, 1, 1.25));
    for (let k = 0; k < 3; k++) { const x = -0.3 + k * 0.3; H.add([[x, -0.8], [x + (k - 1) * 0.1, -0.58], [x + (k - 1) * 0.18, -0.68]], 0.032, 0.75); }
  },
  moon(H) {
    H.add(mpCrescentPts(0, 0, 0.85, -2.5, 0.7), [0.07], 1); H.arc(0, 0, 0.72, 0.4, 2.9, 0.028, 0.45, 22);
    H.dot(0.55, -0.5, 0.05); H.dot(0.75, 0.1, 0.035); H.dot(-0.3, -0.85, 0.03);
  },
  moonrain(H) {
    for (let i = 0; i < 7; i++) { const x = -0.85 + i * 0.28, y = -0.6 + ((i * 5) % 7) * 0.2; H.add(mpCrescentPts(x, y, 0.22 + (i % 3) * 0.05, -2.4, 0.7), [0.04], 0.9 - (i % 2) * 0.15); }
    H.line(-0.95, 0.78, 0.2, -0.9, 0.03, 0.5);
  },
  moonshards(H) {
    for (let i = 0; i < 6; i++) { const a = -2.7 + i * 0.95, x = Math.cos(a) * 0.5, y = Math.sin(a) * 0.5; H.add(mpCrescentPts(x, y, 0.3, a - 1.2, a + 1.0), [0.045], 0.9); H.line(Math.cos(a) * 0.8, Math.sin(a) * 0.8, Math.cos(a) * 1.1, Math.sin(a) * 1.1, 0.03, 0.65); }
    H.dot(0, 0, 0.09);
  },
  mirror(H) {
    H.arc(-0.25, 0, 0.62, -1.9, 1.9, 0.055, 0.95, 26); H.arc(0.25, 0, 0.62, Math.PI - 1.9, Math.PI + 1.9, 0.055, 0.95, 26);
    H.line(0, -0.95, 0, 0.95, 0.03, 0.8); H.arc(0, 0, 0.2, 0, TAU, 0.035, 0.75, 18);
    [[-0.62, -0.42], [0.58, 0.38], [-0.52, 0.46], [0.64, -0.38]].forEach(([x, y]) => H.line(x - 0.08, y, x + 0.08, y + 0.02, 0.032, 0.7));
  },
  drop(H) {
    const pts = [[0, -0.85], [-0.2, -0.4], [-0.44, 0.02], [-0.42, 0.38], [-0.24, 0.64], [0, 0.72], [0.24, 0.64], [0.42, 0.38], [0.44, 0.02], [0.2, -0.4], [0, -0.85]];
    H.add(pts, 0.06, 1); H.arc(0, 0.18, 0.24, 0.3, 2.84, 0.03, 0.65, 16);
    H.arc(0, 0.78, 0.7, 0.2, 2.94, 0.04, 0.65, 26, 1, 0.24); H.arc(0, 0.82, 0.46, 0.2, 2.94, 0.03, 0.5, 20, 1, 0.24);
  },
  lance(H) {
    const pts = []; for (let i = 0; i < 16; i++) { const t = i / 15; pts.push([-0.95 + 1.9 * t, 0.0]); } H.add([[-0.95, 0.0], [0.42, -0.22], [0.95, 0.0], [0.42, 0.22], [-0.95, 0.0]], 0.05, 1);
    H.line(-0.95, 0.0, 0.5, 0.0, 0.035, 0.9); H.arc(0.82, 0, 0.28, -2.4, 2.4, 0.04, 0.75, 22); H.arc(0.5, 0, 0.4, -2.2, -0.9, 0.03, 0.6, 14); H.arc(0.5, 0, 0.4, 2.2, 0.9, 0.03, 0.6, 14);
  },
  sonar(H) {
    for (let k = 1; k <= 3; k++) H.arc(0, 0, 0.3 * k, 0, TAU, 0.05 - k * 0.008, 0.95 - k * 0.2, 40);
    for (let i = 0; i < 16; i++) { const a = i * TAU / 16 + 0.12; H.line(Math.cos(a) * 0.86, Math.sin(a) * 0.86, Math.cos(a) * 1.04, Math.sin(a) * 1.04, 0.028, 0.7); }
    H.dot(0, 0, 0.08);
  },
  bladeFan(H) {
    for (let i = 0; i < 11; i++) { const a = -1.4 + i * 2.8 / 10, r = 0.72 + (i % 3) * 0.14; H.line(Math.cos(a) * 0.16, Math.sin(a) * 0.16, Math.cos(a) * r, Math.sin(a) * r, 0.045 - (i % 2) * 0.015, 0.9); if (i % 2) H.line(Math.cos(a) * r * 0.82 + 0.06, Math.sin(a) * r * 0.82, Math.cos(a) * r, Math.sin(a) * r, 0.028, 0.75); }
    H.arc(0, 0, 0.2, 0, TAU, 0.045, 0.9, 18);
  },
  gust(H) {
    for (let i = 0; i < 7; i++) { const a = -1.1 + i * 0.37, x0 = Math.cos(a) * 0.16, y0 = -0.85, x1 = Math.cos(a) * 1.15, y1 = 0.58; H.add([[x0, y0], [x1 * 0.88, y1 * 0.72], [x1, y1]], 0.05 - (i % 2) * 0.015, 0.9); }
    H.arc(0, 0.7, 0.75, 0.25, 2.9, 0.045, 0.8, 24, 1, 0.25); H.arc(0, 0.72, 0.45, 0.25, 2.9, 0.03, 0.6, 18, 1, 0.25);
  },
  splash(H) {
    H.arc(0.1, 0.5, 0.8, -2.5, -0.6, 0.05, 0.9, 24); H.arc(-0.1, 0.55, 0.6, -2.6, -0.7, 0.03, 0.65, 20);
    [[-0.55, -0.08], [0.0, -0.22], [0.5, -0.1], [-0.25, 0.2], [0.3, 0.24]].forEach(([x, y], i) => H.add(mpArcPts(x, y, 0.09, 0, TAU, 14, 1, 1.5), 0.035, 0.8 - i * 0.08));
    H.arc(0, 0.55, 0.35, 0.3, 2.8, 0.035, 0.65, 14, 1, 0.3);
  },
};

const FOG_FRAG = `
uniform vec3 uC1, uC2; uniform float uAlpha, uTime, uSeed, uAspect;
varying vec2 vUv;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int k = 0; k < 4; k++) { v += a * vnoise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return v; }
void main(){
  vec2 q = vec2(vUv.x * uAspect * 1.45 + uTime * 0.075 + uSeed, vUv.y * 1.25 + uSeed * 0.37);
  float w = fbm(q + vec2(fbm(q * 0.55 + 3.0) * 0.9, 0.0));
  float veil = smoothstep(0.34, 0.82, w);
  float a = (0.16 + 0.60 * veil) * uAlpha;
  vec3 col = mix(uC1, uC2, veil);
  gl_FragColor = vec4(col * a, a);
}`;

function motifStrips(e, W, H) {
  const S = Math.min(W, H) * 0.27 * (e.size || 1);
  const acc = new GeoAcc();
  const fn = MOTIF_BUILD[e.motif]; if (!fn) return acc;
  const L = [];
  const add = (pts, w = 0.035, a = 1) => L.push({ pts, w, a });
  const Hp = {
    add,
    arc: (cx, cy, r, a0, a1, w = 0.04, a = 1, n = 24, rx = 1, ry = 1) => add(mpArcPts(cx, cy, r, a0, a1, n, rx, ry), w, a),
    spiral: (cx, cy, r0, r1, turns, a0, w = 0.04, a = 1, n = 46, rx = 1, ry = 1) => add(mpSpiralPts(cx, cy, r0, r1, turns, a0, n, rx, ry), w, a),
    line: (x0, y0, x1, y1, w = 0.035, a = 1) => add([[x0, y0], [x1, y1]], w, a),
    dot: (cx, cy, r = 0.06, w = 0.05, a = 1) => add(mpArcPts(cx, cy, r, 0, TAU, 14), w, a),
  };
  fn(Hp, e);
  for (const l of L) {
    const pts = l.pts.map((p) => ({ x: p[0] * S, y: p[1] * S }));
    const hw = Array.isArray(l.w) ? (l.w.length === 1 ? l.w[0] * S : l.w.map((v) => v * S)) : l.w * S;
    acc.strip(pts, hw, l.a);
  }
  return acc;
}

/* ─────────────── Wave / 奥义 全屏场 shader ─────────────── */

const WAVE_ID = { sun: 0, flame: 1, water: 2, thunder: 3, wind: 4, mist: 5, insect: 6, flower: 7, stone: 8, serpent: 9, beast: 10, moon: 11, sound: 12, love: 13 };
const WAVE_FRAG = `
uniform vec3 uC1, uC2, uC3; uniform float uP, uStyle, uPhase, uAlpha, uAspect; uniform vec2 uCenter;
varying vec2 vUv;
float band(float d, float w){ return 1.0 - smoothstep(w * 0.28, w, abs(d)); }
float sdHeart(vec2 p){
  p.x = abs(p.x); if (p.y + p.x > 1.0) return sqrt(dot(p - vec2(0.25, 0.75), p - vec2(0.25, 0.75))) - 0.35355;
  return sqrt(min(dot(p - vec2(0.0, 1.0), p - vec2(0.0, 1.0)), dot(p - 0.5 * max(p.x + p.y, 0.0), p - 0.5 * max(p.x + p.y, 0.0)))) * sign(p.x - p.y);
}
void main(){
  vec2 c = vec2(uCenter.x * uAspect, uCenter.y);
  vec2 q = vec2(vUv.x * uAspect, vUv.y) - c;
  float r = length(q); float ang = atan(q.y, q.x); float p = uP; float glow = 0.0;
  int st = int(uStyle + 0.5);
  if (st == 0) {            // sun：14 道转轮日芒 + 外扩日轮
    float k = floor((ang / 6.2831853 + 0.5) * 14.0 + 0.5);
    float da = abs(mod(ang / 6.2831853 * 14.0 + 0.5, 1.0) - 0.5) * 6.2831853 / 14.0;
    float r0 = 0.075 + 0.05 * p + 0.03 * mod(k, 2.0);
    float r1 = r0 + 0.16 + 0.10 * mod(k + 1.0, 2.0) + 0.1 * p;
    glow += band(r * sin(da), 0.006) * smoothstep(r0, r0 + 0.02, r) * (1.0 - smoothstep(r1 - 0.05, r1, r)) * 0.95;
    glow += band(r - (0.16 + p * 0.16), 0.006) * 0.45;
  } else if (st == 1) {     // flame：从焦点向上窜的火舌
    for (int i = 0; i < 6; i++) {
      float fk = float(i);
      float bx = (fk - 2.5) * 0.036 * (0.65 + uPhase * 0.18);
      float h = (0.30 + 0.05 * fk + 0.05 * sin(fk * 2.1)) * (0.72 + 0.1 * uPhase) * (0.55 + 0.45 * p);
      float t = clamp(((c.y + 0.06) - vUv.y) / h, 0.0, 1.0);
      float sway = sin(t * 5.2 + p * 7.0 + fk * 1.6) * 0.032 * t * t;
      float d = q.x - (bx + sway);
      float wline = 0.011 * (1.0 - 0.55 * t) + 0.004;
      glow += band(d, wline) * smoothstep(0.0, 0.12, t) * (1.0 - smoothstep(0.55, 1.0, t)) * smoothstep(c.y + 0.07, c.y + 0.01, vUv.y) * 0.8;
    }
  } else if (st == 2) {     // water：底部流动水纹 + 焦点的涟漪
    for (int i = 0; i < 4; i++) {
      float fk = float(i);
      float yk = 0.78 + fk * 0.052 + 0.020 * sin(vUv.x * uAspect * 6.5 + p * 8.0 + fk * 1.7);
      float seg = 0.45 + 0.55 * sin(vUv.x * uAspect * 11.0 - p * 6.0 + fk * 2.2);
      glow += band(vUv.y - yk, 0.009 - fk * 0.0012) * seg * (0.55 - fk * 0.08);
    }
    for (int i = 0; i < 2; i++) { float rr = 0.10 + float(i) * 0.09 + p * 0.16; glow += band(r - rr, 0.007) * (0.5 - float(i) * 0.14) * smoothstep(0.15, 0.5, r + 0.2) * smoothstep(0.0, 0.08, p); }
  } else if (st == 3) {     // thunder：从天而降的雷柱
    for (int i = 0; i < 2; i++) {
      float fk = float(i);
      float bx = (fk - 0.5) * 0.24 + 0.02 * sin(p * 9.0 + fk * 5.0);
      float t = clamp(vUv.y / max(c.y, 0.05), 0.0, 1.0);
      float d = q.x - (bx + 0.04 * sin(vUv.y * 46.0 + fk * 4.0 + p * 8.0) * smoothstep(0.0, 0.25, t));
      glow += band(d, 0.006) * (1.0 - smoothstep(c.y - 0.03, c.y + 0.01, vUv.y)) * smoothstep(0.0, 0.04, vUv.y) * (0.55 + 0.25 * sin(vUv.y * 90.0 + p * 24.0)) * 0.75;
    }
    glow += band(r - (0.12 + 0.14 * p), 0.007) * 0.35;
  } else if (st == 4) {     // wind：螺旋风刃
    float s1 = sin(ang * 3.0 - r * 26.0 + p * 8.0);
    glow += pow(max(s1, 0.0), 26.0) * smoothstep(0.035, 0.12, r) * (1.0 - smoothstep(0.30, 0.58, r)) * 0.9;
    float s2 = sin(ang * 5.0 - r * 18.0 - p * 6.0);
    glow += pow(max(s2, 0.0), 44.0) * smoothstep(0.05, 0.16, r) * (1.0 - smoothstep(0.34, 0.60, r)) * 0.5;
  } else if (st == 5) {     // mist：流霞薄雾
    float fog = 0.5 + 0.5 * sin(q.x * 3.2 + p * 1.7) * sin(q.y * 5.6 - p * 1.2 + q.x * 1.4);
    float wisp = sin(q.y * 34.0 + 2.2 * sin(q.x * 5.5 + p * 1.5) + p * 2.4);
    float env = smoothstep(0.75, 0.12, length(q * vec2(0.9, 1.25)));
    glow += (0.10 * fog + 0.16 * pow(0.5 + 0.5 * wisp, 6.0)) * env;
  } else if (st == 6) {     // insect：同心虫轮
    for (int i = 0; i < 3; i++) {
      float fk = float(i), rr = 0.085 + fk * 0.075 + p * 0.11;
      float dots = smoothstep(0.1, 0.5, sin(ang * 22.0 + fk * 2.2 + p * 10.0));
      glow += band(r - rr, 0.006) * (0.35 + 0.6 * dots) * (1.0 - fk * 0.18);
    }
  } else if (st == 7) {     // flower：旋转花瓣
    for (int i = 0; i < 2; i++) {
      float fk = float(i);
      float rr = 0.10 + 0.055 * fk + (0.11 + 0.03 * fk) * abs(cos(3.0 * ang + fk * 0.8 + p * 1.4)) * (0.72 + 0.36 * p);
      glow += band(r - rr, 0.006) * (0.75 - fk * 0.2) * smoothstep(0.03, 0.08, r);
    }
  } else if (st == 8) {     // stone：地表裂纹
    float t = clamp((vUv.y - c.y - 0.04) / 0.32, 0.0, 1.0);
    for (int i = 0; i < 5; i++) {
      float fk = float(i); float dirx = (fk - 2.0) * 0.10 + 0.03 * sin(fk * 5.0);
      float jag = 0.013 * sin(t * 34.0 + fk * 2.3) * t + 0.006 * sin(t * 70.0 + fk);
      float d = q.x - (dirx * t * (0.8 + 0.4 * uPhase) + jag);
      glow += band(d, 0.006) * smoothstep(0.0, 0.05, t) * (1.0 - smoothstep(0.72, 1.0, t)) * smoothstep(0.0, 0.05, p * 1.2 - t * 0.2) * (0.55 + 0.1 * fk);
    }
  } else if (st == 9) {     // serpent：游蛇盘绕
    for (int i = 0; i < 3; i++) {
      float fk = float(i);
      float yk = (fk - 1.0) * 0.085 + 0.045 * sin(q.x * 8.0 + p * 6.0 + fk * 1.5) * (0.6 + 0.4 * p);
      float seg = smoothstep(0.30, 0.12, abs(q.x));
      glow += band(q.y - yk, 0.010) * seg * (0.65 - 0.12 * abs(fk - 1.0));
    }
  } else if (st == 10) {    // beast：三道平行爪痕
    for (int i = 0; i < 3; i++) {
      float fk = float(i), off = (fk - 1.0) * 0.055;
      float yk = off - q.x * 0.6 + 0.026 * sin(q.x * 11.0 + fk * 2.0 + p * 4.0);
      float seg = smoothstep(0.30 + p * 0.12, 0.08, abs(q.x));
      glow += band(q.y - yk, 0.009) * seg * 0.72;
    }
  } else if (st == 11) {    // moon：弦月与月轮
    float s = pow(max(sin(ang * 5.0 - r * 32.0 + p * 6.0), 0.0), 30.0);
    glow += s * smoothstep(0.07, 0.13, r) * (1.0 - smoothstep(0.3, 0.46, r)) * 0.6;
    glow += band(r - (0.15 + 0.12 * p), 0.008) * smoothstep(-0.25, 0.75, sin(ang + 0.4 + p * 1.2)) * 0.85;
    glow += band(r - 0.28, 0.004) * 0.35;
  } else if (st == 12) {    // sound：音波环
    for (int i = 0; i < 4; i++) {
      float fk = float(i), rr = 0.075 + fk * 0.072 + p * 0.05;
      float wob = 0.009 * sin(ang * 18.0 + p * 14.0 + fk * 2.0);
      glow += band(r - rr - wob, 0.007) * (0.55 - fk * 0.08) * (1.0 - smoothstep(0.35, 0.62, r));
    }
    float ticks = pow(max(sin(ang * 44.0), 0.0), 36.0) * band(r - 0.15, 0.035);
    glow += ticks * 0.35;
  } else {                  // love：漂浮心形 + 甜环
    for (int i = 0; i < 3; i++) {
      float fk = float(i);
      vec2 hp = q - vec2(sin(p * 2.2 + fk * 2.1) * 0.14, -0.16 + fk * 0.13 - p * 0.10);
      hp.y = -hp.y;                       // 画面 uv 的 y 向下，sdHeart 按 y 向上定义，不翻会变成倒心
      float d = sdHeart(hp * 7.5 + vec2(0.0, 1.0)) / 7.5;
      glow += band(d, 0.006) * 0.85 * smoothstep(0.0, 0.1, p);
    }
    glow += band(r - (0.24 + 0.10 * p), 0.006) * 0.35 * smoothstep(-0.5, 0.7, sin(ang * 2.0 + p * 3.0));
  }
  glow = clamp(glow, 0.0, 1.6);
  vec3 col = mix(uC1, uC2, clamp(glow * 0.7, 0.0, 1.0));
  col = mix(col, uC3, smoothstep(0.62, 1.25, glow) * 0.8);
  float a = min(glow, 1.0) * uAlpha;
  gl_FragColor = vec4(col * glow * uAlpha, a);
}`;

const ULT_FRAG = `
uniform vec3 uC1, uC2, uC3; uniform float uP, uPetals, uAspect;
varying vec2 vUv;
float band(float d, float w){ return 1.0 - smoothstep(w * 0.25, w, abs(d)); }
void main(){
  vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0); float r = length(q); float ang = atan(q.y, q.x);
  float t = uP; float a = smoothstep(0.0, 0.07, t) * (1.0 - smoothstep(0.68, 1.0, t));
  float glow = 0.0;
  float petals = abs(cos(ang * uPetals + t * 1.1));
  glow += band(r - (0.15 + 0.095 * petals + 0.05 * t), 0.004) * 0.5;
  glow += band(r - (0.235 + 0.085 * pow(petals, 2.4) + 0.08 * t), 0.004) * 0.38;
  float k = floor(ang / 6.2831853 * 18.0 + 0.5);
  float da = abs(mod(ang / 6.2831853 * 18.0 + 0.5, 1.0) - 0.5) * 6.2831853 / 18.0;
  glow += band(r * sin(da), 0.005) * smoothstep(0.10, 0.14, r) * (1.0 - smoothstep(0.24 + 0.16 * mod(k, 2.0) + 0.12 * t, 0.45 + 0.2 * t, r)) * 0.6;
  glow += band(r - (0.255 + 0.11 * t), 0.003) * smoothstep(0.2, 0.9, sin(ang * 3.0 - t * 3.0)) * 0.5;
  glow += exp(-r * r * 9.0) * 0.85 + exp(-r * 4.5) * 0.12;
  glow = clamp(glow, 0.0, 1.7) * a;
  vec3 col = mix(uC1, uC2, clamp(glow * 0.8, 0.0, 1.0));
  col = mix(col, uC3, smoothstep(0.55, 1.25, glow) * 0.85);
  gl_FragColor = vec4(col * glow, min(glow, 1.0));
}`;

const TEXT_FRAG = `uniform sampler2D uMap; uniform vec3 uColor; uniform float uAlpha; varying vec2 vUv;
void main(){ float m = texture2D(uMap, vUv).a; vec3 col = uColor * (0.85 + 0.35 * m); float a = m * uAlpha; gl_FragColor = vec4(col * a, a); }`;
const TEXT_VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

function textTexture(text, w, h, font, weight = 900, family = '"Songti SC","STSong","Noto Serif SC","SimSun",serif') {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const c = cv.getContext('2d'); c.clearRect(0, 0, w, h); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff';
  c.font = `${weight} ${font}px ${family}`;
  c.fillText(text, w / 2, h / 2 + font * 0.02);
  const tex = new THREE.CanvasTexture(cv); tex.flipY = false; tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true;
  return tex;
}

/* ─────────────── Stage ─────────────── */

export class Stage {
  constructor(canvas, palettes, getQuality, getDpr) {
    this.cv = canvas; this.pal = palettes || {}; this.getQuality = getQuality || (() => 'balanced'); this.getDpr = getDpr || (() => (window.devicePixelRatio || 1));
    this.items = new Map(); this.ok = false; this.shade = 0; this.dim = 0;
    this.ptColorCache = new Map();
    this._onLost = (ev) => { ev.preventDefault(); this.lost = true; };
    this._onRestored = () => { this.lost = false; };
    try { this._init(); } catch (err) { console.warn('[dsh-breath] WebGL 不可用，退回空演出', err); this.ok = false; }
    this._shadeEl = null;
    try {
      const host = canvas.parentElement;
      if (host) {
        let el = host.querySelector('.dshb-shade');
        if (!el) { el = document.createElement('div'); el.className = 'dshb-shade'; el.setAttribute('aria-hidden', 'true'); host.insertBefore(el, canvas); }
        this._shadeEl = el;
      }
    } catch { /* ignore */ }
    this.quality = this.getQuality();
    this.resize(window.innerWidth, window.innerHeight);
  }

  _init() {
    const canvas = this.cv;
    canvas.addEventListener('webglcontextlost', this._onLost, false);
    canvas.addEventListener('webglcontextrestored', this._onRestored, false);
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance', stencil: false, depth: false });
    this.renderer.setClearColor(0x000000, 0);
    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(0, 1, 0, 1, -1000, 1000);
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.8, 0.5, 0.15);
    this.composer.addPass(this.bloom);
    this.finalPass = new ShaderPass({
      uniforms: { tDiffuse: { value: null }, uExposure: { value: 1.12 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `uniform sampler2D tDiffuse; uniform float uExposure; varying vec2 vUv;
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 lin = max(c.rgb, vec3(0.0)) * uExposure;
          vec3 o = 1.0 - exp(-lin * 1.18); float l = dot(o, vec3(0.299, 0.587, 0.114));
          o = clamp(mix(vec3(l), o, 1.14), 0.0, 1.0);
          float a = max(o.r, max(o.g, o.b)); vec3 s = pow(o, vec3(0.4545));
          gl_FragColor = vec4(s * a, a); }`,
      blending: THREE.NoBlending, depthTest: false, depthWrite: false, transparent: false, toneMapped: false,
    });
    this.composer.addPass(this.finalPass);
    this.quadGeo = quadYDown(false);
    this.centerGeo = quadYDown(true);
    // 全屏闪光
    this.flashMat = new THREE.ShaderMaterial({
      uniforms: { uAlpha: { value: 0 }, uColor: { value: new THREE.Color('#ffffff') } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: 'uniform float uAlpha; uniform vec3 uColor; varying vec2 vUv; void main(){ gl_FragColor=vec4(uColor*uAlpha, uAlpha); }',
      transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
    });
    this.flashMesh = new THREE.Mesh(this.quadGeo, this.flashMat); this.flashMesh.frustumCulled = false; this.flashMesh.visible = false; this.flashMesh.renderOrder = 50; this.scene.add(this.flashMesh);
    // 粒子
    this.atlas = makeAtlas();
    const N = MAX_POINTS;
    this.pPos = new Float32Array(N * 3); this.pCol = new Float32Array(N * 3); this.pSize = new Float32Array(N); this.pRot = new Float32Array(N); this.pShape = new Float32Array(N); this.pAlpha = new Float32Array(N);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pPos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aColor', new THREE.BufferAttribute(this.pCol, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.pSize, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aRot', new THREE.BufferAttribute(this.pRot, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aShape', new THREE.BufferAttribute(this.pShape, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(this.pAlpha, 1).setUsage(THREE.DynamicDrawUsage));
    this.pGeo = g;
    this.pMat = new THREE.ShaderMaterial({
      uniforms: { uAtlas: { value: this.atlas }, uPR: { value: 1 } },
      vertexShader: `attribute vec3 aColor; attribute float aSize; attribute float aRot; attribute float aShape; attribute float aAlpha;
        uniform float uPR; varying vec3 vColor; varying float vRot; varying float vShape; varying float vAlpha;
        void main(){ vColor = aColor; vRot = aRot; vShape = aShape; vAlpha = aAlpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = max(1.0, aSize * uPR); }`,
      fragmentShader: `uniform sampler2D uAtlas; varying vec3 vColor; varying float vRot; varying float vShape; varying float vAlpha;
        void main(){ vec2 pc = gl_PointCoord - 0.5; float c = cos(vRot), s = sin(vRot); pc = mat2(c, s, -s, c) * pc; pc += 0.5;
          if (pc.x < 0.0 || pc.x > 1.0 || pc.y < 0.0 || pc.y > 1.0) discard;
          float col = mod(vShape, 8.0); float row = floor(vShape / 8.0);
          vec2 uv = (vec2(col, row) + 0.5 + (pc - 0.5) * 0.94) / 8.0;
          float m = texture2D(uAtlas, uv).a; float a = m * vAlpha; gl_FragColor = vec4(vColor * a * 1.35, a); }`,
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
    });
    this.points = new THREE.Points(g, this.pMat); this.points.frustumCulled = false; this.points.renderOrder = 40; this.points.visible = false; this.scene.add(this.points);
    this.ok = true;
  }

  _makeRingGeo(radius, hw) {
    const N = 96, pos = [], uv = [], idx = [];
    for (let i = 0; i < N; i++) {
      const th = i / N * TAU, cx = Math.cos(th), sy = Math.sin(th);
      for (const rr of [radius - hw, radius + hw]) { pos.push(cx * rr, sy * rr, 0); uv.push(i / N, rr < radius ? -1 : 1); }
      const a = i * 2, b = a + 1, c = ((i + 1) % N) * 2, d = c + 1; idx.push(a, b, c, b, d, c);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    return g;
  }
  _setRingGeo(g, radius, hw) {
    const a = g.attributes.position.array, N = a.length / 6;
    for (let i = 0, k = 0; i < N; i++) {
      const th = i / N * TAU, cx = Math.cos(th), sy = Math.sin(th);
      a[k++] = cx * (radius - hw); a[k++] = sy * (radius - hw); a[k++] = 0;
      a[k++] = cx * (radius + hw); a[k++] = sy * (radius + hw); a[k++] = 0;
    }
    g.attributes.position.needsUpdate = true;
  }
  _ringMat(colA, colB) {
    const cA = color(colA), cB = color(colB || colA);
    return new THREE.ShaderMaterial({
      uniforms: { uColorA: { value: cA }, uColorB: { value: cB }, uCore: { value: coreOf(cA) }, uAlpha: { value: 1 }, uReveal: { value: 1 }, uTime: { value: 0 }, uSeed: { value: Math.random() * 10 }, uSoft: { value: 0.1 }, uCoreK: { value: 0.9 }, uRadius: { value: 50 }, uHalfWidth: { value: 3 }, uV: { value: 1 } },
      vertexShader: `varying vec2 vUv; varying float vA;
        void main(){ vUv = uv; vA = 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: RIBON_FRAG.replace('float front = 1.0 - smoothstep(uReveal - 0.14, uReveal + 0.015, vUv.x);', 'float front = 1.0;').replace('float back = smoothstep(0.0, 0.05, vUv.x + (1.0 - uReveal) * 0.999);', 'float back = 1.0;'),
      transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
    });
  }

  setQuality(name) {
    if (!QUALITY[name]) name = 'balanced';
    this.quality = name; this.autoTier = null; this._pf = 0; this._pacc = 0;
    if (this.ok) this.resize(this.w || window.innerWidth, this.h || window.innerHeight);
  }
  get particleMul() { return (QUALITY[this.tier()] || QUALITY.balanced).particles; }
  ratioNow(q) { return q.scale === 'dpr' ? clamp(this.getDpr() || 1, 1, 2) : q.scale; }

  // 实际生效的档位：用户选的 quality 之下，允许自适应再降一档（只降不升，改画质设置时重置）
  tier() { return this.autoTier && QUALITY[this.autoTier] ? this.autoTier : (QUALITY[this.quality] ? this.quality : 'balanced'); }

  // 真实工具调用时页面底下还在流式渲染，GPU 吃紧就自动往下退：高→均衡→省电（关泛光、半分辨率、30fps）
  noteFrame(dt) {
    if (!this.ok || this.autoTier) return;
    if (!(dt > 0) || dt > 150) { this._pf = 0; this._pacc = 0; return; }
    this._pf = (this._pf || 0) + 1; this._pacc = (this._pacc || 0) + dt;
    if (this._pf < 36) return;
    const avg = this._pacc / this._pf; this._pf = 0; this._pacc = 0;
    const cur = this.tier(); const q = QUALITY[cur] || QUALITY.balanced;
    const limit = Math.max((1000 / q.fps) * 1.45, 23);
    if (avg > limit) {
      const i = QUALITY_ORDER.indexOf(cur);
      const next = i > 0 ? QUALITY_ORDER[i - 1] : null;
      if (next && next !== cur) { this.autoTier = next; this.applyViewport(); }
    }
  }

  applyViewport() {
    if (!this.ok) return;
    const q = QUALITY[this.tier()] || QUALITY.balanced;
    const ratio = this.ratioNow(q);
    this.ratio = ratio;
    this.renderer.setPixelRatio(ratio); this.renderer.setSize(this.w, this.h, false);
    this.composer.setPixelRatio(ratio); this.composer.setSize(this.w, this.h);
    this.bloom.enabled = q.glow !== false;
    this.bloom.strength = q.bloom; this.bloom.radius = q.radius; this.bloom.threshold = q.threshold;
    this.pMat.uniforms.uPR.value = ratio;
  }

  resize(w, h) {
    this.w = Math.max(1, w); this.h = Math.max(1, h);
    if (!this.ok) return;
    this.applyViewport();
    this.camera.right = this.w; this.camera.bottom = this.h; this.camera.updateProjectionMatrix();
    // 视口变化会打乱像素坐标构建的特效，清掉当前活跃特效让下一拍重来
    for (const [e, v] of [...this.items]) this.removeView(e, v);
    this.flashMesh.scale.set(this.w, this.h, 1);
  }

  add(e) { if (!e.start) e.start = performance.now(); this.items.set(e, { built: false, obj: null }); }

  removeView(e, v) {
    if (v.obj) this.scene.remove(v.obj);
    if (v.dispose) v.dispose();
    this.items.delete(e);
  }

  hasActive(now) {
    for (const e of this.items.keys()) if (now < e.start + (e.delay || 0) + e.dur) return true;
    return false;
  }

  /* ───── 特效视图构建 ───── */

  buildView(e) {
    const W = this.w, H = this.h, b = e.breath;
    switch (e.kind) {
      case 'slash': {
        const acc = slashStrips(e, W, H); const view = ribbonView(acc, e.color, e.color2, { soft: e.style === 'haze' || e.style === 'mist' ? 0.8 : 0.15, coreK: e.style === 'rock' ? 0.45 : 1 });
        view.mat.uniforms.uSeed.value = e.seed || 1;
        view.animate = (p, t) => {
          view.mat.uniforms.uReveal.value = p < 0.42 ? Math.pow(p / 0.42, 0.62) : 1;
          view.mat.uniforms.uAlpha.value = p < 0.12 ? p / 0.12 : Math.max(0, 1 - Math.pow((p - 0.12) / 0.88, 2));
          view.mat.uniforms.uTime.value = t / 1000;
        };
        return view;
      }
      case 'arc': {
        const acc = arcStrips(e); const view = ribbonView(acc, e.color, e.color2 || e.color);
        view.mesh.position.set(e.x, e.y, 0);
        view.animate = (p, t) => {
          const grow = e.inward ? (1.14 - 0.72 * Math.min(1, p * 1.5)) : (0.42 + 0.58 * Math.min(1, p * 1.9));
          view.mesh.scale.setScalar(grow); view.mat.uniforms.uReveal.value = Math.min(1, p * 2.3);
          view.mat.uniforms.uAlpha.value = p < 0.1 ? p / 0.1 : Math.max(0, 1 - Math.pow((p - 0.1) / 0.9, 1.7)); view.mat.uniforms.uTime.value = t / 1000;
        };
        return view;
      }
      case 'bolt': {
        const acc = boltSegStrips(e); const view = ribbonView(acc, e.color, e.color2 || e.color, { coreK: 1.5, soft: 0.12 });
        const f0 = e.fadeAt ?? 0.34;
        view.animate = (p, t) => {
          view.mat.uniforms.uReveal.value = Math.min(1, p * 3.2);
          view.mat.uniforms.uAlpha.value = p < 0.06 ? p / 0.06 : Math.max(0, 1 - Math.pow(Math.max(0, p - f0) / (1 - f0), 1.4));
          view.mat.uniforms.uTime.value = t / 1000;
        };
        return view;
      }
      case 'beam': {
        const acc = beamStrips(e, W, H); const view = ribbonView(acc, e.color, e.color2 || e.color, { coreK: 1.1 });
        view.animate = (p, t) => { view.mat.uniforms.uReveal.value = Math.min(1, p * 2.6); view.mat.uniforms.uAlpha.value = p < 0.1 ? p / 0.1 : Math.max(0, 1 - Math.pow((p - 0.1) / 0.9, 1.8)); view.mat.uniforms.uTime.value = t / 1000; };
        return view;
      }
      case 'ring': {
        const r0 = e.r || 40;
        const mat = this._ringMat(e.color || '#ffffff', e.color), mat2 = this._ringMat(e.color || '#ffffff', e.color);
        const mesh = new THREE.Mesh(this._makeRingGeo(r0, 5.2), mat), mesh2 = new THREE.Mesh(this._makeRingGeo(r0 * 0.72, 3.2), mat2);
        mesh.frustumCulled = mesh2.frustumCulled = false; mesh.position.set(e.x, e.y, 0); mesh2.position.set(e.x, e.y, 0);
        const group = new THREE.Group(); group.add(mesh, mesh2);
        return { obj: group, dispose: () => { mat.dispose(); mat2.dispose(); mesh.geometry.dispose(); mesh2.geometry.dispose(); }, animate: (p, t) => {
          const R = Math.min(W, H), r = r0 + p * R * 0.26;
          this._setRingGeo(mesh.geometry, r, 1.6 + (1 - p) * 3.6);
          this._setRingGeo(mesh2.geometry, r * 0.72, 1.2 + (1 - p) * 2);
          const a = p < 0.15 ? p / 0.15 : Math.max(0, 1 - Math.pow((p - 0.15) / 0.85, 2));
          mat.uniforms.uAlpha.value = a; mat2.uniforms.uAlpha.value = a * 0.42; mat.uniforms.uTime.value = t / 1000; mat2.uniforms.uTime.value = t / 1000;
        } };
      }
      case 'burst': {
        const acc = burstStrips(e); const view = ribbonView(acc, e.color, e.color, { coreK: 1.0 });
        view.mesh.position.set(e.x, e.y, 0);
        view.animate = (p, t) => { view.mesh.scale.setScalar(18 + p * 85); view.mat.uniforms.uReveal.value = 1; view.mat.uniforms.uAlpha.value = p < 0.12 ? p / 0.12 : Math.max(0, 1 - Math.pow((p - 0.12) / 0.88, 1.5)); view.mat.uniforms.uTime.value = t / 1000; };
        return view;
      }
      case 'speed': {
        const acc = speedStrips(e); const view = ribbonView(acc, e.color, e.color, { coreK: 0.8 });
        view.mesh.position.set(e.x, e.y, 0);
        view.animate = (p, t) => { view.mesh.scale.setScalar(1 + p * 0.25); view.mat.uniforms.uReveal.value = 1; view.mat.uniforms.uAlpha.value = (1 - p) * (1 - p) * 0.95; view.mat.uniforms.uTime.value = t / 1000; };
        return view;
      }
      case 'motif': {
        const acc = motifStrips(e, W, H);
        const view = ribbonView(acc, e.color, e.color2 || e.color, { soft: e.motif === 'mist' ? 0.85 : 0.16, coreK: e.coreK ?? 0.92 });
        view.mesh.position.set(e.x, e.y, 0);
        view.animate = (p, t) => {
          view.mesh.rotation.z = (e.rot || 0) + (e.spin || 0) * p;
          view.mesh.scale.setScalar(0.86 + 0.14 * Math.min(1, p * 2.4));
          view.mat.uniforms.uReveal.value = p < 0.42 ? Math.pow(p / 0.42, 0.62) : 1;
          view.mat.uniforms.uAlpha.value = p < 0.1 ? p / 0.1 : Math.max(0, 1 - Math.pow((p - 0.1) / 0.9, 2.1));
          view.mat.uniforms.uTime.value = t / 1000;
        };
        return view;
      }
      case 'fog': {
        // 霞之呼吸：整屏一层缓慢横向飘移的薄雾（噪声 shader，不是多条雾带）
        const mat = new THREE.ShaderMaterial({
          uniforms: { uC1: { value: color(e.color || '#c3b4e2') }, uC2: { value: color(e.color2 || '#9a89cb') }, uAlpha: { value: 0 }, uTime: { value: 0 }, uSeed: { value: e.seed || 1 }, uAspect: { value: W / H } },
          vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          fragmentShader: FOG_FRAG, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
          blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
        });
        const mesh = new THREE.Mesh(this.quadGeo, mat); mesh.frustumCulled = false; mesh.scale.set(W, H, 1); mesh.renderOrder = -2;
        return { obj: mesh, dispose: () => mat.dispose(), animate: (p, t) => {
          mat.uniforms.uAlpha.value = Math.pow(Math.max(0, Math.sin(Math.PI * p)), 0.7) * 0.9;
          mat.uniforms.uTime.value = t / 1000;
        } };
      }
      case 'wave': {
        const mat = new THREE.ShaderMaterial({
          uniforms: { uC1: { value: color(e.color) }, uC2: { value: color(e.color2 || e.color) }, uC3: { value: new THREE.Color('#ffffff') }, uP: { value: 0 }, uStyle: { value: WAVE_ID[e.style] ?? 1 }, uPhase: { value: e.phase || 1 }, uAlpha: { value: 0 }, uAspect: { value: W / H }, uCenter: { value: new THREE.Vector2((e.x ?? W / 2) / W, (e.y ?? H / 2) / H) } },
          vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: WAVE_FRAG,
          transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
        });
        const mesh = new THREE.Mesh(this.quadGeo, mat); mesh.frustumCulled = false; mesh.scale.set(W, H, 1);
        return { obj: mesh, dispose: () => mat.dispose(), animate: (p, t) => { mat.uniforms.uP.value = p; mat.uniforms.uAlpha.value = Math.min(1, p * 8) * (1 - p * 0.42); } };
      }
      case 'ultimate': return this.buildUltimate(e, b);
      default: return null;
    }
  }

  ultArcSpec(style, R) {
    const S = [];
    const arc = (r, a0, a1, w, alpha, ci = 2) => S.push({ t: 'arc', r: r * R, a0, a1, w, alpha, ci });
    const ray = (ang, r0, r1, w, alpha, ci = 1) => S.push({ t: 'ray', ang, r0: r0 * R, r1: r1 * R, w, alpha, ci });
    const band = (r, w, alpha, ci = 2) => arc(r, 0, TAU, w, alpha, ci);
    const slash = (a, bend, len, w, alpha, ci, styleName) => S.push({ t: 'slash', a, bend, len, w, alpha, ci, styleName });
    switch (style) {
      case 'sun':
        for (let i = 0; i < 12; i++) ray(i * TAU / 12 + 0.13, 0.16, 0.16 + (i % 2 ? 0.42 : 0.62), 9, 0.95, i % 2 ? 1 : 2);
        arc(0.34, -0.6, 3.8, 13, 0.9); arc(0.34, Math.PI - 0.6, Math.PI + 3.8, 13, 0.9); band(0.2, 6, 0.6, 3);
        break;
      case 'flame':
        for (let i = 0; i < 5; i++) ray(Math.PI / 2 + (i - 2) * 0.07, 0.1 + Math.abs(i - 2) * 0.02, 0.62 + (i % 2) * 0.14, 20 - Math.abs(i - 2) * 3, 0.9, i % 2 ? 1 : 2);
        arc(0.36, 0.4, 2.7, 15, 0.8); arc(0.28, Math.PI + 0.2, Math.PI + 2.2, 10, 0.7, 1); break;
      case 'water':
        arc(0.36, -0.9, 2.2, 12, 0.85); arc(0.36, Math.PI - 0.9, Math.PI + 2.2, 12, 0.85); band(0.46, 8, 0.55, 2);
        ray(-Math.PI / 2 - 0.06, 0.62, 0.14, 12, 0.7, 3); ray(-Math.PI / 2 + 0.07, 0.64, 0.2, 9, 0.55, 1); break;
      case 'thunder':
        slash(0.7, 0.25, 1.7, 12, 0.95, 1, 'bolt'); slash(-0.7, -0.25, 1.7, 12, 0.95, 1, 'bolt'); slash(1.56, 0.1, 1.25, 14, 0.85, 2, 'bolt'); band(0.33, 7, 0.5); break;
      case 'wind':
        for (let i = 0; i < 5; i++) arc(0.2 + i * 0.055, i * 1.3, i * 1.3 + 4.1, 9, 0.85 - i * 0.08, i % 2 ? 2 : 1); ray(0.4, 0.15, 0.7, 7, 0.6, 2); break;
      case 'mist':
        band(0.34, 38, 0.3, 2); band(0.26, 22, 0.35, 3); arc(0.42, 0.5, 2.8, 6, 0.6); arc(0.42, Math.PI + 0.5, Math.PI + 2.8, 6, 0.6); break;
      case 'insect':
        for (let i = 0; i < 6; i++) arc(0.3, i * TAU / 6, i * TAU / 6 + 1.7, 7, 0.75, i % 2 ? 1 : 2); band(0.22, 5, 0.6, 3); break;
      case 'flower':
        for (let i = 0; i < 6; i++) { const a0 = i * TAU / 6 - 0.3; arc(0.33, a0, a0 + 1.5, 11, 0.72, i % 2 ? 2 : 1); }
        arc(0.19, 0, TAU, 6, 0.75, 3); break;
      case 'stone':
        for (let i = 0; i < 7; i++) ray(Math.PI * 0.5 + (i - 3) * 0.33, 0.12, 0.52 + (i % 2) * 0.16, 13, 0.85, i % 2 ? 2 : 1);
        arc(0.36, 0.5, 2.7, 16, 0.8, 2); break;
      case 'serpent':
        slash(0.1, 0.5, 2.0, 10, 0.85, 1, 'snake'); slash(-0.45, -0.4, 1.8, 9, 0.8, 2, 'snake'); slash(0.65, -0.5, 1.7, 9, 0.7, 2, 'snake'); band(0.28, 7, 0.45); break;
      case 'beast':
        for (let i = 0; i < 6; i++) slash(0.52 + (i - 2.5) * 0.04, 0.12, 1.5, 11, 0.85, i % 2 ? 2 : 1, 'claw'); band(0.24, 5, 0.5, 3); break;
      case 'moon':
        for (let i = 0; i < 6; i++) arc(0.22 + i * 0.045, i * 1.1, i * 1.1 + 2.1, 8, 0.85 - i * 0.07, i % 2 ? 2 : 1);
        slash(1.57, 0.05, 1.5, 12, 0.8, 3, 'crescent'); break;
      case 'sound':
        band(0.17, 7, 0.9, 3); band(0.24, 6, 0.7, 1); band(0.31, 5, 0.55, 2); band(0.38, 5, 0.4, 1);
        slash(0.2, 0.2, 1.6, 11, 0.85, 1, 'sound'); slash(2.9, -0.2, 1.6, 11, 0.85, 1, 'sound'); break;
      case 'love':
        for (let i = 0; i < 5; i++) arc(0.3, i * TAU / 5 + 0.2, i * TAU / 5 + 2.0, 8, 0.8, i % 2 ? 1 : 2);
        arc(0.18, 0, TAU, 6, 0.7, 3); slash(0.3, 0.3, 1.5, 10, 0.7, 1, 'petal'); break;
      default: band(0.3, 10, 0.8);
    }
    return S;
  }

  buildUltimate(e, b) {
    const W = this.w, H = this.h, R = Math.min(W, H), cx = W / 2, cy = H / 2;
    const group = new THREE.Group(); const disposables = []; const anims = [];
    const auraMat = new THREE.ShaderMaterial({
      uniforms: { uC1: { value: color(b.c1) }, uC2: { value: color(b.c2) }, uC3: { value: color(b.c3) }, uP: { value: 0 }, uPetals: { value: 14 }, uAspect: { value: W / H } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: ULT_FRAG,
      transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
    });
    const petalsByStyle = { sun: 14, flame: 11, water: 10, thunder: 9, wind: 7, mist: 8, insect: 6, flower: 6, stone: 5, serpent: 5, beast: 7, moon: 16, sound: 10, love: 8 };
    auraMat.uniforms.uPetals.value = petalsByStyle[b.key] || 10;
    const aura = new THREE.Mesh(this.quadGeo, auraMat); aura.frustumCulled = false; aura.scale.set(W, H, 1); aura.renderOrder = 5; group.add(aura); disposables.push(auraMat);
    anims.push((p) => { auraMat.uniforms.uP.value = p; });
    const specs = this.ultArcSpec(b.key, R);
    specs.forEach((s, i) => {
      const cA = s.ci === 3 ? b.c3 : s.ci === 2 ? b.c2 : b.c1, cB = s.ci === 3 ? b.c3 : s.ci === 2 ? b.c2 : (b.c2 || b.c1);
      let acc;
      if (s.t === 'arc') acc = arcStrips({ a0: s.a0, a1: s.a1, r: s.r, width: s.w });
      else if (s.t === 'ray') acc = beamStrips({ x: cx + Math.cos(s.ang) * s.r0, y: cy - Math.sin(s.ang) * s.r0, a: s.ang, len: s.r1 - s.r0, width: s.w }, W, H);
      else acc = slashStrips({ x: cx, y: cy, a: s.a, bend: s.bend, len: s.len, width: s.w, style: s.styleName || 'flame', seed: 3 + i * 1.7 }, W, H);
      const v = ribbonView(acc, cA, cB, { coreK: 1.0 });
      v.mat.uniforms.uAlpha.value = 0; v.mat.uniforms.uReveal.value = 0; v.mat.uniforms.uSeed.value = i * 1.3; v.mesh.renderOrder = 6;
      if (s.t === 'arc') v.mesh.position.set(cx, cy, 0);
      group.add(v.mesh); disposables.push(v.mat, v.mesh.geometry);
      const t0 = i / Math.max(1, specs.length) * 0.36, t1 = t0 + 0.55;
      anims.push((p, t) => {
        const p2 = clamp((p - t0) / (t1 - t0), 0, 1);
        v.mat.uniforms.uReveal.value = Math.min(1, p2 * 1.35);
        v.mat.uniforms.uAlpha.value = p2 <= 0 ? 0 : (p2 < 0.15 ? p2 / 0.15 : Math.max(0, 1 - Math.pow((p2 - 0.15) / 0.85, 1.5))) * s.alpha;
        v.mat.uniforms.uTime.value = t / 1000;
      });
    });
    const kanjiTex = textTexture(b.kanji, 1024, 512, 380);
    const kMat = new THREE.ShaderMaterial({ uniforms: { uMap: { value: kanjiTex }, uColor: { value: color(b.c3) }, uAlpha: { value: 0 } }, vertexShader: TEXT_VERT, fragmentShader: TEXT_FRAG, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor });
    const kMesh = new THREE.Mesh(this.centerGeo, kMat); kMesh.frustumCulled = false; kMesh.scale.set(R * 0.92, R * 0.46, 1); kMesh.position.set(cx, cy - R * 0.03, 0); kMesh.renderOrder = 8; group.add(kMesh); disposables.push(kanjiTex, kMat);
    const title = b.key === 'sun' ? b.ult : `${b.cn} · ${b.ult}`;
    const titleTex = textTexture(title, 1400, 140, 56, 700, '"Noto Sans SC","Microsoft YaHei","PingFang SC",sans-serif');
    const tMat = new THREE.ShaderMaterial({ uniforms: { uMap: { value: titleTex }, uColor: { value: color(b.c1) }, uAlpha: { value: 0 } }, vertexShader: TEXT_VERT, fragmentShader: TEXT_FRAG, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor });
    const tMesh = new THREE.Mesh(this.centerGeo, tMat); tMesh.frustumCulled = false; tMesh.scale.set(R * 0.80, R * 0.08, 1); tMesh.position.set(cx, cy + R * 0.17, 0); tMesh.renderOrder = 9; group.add(tMesh); disposables.push(titleTex, tMat);
    anims.push((p) => {
      kMat.uniforms.uAlpha.value = (p < 0.14 ? p / 0.14 : p > 0.72 ? Math.max(0, 1 - (p - 0.72) / 0.28) : 1) * 0.92;
      tMat.uniforms.uAlpha.value = (p < 0.16 ? p / 0.16 : p > 0.74 ? Math.max(0, 1 - (p - 0.74) / 0.26) : 1) * 0.95;
      const sc = 0.94 + 0.1 * Math.min(1, p / 0.25); kMesh.scale.set(R * 0.92 * sc, R * 0.46 * sc, 1);
      const dark = p < 0.62 ? Math.min(1, p / 0.12) : Math.max(0, 1 - (p - 0.62) / 0.38);
      this._ultShade = Math.max(this._ultShade || 0, dark);
    });
    return {
      obj: group, dispose: () => { disposables.forEach((d) => d.dispose()); },
      animate: (p, t) => { for (const fn of anims) fn(p, t); },
    };
  }

  /* ───── 渲染 ───── */

  render(now, particles, flash, shake) {
    const q = QUALITY[this.tier()] || QUALITY.balanced;
    const active = this.hasActive(now) || particles.length > 0 || flash > 0.004 || shake > 0.8;
    if (!this.ok || this.lost) return active;
    if (this.lastRender && now - this.lastRender < 1000 / q.fps - 2.5) return active;
    this.lastRender = now;
    this._ultShade = 0;
    let alive = false;
    for (const [e, v] of [...this.items]) {
      const dt = now - e.start - (e.delay || 0);
      if (dt < 0) { alive = true; continue; }
      const p = Math.min(1, dt / e.dur);
      if (p >= 1) { this.removeView(e, v); continue; }
      if (!v.built) {
        const built = this.buildView(e);
        if (!built || !built.obj) { this.removeView(e, v); continue; }
        v.built = true; v.obj = built.obj; v.animate = built.animate; v.dispose = built.dispose; this.scene.add(v.obj);
        if (!built.mesh && !built.obj) continue;
      }
      alive = true;
      v.animate(p, dt, now);
    }
    const targetShade = Math.max(clamp(this.dim || 0, 0, 0.5), clamp(this._ultShade || 0, 0, 1) * 0.62);
    this.shade = targetShade; if (this._shadeEl) this._shadeEl.style.opacity = targetShade.toFixed(3);
    if (shake > 0) { const k = Math.min(1, shake / 620) * 13; this.camera.position.set((Math.random() - 0.5) * k, (Math.random() - 0.5) * k, 0); }
    else this.camera.position.set(0, 0, 0);
    this.syncParticles(particles, now);
    this.flashMat.uniforms.uAlpha.value = Math.max(0, Math.min(1, flash));
    this.flashMesh.visible = flash > 0.004;
    this.composer.render();
    return alive || active;
  }

  finish() {
    if (!this.ok) return;
    // 空闲时必须把未走完/被节流跳过的残影一并移除，否则会冻结在最后一帧
    for (const [e, v] of [...this.items]) this.removeView(e, v);
    this.shade = 0; this.dim = 0; if (this._shadeEl) this._shadeEl.style.opacity = '0';
    this.points.visible = false; this.flashMesh.visible = false;
    this.composer.render();
  }

  /* ───── 粒子同步 ───── */

  colorOf(hex) { let c = this.ptColorCache.get(hex); if (!c) { c = new THREE.Color(hex); this.ptColorCache.set(hex, c); } return c; }

  particleColor(pt, shape) {
    const pal = this.pal[pt.style] || this.pal.flame || { c1: '#ffd166', c2: '#ff7a2f', c3: '#fff3c4' };
    const h = pt.hue > 0.5;
    if (pt.dark) return shape === 'smoke' || shape === 'dust' || shape === 'debris' ? '#8a3a3a' : '#ff4a4a';
    switch (shape) {
      case 'debris': return pt.style === 'stone' ? (h ? '#d9cdb8' : '#a89880') : pt.style === 'beast' ? (h ? '#eef3f6' : '#a9c7d9') : pt.style === 'thunder' ? (h ? '#b9c4c6' : '#8d9c9f') : (h ? '#cfe0d8' : '#8eab9d');
      case 'dust': return h ? '#e8e2d6' : '#c4bcb0';
      case 'smoke': return h ? '#303c44' : '#545c60';
      case 'scale': return h ? '#ffd8ec' : '#d2b6fa';
      case 'venom': return h ? '#b58cff' : '#7b46d9';
      case 'blood': return h ? '#e02a44' : '#9d1024';
      case 'moonblade': return h ? '#ffffff' : '#c9b8ff';
      case 'drop': return h ? '#c8f2ff' : '#66d4ff';
      case 'spark': return h ? '#fff6c0' : '#ffe14a';
      case 'ember': return h ? '#ffdc8a' : '#ff7a2f';
      case 'shard': return h ? '#ffc76b' : '#c87628';
      case 'petal': return h ? '#ffc8da' : '#ff7fa8';
      case 'heart': return h ? '#ffa2c2' : '#ff3f7f';
      case 'butterfly': return h ? '#ffd8ec' : '#c39df5';
      case 'note': return h ? '#fff3c4' : '#ffd76a';
      case 'leaf': return h ? '#bff5d0' : '#4fd08a';
      case 'claw': return pt.style === 'beast' ? (h ? '#eef3f6' : '#a9c7d9') : pt.style === 'wind' ? (h ? '#e6fff2' : '#7dffb0') : (h ? '#ffe0b0' : '#ffb36b');
      case 'serpent': return h ? '#d8b8ff' : '#9a6cff';
      case 'crescent': return h ? '#f3efff' : '#c9d8ff';
      case 'mist': return pt.style === 'mist' ? (h ? '#f4f0fa' : '#c4b8d6') : pt.style === 'water' ? (h ? '#e1f6ff' : '#96d6ff') : (h ? '#d6b4ff' : '#9a6cff');
      case 'thunder': return pal.c1;
      default: return pal.c1;
    }
  }

  syncParticles(list, now) {
    let n = 0;
    const S = SPR_ID, span = SPR_SPAN;
    for (let i = 0; i < list.length && n < MAX_POINTS; i++) {
      const pt = list[i]; const q = pt.age / pt.life; if (q >= 1) continue;
      const shapeName = pt.shape || DEF_SHAPE[pt.style] || 'ember';
      const id = S[shapeName] != null ? S[shapeName] : S.ember;
      const col = this.colorOf(this.particleColor(pt, shapeName));
      const s = pt.size * (1 - q * 0.35);
      const size = Math.max(1.5, Math.min(40, s * 1.5 * (span[shapeName] || 1.8)));
      const rot = shapeName === 'heart' ? Math.sin(pt.rot * 1.7 + pt.age * 0.004) * 0.22
        : shapeName === 'drop' || shapeName === 'blood' || shapeName === 'shard' || shapeName === 'debris' || shapeName === 'moonblade' ? Math.atan2(pt.vy, pt.vx) - Math.PI / 2 + (pt.rot - Math.PI) * 0.25 : pt.rot;
      const a = (1 - q) * 0.95;
      this.pPos[n * 3] = pt.x; this.pPos[n * 3 + 1] = pt.y; this.pPos[n * 3 + 2] = 0;
      this.pCol[n * 3] = col.r; this.pCol[n * 3 + 1] = col.g; this.pCol[n * 3 + 2] = col.b;
      this.pSize[n] = size; this.pRot[n] = rot; this.pShape[n] = id; this.pAlpha[n] = a;
      n++;
    }
    this.pGeo.setDrawRange(0, n);
    this.points.visible = n > 0;
    const attrs = this.pGeo.attributes;
    attrs.position.needsUpdate = true; attrs.aColor.needsUpdate = true; attrs.aSize.needsUpdate = true; attrs.aRot.needsUpdate = true; attrs.aShape.needsUpdate = true; attrs.aAlpha.needsUpdate = true;
  }

  dispose() {
    try {
      this.cv.removeEventListener('webglcontextlost', this._onLost); this.cv.removeEventListener('webglcontextrestored', this._onRestored);
      for (const [e, v] of [...this.items]) this.removeView(e, v);
      if (this.composer) { for (const h of this.composer.passes) if (h.dispose) h.dispose(); if (this.composer.dispose) this.composer.dispose(); }
      if (this.pMat) this.pMat.dispose(); if (this.pGeo) this.pGeo.dispose(); if (this.atlas) this.atlas.dispose(); if (this.quadGeo) this.quadGeo.dispose(); if (this.centerGeo) this.centerGeo.dispose(); if (this.ringGeo) this.ringGeo.dispose();
      if (this.flashMesh) { this.scene.remove(this.flashMesh); this.flashMat.dispose(); }
      if (this.points) this.scene.remove(this.points);
      if (this.renderer) this.renderer.dispose();
      if (this._shadeEl && this._shadeEl.parentNode) this._shadeEl.parentNode.removeChild(this._shadeEl);
    } catch { /* ignore */ }
    this.ok = false;
  }
}
