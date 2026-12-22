// 새벽제빵소 첫 화면. 시간을 고르면 반죽이 화덕에 들어가 구워져 나온다. 크루아상, 호밀빵, 바게트는 스캔한 모형이고 나머지 모양은 코드로 만든다.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Group, Mesh, InstancedMesh, Object3D, Vector2, Vector3, CanvasTexture, RepeatWrapping, SRGBColorSpace, BufferGeometry, BufferAttribute,
  NeutralToneMapping, PCFShadowMap, MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial, SpriteMaterial, Sprite, BoxGeometry, PlaneGeometry, CylinderGeometry, SphereGeometry, LatheGeometry, IcosahedronGeometry,
  ExtrudeGeometry, Shape, Path, HemisphereLight, DirectionalLight, PointLight, BackSide, DoubleSide, PMREMGenerator, Texture, ImageLoader, MirroredRepeatWrapping,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import * as SCAN from './breads.src.js';
export { startMap } from './map.src.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const hash = (x, y, z) => { const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return n - Math.floor(n); };
const noise = (x, y, z) => {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), s = (t) => t * t * (3 - 2 * t), u = s(x - i), v = s(y - j), w = s(z - k), h = (a, b, c) => hash(i + a, j + b, k + c);
  return mix(mix(mix(h(0, 0, 0), h(1, 0, 0), u), mix(h(0, 1, 0), h(1, 1, 0), u), v), mix(mix(h(0, 0, 1), h(1, 0, 1), u), mix(h(0, 1, 1), h(1, 1, 1), u), v), w);
};

/* 구운 색: 0 은 연한 속살, 1 은 진한 껍질 */
const CRUST = ['#f6dda9', '#ecb968', '#d58a35', '#a9561b', '#6b2f0f'].map((c) => new Color(c)), FLOUR = new Color('#fbf1de'), tint = new Color();
const crust = (k) => { const t = clamp(k) * 3.999, i = Math.floor(t); return tint.copy(CRUST[i]).lerp(CRUST[i + 1], t - i); };

/* 표면을 (u, v) 로 훑어 만든다. at 은 자리와 구운 정도를 돌려준다. */
const surface = (nu, nv, at) => {
  const pos = [], col = [], uv = [], index = [], mid = new Vector3(), a = new Vector3(), n = new Vector3();
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const [x, y, z, k, flour = 0] = at(i / nu, j / nv); pos.push(x, y, z); uv.push(i / nu * 3, j / nv * 2); crust(k).lerp(FLOUR, flour); col.push(tint.r, tint.g, tint.b); mid.x += x; mid.y += y; mid.z += z; }
  mid.divideScalar(pos.length / 3);
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const p = i * (nv + 1) + j, q = p + nv + 1; index.push(p, q, p + 1, q, q + 1, p + 1); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new BufferAttribute(new Float32Array(col), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); g.setIndex(index); g.computeVertexNormals();
  let out = 0; for (let i = 0; i < pos.length / 3; i += 7) out += n.fromBufferAttribute(g.attributes.normal, i).dot(a.fromBufferAttribute(g.attributes.position, i).sub(mid));
  if (out < 0) { for (let i = 0; i < index.length; i += 3) [index[i], index[i + 1]] = [index[i + 1], index[i]]; g.setIndex(index); g.computeVertexNormals(); }
  g.computeBoundingBox(); g.translate(0, -g.boundingBox.min.y, 0); return g;
};

/* 스캔한 빵. scale 로 장면에 맞게 키운다 */
const scanned = ({ points, faces, size, data }, scale) => {
  const b = Uint8Array.from(atob(data), (c) => c.charCodeAt(0)).buffer, g = new BufferGeometry(); let at = 0; const part = (Type, n) => { const a = new Type(b, at, n); at += a.byteLength; return a; };
  g.setAttribute('position', new BufferAttribute(Float32Array.from(part(Int16Array, points * 3), (v) => v / 32767 * size * scale), 3)); g.setAttribute('uv', new BufferAttribute(part(Uint16Array, points * 2), 2, true)); g.setIndex(new BufferAttribute(part(Uint16Array, faces), 1)); g.setAttribute('normal', new BufferAttribute(part(Int8Array, points * 3), 3, true));
  return g;
};
/* 면이 적은 모형은 면을 넷으로 나누고 둥글게 부풀려 가장자리가 각져 보이지 않게 한다 */
const rounded = (from) => {
  const g = from.index ? from.toNonIndexed() : from, P = g.attributes.position, N = g.attributes.normal, T = g.attributes.uv, pos = [], nor = [], uv = [], v = () => new Vector3(), m = v(), d = v();
  const mid = (a, b) => { const n = a.n.clone().add(b.n).normalize(), p = m.addVectors(a.p, b.p).multiplyScalar(0.5).clone(), at = v(); for (const e of [a, b]) at.addScaledVector(e.n, d.subVectors(p, e.p).dot(e.n) * -0.5); return { p: p.addScaledVector(at, 0.8), n, t: [(a.t[0] + b.t[0]) / 2, (a.t[1] + b.t[1]) / 2] }; };
  for (let i = 0; i < P.count; i += 3) { const [a, b, c] = [i, i + 1, i + 2].map((k) => ({ p: v().fromBufferAttribute(P, k), n: v().fromBufferAttribute(N, k).normalize(), t: [T.getX(k), T.getY(k)] })), ab = mid(a, b), bc = mid(b, c), ca = mid(c, a); for (const e of [a, ab, ca, ab, b, bc, ca, bc, c, ab, bc, ca]) { pos.push(e.p.x, e.p.y, e.p.z); nor.push(e.n.x, e.n.y, e.n.z); uv.push(...e.t); } }
  const out = new BufferGeometry(); out.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); out.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3)); out.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); return out;
};

