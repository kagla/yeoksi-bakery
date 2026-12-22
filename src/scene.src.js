// 새벽제빵소 첫 화면. 시간을 고르면 반죽이 화덕에 들어가 구워져 나온다. 모양은 모두 코드로 만든다.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Group, Mesh, InstancedMesh, Object3D, Vector2, Vector3, CanvasTexture, RepeatWrapping, SRGBColorSpace, BufferGeometry, BufferAttribute,
  NeutralToneMapping, PCFShadowMap, MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial, SpriteMaterial, Sprite, BoxGeometry, PlaneGeometry, CylinderGeometry, SphereGeometry, LatheGeometry, IcosahedronGeometry,
  ExtrudeGeometry, Shape, Path, HemisphereLight, DirectionalLight, PointLight, BackSide, DoubleSide, PMREMGenerator,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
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
  const pos = [], col = [], index = [], mid = new Vector3(), a = new Vector3(), n = new Vector3();
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const [x, y, z, k, flour = 0] = at(i / nu, j / nv); pos.push(x, y, z); crust(k).lerp(FLOUR, flour); col.push(tint.r, tint.g, tint.b); mid.x += x; mid.y += y; mid.z += z; }
  mid.divideScalar(pos.length / 3);
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const p = i * (nv + 1) + j, q = p + nv + 1; index.push(p, q, p + 1, q, q + 1, p + 1); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new BufferAttribute(new Float32Array(col), 3)); g.setIndex(index); g.computeVertexNormals();
  let out = 0; for (let i = 0; i < pos.length / 3; i += 7) out += n.fromBufferAttribute(g.attributes.normal, i).dot(a.fromBufferAttribute(g.attributes.position, i).sub(mid));
  if (out < 0) { for (let i = 0; i < index.length; i += 3) [index[i], index[i + 1]] = [index[i + 1], index[i]]; g.setIndex(index); g.computeVertexNormals(); }
  g.computeBoundingBox(); g.translate(0, -g.boundingBox.min.y, 0); return g;
};

