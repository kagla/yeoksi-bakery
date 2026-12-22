// 오시는 길의 3D 동네 지도. 길과 건물 자리는 아래 숫자로 정한다. x 는 오른쪽, z 는 보는 사람 쪽이다.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Group, Mesh, InstancedMesh, Object3D, Vector3, Matrix4, CanvasTexture, SRGBColorSpace, BufferAttribute,
  NeutralToneMapping, PCFShadowMap, MeshStandardMaterial, MeshBasicMaterial, BoxGeometry, PlaneGeometry, CylinderGeometry, ConeGeometry, IcosahedronGeometry, SphereGeometry, CapsuleGeometry, TorusGeometry,
  ExtrudeGeometry, Shape, HemisphereLight, DirectionalLight,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createTraffic, drive } from './traffic.src.js';

const PLACES = {
  shop: [2.9, 3.75, 0.7], market: [-2.6, 3.2, 1.9], bus: [-10.3, 1.8, 6.6], parking: [10.5, 1.2, -0.8], river: [-7.6, 0.7, -4.6],
};
const WAYS = {
  market: { by: 'walk', path: [[-2.6, -5.6], [-2.6, 2.55], [2.2, 2.55], [2.2, 2.3]], look: [-0.3, 0, -0.6], far: 25 },
  bus: { by: 'walk', path: [[-10.1, 5.98], [-5.3, 5.98], [-5.3, 2.55], [2.2, 2.55], [2.2, 2.3]], look: [-3.7, 0, 2.2], far: 29 },
  car: { by: 'car', path: [[13.2, 3.65], [6.95, 3.65], [6.95, -1], [9.4, -1]], look: [6.6, 0, 0.6], far: 27 },
};