/* 돌돌 만 빵: 소금빵 */
const rolled = ({ bend, length, fat, turns, step, dark, taper }) => surface(150, 44, (u, v) => {
  const a = (v - 0.5) * Math.PI * 2, t = (u - 0.5) * 2, slant = Math.sin(a) * 0.16 * Math.sign(t || 1), q = Math.abs(t) * turns + 0.5 + slant * Math.min(1, Math.abs(t) * 5), f = q - Math.floor(q);
  const lip = smooth(0, 0.14, f), n = noise(u * 26, v * 9, turns), r = fat * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), 2.1)), taper) * (1 + step * (lip * (0.55 + 0.45 * f) - 0.4)) * (1 + (n - 0.5) * 0.05) + 0.004;
  const th = t * bend / 2, R = bend ? length / bend : 0, cx = bend ? R * Math.sin(th) : t * length / 2, cz = bend ? R * (1 - Math.cos(th)) : 0, side = Math.sin(a) * r, up = Math.max(Math.cos(a) * r * 0.92, -r * 0.62);
  const top = smooth(-0.5, 0.9, Math.cos(a));
  return [cx - Math.sin(th) * side, up, cz + Math.cos(th) * side, dark * (0.42 + 0.58 * top) * (0.62 + 0.5 * f) * lip + 0.13 + Math.sin(q * 46) * 0.022 + (n - 0.5) * 0.16];
});
const pan = () => surface(120, 72, (u, v) => {
  const t = (u - 0.5) * 2, a = (v - 0.5) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), sq = (q, e) => Math.sign(q) * Math.pow(Math.abs(q), e), end = Math.pow(1 - Math.pow(Math.abs(t), 14), 0.45), n = noise(u * 14, v * 12, 5);
  const hump = Math.pow(Math.abs(Math.cos(t * Math.PI * 1.5)), 0.42), up = c > 0 ? sq(c, 0.55) * (0.33 + 0.19 * hump) : sq(c, 0.4) * 0.28, swell = c > 0 ? 1 + 0.07 * hump * smooth(0, 0.5, c) : 0.96;
  return [t * 0.62 * (0.94 + 0.06 * end), up * end, sq(s, 0.5) * 0.3 * end * swell, 0.2 + smooth(0.1, 0.4, up * end) * 0.34 + smooth(0.36, 0.52, up * end) * 0.16 + (n - 0.5) * 0.12];
});