/* 돌돌 만 빵: 크루아상과 소금빵 */
const rolled = ({ bend, length, fat, turns, step, dark, taper }) => surface(150, 44, (u, v) => {
  const a = (v - 0.5) * Math.PI * 2, t = (u - 0.5) * 2, slant = Math.sin(a) * 0.16 * Math.sign(t || 1), q = Math.abs(t) * turns + 0.5 + slant * Math.min(1, Math.abs(t) * 5), f = q - Math.floor(q);
  const lip = smooth(0, 0.14, f), n = noise(u * 26, v * 9, turns), r = fat * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), 2.1)), taper) * (1 + step * (lip * (0.55 + 0.45 * f) - 0.4)) * (1 + (n - 0.5) * 0.05) + 0.004;
  const th = t * bend / 2, R = bend ? length / bend : 0, cx = bend ? R * Math.sin(th) : t * length / 2, cz = bend ? R * (1 - Math.cos(th)) : 0, side = Math.sin(a) * r, up = Math.max(Math.cos(a) * r * 0.92, -r * 0.62);
  const top = smooth(-0.5, 0.9, Math.cos(a));
  return [cx - Math.sin(th) * side, up, cz + Math.cos(th) * side, dark * (0.42 + 0.58 * top) * (0.62 + 0.5 * f) * lip + 0.13 + Math.sin(q * 46) * 0.022 + (n - 0.5) * 0.16];
});
const baguette = () => surface(190, 48, (u, v) => {
  const a = (v - 0.5) * Math.PI * 2, t = (u - 0.5) * 2, n = noise(u * 30, v * 8, 3), top = smooth(0.12, 0.75, Math.cos(a)) * smooth(1, 0.84, Math.abs(t)), s = u * 6.2 + a * 0.42 + 0.35, f = s - Math.floor(s);
  const open = smooth(0.2, 0.3, f) * smooth(0.82, 0.62, f) * top, ear = smooth(0.08, 0.2, f) * smooth(0.27, 0.2, f) * top, r = 0.2 * Math.pow(1 - Math.pow(Math.abs(t), 3.4), 0.55) * (1 - open * 0.08 + ear * 0.17) + 0.003;
  return [t * 1.02, Math.max(Math.cos(a) * r * 0.86, -r * 0.6), Math.sin(a) * r, 0.62 + 0.14 * Math.cos(a) + ear * 0.3 - open * 0.5 + (n - 0.5) * 0.22, clamp((noise(u * 60, v * 30, 8) - 0.62) * 1.1) * (1 - open)];
});
const boule = () => surface(130, 150, (u, v) => {
  const p = u * Math.PI, a = v * Math.PI * 2, n = noise(Math.cos(a) * 5 + 9, p * 5, Math.sin(a) * 5 + 9), x = Math.sin(p) * Math.cos(a), z = Math.sin(p) * Math.sin(a), up = Math.cos(p);
  const w = Math.min(Math.abs(x), Math.abs(z)), reach = smooth(0.86, 0.6, Math.max(Math.abs(x), Math.abs(z))) * (up > 0 ? 1 : 0), open = smooth(0.105, 0.05, w) * reach, ear = smooth(0.19, 0.12, w) * smooth(0.08, 0.12, w) * reach;
  const r = 0.64 * (1 + (n - 0.5) * 0.05 - open * 0.055 + ear * 0.05), rings = smooth(0.1, 0.95, Math.sin(p * 40)) * smooth(0.3, 0.55, p) * smooth(1.75, 1.3, p);
  return [x * r, Math.max(up * r * 0.72, -0.26), z * r, 0.74 + ear * 0.25 - open * 0.52 + (n - 0.5) * 0.24, clamp((rings * 0.62 + 0.06) * (0.45 + n * 0.95)) * (1 - open) * (1 - ear * 0.8)];
});
const pan = () => surface(120, 72, (u, v) => {
  const t = (u - 0.5) * 2, a = (v - 0.5) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), sq = (q, e) => Math.sign(q) * Math.pow(Math.abs(q), e), end = Math.pow(1 - Math.pow(Math.abs(t), 14), 0.45), n = noise(u * 14, v * 12, 5);
  const hump = Math.pow(Math.abs(Math.cos(t * Math.PI * 1.5)), 0.42), up = c > 0 ? sq(c, 0.55) * (0.33 + 0.19 * hump) : sq(c, 0.4) * 0.28, swell = c > 0 ? 1 + 0.07 * hump * smooth(0, 0.5, c) : 0.96;
  return [t * 0.62 * (0.94 + 0.06 * end), up * end, sq(s, 0.5) * 0.3 * end * swell, 0.24 + smooth(0.12, 0.8, c) * (0.36 + 0.14 * hump) + (n - 0.5) * 0.12];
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
  const wallShape = new Shape(); wallShape.moveTo(-17, -4).lineTo(17, -4).lineTo(17, 9).lineTo(-17, 9).closePath(); wallShape.holes.push(arch(new Path(), MW, MH));
  const wall = add(new ExtrudeGeometry(wallShape, { depth: 0.35, bevelEnabled: false, curveSegments: 40 }), new MeshPhysicalMaterial({ map: tile(false), bumpMap: tile(true), bumpScale: 1.6, roughness: 0.28, clearcoat: 0.35, clearcoatRoughness: 0.25 }), 0, 0, WALL - 0.35); wall.castShadow = false;
  const bricks = [], brick = new RoundedBoxGeometry(0.4, 0.235, 0.52, 2, 0.03), o = new Object3D(), R = MW / 2 + 0.2, spring = MH - MW / 2;
  for (let y = 0.13; y < spring; y += 0.25) for (const s of [-1, 1]) bricks.push([s * R, y, 0]);
  for (let i = 0; i <= 22; i++) { const a = Math.PI * i / 22; bricks.push([Math.cos(a) * R, spring + Math.sin(a) * R, a]); }
  const rim = new InstancedMesh(brick, std(0xffffff, 0.85), bricks.length); bricks.forEach(([x, y, a], i) => { o.position.set(x, y, WALL + 0.02); o.rotation.set(0, 0, a); o.updateMatrix(); rim.setMatrixAt(i, o.matrix); rim.setColorAt(i, tint.setHSL(0.028 + hash(i, 1, 1) * 0.016, 0.62, 0.22 + hash(i, 2, 3) * 0.08)); }); rim.castShadow = rim.receiveShadow = true; scene.add(rim);

  /* 화덕 속 */
  const inside = paper(512, 512, (g) => { g.fillStyle = '#3a1d12'; g.fillRect(0, 0, 512, 512); for (let r = 0; r < 12; r++) for (let c = -1; c < 7; c++) { g.fillStyle = `hsl(${16 + hash(r, c, 4) * 8} 48% ${24 + hash(c, r, 5) * 12}%)`; g.fillRect(c * 86 + (r % 2) * 43 + 3, r * 43 + 3, 80, 37); } }); inside.wrapS = inside.wrapT = RepeatWrapping;
  const tunnelMat = new MeshStandardMaterial({ map: inside, roughness: 1, side: DoubleSide, emissive: 0xff5a14, emissiveMap: inside, emissiveIntensity: 0.6 });
  const pts = arch(new Shape(), MW, MH).getPoints(30), DEEP = 4.2, tp = [], tu = [], ti = []; let run = 0;
  pts.forEach((p, i) => { if (i) run += p.distanceTo(pts[i - 1]); tp.push(p.x * 0.992, p.y * 0.995, 0, p.x * 0.94, p.y * 0.94, -DEEP); tu.push(0, run / 3, DEEP / 3, run / 3); if (i) { const a = i * 2; ti.push(a - 2, a - 1, a, a - 1, a + 1, a); } });
  const tg = new BufferGeometry(); tg.setAttribute('position', new BufferAttribute(new Float32Array(tp), 3)); tg.setAttribute('uv', new BufferAttribute(new Float32Array(tu), 2)); tg.setIndex(ti); tg.computeVertexNormals(); const tunnel = add(tg, tunnelMat, 0, 0, WALL + 0.03); tunnel.castShadow = false;
  const rear = add(new PlaneGeometry(MW, MH), tunnelMat, 0, MH / 2, WALL + 0.05 - DEEP); rear.castShadow = false;
  add(new BoxGeometry(MW, 0.1, DEEP + 0.4), std(0x4a3229, 0.95), 0, -0.03, WALL - DEEP / 2 - 0.1);
  const coals = new InstancedMesh(new IcosahedronGeometry(0.085, 0), new MeshBasicMaterial({ toneMapped: false }), 120); for (let i = 0; i < 120; i++) { const s = i % 2 ? 1 : -1; o.position.set(s * (1.36 - hash(i, 1, 1) * 0.24), 0.05 + hash(i, 2, 1) * 0.12, WALL - 1.5 - hash(i, 3, 1) * 2.6); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.6 + hash(i, 4, 1) * 0.8); o.updateMatrix(); coals.setMatrixAt(i, o.matrix); coals.setColorAt(i, tint.setHSL(0.012 + hash(i, 5, 2) * 0.05, 1, 0.06 + Math.pow(hash(i, 6, 2), 2) * 0.36)); } o.scale.setScalar(1); scene.add(coals);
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
  const wood = paper(1024, 1024, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = `hsl(${31 + hash(i, 1, 7) * 5} 52% ${66 + hash(i, 2, 7) * 7}%)`; g.fillRect(0, i * 128, 1024, 128); g.fillStyle = 'rgba(110,62,24,.4)'; g.fillRect(0, i * 128, 1024, 2); for (let k = 0; k < 46; k++) { g.strokeStyle = `rgba(130,78,34,${0.05 + hash(i, k, 8) * 0.11})`; g.lineWidth = 1 + hash(k, i, 3) * 2; const y = i * 128 + hash(i, k, 9) * 126; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(300, y + hash(k, 1, i) * 9 - 4, 700, y - hash(k, 2, i) * 9 + 4, 1024, y); g.stroke(); } } }); wood.wrapS = wood.wrapT = RepeatWrapping; wood.repeat.set(3, 1);
  const bench = add(new BoxGeometry(34, 0.34, 6), [0, 0, new MeshStandardMaterial({ map: wood, roughness: 0.62 }), 0, std(0xc08a4e, 0.7), 0].map((m) => m || std(0xc99a60, 0.7)), 0, -0.18, WALL + 3); bench.castShadow = false;
  const dust = paper(1024, 512, (g) => { for (let i = 0; i < 2600; i++) { const a = hash(i, 1, 5) * 6.3, r = Math.pow(hash(i, 2, 5), 0.7); g.fillStyle = `rgba(255,252,244,${0.1 + hash(i, 3, 5) * 0.5})`; g.beginPath(); g.arc(512 + Math.cos(a) * r * 500, 256 + Math.sin(a) * r * 245, 0.6 + hash(i, 4, 5) * 3 * (1.1 - r), 0, 7); g.fill(); } const r = g.createRadialGradient(512, 256, 10, 512, 256, 330); r.addColorStop(0, 'rgba(255,252,244,.55)'); r.addColorStop(1, 'rgba(255,252,244,0)'); g.fillStyle = r; g.fillRect(0, 0, 1024, 512); });
  const flour = new Mesh(new PlaneGeometry(5.6, 3.1), new MeshStandardMaterial({ map: dust, transparent: true, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 })); flour.rotation.x = -Math.PI / 2; flour.position.set(0, 0.002, 1.25); flour.receiveShadow = true; scene.add(flour);
  // 밀대, 밀가루 그릇, 밀 이삭
  const pin = new Group(); pin.position.set(-2.7, 0.2, 1.45); pin.rotation.y = 0.9; scene.add(pin); add(new CylinderGeometry(0.19, 0.19, 1.6, 28).rotateZ(Math.PI / 2), std(0xd9a764, 0.5), 0, 0, 0, pin); for (const s of [-1, 1]) add(new CylinderGeometry(0.075, 0.09, 0.42, 18).rotateZ(Math.PI / 2), std(0xc8371a, 0.4), s * 1, 0, 0, pin);
  const bowl = add(new LatheGeometry([[0, 0.02], [0.3, 0.02], [0.34, 0.06], [0.56, 0.4], [0.62, 0.52], [0.58, 0.52], [0.5, 0.4], [0.3, 0.12], [0, 0.1]].map((p) => new Vector2(...p)), 48), new MeshPhysicalMaterial({ color: 0x2f6c8c, roughness: 0.25, clearcoat: 0.7, side: DoubleSide }), 2.75, 0, 0.35);
  add(new SphereGeometry(0.52, 32, 16, 0, 6.3, 0, 1.2).scale(1, 0.42, 1), std(0xfffaf0, 1), 0, 0.27, 0, bowl);
  { const parts = [], stem = [], put = (list, g, x, y, z, rx, ry, rz) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.updateMatrix(); list.push(g.applyMatrix4(o.matrix)); }; for (let i = 0; i < 7; i++) { const g = [], a = (i - 3) * 0.085, z = (i - 3) * 0.05; put(g, new CylinderGeometry(0.012, 0.012, 1.5, 6), 0, 0, 0, 0, 0, Math.PI / 2); for (let k = 0; k < 11; k++) for (const s of [-1, 1]) put(g, new SphereGeometry(0.05, 8, 6).scale(1.5, 0.6, 0.6), -0.72 - k * 0.055, 0, s * 0.042, 0, s * 0.5, 0); const m = mergeGeometries(g); put(parts, m, 0, 0.05 + (i % 3) * 0.045, z, 0, a, 0); } const w = add(mergeGeometries(parts), std(0xd9a441, 0.75), 2.75, 0, 1.75); w.rotation.y = 0.5; add(new CylinderGeometry(0.13, 0.13, 0.16, 16).rotateZ(Math.PI / 2).scale(1, 0.7, 1.4), std(0xc8371a, 0.7), 0.2, 0.09, 0, w); }

  /* 나무 삽과 빵 */
  const peel = new Group(); scene.add(peel); const plank = new Shape(), pw = 1.28; plank.moveTo(-pw, 1.02).lineTo(-pw, -0.72).quadraticCurveTo(-pw, -1.15, -pw + 0.45, -1.15).lineTo(pw - 0.45, -1.15).quadraticCurveTo(pw, -1.15, pw, -0.72).lineTo(pw, 1.02).closePath();
  const plate = wood.clone(); plate.repeat.set(0.3, 0.3); const plankMat = new MeshStandardMaterial({ map: plate, color: 0xe7b981, roughness: 0.65 });
  add(new ExtrudeGeometry(plank, { depth: 0.05, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.02, bevelSegments: 2 }).rotateX(-Math.PI / 2), plankMat, 0, 0.03, 0, peel); add(new RoundedBoxGeometry(0.24, 0.09, 3.2, 2, 0.04), plankMat, 0, 0.055, 2.6, peel);
  const bake = { value: 1 }, breadMat = new MeshPhysicalMaterial({ vertexColors: true, roughness: 0.52, clearcoat: 0.22, clearcoatRoughness: 0.45 });
  breadMat.onBeforeCompile = (s) => { s.uniforms.uBake = bake; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uBake;').replace('#include <color_fragment>', 'float amount = smoothstep(0.0, 1.0, uBake); diffuseColor.rgb *= mix(vec3(0.86, 0.72, 0.5), vColor.rgb, amount);'); };
  const croissant = rolled({ bend: 2.3, length: 1.08, fat: 0.265, turns: 3.4, step: 0.2, dark: 0.78, taper: 0.8 }), salt = rolled({ bend: 0.5, length: 0.86, fat: 0.25, turns: 2.5, step: 0.13, dark: 0.55, taper: 0.62 }), stick = baguette(), round = boule(), loaf = pan();
  const batch = (list) => { const g = new Group(); g.visible = false; peel.add(g); for (const [geo, x, z, turn, size = 1] of list) { const m = add(geo, breadMat, x, 0.098, z, g); m.rotation.y = turn; m.userData.size = size; } return g; };
  const batches = [
    batch([[round, -0.56, 0.06, 0.6, 1.02], [loaf, 0.68, -0.02, 1.25, 0.98]]),
    batch([[croissant, -0.76, -0.52, 0.25, 1.05], [croissant, 0.04, -0.6, -0.12, 1.08], [croissant, 0.8, -0.48, -0.35, 1.02], [croissant, -0.42, 0.36, 0.05, 1.1], [croissant, 0.48, 0.38, 0.28, 1.08]]),
    batch([[salt, -0.74, -0.5, 0.5], [salt, 0.06, -0.58, 0.42, 1.04], [salt, 0.82, -0.46, 0.55], [salt, -0.72, 0.38, 0.44, 1.04], [salt, 0.08, 0.32, 0.56], [salt, 0.84, 0.42, 0.4, 1.05]]),
    batch([[stick, -0.84, -0.04, 1.5], [stick, -0.3, 0, 1.62, 1.03], [stick, 0.26, -0.03, 1.53], [stick, 0.82, 0.02, 1.64, 1.02]]),
  ];
  { const grain = new BoxGeometry(0.022, 0.018, 0.024), white = std(0xffffff, 0.35), list = batches[2].children.slice(); for (const m of list) { const s = new InstancedMesh(grain, white, 26); for (let i = 0; i < 26; i++) { const x = (hash(i, 1, m.position.x) - 0.5) * 0.4, z = (hash(i, 2, m.position.z) - 0.5) * 0.17; o.position.set(x, 0.395 - z * z * 2.6 - x * x * 0.42, z + x * x * 0.14); o.rotation.set(i, i * 1.7, i * 0.6); o.updateMatrix(); s.setMatrixAt(i, o.matrix); } m.add(s); } }
  const steam = []; for (let i = 0; i < 12; i++) { const s = new Sprite(new SpriteMaterial({ map: soft, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); s.userData = { x: (hash(i, 1, 3) - 0.5) * 1.9, z: (hash(i, 2, 3) - 0.5) * 1.3, p: i / 12 }; scene.add(s); steam.push(s); }

  /* 굽는 차례 */
  const HOURS = [8, 10, 13, 16], OUT = 1.3, IN = WALL - 1.75, SPAN = { in: 0.95, close: 0.3, open: 0.4, bake: 1.9, out: 1.15 }, NEXT = { in: 'close', close: 'open', open: 'bake', bake: 'out', out: 'rest' };
  let shown = first, want = first, phase = still ? 'rest' : 'open', t = 0, time = 0, heat = still ? 0.4 : 0, dial = HOURS[first] * 30, yaw = 0, pitch = 0, wantYaw = 0, wantPitch = 0, hoverX = 0, hoverY = 0, last = 0, frame = 0, visible = true, dead = false;
  const show = (i) => { shown = i; batches.forEach((g, k) => { g.visible = k === i; }); }; show(first);
  const ease = (v) => v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
  const step = (dt) => {
    time += dt; t += dt;
    if (phase === 'rest') { if (want !== shown) { phase = 'in'; t = 0; } } else if (t >= SPAN[phase]) { if (phase === 'close') show(want); if (phase === 'out') heat = 1; phase = NEXT[phase]; t = 0; }
    const k = phase === 'rest' ? 0 : ease(clamp(t / SPAN[phase])), z = phase === 'rest' ? OUT : phase === 'in' ? mix(OUT, IN, k) : phase === 'out' ? mix(IN, OUT, k) : IN;
    bake.value = phase === 'open' ? 0 : phase === 'bake' ? clamp(t / SPAN.bake) : 1; peel.position.z = z; peel.position.y = Math.sin(clamp((OUT - z) / (OUT - IN)) * Math.PI) * 0.05;
    door.position.y = phase === 'close' ? mix(MH + 0.1, 0, k) : phase === 'open' ? mix(0, MH + 0.1, k) : MH + 0.1; door.visible = phase === 'close' || phase === 'open';
    const b = bake.value; for (const m of batches[shown].children) { const s = m.userData.size, w = mix(0.8, 1, b); m.scale.set(s * w, s * mix(0.62, 1, Math.min(1, b * 1.25)), s * w); if (shown === 2 && m.children[0]) m.children[0].visible = true; }
    heat += ((phase === 'rest' ? 0.42 : 0) - heat) * (1 - Math.exp(-dt * (phase === 'rest' ? 0.5 : 6)));
    const flick = still ? 1 : 0.9 + Math.sin(time * 9) * 0.05 + Math.sin(time * 14.3) * 0.05, hot = phase === 'bake' ? 1.45 : 1; fire.intensity = 13 * flick * hot; spill.intensity = 3 * flick * hot; tunnelMat.emissiveIntensity = 0.42 * flick * hot;
    for (const s of flames) { const p = (time * 1.1 + s.userData.p) % 1; s.position.y = 0.2 + p * 0.75; const w = (0.5 - p * 0.28) * hot; s.scale.set(w, w * 1.7, 1); s.material.opacity = Math.sin(p * Math.PI) * 0.55; }
    for (const s of steam) { const p = (time * 0.17 + s.userData.p) % 1; s.position.set(s.userData.x * (1 + p * 0.3) + Math.sin(p * 5 + s.userData.p * 9) * 0.16, 0.45 + p * 1.75, z + s.userData.z); const w = 0.5 + p * 1.25; s.scale.set(w, w * 1.25, 1); s.material.opacity = Math.sin(Math.pow(p, 0.7) * Math.PI) * 0.3 * heat; }
    dial += (HOURS[want] * 30 - dial) * (still ? 1 : 1 - Math.exp(-dt * 2.6)); hour.rotation.z = -dial * Math.PI / 180; minute.rotation.z = -dial * 12 * Math.PI / 180;
    const day = clamp((dial / 30 - 8) / 8); sun.position.set(mix(-8, -4.5, day), mix(7.5, 9, Math.sin(day * Math.PI)), mix(8, 7, day)); sun.color.setRGB(1, mix(0.86, 0.78, day), mix(0.7, 0.55, day)); renderer.shadowMap.needsUpdate = true;
    const q = still ? 1 : 1 - Math.exp(-dt * 5); yaw += (wantYaw + hoverX * 0.05 - yaw) * q; pitch += (wantPitch + hoverY * 0.02 - pitch) * q;
  };
  const eye = new Vector3(0, 1.16, 0); let far = 13, near = false;
  const draw = () => { const a = -0.2 + yaw, p = 0.33 + pitch; camera.position.set(eye.x + Math.sin(a) * Math.cos(p) * far, eye.y + Math.sin(p) * far, eye.z + Math.cos(a) * Math.cos(p) * far); camera.lookAt(eye); renderer.render(scene, camera); };
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; const wide = w > 760;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, wide ? 1.75 : 2)); renderer.setSize(w, h, false); camera.aspect = w / h; far = near ? 5 : wide ? 13 : 14.5;
    camera.fov = wide ? 25 : clamp(2 * Math.atan(0.2 / Math.min(1, w / h * 1.02)) * 180 / Math.PI, 24, 44); camera.setViewOffset(w, h, wide ? -w * 0.19 : 0, near ? 0 : wide ? h * 0.022 : h * 0.025, w, h); camera.updateProjectionMatrix(); draw();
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
    pick(i) { if (!batches[i]) return; want = i; if (still) { show(i); step(0.05); draw(); } }, get phase() { return phase; },
    // 목록 사진을 찍을 때만 쓴다: 빵 가까이 보기
    close(i) { this.pick(i); eye.set(0.02, 0.42, OUT - 0.12); near = true; resize(); wantYaw = 0.05; wantPitch = 0.3; hoverX = hoverY = 0; }, get frames() { return renderer.info.render.frame; }, get calls() { return renderer.info.render.calls; },
  };
}