export function startMap(canvas, { sign = '', labels = {}, still = false, way = 'market', onLost } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.toneMapping = NeutralToneMapping; renderer.toneMappingExposure = 1.02; renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene(), camera = new PerspectiveCamera(24, 1, 1, 90);
  scene.add(new HemisphereLight(0xffffff, 0xcdb68c, 2.1));
  const sun = new DirectionalLight(0xfff0d2, 2.7); sun.position.set(-9, 15, 9); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03; sun.shadow.radius = 4;
  Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 15, bottom: -15, near: 1, far: 45 }); scene.add(sun);
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, pick = (a) => a[Math.floor(rnd() * a.length)];

  /* 색을 꼭짓점에 넣고 한 덩어리로 합친다. 그래야 휴대폰에서도 가볍다. */
  const paintMat = new MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }), o = new Object3D(), tone = new Color();
  const kit = () => {
    const parts = [];
    const put = (geometry, color, x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => {
      let g = geometry.index ? geometry.toNonIndexed() : geometry.clone(); g.clearGroups();
      for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
      tone.set(color); const n = g.attributes.position.count, c = new Float32Array(n * 3); for (let i = 0; i < n; i++) tone.toArray(c, i * 3);
      g.setAttribute('color', new BufferAttribute(c, 3)); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.scale.setScalar(s); o.updateMatrix(); parts.push(g.applyMatrix4(o.matrix));
    };
    return {
      put, box: (w, h, d, color, x, y, z, rx, ry, rz) => put(new BoxGeometry(w, h, d), color, x, y, z, rx, ry, rz), soft: (w, h, d, color, x, y, z, r = 0.04) => put(new RoundedBoxGeometry(w, h, d, 2, r), color, x, y, z),
      done: (parent = scene, x = 0, z = 0) => { const m = new Mesh(mergeGeometries(parts), paintMat); parts.forEach((g) => g.dispose()); m.castShadow = m.receiveShadow = true; m.position.set(x, 0, z); parent.add(m); return m; },
    };
  };
  const decal = (w, d, x, z, px, draw, turn = 0) => {
    const c = document.createElement('canvas'); c.width = Math.round(w * px); c.height = Math.round(d * px); draw(c.getContext('2d'), c.width, c.height);
    const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
    const m = new Mesh(new PlaneGeometry(w, d), new MeshStandardMaterial({ map: t, transparent: true, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 })); m.rotation.set(-Math.PI / 2, 0, turn); m.position.set(x, 0.035, z); m.receiveShadow = true; scene.add(m); return m;
  };

  /* 땅, 길, 개천, 보도. 전체 크기 27 x 20 */
  const land = kit(), WALK = 0xeee3cf, ROAD = 0x8b939b, EDGE = 0xcdc0a8;
  land.soft(27.4, 0.9, 20.4, 0xc9b391, 0, -0.52, 0, 0.18); land.soft(27, 0.12, 20, ROAD, 0, -0.04, 0, 0.05);
  const plot = (x1, x2, z1, z2, color = WALK) => { land.soft(x2 - x1, 0.16, z2 - z1, EDGE, (x1 + x2) / 2, 0.02, (z1 + z2) / 2, 0.05); land.box(x2 - x1 - 0.14, 0.02, z2 - z1 - 0.14, color, (x1 + x2) / 2, 0.105, (z1 + z2) / 2); };
  plot(-13.4, -8.8, -9.9, 3); plot(-13.4, -8.8, 5.6, 9.9); plot(-6.4, 5, -9.9, 3); plot(7.8, 13.4, -9.9, 3); plot(-6.4, 13.4, 5.6, 9.9);
  // 개천과 다리
  land.box(2.36, 0.02, 19.96, 0x6fb3c4, -7.6, 0.03, 0); for (let i = 0; i < 26; i++) land.box(0.3 + rnd() * 0.5, 0.006, 0.05, 0xb5dde4, -8.3 + rnd() * 1.4, 0.045, -9.6 + rnd() * 19.2);
  for (const x of [-8.78, -6.42]) land.box(0.14, 0.26, 20, 0xb7ab98, x, 0.1, 0);
  land.box(2.7, 0.14, 4.5, 0xcfc3ae, -7.6, 0.09, 4.3); land.box(2.7, 0.03, 2.6, ROAD, -7.6, 0.17, 4.3); for (const z of [2.1, 6.5]) { land.soft(2.8, 0.34, 0.14, 0xf4ead3, -7.6, 0.32, z, 0.03); for (const x of [-8.95, -7.6, -6.25]) { land.soft(0.22, 0.52, 0.22, 0xe0d2b8, x, 0.38, z, 0.03); } }
  const line = (x, z, w, d, y = 0.028) => land.box(w, 0.012, d, 0xfaf5e6, x, y, z);
  for (let x = -13; x < 13.2; x += 1.15) if (x < -5.9 || x > -4.6) line(x, 4.3, 0.6, 0.07, x > -9.2 && x < -6.1 ? 0.192 : 0.028); for (let z = -9.4; z < 0.4; z += 1.15) line(6.4, z, 0.07, 0.6);
  for (let z = 3.25; z < 5.5; z += 0.42) line(-5.3, z, 1.1, 0.22); for (let x = 5.25; x < 7.7; x += 0.42) line(x, 1.6, 0.22, 1.1);
  line(-6.13, 4.95, 0.14, 1.16); line(-4.47, 3.65, 0.14, 1.16); line(7.12, 2.45, 1.24, 0.14); line(5.7, 0.75, 1.24, 0.14);   // 정지선
  // 시장 주차장
  land.box(5, 0.02, 5.2, 0xa7abac, 10.55, 0.115, -1.2); for (let i = 0; i < 6; i++) land.box(0.06, 0.012, 1.7, 0xfffaf0, 8.25 + i * 0.95, 0.132, -2.85); for (let i = 0; i < 6; i++) land.box(0.06, 0.012, 1.6, 0xfffaf0, 8.25 + i * 0.95, 0.132, 0.55); land.box(0.7, 0.05, 1.5, 0xb7b9b5, 7.95, 0.09, -1);
  const bench = (x, z, turn) => { for (const [w, h, d, yy, zz] of [[0.75, 0.05, 0.26, 0.32, 0], [0.75, 0.2, 0.04, 0.48, -0.13]]) land.box(w, h, d, 0x9a6438, x + Math.sin(turn) * zz, yy, z + Math.cos(turn) * zz, 0, turn); land.box(0.6, 0.2, 0.18, 0x59524a, x, 0.21, z, 0, turn); };
  bench(-9.15, -3.2, Math.PI / 2); bench(-9.15, -0.6, Math.PI / 2); bench(-6.05, 8, -Math.PI / 2);
  const tree = (k, x, z, s = 1) => {
    k.put(new CylinderGeometry(0.05 * s, 0.08 * s, 0.7 * s, 7), 0x8a6242, x, 0.12 + 0.35 * s, z); const base = pick([0x5f9a58, 0x6fa85f, 0x4f8a55, 0x7fae5c]);
    if (rnd() > 0.76) { for (let i = 0; i < 3; i++) k.put(new ConeGeometry((0.5 - i * 0.12) * s, 0.62 * s, 9), 0x4a8157, x, (0.85 + i * 0.36) * s, z); return; }
    for (const [dx, y, dz, r] of [[0, 1.05, 0, 0.45], [0.24, 0.88, 0.1, 0.31], [-0.22, 0.92, 0.12, 0.33], [0.02, 0.95, -0.24, 0.32]]) k.put(new IcosahedronGeometry(r * s, 2), base, x + dx * s, 0.1 + y * s, z + dz * s, rnd(), rnd() * 3);
  };
  const wood = kit();
  for (const z of [-9.2, -7.6, -5.9, -4.3, -1.9, 0.5]) tree(wood, -9.25, z, 0.85); for (const z of [-9, -7.2, -5.4, -3.4, -1.4, 0.6]) tree(wood, -6.02, z, 0.62); for (const z of [7.4, 9]) { tree(wood, -9.25, z, 0.85); }
  for (const x of [-3.6, -1.2, 1.2, 3.8, 8.6, 10.8, 12.8]) tree(wood, x, 5.98, 0.62); for (const x of [8.4, 10.6, 12.8]) tree(wood, x, 2.55, 0.62); for (const z of [-8.6, -6, -3.6]) tree(wood, 4.62, z, 0.6); tree(wood, 13, -4.1, 0.8);
  const post = (x, z) => { wood.put(new CylinderGeometry(0.025, 0.035, 1.5, 8), 0x38433f, x, 0.85, z); wood.put(new SphereGeometry(0.1, 12, 8), 0xfff1c4, x, 1.65, z); };
  post(-6.1, 2.6); post(0.3, 2.75); post(4.7, 2.75); post(8, 2.7); post(-9.1, 2.7); post(-5.9, 5.9); post(2.5, 5.95); post(7.2, 5.95); post(4.75, -1.6);

  /* 건물 */
  const rising = [];
  const WIN = 0x6f8f99, house = (x, z, w, d, floors, wall, { roof = 'flat', shop, door = true } = {}) => {
    const k = kit(), F = 0.92, h = floors * F + 0.12;
    k.box(w, h, d, wall, 0, h / 2 + 0.1, 0); k.box(w + 0.06, 0.16, d + 0.06, 0x9d958a, 0, 0.18, 0);
    const face = (len, put) => { const n = Math.max(1, Math.floor((len - 0.24) / 0.62)), gap = len / n; for (let i = 0; i < n; i++) put(-len / 2 + gap * (i + 0.5)); };
    for (let f = 0; f < floors; f++) {
      const y = 0.1 + f * F + 0.55, low = f === 0 && shop;
      if (!low) face(w, (u) => { k.box(0.4, 0.52, 0.03, 0xfbf4e2, u, y, d / 2 + 0.01); k.box(0.31, 0.43, 0.04, WIN, u, y, d / 2 + 0.018); k.box(0.42, 0.04, 0.09, 0xfbf4e2, u, y - 0.27, d / 2 + 0.03); });
      for (const s of [-1, 1]) face(d, (u) => { k.box(0.03, 0.52, 0.4, 0xfbf4e2, s * (w / 2 + 0.01), y, u); k.box(0.04, 0.43, 0.31, WIN, s * (w / 2 + 0.018), y, u); });
      face(w, (u) => k.box(0.31, 0.43, 0.04, WIN, u, y, -d / 2 - 0.015));
      if (f) k.box(w + 0.05, 0.05, d + 0.05, 0xfbf4e2, 0, 0.12 + f * F, 0);
    }
    if (shop) {
      k.box(w - 0.16, 0.56, 0.04, 0x55747c, 0, 0.45, d / 2 + 0.015); k.box(w - 0.06, 0.2, 0.1, shop, 0, 0.93, d / 2 + 0.05);
      const n = Math.max(4, Math.round(w / 0.2)); for (let i = 0; i < n; i++) k.box(w / n, 0.03, 0.42, i % 2 ? 0xfff8e8 : shop, -w / 2 + (w / n) * (i + 0.5), 0.76, d / 2 + 0.22, 0.4);
      for (let i = 1; i < 4; i++) k.box(0.035, 0.56, 0.06, 0xfbf4e2, -w / 2 + (w * i) / 4, 0.45, d / 2 + 0.02);
    } else if (door) { k.box(0.36, 0.62, 0.05, 0x7a5136, w * 0.22, 0.41, d / 2 + 0.025); k.box(0.52, 0.05, 0.26, 0xfbf4e2, w * 0.22, 0.79, d / 2 + 0.12); }
    if (roof === 'flat') {
      k.box(w + 0.1, 0.1, d + 0.1, 0xf4ead3, 0, h + 0.14, 0); k.box(w - 0.12, 0.02, d - 0.12, 0xb9b7a6, 0, h + 0.195, 0);
      k.box(0.42, 0.3, 0.34, 0xe5e2d8, -w * 0.2, h + 0.34, -d * 0.15); k.put(new CylinderGeometry(0.12, 0.12, 0.02, 14), 0x7d8582, -w * 0.2, h + 0.5, -d * 0.15);
      if (rnd() > 0.45) { k.put(new CylinderGeometry(0.22, 0.22, 0.4, 16), pick([0x7aa7b5, 0xf0c25c]), w * 0.22, h + 0.39, -d * 0.18); k.put(new CylinderGeometry(0.06, 0.22, 0.1, 16), 0xe9e4d6, w * 0.22, h + 0.64, -d * 0.18); } else for (let i = 0; i < 4; i++) k.put(new IcosahedronGeometry(0.12, 1), 0x6fa85f, w * 0.1 + i * 0.16, h + 0.27, d * 0.24);
    } else {
      const s = new Shape(); s.moveTo(-d / 2 - 0.16, 0).lineTo(d / 2 + 0.16, 0).lineTo(0, d * 0.42).closePath(); k.put(new ExtrudeGeometry(s, { depth: w + 0.24, bevelEnabled: false }), roof, -w / 2 - 0.12, h + 0.1, 0, 0, Math.PI / 2);
      k.box(w + 0.3, 0.08, 0.1, 0xfbf4e2, 0, h + 0.1 + d * 0.42, 0); k.box(0.2, 0.5, 0.2, 0xb0705a, -w * 0.25, h + d * 0.34, -d * 0.16);
    }
    const m = k.done(scene, x, z); m.userData.at = Math.hypot(x - 2, z) * 0.07; rising.push(m);
  };
  const R = 0xc06a4c, B = 0x5f8294, G = 0x7b8f6a;
  house(2.3, -8.5, 2.2, 2, 2, 0xf3e3c4, { roof: R }); house(2.4, -5.7, 2.2, 2.1, 3, 0xdfb091); house(2.3, -2.8, 2.1, 1.7, 2, 0xd3ddd6, { roof: B });
  house(9, -8.3, 2, 2.2, 3, 0xe9c9a5); house(11.8, -8.3, 2.2, 2.2, 2, 0xf4e2bf, { roof: R }); house(9.1, -5.4, 2.1, 1.8, 2, 0xcbd7d8, { roof: B }); house(11.7, -5.4, 2, 1.9, 3, 0xe4b998);
  house(-3.6, 8, 2.4, 2, 2, 0xf1dcb9, { roof: R }); house(-0.6, 8.1, 2.2, 2.1, 1, 0xd2dbcf); house(2.4, 8, 2.1, 2.1, 2, 0xe8bd9a, { roof: B }); house(5.3, 8.1, 2.2, 2.2, 1, 0xf4e8cd); house(8.3, 8, 2.1, 2, 2, 0xcbd7d8); house(11.3, 8.1, 2.3, 2.2, 1, 0xefd3ac, { roof: G });
  house(-11.8, -8.2, 2.2, 2.1, 2, 0xe6c7a4, { roof: B }); house(-11.8, -5.3, 2.1, 2, 3, 0xf3e4c6); house(-11.8, -2.4, 2.2, 2, 2, 0xdfa98a, { roof: G }); house(-11.8, 0.8, 2.2, 2, 2, 0xe9e2cc, { shop: 0x3d7d9a }); house(-11.9, 8.4, 2.2, 1.9, 2, 0xf0d9b8, { roof: R });

  /* 새벽시장: 문과 천막 */
  {
    const g = kit(), RED = 0xb8371f, CR = 0xfff3da; for (const x of [-4.1, -1.1]) { g.soft(0.34, 2.1, 0.34, CR, x, 1.15, 1.75, 0.04); g.soft(0.46, 0.2, 0.46, RED, x, 0.22, 1.75, 0.03); g.put(new SphereGeometry(0.14, 14, 10), 0xffd766, x, 2.32, 1.75); }
    g.soft(3.5, 0.62, 0.2, RED, -2.6, 2.1, 1.75, 0.06); for (let i = 0; i < 9; i++) { const a = Math.PI * (i + 0.5) / 9; g.box(0.12 + 0.36 * Math.hypot(Math.sin(a) * 1.35, Math.cos(a) * 0.5), 0.1, 0.24, i % 2 ? CR : RED, -2.6 + Math.cos(a) * 1.35, 2.4 + Math.sin(a) * 0.5, 1.75, 0, 0, Math.atan2(-0.5 * Math.cos(a), 1.35 * Math.sin(a))); }
    const m = g.done(); m.userData.at = 0.25; rising.push(m); const c = document.createElement('canvas'); c.width = 768; c.height = 128; const q = c.getContext('2d'); q.fillStyle = '#fff6e2'; q.font = '112px "Do Hyeon",sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(labels.market || '', 384, 70, 720); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; const s = new Mesh(new PlaneGeometry(2.9, 0.483), new MeshBasicMaterial({ map: t, transparent: true })); s.position.set(-2.6, 2.1, 1.86); m.add(s);
    const goods = [0xd9482f, 0xf0a02c, 0x6fa04a, 0xe8c33a, 0x9a5fa0, 0xf3e9d2, 0xe07b52], roofs = [0xb8371f, 0x2f6c8c, 0xe0a52e, 0x4f8a5a, 0xc65a6c];
    for (const side of [-1, 1]) for (let i = 0; i < 6; i++) { const k = kit(), color = roofs[(i + (side > 0 ? 2 : 0)) % 5], z = 0.6 - i * 1.72; for (const a of [-0.65, 0.65]) for (const b of [-0.6, 0.6]) k.box(0.05, 1.15, 0.05, 0x7a5a3c, a, 0.68, b); for (let j = 0; j < 7; j++) k.box(1.62, 0.04, 0.21, j % 2 ? 0xfff6e4 : color, 0, 1.32, -0.63 + j * 0.21, 0, 0, side * 0.2); k.box(1.05, 0.42, 1.25, 0xa9713d, -side * -0.05, 0.32, 0); for (let r = 0; r < 3; r++) { const f = pick(goods); k.box(0.86, 0.08, 0.36, 0xd8ab6c, 0, 0.57, -0.4 + r * 0.4); for (let n = 0; n < 8; n++) k.put(new IcosahedronGeometry(0.075, 1), f, -0.32 + (n % 4) * 0.21, 0.65, -0.48 + r * 0.4 + Math.floor(n / 4) * 0.15); } const st = k.done(scene, -2.6 + side * 1.65, z); st.userData.at = 0.3 + i * 0.06; rising.push(st); }
    const w = kit(); for (const [x, z, c1, c2] of [[-2.9, -0.6, 0x2f6c8c, 0xf0b63c], [-2.3, -2.9, 0xc65a6c, 0x3a2a22], [-2.95, -4.6, 0x4f7a5b, 0x8a5a34], [-2.25, 0.5, 0x6a5a8c, 0x9a948c]]) { w.put(new CapsuleGeometry(0.11, 0.3, 6, 12), c1, x, 0.42, z); w.put(new SphereGeometry(0.11, 14, 10), 0xf0c39b, x, 0.78, z); w.put(new SphereGeometry(0.118, 14, 8, 0, 6.3, 0, 1.45), c2, x, 0.795, z - 0.012); } const p = w.done(); p.userData.at = 0.7; rising.push(p);
  }

  /* 새벽제빵소: 지붕이 계단처럼 생긴 벽돌집 */
  {
    const k = kit(), BR = 0xb9583a, BR2 = 0xc76a48, CR = 0xfbf0d8, RED = 0xa82f1a, w = 2.5, d = 2.2, WARM = 0xffd488;
    k.box(w + 0.4, 0.06, d + 0.6, 0xd6c8ab, 0, 0.13, 0.14); k.box(w, 1.3, d, BR, 0, 0.78, 0); for (let i = 0; i < 6; i++) k.box(w + 0.012, 0.018, d + 0.012, 0xdcab8c, 0, 0.28 + i * 0.2, 0); k.box(w + 0.1, 0.09, d + 0.1, CR, 0, 1.46, 0);
    k.box(1.5, 0.62, 0.04, WARM, 0.36, 0.82, d / 2 + 0.01); for (const x of [-0.38, 0.1, 0.6, 1.1]) k.box(0.05, 0.66, 0.06, RED, x, 0.82, d / 2 + 0.02); k.box(1.56, 0.06, 0.14, CR, 0.36, 0.49, d / 2 + 0.04); k.box(0.46, 0.94, 0.05, RED, -0.82, 0.62, d / 2 + 0.02); k.box(0.3, 0.48, 0.06, WARM, -0.82, 0.8, d / 2 + 0.025);
    k.box(0.04, 0.62, 1.4, WARM, w / 2 + 0.01, 0.82, 0.12); for (const z of [-0.56, -0.1, 0.36, 0.8]) k.box(0.06, 0.66, 0.05, RED, w / 2 + 0.02, 0.82, z);
    k.box(1.7, 0.03, 0.52, RED, 0.36, 1.2, d / 2 + 0.24, 0.4); k.box(0.52, 0.03, 1.5, RED, w / 2 + 0.24, 1.2, 0.12, 0, 0, -0.4); for (let i = 0; i < 10; i++) { k.box(0.17, 0.1, 0.02, i % 2 ? CR : RED, -0.405 + i * 0.17, 1.05, d / 2 + 0.48); k.box(0.02, 0.1, 0.15, i % 2 ? CR : RED, w / 2 + 0.48, 1.05, -0.555 + i * 0.15); }
    [[1.27, 0.55], [1.03, 0.72], [0.79, 0.9], [0.55, 1.08], [0.31, 1.36]].forEach(([x, y]) => { k.box(x * 2, y, 0.16, BR2, 0, 1.5 + y / 2, d / 2 - 0.05); k.box(x * 2 + 0.05, 0.05, 0.22, CR, 0, 1.52 + y, d / 2 - 0.05); });
    const gable = new Shape(); gable.moveTo(-w / 2, 0).lineTo(w / 2, 0).lineTo(w / 2, 0.28).lineTo(0, 1.16).lineTo(-w / 2, 0.28).closePath(); k.put(new ExtrudeGeometry(gable, { depth: d - 0.14, bevelEnabled: false }), BR, 0, 1.5, -d / 2);
    const rise = 0.88, slope = Math.hypot(w / 2, rise), a = Math.atan2(rise, w / 2); for (const s of [1, -1]) for (let r = 0; r < 7; r++) for (let c = 0; c < 9; c++) { const t = -0.12 + (r / 6) * (slope + 0.08); tone.set(0x44697c).offsetHSL((rnd() - 0.5) * 0.03, 0, (rnd() - 0.5) * 0.08); k.box(0.27, 0.045, 0.225, tone.getHex(), s * (w / 2 - t * Math.cos(a)), 1.83 + t * Math.sin(a), -1.02 + c * 0.228, 0, 0, -s * (a - 0.1)); }
    for (const x of [-0.56, 0.56]) { k.box(0.34, 0.42, 0.04, 0xffffff, x, 2.03, d / 2 + 0.03); k.box(0.26, 0.34, 0.05, WARM, x, 2.03, d / 2 + 0.035); k.box(0.42, 0.08, 0.1, RED, x, 1.78, d / 2 + 0.07); } k.put(new CylinderGeometry(0.2, 0.2, 0.05, 24), CR, 0, 2.45, d / 2 + 0.04, Math.PI / 2); k.box(0.025, 0.14, 0.02, 0x2b1a12, 0, 2.5, d / 2 + 0.075); k.box(0.1, 0.025, 0.02, RED, 0.04, 2.45, d / 2 + 0.075);
    k.box(0.36, 1.1, 0.36, BR, 0.62, 2.6, -0.6); k.box(0.44, 0.07, 0.44, CR, 0.62, 3.17, -0.6); k.box(1.95, 0.34, 0.07, RED, 0.08, 1.63, d / 2 + 0.09);
    k.box(1.1, 0.05, 0.3, 0xc08a50, 0.36, 0.4, 1.62); for (const x of [-0.14, 0.86]) k.box(0.05, 0.26, 0.26, 0x9a6438, x, 0.27, 1.62); for (let i = 0; i < 5; i++) k.put(new CapsuleGeometry(0.055, 0.1, 5, 10), 0xd18f45, -0.06 + i * 0.21, 0.47, 1.62, 0, 0, Math.PI / 2); for (const x of [-1.24, 1.2]) { k.put(new CylinderGeometry(0.11, 0.08, 0.2, 12), CR, x, 0.24, 1.36); k.put(new IcosahedronGeometry(0.16, 2), 0x4a8a57, x, 0.46, 1.36); }
    const m = k.done(scene, 2.9, 0.75); m.userData.at = 0; rising.push(m); const c = document.createElement('canvas'); c.width = 768; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#fff6e2'; g.font = '112px "Do Hyeon",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(sign, 384, 70, 740); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; const s = new Mesh(new PlaneGeometry(1.8, 0.3), new MeshBasicMaterial({ map: t, transparent: true })); s.position.set(0.08, 1.63, d / 2 + 0.13); m.add(s);
  }

  /* 정류장 */
  { const k = kit(); k.box(1.9, 0.06, 0.62, 0x2f6c8c, 0, 1.28, 0); for (const x of [-0.85, 0.85]) k.box(0.05, 1.2, 0.05, 0x38433f, x, 0.68, 0.24); k.box(1.7, 0.85, 0.03, 0xb8d5da, 0, 0.75, 0.25); k.box(1.2, 0.05, 0.24, 0x9a6438, 0, 0.42, 0.08); k.box(0.04, 1.75, 0.04, 0x38433f, 1.15, 0.95, -0.2); k.put(new CylinderGeometry(0.24, 0.24, 0.05, 24), 0x2f6c8c, 1.15, 1.88, -0.2, Math.PI / 2, 0, 0); k.box(0.24, 0.15, 0.07, 0xffffff, 1.15, 1.89, -0.2); const m = k.done(scene, -10.9, 6.6); m.userData.at = 0.5; rising.push(m); }
  land.done().castShadow = false; const woods = wood.done(); woods.userData.at = 0.35; rising.push(woods);
  const ink = (text, size) => (g, w, h) => { g.fillStyle = 'rgba(255,250,236,.95)'; g.font = `700 ${size}px "Pretendard Variable",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2); };
  decal(3, 0.8, 9.6, 4.95, 110, ink(labels.lane || '', 72));
  { const p = decal(1.1, 1.1, 10.6, -1, 120, ink('P', 120)); p.position.y = 0.14; }

  /* 다니는 차와 사람 */
  const car = (color, long) => {
    const k = kit(), L = long ? 2.5 : 1.15, H = long ? 0.78 : 0.3; k.soft(0.58, H, L, color, 0, 0.14 + H / 2, 0, 0.07);
    if (long) { k.box(0.6, 0.27, L - 0.36, 0x46626b, 0, 0.62, 0); k.box(0.48, 0.3, 0.02, 0x46626b, 0, 0.6, L / 2); k.box(0.59, 0.08, L - 0.02, 0xfff5dc, 0, 0.36, 0); } else { k.soft(0.5, 0.26, 0.62, 0x46626b, 0, 0.52, -0.05, 0.07); k.soft(0.48, 0.04, 0.5, color, 0, 0.655, -0.05, 0.02); }
    for (const x of [-0.27, 0.27]) for (const z of [-L * 0.31, L * 0.31]) k.put(new CylinderGeometry(0.115, 0.115, 0.09, 14), 0x2e2b29, x, 0.13, z, 0, 0, Math.PI / 2); for (const x of [-0.18, 0.18]) { k.box(0.1, 0.07, 0.02, 0xfff3c2, x, 0.32, L / 2 + 0.005); k.box(0.1, 0.06, 0.02, 0xc04a38, x, 0.32, -L / 2 - 0.005); }
    return k.done();
  };
  // 움직이는 것은 고정된 그림자에서 빼고, 발밑에 따라다니는 옅은 그늘을 단다. 그러지 않으면 떠난 자리에 그림자가 얼룩처럼 남는다
  const spotted = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 6, 32, 32, 32); r.addColorStop(0, 'rgba(40,36,34,.42)'); r.addColorStop(0.6, 'rgba(40,36,34,.3)'); r.addColorStop(1, 'rgba(40,36,34,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }); })();
  const mover = (m, w, d) => { m.traverse((x) => { x.castShadow = false; }); const s = new Mesh(new PlaneGeometry(w, d), spotted); s.rotation.x = -Math.PI / 2; s.position.y = 0.022; m.add(s); return m; };
  const HALF = 13.5, MINE = 1.22, cars = [[mover(car(0x2f7d94, true), 0.9, 2.8), 4.95, 1, 0.9, -9.5], [mover(car(0xd9604a), 0.9, 1.5), 4.95, 1, 1.25, 3.5], [mover(car(0xf2c14e), 0.9, 1.5), 3.65, -1, 1.35, -4.5], [mover(car(0xf7f2e6), 0.9, 1.5), 3.65, -1, 1.1, 8.5]];
  const traffic = createTraffic({ half: HALF, zone: [-5.95, -4.65], lines: { 1: -6.24, [-1]: 4.36 }, cars: cars.map(([, , dir, speed, s], i) => ({ dir, speed, s, len: i ? 1.18 : 2.53 })) }), inLane = ([, z]) => z > 2.6;
  for (const [color, x, z, turn] of [[0x86a7a0, 8.72, -2.75, 0], [0xf0b63c, 10.62, -2.8, 0], [0xe9e4d6, 12.52, -2.7, 0], [0xc65a6c, 9.68, 0.6, Math.PI], [0x4f6a80, 11.57, 0.55, Math.PI]]) { const p = car(color); p.position.set(x, 0.13, z); p.rotation.y = turn; } const mine = mover(car(0xb8371f), 0.9, 1.5);
  const person = new Group(); scene.add(person);
  { const k = kit(); k.put(new CapsuleGeometry(0.11, 0.26, 6, 12), 0xd9604a, 0, 0.47, 0); k.put(new SphereGeometry(0.115, 16, 12), 0xf0c39b, 0, 0.79, 0); k.put(new SphereGeometry(0.122, 16, 10, 0, 6.3, 0, 1.45), 0x3a2a22, 0, 0.805, -0.015); k.box(0.19, 0.24, 0.1, 0xf2c14e, 0, 0.5, -0.13); k.done(person); }
  const legs = [-0.055, 0.055].map((x) => { const g = new Group(); g.position.set(x, 0.32, 0); person.add(g); const k = kit(); k.put(new CylinderGeometry(0.042, 0.038, 0.28, 8), 0x33454f, 0, -0.14, 0); k.box(0.08, 0.05, 0.14, 0x2e2b29, 0, -0.27, 0.025); k.done(g); return g; });
  person.scale.setScalar(1.25); mover(person, 0.5, 0.5);

  /* 길 안내 점선 */
  const dotsMat = new MeshBasicMaterial({ color: 0xd8432b }), dots = new InstancedMesh(new CylinderGeometry(0.1, 0.1, 0.03, 16), dotsMat, 90); dots.frustumCulled = false; scene.add(dots);
  const goal = new Mesh(new TorusGeometry(0.3, 0.05, 10, 32), dotsMat); goal.rotation.x = Math.PI / 2; scene.add(goal);
  const routes = {};
  for (const [name, w] of Object.entries(WAYS)) {
    let p = w.path.map((a) => a.slice());
    for (let n = 0; n < 3; n++) { const q = [p[0]]; for (let i = 0; i < p.length - 1; i++) { const [a, b] = [p[i], p[i + 1]], len = Math.hypot(b[0] - a[0], b[1] - a[1]), cut = Math.min(0.25, 0.45 / len / (n + 1)); if (i) q.push([a[0] + (b[0] - a[0]) * cut, a[1] + (b[1] - a[1]) * cut]); if (i < p.length - 2) q.push([b[0] - (b[0] - a[0]) * cut, b[1] - (b[1] - a[1]) * cut]); } q.push(p[p.length - 1]); p = q; }
    const at = [0]; for (let i = 1; i < p.length; i++) at.push(at[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    routes[name] = { ...w, length: at[at.length - 1], point(s) { let i = 1; while (i < at.length - 1 && at[i] < s) i++; const t = Math.max(0, Math.min(1, (s - at[i - 1]) / (at[i] - at[i - 1] || 1))), a = p[i - 1], b = p[i]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.atan2(b[0] - a[0], b[1] - a[1])]; } };
    // 사람이 차도를 건너는 구간
    const r = routes[name], on = []; if (w.by === 'walk') for (let s = 0; s < r.length; s += 0.05) { const [x, z] = r.point(s); if (z > 3 && z < 5.6) on.push(s); } r.cross = on.length ? [on[0] - 0.12, on[on.length - 1] + 0.1] : null;
  }
  const ground = (x, z) => x > -8.95 && x < -6.25 ? 0.17 : (z > 3 && z < 5.6) || (x > 5 && x < 7.8 && z < 3) ? 0.05 : 0.15;

  /* 이름표: 글자는 HTML 로 얹어 또렷하게 보인다 */
  const tags = Object.entries(PLACES).filter(([k]) => labels[k]).map(([k, p]) => { const el = document.createElement('span'); el.className = 'tag tag-' + k; el.textContent = labels[k]; canvas.parentNode.appendChild(el); return { el, k, at: new Vector3(...p) }; });

  let now = routes[way] || routes.market, name = way, walked = 0, rest = 0, speed = 0, entered = false, shown = 0, age = still ? 9 : 0, time = 0, yaw = 0, pitch = 0, wantYaw = 0, wantPitch = 0, W = 1, H = 1, last = 0, frame = 0, visible = true, dead = false;
  const look = new Vector3(...now.look); let far = now.far;
  const v = new Vector3(), m4 = new Matrix4();
  const step = (dt) => {
    age += dt; time += dt; const k = still ? 1 : 1 - Math.exp(-dt * 3.2), quick = still ? 1 : 1 - Math.exp(-dt * 8);
    look.lerp(v.set(...now.look), k); far += (now.far - far) * k; yaw += (wantYaw - yaw) * quick; pitch += (wantPitch - pitch) * quick;
    for (const m of rising) { const t = Math.max(0, Math.min(1, (age - 0.15 - m.userData.at) / 0.75)), e = t >= 1 ? 1 : 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2); m.scale.y = Math.max(0.001, e); m.visible = t > 0; }
    if (age < 3) renderer.shadowMap.needsUpdate = true;
    const reveal = age > 1.5 || still; shown = still ? now.length : reveal ? Math.min(now.length, shown + dt * 7) : 0;
    // 사람은 차가 설 수 있을 때 건너고, 길 안내 차는 다른 차들 사이에 끼어 간다
    const spot = now.point(walked), guest = !still && now.by === 'car' && entered && inLane(spot) ? { dir: -1, s: -spot[0], len: MINE } : null, asked = !still && !!now.cross && reveal && walked > now.cross[0] - 1.4 && walked < now.cross[1];
    if (!still) traffic.step(dt, asked, guest);
    let moving = false;
    if (still) walked = now.length * 0.55; else if (reveal) {
      if (walked >= now.length) { if ((rest += dt) > 2) { walked = rest = speed = 0; entered = false; } }
      else if (now.by === 'car') { if (!entered && traffic.free(-1, -now.point(0)[0], MINE)) { entered = true; speed = 1; mine.rotation.y = spot[2]; } if (entered) { let go; [speed, go] = drive(speed, 2.1, guest ? traffic.room(guest) : 99, dt); walked += go; } }
      else { let next = walked + dt * 1.15; if (now.cross && walked <= now.cross[0] && next > now.cross[0] && !traffic.clear()) next = now.cross[0]; moving = next > walked; walked = next; }
    }
    const count = Math.min(90, Math.floor(shown / 0.36)); dots.count = count;
    for (let i = 0; i < count; i++) { const [x, z] = now.point((i + 0.5) * 0.36), s = still ? 1 : 0.86 + 0.24 * Math.max(0, Math.sin(time * 4 - i * 0.55)); dots.setMatrixAt(i, m4.makeScale(s, 1, s).setPosition(x, ground(x, z) + 0.02, z)); } dots.instanceMatrix.needsUpdate = true;
    const [gx, gz] = now.point(now.length), beat = still ? 1 : 1 + Math.sin(time * 3.4) * 0.12; goal.position.set(gx, 0.2, gz); goal.scale.set(beat, beat, 1); goal.visible = shown >= now.length;
    const [x, z, dir] = now.point(Math.min(walked, now.length)), walk = now.by === 'walk'; person.visible = walk && reveal; mine.visible = !walk && reveal && (still || entered); if (mine.visible) mine.scale.setScalar(1.06 * (still ? 1 : Math.min(1, (walked + 0.1) / 0.8)));
    const mover = walk ? person : mine; mover.position.set(x, ground(x, z) - 0.02, z); let turn = dir - mover.rotation.y; turn = Math.atan2(Math.sin(turn), Math.cos(turn)); mover.rotation.y += turn * (still ? 1 : 1 - Math.exp(-dt * 9));
    if (walk) { const sw = moving ? Math.sin(time * 9) : 0.15; legs[0].rotation.x = sw * 0.6; legs[1].rotation.x = -sw * 0.6; person.position.y += Math.abs(sw) * 0.03; }
    cars.forEach(([m, lane, sign2], i) => { const c = traffic.cars[i], x2 = c.s, x3 = x2 * sign2, up = Math.max(0, Math.min(1, (2 - Math.abs(x3 + 7.6)) / 0.6)); m.position.set(x3, 0.02 + up * 0.16, lane); m.rotation.y = sign2 * Math.PI / 2; const edge = Math.min(1, (13.3 - Math.abs(x2)) / 0.9); m.scale.setScalar(Math.max(0.001, edge)); m.visible = !c.out; });
  };
  const draw = () => {
    const a = -0.2 + yaw, p = 0.79 + pitch, narrow = W / H < 1.15, r = far * (narrow ? 1.22 : 1);
    camera.position.set(look.x + Math.sin(a) * Math.cos(p) * r, look.y + Math.sin(p) * r, look.z + Math.cos(a) * Math.cos(p) * r); camera.lookAt(look); renderer.render(scene, camera);
    for (const t of tags) { v.copy(t.at).project(camera); const px = (v.x * 0.5 + 0.5) * W, half = (t.wide ||= t.el.offsetWidth) / 2 + 8, x = Math.max(half, Math.min(W - half, px)), y = (-v.y * 0.5 + 0.5) * H, ok = age > 1.3 && px > 0 && px < W && y > 34 && y < H - 6; t.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`; t.el.style.opacity = ok ? 1 : 0; }
  };
  const resize = () => { W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(W, H, false); camera.aspect = W / H; camera.fov = W / H < 1.15 ? 32 : 26; camera.updateProjectionMatrix(); draw(); };
  const loop = (n) => { frame = 0; const dt = Math.min(0.05, (n - last) / 1000 || 0.016); last = n; step(dt); draw(); wake(); };
  const wake = () => { if (!still && visible && !dead && !document.hidden && !frame) frame = requestAnimationFrame(loop); };
  const settle = () => { if (still) { step(0.05); draw(); } else wake(); };
  let drag = null;
  canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, yaw: wantYaw, pitch: wantPitch, id: e.pointerId }; if (e.pointerType === 'mouse') canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => { if (!drag || drag.id !== e.pointerId) return; wantYaw = Math.max(-0.75, Math.min(0.95, drag.yaw - (e.clientX - drag.x) / W * 2)); if (e.pointerType === 'mouse') wantPitch = Math.max(-0.3, Math.min(0.55, drag.pitch + (e.clientY - drag.y) / H * 1.1)); if (still) settle(); });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(type, () => { drag = null; });
  canvas.addEventListener('webglcontextlost', () => { dead = true; tags.forEach((t) => t.el.remove()); if (onLost) onLost(); });
  document.addEventListener('visibilitychange', () => { last = performance.now(); wake(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = performance.now(); wake(); }).observe(canvas);
  new ResizeObserver(resize).observe(canvas);
  renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;
  step(0); resize(); settle();
  return { go(next) { if (!routes[next] || next === name) return; name = next; now = routes[next]; walked = rest = shown = speed = 0; entered = false; person.rotation.y = mine.rotation.y = now.point(0)[2]; settle(); }, get frames() { return renderer.info.render.frame; }, get calls() { return renderer.info.render.calls; },
    // 차가 겹치거나 사람 앞에서 안 서는지 시험할 때 쓴다
    get now() { const p = now.point(Math.min(walked, now.length)); return { cars: cars.map(([m], i) => ({ x: m.position.x, z: m.position.z, size: m.scale.x, ...traffic.cars[i] })), mine: mine.visible ? [p[0], p[1]] : null, person: person.visible ? [p[0], p[1]] : null }; } };
}