export function start(canvas, { sign = '', still = false, first = 1, onLost } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.toneMapping = NeutralToneMapping; renderer.toneMappingExposure = 1; renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  const scene = new Scene(), camera = new PerspectiveCamera(27, 1, 0.5, 60), pm = new PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.42; pm.dispose();
  scene.add(new HemisphereLight(0xeaf5ff, 0xd8b98e, 0.75));
  const sun = new DirectionalLight(0xffecd0, 2.3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.025; sun.shadow.radius = 5; Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 7, bottom: -5, near: 1, far: 30 }); scene.add(sun);
  const std = (color, roughness = 0.7, more = {}) => new MeshStandardMaterial({ color, roughness, ...more });
  const add = (geometry, material, x = 0, y = 0, z = 0, parent = scene) => { const m = new Mesh(geometry, material); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  const paper = (w, h, draw, color = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new CanvasTexture(c); if (color) t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; };

  /* 타일 벽과 아치 */
  const arch = (path, w, h) => { const r = w / 2; path.moveTo(-r, 0); path.lineTo(-r, h - r); path.absarc(0, h - r, r, Math.PI, 0, true); path.lineTo(r, 0); path.closePath(); return path; };
  const MW = 3.3, MH = 2.35, WALL = -0.9;
  const tile = (bump) => { const t = paper(512, 512, (g) => { g.fillStyle = bump ? '#000' : '#a9c3cd'; g.fillRect(0, 0, 512, 512); for (let r = 0; r < 4; r++) for (let c = -1; c < 2; c++) { const x = c * 256 + (r % 2) * 128, y = r * 128; g.fillStyle = bump ? '#fff' : `hsl(${198 + hash(r, (c + 2) % 2, 1) * 8} 42% ${84 + hash((c + 2) % 2, r, 2) * 5}%)`; for (const o of [0, 512]) { g.beginPath(); g.roundRect(x + 4 + o, y + 4, 248, 120, 9); g.fill(); } } }, !bump); t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(0.72, 0.72); return t; };
  const wallShape = new Shape(); wallShape.moveTo(-17, -4).lineTo(17, -4).lineTo(17, 9).lineTo(-17, 9).closePath(); wallShape.holes.push(arch(new Path(), MW + 0.14, MH + 0.07));
  const wall = add(new ExtrudeGeometry(wallShape, { depth: 0.35, bevelEnabled: false, curveSegments: 40 }), [new MeshPhysicalMaterial({ map: tile(false), bumpMap: tile(true), bumpScale: 1.6, roughness: 0.28, clearcoat: 0.35, clearcoatRoughness: 0.25 }), std(0x5a2a1a, 1)], 0, 0, WALL - 0.35); wall.castShadow = false;
  const bricks = [], brick = new RoundedBoxGeometry(0.4, 0.235, 0.52, 2, 0.03), o = new Object3D(), R = MW / 2 + 0.2, spring = MH - MW / 2;
  for (let y = 0.13; y < spring; y += 0.25) for (const s of [-1, 1]) bricks.push([s * R, y, 0]);
  for (let i = 0; i <= 22; i++) { const a = Math.PI * i / 22; bricks.push([Math.cos(a) * R, spring + Math.sin(a) * R, a]); }
  const rim = new InstancedMesh(brick, std(0xffffff, 0.85), bricks.length); bricks.forEach(([x, y, a], i) => { o.position.set(x, y, WALL + 0.02); o.rotation.set(0, 0, a); o.updateMatrix(); rim.setMatrixAt(i, o.matrix); rim.setColorAt(i, tint.setHSL(0.028 + hash(i, 1, 1) * 0.016, 0.62, 0.22 + hash(i, 2, 3) * 0.08)); }); rim.castShadow = rim.receiveShadow = true; scene.add(rim);

  /* 화덕 속 */
  const inside = paper(512, 512, (g) => { g.fillStyle = '#3a1d12'; g.fillRect(0, 0, 512, 512); for (let r = 0; r < 12; r++) for (let c = -1; c < 7; c++) { g.fillStyle = `hsl(${16 + hash(r, c, 4) * 8} 48% ${24 + hash(c, r, 5) * 12}%)`; g.fillRect(c * 86 + (r % 2) * 43 + 3, r * 43 + 3, 80, 37); } }); inside.wrapS = inside.wrapT = RepeatWrapping;
  const tunnelMat = new MeshStandardMaterial({ map: inside, roughness: 1, side: DoubleSide, emissive: 0xff5a14, emissiveMap: inside, emissiveIntensity: 0.6 });
  const pts = arch(new Shape(), MW, MH).getPoints(30), DEEP = 4.2, tp = [], tu = [], ti = []; let run = 0;
  pts.forEach((p, i) => { if (i) run += p.distanceTo(pts[i - 1]); tp.push(p.x * 1.025, p.y * 1.018, 0, p.x * 0.94, p.y * 0.94, -DEEP); tu.push(0, run / 3, DEEP / 3, run / 3); if (i) { const a = i * 2; ti.push(a - 2, a - 1, a, a - 1, a + 1, a); } });
  const tg = new BufferGeometry(); tg.setAttribute('position', new BufferAttribute(new Float32Array(tp), 3)); tg.setAttribute('uv', new BufferAttribute(new Float32Array(tu), 2)); tg.setIndex(ti); tg.computeVertexNormals(); const tunnel = add(tg, tunnelMat, 0, 0, WALL + 0.03); tunnel.castShadow = false;
  const rear = add(new PlaneGeometry(MW, MH), tunnelMat, 0, MH / 2, WALL + 0.05 - DEEP); rear.castShadow = false;
  add(new BoxGeometry(MW, 0.1, DEEP + 0.4), std(0x4a3229, 0.95), 0, -0.03, WALL - DEEP / 2 - 0.1);
// 화덕 양쪽에 타고 있는 장작과 잔불
  const bark = (hot) => paper(256, 256, (g) => { g.fillStyle = hot ? '#000' : '#33241c'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 90; i++) { const x = hash(i, 1, 6) * 256, y = hash(i, 2, 6) * 256, l = 20 + hash(i, 3, 6) * 70, glow = hash(i, 4, 6) > 0.72; if (hot && !glow) continue; g.strokeStyle = hot ? `hsl(${14 + hash(i, 5, 6) * 16} 100% ${30 + hash(i, 6, 6) * 22}%)` : `hsl(22 ${18 + hash(i, 5, 6) * 16}% ${9 + hash(i, 6, 6) * 17}%)`; g.lineWidth = hot ? 1.5 + hash(i, 7, 6) * 2 : 2 + hash(i, 7, 6) * 5; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 5, y + l * 0.3, x - 5, y + l * 0.7, x + 2, y + l); g.stroke(); } });
  const log = new MeshStandardMaterial({ map: bark(false), emissiveMap: bark(true), emissive: 0xffffff, emissiveIntensity: 1.1, roughness: 1 }), cut = new MeshStandardMaterial({ roughness: 1, map: paper(128, 128, (g) => { g.fillStyle = '#2a1b14'; g.fillRect(0, 0, 128, 128); for (let i = 7; i > 0; i--) { g.fillStyle = i % 2 ? '#5b3b26' : '#46301f'; g.beginPath(); g.ellipse(64 + i % 3, 64, i * 7.4, i * 7, i, 0, 7); g.fill(); } }) });
  for (const s of [-1, 1]) for (const [x, y, z, r, l, a, up] of [[1.3, 0.12, -2.35, 0.11, 1.25, 0.1, 0], [1.05, 0.11, -2.5, 0.1, 1.1, -0.12, 0], [1.2, 0.3, -2.45, 0.1, 1.05, 0.34, 0.05], [1.2, 0.12, -3.7, 0.12, 1.1, -0.2, 0], [1.16, 0.31, -3.6, 0.1, 0.95, 0.2, -0.04]]) { const m = add(new CylinderGeometry(r * 0.92, r, l, 14).rotateX(Math.PI / 2), [log, cut, cut], s * x, y, WALL + z + (s > 0 ? 0.12 : 0)); m.rotation.set(up, s * a, hash(x, y, s) * 6, 'YXZ'); m.castShadow = false; }
  const coals = new InstancedMesh(new IcosahedronGeometry(0.036, 1), new MeshBasicMaterial({ toneMapped: false }), 260); for (let i = 0; i < 260; i++) { const s = i % 2 ? 1 : -1; o.position.set(s * (1.18 + (hash(i, 1, 1) + hash(i, 7, 1) - 1) * 0.3), 0.03 + hash(i, 2, 1) * 0.035, WALL - 1.72 - hash(i, 3, 1) * 2.4); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.5 + hash(i, 4, 1) * 0.8); o.updateMatrix(); coals.setMatrixAt(i, o.matrix); coals.setColorAt(i, tint.setHSL(0.015 + hash(i, 5, 2) * 0.05, 1, 0.03 + Math.pow(hash(i, 6, 2), 3) * 0.42)); } o.scale.setScalar(1); scene.add(coals);
  const soft = paper(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.4, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
  const flames = []; for (let i = 0; i < 12; i++) { const s = new Sprite(new SpriteMaterial({ map: soft, color: i % 3 ? 0xff7a1c : 0xffc04a, transparent: true, depthWrite: false, blending: 2, toneMapped: false })); s.position.set((i % 2 ? 1 : -1) * (1.12 - hash(i, 1, 9) * 0.3), 0.4, WALL - 2.4 - hash(i, 2, 9) * 1.6); s.userData.p = hash(i, 3, 9) * 9; scene.add(s); flames.push(s); }
  const fire = new PointLight(0xff7a26, 26, 9, 1.8); fire.position.set(0, 1.35, WALL - 2.4); scene.add(fire);
  const spill = new PointLight(0xff9a45, 5, 5, 1.8); spill.position.set(0, 0.9, WALL + 0.5); scene.add(spill);
  // 위아래로 움직이는 쇠문. 올라가면 벽 뒤에 숨는다.
  const door = new Group(); scene.add(door); const iron = std(0x2f3336, 0.5, { metalness: 0.7 }); add(new ExtrudeGeometry(arch(new Shape(), MW + 0.1, MH + 0.05), { depth: 0.09, bevelEnabled: false, curveSegments: 30 }), iron, 0, 0, WALL - 0.47, door);
  for (const y of [0.45, 1.25]) add(new BoxGeometry(MW, 0.12, 0.05), std(0x474c50, 0.45, { metalness: 0.75 }), 0, y, WALL - 0.36, door); add(new RoundedBoxGeometry(0.8, 0.1, 0.12, 2, 0.04), std(0xb98a45, 0.35, { metalness: 0.8 }), 0, 0.85, WALL - 0.33, door);

  /* 간판과 시계 */
  const face = paper(1024, 300, (g, w, h) => { g.fillStyle = '#c8371a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffe3a1'; g.lineWidth = 9; g.beginPath(); g.roundRect(22, 22, w - 44, h - 44, 22); g.stroke(); g.fillStyle = '#fff6e2'; g.font = '172px "Do Hyeon",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(sign, w / 2, h / 2 + 10, w - 120); });
  add(new RoundedBoxGeometry(2.86, 0.86, 0.1, 3, 0.05), std(0xc8371a, 0.35), -0.62, 3.16, WALL + 0.08); add(new PlaneGeometry(2.8, 0.82), new MeshPhysicalMaterial({ map: face, roughness: 0.3, clearcoat: 0.6 }), -0.62, 3.16, WALL + 0.135).castShadow = false;
  const clock = new Group(); clock.position.set(1.55, 3.16, WALL + 0.02); scene.add(clock);
  add(new CylinderGeometry(0.5, 0.5, 0.14, 48).rotateX(Math.PI / 2), std(0x2b1a12, 0.4), 0, 0, 0.05, clock);
  add(new PlaneGeometry(0.88, 0.88), new MeshStandardMaterial({ transparent: true, roughness: 0.4, map: paper(256, 256, (g) => { g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(128, 128, 127, 0, 7); g.fill(); g.fillStyle = '#2b1a12'; g.translate(128, 128); for (let i = 0; i < 12; i++) { g.fillRect(-4, -116, i % 3 ? 5 : 10, i % 3 ? 14 : 26); g.rotate(Math.PI / 6); } }) }), 0, 0, 0.125, clock).castShadow = false;
  const hand = (w, l, z, c) => { const g = new Group(); g.position.z = z; clock.add(g); add(new BoxGeometry(w, l, 0.015), std(c, 0.5), 0, l / 2 - 0.05, 0, g); return g; }; const hour = hand(0.05, 0.28, 0.14, 0x2b1a12), minute = hand(0.032, 0.4, 0.158, 0xc8371a);

  /* 작업대 */
  const wood = paper(1024, 1024, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = `hsl(${31 + hash(i, 1, 7) * 5} 52% ${66 + hash(i, 2, 7) * 7}%)`; g.fillRect(0, i * 128, 1024, 128); g.fillStyle = 'rgba(110,62,24,.4)'; g.fillRect(0, i * 128, 1024, 2); for (let k = 0; k < 46; k++) { g.strokeStyle = `rgba(130,78,34,${0.05 + hash(i, k, 8) * 0.11})`; g.lineWidth = 1 + hash(k, i, 3) * 2; const y = i * 128 + hash(i, k, 9) * 126; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(300, y + hash(k, 1, i) * 9 - 4, 700, y - hash(k, 2, i) * 9 + 4, 1024, y); g.stroke(); } } }); wood.wrapS = wood.wrapT = RepeatWrapping; wood.repeat.set(3, 1.5);
  const bench = add(new BoxGeometry(34, 0.34, 9), [0, 0, new MeshStandardMaterial({ map: wood, roughness: 0.62 }), 0, std(0xc08a4e, 0.7), 0].map((m) => m || std(0xc99a60, 0.7)), 0, -0.18, WALL + 4.5); bench.castShadow = false;
  const dust = paper(1024, 512, (g) => { for (let i = 0; i < 2600; i++) { const a = hash(i, 1, 5) * 6.3, r = Math.pow(hash(i, 2, 5), 0.7); g.fillStyle = `rgba(255,252,244,${0.1 + hash(i, 3, 5) * 0.5})`; g.beginPath(); g.arc(512 + Math.cos(a) * r * 500, 256 + Math.sin(a) * r * 245, 0.6 + hash(i, 4, 5) * 3 * (1.1 - r), 0, 7); g.fill(); } const r = g.createRadialGradient(512, 256, 10, 512, 256, 330); r.addColorStop(0, 'rgba(255,252,244,.55)'); r.addColorStop(1, 'rgba(255,252,244,0)'); g.fillStyle = r; g.fillRect(0, 0, 1024, 512); });
  const flour = new Mesh(new PlaneGeometry(5.6, 3.1), new MeshStandardMaterial({ map: dust, transparent: true, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 })); flour.rotation.x = -Math.PI / 2; flour.position.set(0, 0.002, 1.25); flour.receiveShadow = true; scene.add(flour);
  // 밀대, 밀가루 그릇, 밀 이삭
  const pin = new Group(); pin.position.set(-2.75, 0.2, 0.5); pin.rotation.y = 0.24; scene.add(pin); add(new CylinderGeometry(0.19, 0.19, 1.6, 28).rotateZ(Math.PI / 2), std(0xd9a764, 0.5), 0, 0, 0, pin); for (const s of [-1, 1]) add(new CylinderGeometry(0.075, 0.09, 0.42, 18).rotateZ(Math.PI / 2), std(0xc8371a, 0.4), s * 1, 0, 0, pin);
  const bowl = add(new LatheGeometry([[0, 0.02], [0.3, 0.02], [0.34, 0.06], [0.56, 0.4], [0.62, 0.52], [0.58, 0.52], [0.5, 0.4], [0.3, 0.12], [0, 0.1]].map((p) => new Vector2(...p)), 48), new MeshPhysicalMaterial({ color: 0x2f6c8c, roughness: 0.25, clearcoat: 0.7, side: DoubleSide }), 2.4, 0, 0.1);
  add(new SphereGeometry(0.52, 32, 16, 0, 6.3, 0, 1.2).scale(1, 0.42, 1), std(0xfffaf0, 1), 0, 0.27, 0, bowl);
  { const parts = [], stem = [], put = (list, g, x, y, z, rx, ry, rz) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.updateMatrix(); list.push(g.applyMatrix4(o.matrix)); }; for (let i = 0; i < 7; i++) { const g = [], a = (i - 3) * 0.085, z = (i - 3) * 0.05; put(g, new CylinderGeometry(0.012, 0.012, 1.5, 6), 0, 0, 0, 0, 0, Math.PI / 2); for (let k = 0; k < 11; k++) for (const s of [-1, 1]) put(g, new SphereGeometry(0.05, 8, 6).scale(1.5, 0.6, 0.6), -0.72 - k * 0.055, 0, s * 0.042, 0, s * 0.5, 0); const m = mergeGeometries(g); put(parts, m, 0, 0.05 + (i % 3) * 0.045, z, 0, a, 0); } const w = add(mergeGeometries(parts), std(0xd9a441, 0.75), 2.62, 0, 1.35); w.rotation.y = 0.95; w.scale.setScalar(0.8); add(new CylinderGeometry(0.13, 0.13, 0.16, 16).rotateZ(Math.PI / 2).scale(1, 0.7, 1.4), std(0xc8371a, 0.7), 0.2, 0.09, 0, w); }

  /* 나무 삽과 빵 */
  const peel = new Group(); scene.add(peel); const plank = new Shape(), pw = 1.28; plank.moveTo(-pw, 1.02).lineTo(-pw, -0.72).quadraticCurveTo(-pw, -1.15, -pw + 0.45, -1.15).lineTo(pw - 0.45, -1.15).quadraticCurveTo(pw, -1.15, pw, -0.72).lineTo(pw, 1.02).closePath();
  const plate = wood.clone(); plate.repeat.set(0.3, 0.3); const plankMat = new MeshStandardMaterial({ map: plate, color: 0xe7b981, roughness: 0.65 });
  add(new ExtrudeGeometry(plank, { depth: 0.05, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.02, bevelSegments: 2 }).rotateX(-Math.PI / 2), plankMat, 0, 0.03, 0, peel); add(new RoundedBoxGeometry(0.24, 0.09, 3.2, 2, 0.04), plankMat, 0, 0.055, 2.6, peel);
  const bake = { value: 1 }, salt = rolled({ bend: 0.7, length: 1.02, fat: 0.235, turns: 2.3, step: 0.15, dark: 0.56, taper: 0.78 }), loaf = pan();
  { const q = loaf.attributes.position; for (let i = 0; i < q.count; i++) loaf.attributes.uv.setXY(i, (q.getX(i) + q.getZ(i)) * 1.5, (q.getY(i) - q.getZ(i) * 0.6) * 1.5); }
  const curl = scanned(SCAN.croissant, 5), stick = rounded(rounded(scanned(SCAN.baguette, 13))), round = rounded(rounded(scanned(SCAN.rye, 4.1)));
  // 빵 껍질 그림. 처음 고른 빵의 것을 먼저 받고 나머지는 뒤에 받는다. 다 받을 때까지 빵은 화덕 안에서 기다린다
  const images = new ImageLoader(), skin = (...files) => {
    const s = { left: files.length, maps: files.map((f, i) => { const m = new Texture(); m.flipY = false; m.anisotropy = 8; m.wrapS = m.wrapT = MirroredRepeatWrapping; if (!i) m.colorSpace = SRGBColorSpace; return m; }), load() {
      s.load = () => {}; const done = () => { if (--s.left) return; if (still && !dead && visible) { step(0.05); draw(); } skins.forEach((k) => k.load()); };
      files.forEach((f, i) => images.load(new URL(f, import.meta.url).href, (img) => { s.maps[i].image = img; s.maps[i].needsUpdate = true; done(); }, undefined, () => { s.maps[i].image = paper(4, 4, (g) => { g.fillStyle = i === 1 ? '#8080ff' : '#d9a05a'; g.fillRect(0, 0, 4, 4); }).image; s.maps[i].needsUpdate = true; done(); }));
    } }; return s;
  };
  const flaky = skin('croissant.webp', 'croissant-bump.webp', 'croissant-shine.webp'), dusty = skin('rye.webp', 'rye-bump.webp'), crisp = skin('baguette.webp', 'baguette-bump.webp'), glossy = skin('crust.webp', 'crust-bump.webp'), skins = [flaky, dusty, crisp, glossy];
  const baked = (s, color, more = {}) => { const m = new MeshPhysicalMaterial({ map: s.maps[0], normalMap: s.maps[1], color: new Color(...color), roughness: 0.75, ...more });
    m.onBeforeCompile = (p) => { p.uniforms.uBake = bake; p.fragmentShader = p.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uBake;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = mix(vec3(0.86, 0.72, 0.5) * (0.62 + 0.36 * diffuseColor.r), diffuseColor.rgb, smoothstep(0.0, 1.0, uBake));'); }; return m; };
  // 자리 x, z, 방향, 크기, 좌우 뒤집기, 구운 색. 같은 모형이라도 방향과 색을 달리해 서로 달라 보이게 한다
  const shade = new MeshBasicMaterial({ map: paper(128, 128, (g) => { const c = g.createRadialGradient(64, 64, 10, 64, 64, 64); c.addColorStop(0, 'rgba(66,30,10,.75)'); c.addColorStop(0.62, 'rgba(66,30,10,.5)'); c.addColorStop(1, 'rgba(66,30,10,0)'); g.fillStyle = c; g.fillRect(0, 0, 128, 128); }), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 });   // 빵이 떠 보이지 않게 바닥에 까는 그늘
  const batch = (list) => { const g = new Group(); g.visible = false; peel.add(g); g.userData.skins = [...new Set(list.map((b) => b[1]))]; for (const [geo, s, x, z, turn, size, flip, color, more, stretch = [1, 1, 1]] of list) {
    const m = new Group(); m.position.set(x, 0.1, z); m.rotation.y = turn; m.userData.size = size; { const b = (geo.boundingBox || (geo.computeBoundingBox(), geo.boundingBox)), s2 = new Mesh(new PlaneGeometry((b.max.x - b.min.x) * stretch[0] * 1.22, (b.max.z - b.min.z) * stretch[2] * 1.3), shade); s2.rotation.x = -Math.PI / 2; s2.position.set(flip * (b.max.x + b.min.x) / 2, -0.012, (b.max.z + b.min.z) / 2 * stretch[2]); m.add(s2); } add(geo, baked(s, color, more), 0, 0, 0, m).scale.set(flip * stretch[0], stretch[1], stretch[2]); g.add(m); } return g; };
  const FLAKY = { roughness: 1, roughnessMap: flaky.maps[2], aoMap: flaky.maps[2], aoMapIntensity: 0.8, clearcoat: 0.22, clearcoatRoughness: 0.32 }, PUFF = [1, 1.18, 1.12], BUTTER = { vertexColors: true, roughness: 0.46, clearcoat: 0.4, clearcoatRoughness: 0.3, normalScale: new Vector2(1.3, 1.3) }, THIN = [1, 0.86, 0.68];
  const batches = [
    batch([[round, dusty, -0.58, 0.1, 0.42, 1, 1, [1.12, 0.92, 0.7]], [loaf, glossy, 0.66, -0.12, 0.62, 0.94, 1, [1.2, 1.16, 1.06], BUTTER]]),
    batch([[curl, flaky, -0.8, -0.6, 0.5, 1.0, 1, [1.34, 1.32, 0.86], FLAKY, PUFF], [curl, flaky, 0.08, -0.66, -0.12, 1.04, -1, [1.46, 1.46, 0.98], FLAKY, PUFF], [curl, flaky, 0.86, -0.5, -0.75, 0.98, 1, [1.2, 1.14, 0.74], FLAKY, PUFF], [curl, flaky, -0.52, 0.3, -0.28, 1.08, -1, [1.42, 1.4, 0.92], FLAKY, PUFF], [curl, flaky, 0.56, 0.38, 0.3, 1.06, 1, [1.32, 1.26, 0.82], FLAKY, PUFF]]),
    batch([[-0.74, -0.5, 0.5, 1, 1.2], [0.06, -0.58, 0.42, 1.04, 1.28], [0.82, -0.46, 0.55, 1, 1.14], [-0.72, 0.38, 0.44, 1.04, 1.26], [0.08, 0.32, 0.56, 1, 1.18], [0.84, 0.42, 0.4, 1.05, 1.22]].map(([x, z, turn, size, k]) => [salt, glossy, x, z, turn, size, 1, [k, k * 0.98, k * 0.9], BUTTER])),
    batch([[-0.84, -0.04, 1.5, 1, 1, 1.5], [-0.3, 0, 1.62, 1.03, -1, 1.62], [0.26, -0.03, 1.53, 1, 1, 1.42], [0.82, 0.02, 1.64, 1.02, -1, 1.56]].map(([x, z, turn, size, flip, k]) => [stick, crisp, x, z, turn, size, flip, [k * 1.36, k * 0.98, k * 0.56], { roughness: 0.62 }, THIN])),
  ];
  batches[first].userData.skins.forEach((s) => s.load());
  { // 굵은 소금은 빵 윗면에서 자리를 골라 얹는다
    const grain = new BoxGeometry(0.026, 0.02, 0.028), white = std(0xffffff, 0.3), q = salt.attributes.position, n = salt.attributes.normal, top = []; for (let i = 0; i < q.count; i++) if (n.getY(i) > 0.8 && Math.abs(q.getX(i)) < 0.3) top.push(i);
    batches[2].children.forEach((m, k) => { const s = new InstancedMesh(grain, white, 24); s.castShadow = true; for (let i = 0; i < 24; i++) { const at = top[Math.floor(hash(i, k, 4) * top.length)]; o.position.set(q.getX(at) + n.getX(at) * 0.006, q.getY(at) + 0.006, q.getZ(at) + n.getZ(at) * 0.006); o.rotation.set(i, i * 1.7, i * 0.6); o.scale.setScalar(0.5 + hash(i, k, 9) * 0.5); o.updateMatrix(); s.setMatrixAt(i, o.matrix); } o.scale.setScalar(1); m.add(s); });
  }
  const waiting = () => batches[want].userData.skins.some((s) => s.left);
  const steam = []; for (let i = 0; i < 12; i++) { const s = new Sprite(new SpriteMaterial({ map: soft, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); s.userData = { x: (hash(i, 1, 3) - 0.5) * 1.9, z: (hash(i, 2, 3) - 0.5) * 1.3, p: i / 12 }; scene.add(s); steam.push(s); }

  /* 굽는 차례 */
  const HOURS = [8, 10, 13, 16], OUT = 1.3, IN = WALL - 1.75, SPAN = { in: 0.95, close: 0.3, open: 0.4, bake: 1.9, out: 1.15 }, NEXT = { in: 'close', close: 'open', open: 'bake', bake: 'out', out: 'rest' };
  let shown = first, want = first, phase = still ? 'rest' : 'open', t = 0, time = 0, heat = still ? 0.4 : 0, dial = HOURS[first] * 30, yaw = 0, pitch = 0, wantYaw = 0, wantPitch = 0, hoverX = 0, hoverY = 0, last = 0, frame = 0, visible = true, dead = false;
  const show = (i) => { shown = i; batches.forEach((g, k) => { g.visible = k === i; }); }; show(first);
  const ease = (v) => v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
  const step = (dt) => {
    time += dt; t += dt;
    if (phase === 'rest') { if (want !== shown) { phase = 'in'; t = 0; } } else if (t >= SPAN[phase] && !(phase === 'bake' && waiting())) { if (phase === 'close') show(want); if (phase === 'out') heat = 1; phase = NEXT[phase]; t = 0; }
    const k = phase === 'rest' ? 0 : ease(clamp(t / SPAN[phase])), z = phase === 'rest' ? OUT : phase === 'in' ? mix(OUT, IN, k) : phase === 'out' ? mix(IN, OUT, k) : IN;
    bake.value = phase === 'open' ? 0 : phase === 'bake' ? clamp(t / SPAN.bake) : 1; peel.position.z = z; peel.position.y = Math.sin(clamp((OUT - z) / (OUT - IN)) * Math.PI) * 0.05;
    door.position.y = phase === 'close' ? mix(MH + 0.1, 0, k) : phase === 'open' ? mix(0, MH + 0.1, k) : MH + 0.1; door.visible = phase === 'close' || phase === 'open';
    const b = bake.value; for (const m of batches[shown].children) { const s = m.userData.size, w = mix(0.8, 1, b); m.scale.set(s * w, s * mix(0.62, 1, Math.min(1, b * 1.25)), s * w); }
    heat += ((phase === 'rest' ? 0.42 : 0) - heat) * (1 - Math.exp(-dt * (phase === 'rest' ? 0.5 : 6)));
    const flick = still ? 1 : 0.9 + Math.sin(time * 9) * 0.05 + Math.sin(time * 14.3) * 0.05, hot = phase === 'bake' ? 1.45 : 1; fire.intensity = 13 * flick * hot; spill.intensity = 3 * flick * hot; tunnelMat.emissiveIntensity = 0.42 * flick * hot;
    for (const s of flames) { const p = (time * 1.1 + s.userData.p) % 1; s.position.y = 0.2 + p * 0.75; const w = (0.5 - p * 0.28) * hot; s.scale.set(w, w * 1.7, 1); s.material.opacity = Math.sin(p * Math.PI) * 0.55; }
    for (const s of steam) { const p = (time * 0.17 + s.userData.p) % 1; s.position.set(s.userData.x * (1 + p * 0.3) + Math.sin(p * 5 + s.userData.p * 9) * 0.16, 0.45 + p * 1.75, z + s.userData.z); const w = 0.5 + p * 1.25; s.scale.set(w, w * 1.25, 1); s.material.opacity = Math.sin(Math.pow(p, 0.7) * Math.PI) * 0.3 * heat; }
    dial += (HOURS[want] * 30 - dial) * (still ? 1 : 1 - Math.exp(-dt * 2.6)); hour.rotation.z = -dial * Math.PI / 180; minute.rotation.z = -dial * 12 * Math.PI / 180;
    const day = clamp((dial / 30 - 8) / 8); sun.position.set(mix(-8, -4.5, day), mix(7.5, 9, Math.sin(day * Math.PI)), mix(8, 7, day)); sun.color.setRGB(1, mix(0.86, 0.78, day), mix(0.7, 0.55, day)); renderer.shadowMap.needsUpdate = true;
    const q = still ? 1 : 1 - Math.exp(-dt * 5); yaw += (wantYaw + hoverX * 0.05 - yaw) * q; pitch += (wantPitch + hoverY * 0.02 - pitch) * q;
  };
  const eye = new Vector3(0, 1.16, 0); let far = 13, near = false;
  const draw = () => { const a = -0.03 + yaw, p = 0.33 + pitch; camera.position.set(eye.x + Math.sin(a) * Math.cos(p) * far, eye.y + Math.sin(p) * far, eye.z + Math.cos(a) * Math.cos(p) * far); camera.lookAt(eye); renderer.render(scene, camera); };
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; const wide = w > 760;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, wide ? 1.75 : 2)); renderer.setSize(w, h, false); camera.aspect = w / h; far = near ? 5 : wide ? 13 : 14.5;
    camera.fov = wide ? 25 : clamp(2 * Math.atan(0.2 / Math.min(1, w / h * 1.02)) * 180 / Math.PI, 24, 44); camera.setViewOffset(w, h, wide ? -w * 0.19 : 0, near ? 0 : wide ? h * 0.022 : h * -0.018, w, h); camera.updateProjectionMatrix(); draw();
  };
  const loop = (now) => { frame = 0; const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; step(dt); draw(); wake(); };
  const wake = () => { if (!still && visible && !dead && !document.hidden && !frame) frame = requestAnimationFrame(loop); };
  const settle = () => { if (still) { step(0.05); draw(); } else wake(); };
  let drag = null;
  canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, yaw: wantYaw, pitch: wantPitch, id: e.pointerId }; if (e.pointerType === 'mouse') canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(); if (drag && drag.id === e.pointerId) { wantYaw = clamp(drag.yaw - (e.clientX - drag.x) / r.width * 1.6, -0.5, 0.75); if (e.pointerType === 'mouse') wantPitch = clamp(drag.pitch + (e.clientY - drag.y) / r.height * 0.9, -0.17, 0.5); if (still) settle(); } else if (e.pointerType === 'mouse' && !still) { hoverX = (0.5 - (e.clientX - r.left) / r.width) * 2; hoverY = ((e.clientY - r.top) / r.height - 0.5) * 2; } });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(type, () => { drag = null; });
  canvas.addEventListener('webglcontextlost', () => { dead = true; if (onLost) onLost(); });
  document.addEventListener('visibilitychange', () => { last = performance.now(); wake(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = performance.now(); wake(); }).observe(canvas);
  new ResizeObserver(resize).observe(canvas);
  step(0.001); resize(); settle();
  return {
    pick(i) { if (!batches[i]) return; want = i; batches[i].userData.skins.forEach((s) => s.load()); if (still) { show(i); step(0.05); draw(); } }, get phase() { return phase; },
    // 목록 사진을 찍을 때만 쓴다: 빵 가까이 보기
    close(i) { this.pick(i); eye.set(0.02, 0.42, OUT - 0.12); near = true; resize(); wantYaw = 0.05; wantPitch = 0.3; hoverX = hoverY = 0; }, get frames() { return renderer.info.render.frame; }, get calls() { return renderer.info.render.calls; },
  };
}
