import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
export const rooms = [
  [-1.77, 1.46],
  [0, 3.07],
  [1.81, 1.46],
  [0, -0.78],
];
export function mount(canvas: HTMLCanvasElement, low: boolean) {
  const r = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: location.search.includes("render"),
  });
  r.toneMapping = T.ACESFilmicToneMapping;
  const scene = new T.Scene(),
    cam = new T.OrthographicCamera(-4, 4, 4, -4, 0.01, 60),
    world = new T.Group();
  scene.add(world);
  const pm = new T.PMREMGenerator(r),
    room = new RoomEnvironment(),
    env = pm.fromScene(room, 0.025);
  scene.environment = env.texture;
  pm.dispose();
  room.dispose();
  const material = (color: number, metalness = 0.8, roughness = 0.3) =>
    new T.MeshStandardMaterial({ color, metalness, roughness });
  const gold = material(0xf7bd5a, 0.72, 0.27),
    champagne = material(0xffdc86, 0.85, 0.19),
    coal = material(0x1a1917, 0.6, 0.36),
    black = material(0x090909, 0.3),
    stone = material(0xe6dabe, 0.12),
    bronze = material(0xa57e45),
    glass = material(0x343535, 0.72, 0.12),
    light = material(0xffcf72, 0.05);
  light.emissive.setHex(0xff9d32);
  const finish = document.createElement("canvas");
  finish.width = finish.height = 512;
  const ctx = finish.getContext("2d")!,
    grad = ctx.createLinearGradient(0, 0, 420, 250);
  ["#876441", "#fff", "#c0a685", "#fff", "#997c52", "#fff", "#ceac82"].forEach(
    (c, i) => grad.addColorStop(i / 6, c),
  );
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  for (let k = 0; k < 512; k++) {
    ctx.fillStyle = "rgba(0,0,0," + (0.06 + 0.055 * Math.sin(k * 135.1)) + ")";
    ctx.fillRect(0, k, 512, 1);
  }
  gold.map = new T.CanvasTexture(finish);
  gold.map.wrapS = gold.map.wrapT = T.RepeatWrapping;
  gold.map.repeat.set(0.21, 0.21);
  const key = new T.DirectionalLight(0xffe4b2, 2),
    rim = new T.DirectionalLight(0xffcf75, 3);
  key.position.set(-4, 6, 4);
  rim.position.set(4, 2, -3);
  scene.add(key, rim);
  const box = new T.BoxGeometry(),
    rod = new T.CylinderGeometry(1, 1, 1, 18),
    ball = new T.SphereGeometry(1, 48, 32);
  const batches = new Map<T.Material, T.Matrix4[]>();
  function put(
    g: T.BufferGeometry,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    w = 1,
    h = 1,
    d = 1,
    angle = 0,
  ) {
    const a = new T.Mesh(g, m);
    a.position.set(x, y, z);
    a.scale.set(w, h, d);
    a.rotation.z = angle;
    if (g === box) {
      a.updateMatrix();
      if (!batches.has(m)) batches.set(m, []);
      batches.get(m)!.push(a.matrix);
    } else world.add(a);
    return a;
  }
  const b = (
    m: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    a = 0,
  ) => put(box, m, x, y, z, w, h, d, a);
  // Parallel sweeps around a circular crown and the reverse bend of the stem.
  const path = new T.CurvePath<T.Vector3>(),
    v = (x: number, y: number) => new T.Vector3(x, y, 0);
  const curve = (...p: T.Vector3[]) =>
    path.add(new T.CubicBezierCurve3(p[0], p[1], p[2], p[3]));
  curve(v(-1.8, 1.15), v(-1.8, 3.77), v(1.83, 3.77), v(1.83, 1.46));
  curve(v(1.83, 1.46), v(1.83, 0.03), v(0, 0.22), v(0, -1.09));
  path.add(new T.LineCurve3(v(0, -1.09), v(0, -1.51)));
  function point(t: number, o: number) {
    let a = path.getTangent(t);
    return path.getPoint(t).add(v(-a.y * o, a.x * o));
  }
  function band(
    m: T.Material,
    o: number,
    w: number,
    z: number,
    d: number,
    from = 0,
    to = 1,
    bevel = 0.018,
  ) {
    let pts: T.Vector2[] = [];
    for (const side of [1, -1])
      for (let i = 0; i <= 120; i++) {
        const a = point(
          from + ((to - from) * (side === 1 ? i : 120 - i)) / 120,
          o + (side * w) / 2,
        );
        pts.push(new T.Vector2(a.x, a.y));
      }
    put(
      new T.ExtrudeGeometry(new T.Shape(pts), {
        depth: d,
        bevelSegments: 3,
        bevelThickness: bevel,
        bevelSize: bevel,
        steps: 1,
      }),
      m,
      0,
      0,
      z,
    );
  }
  band(gold, 0, 1.26, -0.68, 0.27);
  band(coal, 0, 1.21, -0.37, 0.76);
  for (const side of [-1, 1]) {
    band(gold, side * 0.56, 0.14, 0.39, 0.27);
    band(champagne, side * 0.44, 0.022, 0.41, 0.16, 0, 1, 0.006);
    band(light, side * 0.4, 0.012, 0.41, 0.05, 0, 1, 0.003);
  }
  for (const [a, c] of [
    [0.061, 0.215],
    [0.376, 0.494],
    [0.652, 0.826],
    [0.971, 1],
  ]) {
    band(gold, 0, 0.73, 0.4, 0.18, a, c);
    for (let i = 1; i < 5; i++)
      band(
        bronze,
        0,
        0.74,
        0.601,
        0.001,
        a + ((c - a) * i) / 5,
        a + ((c - a) * i) / 5 + 0.001,
        0.001,
      );
  }
  for (let i = 0; i < 150; i++) {
    const t = i / 150,
      a = path.getTangent(t),
      p = point(t, 0.62);
    b(
      i % 5 ? bronze : champagne,
      p.x,
      p.y,
      0.68,
      0.009,
      i % 5 ? 0.048 : 0.103,
      0.014,
      Math.atan2(a.y, a.x),
    );
    if (i % 3 === 0) {
      let q = point(t, -0.62);
      put(ball, black, q.x, q.y, 0.678, 0.018, 0.018, 0.014);
    }
  }
  for (let k = 0; k < 4; k++)
    band(k % 2 ? bronze : champagne, 0, 1.25, -0.29 + 0.168 * k, 0.016);
  const rotors: T.Mesh[] = [];
  rooms.forEach(([x, y], i) => {
    const block = (
      m: T.Material,
      u: number,
      h: number,
      z: number,
      w: number,
      l: number,
      d: number,
      a = 0,
    ) => b(m, x + u, y + h, z, w, l, d, a);
    const post = (
      m: T.Material,
      u: number,
      h: number,
      z: number,
      w: number,
      l: number,
    ) => put(rod, m, x + u, y + h, z, w, l, w);
    // Sectioned shopfront with brass reveals, deep window bays and a cantilevered balcony.
    put(new RoundedBoxGeometry(1.34, 1.04, 0.58, 3, 0.05), black, x, y, 0.63);
    for (let k = 0; k < 2; k++) {
      const h = k ? 0.46 : -0.46;
      block(gold, 0, h, 0.94, 1.43, 0.074, 0.96);
      block(champagne, 0, h + 0.038, 1.39, 1.44, 0.016, 0.074);
      block(light, 0, h - 0.047, 1.33, 1.28, 0.018, 0.025);
    }
    for (let j = -5; j <= 5; j++)
      block(j % 3 ? bronze : gold, j * 0.113, 0, 0.94, 0.064, 0.82, 0.05);
    for (let s of [-1, 1]) {
      block(coal, s * 0.635, 0, 1.12, 0.08, 0.88, 0.46);
      block(gold, s * 0.635, 0, 1.36, 0.04, 0.88, 0.03);
      for (let j = 0; j < 4; j++)
        block(black, s * 0.54 + j * 0.026, 0, 1.28, 0.016, 0.87, 0.09);
    }
    for (let j = -2; j <= 2; j++) {
      post(black, j * 0.2, 0.34, 1.19, 0.009, 0.18);
      post(light, j * 0.2, 0.245, 1.19, 0.042, 0.055);
    }
    for (let side of [-1, 1]) {
      const xx = side * 0.58;
      post(stone, xx, -0.36, 1.47, 0.052, 0.132);
      for (let j = -2; j <= 2; j++) {
        const leaf = put(
          ball,
          j % 2 ? bronze : coal,
          x + xx + j * 0.025,
          y - 0.24 + Math.cos(j) * 0.022,
          1.47,
          0.023,
          0.095,
          0.022,
        );
        leaf.rotation.z = -j * 0.42;
      }
    }
    if (i === 0) {
      block(stone, 0, -0.21, 1.29, 0.98, 0.34, 0.22);
      block(black, 0, -0.02, 1.29, 1.04, 0.045, 0.26);
      for (let j = -10; j <= 10; j++)
        block(bronze, j * 0.045, -0.21, 1.41, 0.018, 0.32, 0.02);
      block(glass, -0.22, 0.08, 1.21, 0.34, 0.17, 0.2);
      block(champagne, -0.22, 0.14, 1.33, 0.34, 0.027, 0.02);
      for (let j = 0; j < 3; j++)
        post(stone, -0.32 + j * 0.1, 0.032, 1.34, 0.034, 0.066);
      block(black, 0.28, 0.082, 1.38, 0.15, 0.17, 0.016);
      for (let j = 0; j < 49; j++)
        if ((j * j) % 13 < 6)
          block(
            stone,
            0.22 + (j % 7) * 0.02,
            0.025 + Math.floor(j / 7) * 0.02,
            1.4,
            0.02,
            0.02,
            0.01,
          );
    } else if (i === 1) {
      block(stone, -0.08, -0.22, 1.2, 0.78, 0.17, 0.39);
      block(bronze, -0.08, -0.1, 1.32, 0.76, 0.07, 0.18);
      for (let s of [-1, 1]) {
        block(stone, -0.09 + s * 0.17, -0.068, 1.09, 0.26, 0.125, 0.12);
        post(light, s * 0.48, 0.012, 1.15, 0.08, 0.14);
      }
      for (let j = -6; j <= 6; j++)
        block(coal, j * 0.1, -0.28, 1.47, 0.012, 0.34, 0.018);
      block(gold, 0, -0.1, 1.47, 1.26, 0.028, 0.024);
    } else if (i === 2) {
      block(black, 0, 0.03, 1.03, 0.99, 0.61, 0.09);
      for (let j = -5; j < 6; j++) {
        let h = 0.1 + (6 + j) * 0.023 + Math.sin(j * 3.5) * 0.09;
        block(
          j % 3 ? gold : light,
          j * 0.078,
          h / 2 - 0.18,
          1.09,
          0.05,
          h,
          0.025,
        );
      }
      block(stone, 0, -0.23, 1.28, 1, 0.04, 0.28);
      for (let s of [-1, 1])
        block(coal, s * 0.44, -0.32, 1.28, 0.04, 0.19, 0.16);
    } else {
      block(stone, 0, 0, 1.01, 0.81, 0.79, 0.036);
      for (let s of [-1, 1]) {
        post(coal, s * 0.43, -0.15, 1.31, 0.013, 0.52);
        block(light, s * 0.4, 0.103, 1.32, 0.17, 0.25, 0.1, -s * 0.45);
      }
      block(black, 0, -0.045, 1.38, 0.3, 0.19, 0.16);
      for (let j = 0; j < 3; j++)
        post(coal, 0, -0.26, 1.37, 0.012, 0.34).rotation.z = (j - 1) * 0.45;
      const lens = post(gold, 0, -0.05, 1.5, 0.1, 0.17);
      lens.rotation.x = Math.PI / 2;
      const iris = put(
        new T.TorusGeometry(0.074, 0.014, 8, 8),
        black,
        x,
        y - 0.05,
        1.59,
      );
      rotors.push(iris);
    }
  });
  for (const [m, list] of batches) {
    const batch = new T.InstancedMesh(box, m, list.length);
    list.forEach((a, i) => batch.setMatrixAt(i, a));
    world.add(batch);
  }
  const dot = put(ball, gold, 0, -2.7, 0.3, 0.61, 0.61, 0.61);
  for (const rad of [0.76, 0.84, 1.15]) {
    let ring = put(
      new T.TorusGeometry(rad, rad === 0.76 ? 0.019 : 0.007, 8, 96),
      rad === 0.84 ? bronze : champagne,
      0,
      -3.34,
      0.28,
    );
    ring.rotation.x = Math.PI / 2;
  }
  const traveller = put(ball, champagne, 0, 0, 0, 0.057, 0.057, 0.057);
  const frames = [
    [0, 0, 8.35, -0.31, 0.16],
    ...rooms.map(([x, y], i) => [x, y, 2.48, i % 2 ? 0.22 : -0.24, 0.12]),
    [0, 0, 8.6, 0.48, 0.29],
    [0, -2.7, 3.05, 0, 0.07],
  ];
  let last = 0;
  function draw(progress: number, drag: number, night: boolean, time: number) {
    if (canvas.clientWidth !== last) {
      last = canvas.clientWidth;
      r.setPixelRatio(Math.min(devicePixelRatio, low ? 1 : 1.65));
      r.setSize(
        Math.min(last, low ? 680 : 1400),
        Math.min(last, low ? 680 : 1400),
        false,
      );
    }
    const idx = Math.floor(progress),
      f = progress - idx,
      s = f * f * (3 - 2 * f);
    const [x, y, size, yaw, pitch] = frames[idx].map((n, i) =>
      T.MathUtils.lerp(n, (frames[idx + 1] || frames[idx])[i], s),
    );
    const target = new T.Vector3(
      x,
      y,
      progress < 1 ? s : progress < 4 ? 1 : progress < 5 ? 1 - s : 0,
    );
    cam.position
      .setFromSphericalCoords(14, Math.PI / 2 - pitch, yaw + drag)
      .add(target);
    cam.lookAt(target);
    cam.zoom = 8 / size;
    cam.updateProjectionMatrix();
    r.toneMappingExposure = night ? 1.35 : 1.62;
    light.emissiveIntensity = night ? 3 : 0.35;
    key.intensity = night ? 2.25 : 3.15;
    rim.intensity = night ? 4 : 1;
    const p = point((time * 0.000065) % 1, 0.56);
    traveller.position.set(p.x, p.y, 0.77);
    dot.position.y = -2.7 + 0.05 * Math.sin(time * 0.0015);
    rotors.forEach((m) => (m.rotation.z = time * 0.0005));
    world.children.forEach((obj) => {
      if (obj instanceof T.Mesh && obj.geometry?.type === "ExtrudeGeometry")
        obj.position.x =
          progress > 4
            ? Math.sin((progress - 4) * Math.PI) *
              0.22 *
              Math.sign(obj.position.z)
            : 0;
    });
    r.render(scene, cam);
  }
  return {
    draw,
    dispose() {
      world.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          o.material.dispose();
          if (o instanceof T.InstancedMesh) o.dispose();
        }
      });
      gold.map?.dispose();
      env.dispose();
      r.dispose();
    },
  };
}
