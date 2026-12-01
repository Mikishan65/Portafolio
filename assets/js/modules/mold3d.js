// Molde 3D: un cubo hueco de 26 piezas que vive en un lienzo de pantalla completa.
// - Tocarlo (o Enter) lo rompe: las piezas se sueltan y deambulan por toda la página al hacer scroll.
// - Las piezas huyen del cursor.
// - Cuando vuelves a ver el cubo después de haberte alejado, las piezas regresan y lo arman.
// - Arrastrarlo lo gira. Three.js r160 desde jsdelivr (versión fija).
// Si la carga falla o no hay WebGL, site.js quita el bloque sin romper la página.

const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const INK = 0x191a18;
const PAPER = 0xe9e7df;
const ACID = 0xd7ef72;
const DRAG_THRESHOLD_PX = 6;
const FLEE_RADIUS_PX = 120;
const RETURN_AFTER_VIEW_S = 1.4;

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const easeOutBack = (x) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2;
};

// Aleatoriedad determinista para la forma inicial del molde
function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export async function initMold(container) {
  const THREE = await import(THREE_URL);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hud = container.querySelector(".mold-hud");

  // Lienzo de pantalla completa: las piezas pueden salir del cuadro del hero
  const canvas = document.createElement("canvas");
  canvas.className = "page-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);

  // Cámara ortográfica en píxeles de viewport: 1 unidad = 1 px, para alinear con el DOM
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(0, 1, 1, 0, -2000, 2000);
  camera.position.z = 500;

  scene.add(new THREE.AmbientLight(0xffffff, 0.85));
  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  key.position.set(0.4, 0.8, 1);
  scene.add(key);
  const rim = new THREE.DirectionalLight(ACID, 0.6);
  rim.position.set(-1, -0.4, -0.6);
  scene.add(rim);

  const boxGeo = new THREE.BoxGeometry(0.9, 0.9, 0.9);
  const edgeGeo = new THREE.EdgesGeometry(boxGeo);
  const materials = {
    paper: new THREE.MeshLambertMaterial({ color: PAPER }),
    acid: new THREE.MeshLambertMaterial({ color: ACID }),
    ink: new THREE.MeshLambertMaterial({ color: INK })
  };
  const edgeOnLight = new THREE.LineBasicMaterial({ color: INK });
  const edgeOnDark = new THREE.LineBasicMaterial({ color: PAPER });

  // Piezas: 3x3x3 sin el núcleo
  const rnd = mulberry32(7);
  const pieces = [];
  for (let x = 0; x < 3; x++) {
    for (let y = 0; y < 3; y++) {
      for (let z = 0; z < 3; z++) {
        if (x === 1 && y === 1 && z === 1) continue;

        const roll = rnd();
        const kind = roll < 0.12 ? "ink" : roll < 0.3 ? "acid" : "paper";
        const group = new THREE.Group();
        group.add(new THREE.Mesh(boxGeo, materials[kind]));
        group.add(new THREE.LineSegments(edgeGeo, kind === "ink" ? edgeOnDark : edgeOnLight));
        scene.add(group);

        pieces.push({
          obj: group,
          home: new THREE.Vector3(x - 1, y - 1, z - 1), // en unidades de celda
          phase: rnd(),
          buildAt: rnd() * 0.4,
          axis: new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(),
          spinSpeed: 0.4 + rnd() * 0.8,
          depth: 0.72 + rnd() * 0.28, // parallax: las piezas lejanas se mueven más lento al hacer scroll
          freeScale: 0.5 + rnd() * 0.25,
          fx: 0, fy: 0, // posición libre en coordenadas de página
          tx: 0, ty: 0, // destino de deambulación
          retargetAt: 0,
          pushX: 0, pushY: 0,
          freeQuat: new THREE.Quaternion(),
          blendQuat: new THREE.Quaternion()
        });
      }
    }
  }

  const st = {
    yaw: 0.6,
    pitch: -0.32,
    yawVel: 0,
    tiltX: 0,
    tiltY: 0,
    pointerX: 0,
    pointerY: 0,
    assembled: 1, // 1 = cubo armado, 0 = piezas sueltas (suavizado)
    target: 1,
    dragging: false,
    moved: 0,
    lastX: 0,
    lastY: 0,
    brokenAt: 0,
    away: false,
    viewTime: 0,
    elapsed: 0,
    scrollY: 0
  };

  let W = window.innerWidth;
  let H = window.innerHeight;
  const mouse = { x: -9999, y: -9999 };

  const setHud = () => {
    if (hud) hud.textContent = st.target === 1 ? "Arrastra · toca para romper" : "Piezas sueltas · toca para armar";
  };

  // Geometría del cubo en pantalla: centro, escala y orientación actuales
  const cubeFrame = () => {
    const r = container.getBoundingClientRect();
    return {
      cx: r.left + r.width / 2,
      cy: r.top + r.height / 2,
      S: (r.width * 0.8) / 3,
      quat: new THREE.Quaternion().setFromEuler(new THREE.Euler(st.pitch + st.tiltX, st.yaw + st.tiltY, 0)),
      rect: r
    };
  };

  const attachedScreen = (p, frame) => {
    const v = p.home.clone().applyQuaternion(frame.quat).multiplyScalar(frame.S);
    return { x: frame.cx + v.x, y: frame.cy - v.y, z: v.z };
  };

  const breakCube = () => {
    const frame = cubeFrame();
    for (const p of pieces) {
      const a = attachedScreen(p, frame);
      // Coordenadas de página: la pieza sale exactamente de su sitio en el cubo
      p.fx = a.x;
      p.fy = a.y + st.scrollY * p.depth;
      p.retargetAt = 0;
      p.pushX = 0;
      p.pushY = 0;
    }
    st.target = 0;
    st.brokenAt = st.elapsed;
    st.away = false;
    st.viewTime = 0;
  };

  const assemble = () => {
    st.target = 1;
    st.away = false;
    st.viewTime = 0;
  };

  const toggle = () => {
    if (reduce) return; // movimiento reducido: el cubo se queda armado y estático
    if (st.target === 1) breakCube();
    else assemble();
    setHud();
    schedule();
  };

  // Entrada: arrastrar para girar, tocar para romper, teclado
  const updateTilt = (event) => {
    const rect = container.getBoundingClientRect();
    st.pointerX = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
    st.pointerY = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
  };

  container.addEventListener("pointerdown", (event) => {
    st.dragging = true;
    st.moved = 0;
    st.lastX = event.clientX;
    st.lastY = event.clientY;
    container.setPointerCapture?.(event.pointerId);
    schedule();
  });

  container.addEventListener("pointermove", (event) => {
    updateTilt(event);
    if (st.dragging) {
      const dx = event.clientX - st.lastX;
      const dy = event.clientY - st.lastY;
      st.yaw += dx * 0.01;
      st.pitch = clamp(st.pitch + dy * 0.006, -1.2, 1.2);
      st.yawVel = clamp(dx * 0.06, -3, 3);
      st.moved += Math.abs(dx) + Math.abs(dy);
      st.lastX = event.clientX;
      st.lastY = event.clientY;
    }
    schedule();
  });

  const endPointer = () => {
    if (!st.dragging) return;
    st.dragging = false;
    if (st.moved < DRAG_THRESHOLD_PX) toggle();
    schedule();
  };
  container.addEventListener("pointerup", endPointer);
  container.addEventListener("pointercancel", endPointer);
  container.addEventListener("pointerleave", () => {
    st.pointerX = 0;
    st.pointerY = 0;
    schedule();
  });

  container.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle();
    } else if (event.key === "ArrowLeft") {
      st.yawVel -= 1.2;
      schedule();
    } else if (event.key === "ArrowRight") {
      st.yawVel += 1.2;
      schedule();
    }
  });

  window.addEventListener("pointermove", (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  // Tamaño del lienzo y de la cámara
  const resize = () => {
    W = window.innerWidth;
    H = window.innerHeight;
    // En móvil se limita la resolución del lienzo para no castigar la batería
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, W < 720 ? 1.5 : 2));
    renderer.setSize(W, H, false);
    camera.left = 0;
    camera.right = W;
    camera.bottom = 0;
    camera.top = H;
    camera.updateProjectionMatrix();
    schedule();
  };

  // Actualización por cuadro
  const update = (dt) => {
    st.elapsed += dt;
    st.scrollY = window.scrollY;

    if (!reduce && !st.dragging) st.yaw += dt * 0.16;
    st.yaw += st.yawVel * dt;
    st.yawVel *= Math.exp(-dt * 3.5);
    const ease = 1 - Math.exp(-dt * 4);
    st.tiltX += (st.pointerY * 0.18 - st.tiltX) * ease;
    st.tiltY += (st.pointerX * 0.25 - st.tiltY) * ease;

    const frame = cubeFrame();

    st.cubeOnScreen = frame.rect.bottom > 0 && frame.rect.top < H;

    // Regreso: si te alejaste y el cubo vuelve a estar en pantalla, las piezas regresan
    if (st.target === 0 && !reduce) {
      const inView = frame.rect.bottom > H * 0.2 && frame.rect.top < H * 0.8;
      if (!inView) st.away = true;
      st.viewTime = st.away && inView ? st.viewTime + dt : 0;
      if (st.viewTime > RETURN_AFTER_VIEW_S) {
        assemble();
        setHud();
      }
    }

    // Transición global armado / suelto (cada pieza se suma con su propio desfase)
    st.assembled += (st.target - st.assembled) * (1 - Math.exp(-dt * 3.2));

    for (const p of pieces) {
      // Deambulación: nuevo destino cada pocos segundos, dentro de la vista actual
      if (st.elapsed > p.retargetAt) {
        p.tx = 0.05 * W + Math.random() * 0.9 * W;
        p.ty = st.scrollY * p.depth + (0.08 + Math.random() * 0.84) * H;
        p.retargetAt = st.elapsed + 3 + Math.random() * 4;
      }
      const walk = 1 - Math.exp(-dt * 1.1);
      p.fx += (p.tx - p.fx) * walk;
      p.fy += (p.ty - p.fy) * walk;

      // Posición libre en pantalla: parallax, deriva y huida del cursor
      const bobX = Math.sin(st.elapsed * 0.6 + p.phase * 6.3) * 16;
      const bobY = Math.sin(st.elapsed * 0.8 + p.phase * 9.1) * 20;
      const freeX = p.fx + bobX + p.pushX;
      const freeY = p.fy - st.scrollY * p.depth + bobY + p.pushY;

      const dxm = freeX - mouse.x;
      const dym = freeY - mouse.y;
      const dist = Math.hypot(dxm, dym);
      if (dist < FLEE_RADIUS_PX && dist > 0.1) {
        const force = ((FLEE_RADIUS_PX - dist) / FLEE_RADIUS_PX) * 260 * dt;
        p.pushX = clamp(p.pushX + (dxm / dist) * force, -90, 90);
        p.pushY = clamp(p.pushY + (dym / dist) * force, -90, 90);
      }
      p.pushX *= Math.exp(-dt * 2.2);
      p.pushY *= Math.exp(-dt * 2.2);

      // Mezcla entre vuelo libre y posición en el cubo, con desfase por pieza
      const e = easeInOut(clamp((st.assembled - p.phase * 0.45) / 0.55));
      const at = attachedScreen(p, frame);
      const sx = lerp(freeX, at.x, e);
      const sy = lerp(freeY, at.y, e) - Math.sin(Math.PI * e) * (40 + 60 * p.phase);
      const sz = lerp(0, at.z, e);

      p.freeQuat.setFromAxisAngle(p.axis, st.elapsed * p.spinSpeed + p.phase * 6.3);
      p.blendQuat.copy(p.freeQuat).slerp(frame.quat, e);
      p.obj.quaternion.copy(p.blendQuat);

      const build = reduce ? 1 : easeOutBack(clamp((st.elapsed - 0.25 - p.buildAt) / 0.9));
      const scale = lerp(frame.S * p.freeScale, frame.S, e) * Math.max(0.001, build);
      p.obj.scale.setScalar(scale);
      p.obj.position.set(sx, H - sy, sz);
    }
  };

  // Bucle: corre mientras la pestaña esté visible; con movimiento reducido dibuja bajo demanda
  let raf = 0;
  let last = performance.now();

  const frame = (now) => {
    raf = 0;
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    update(dt);
    renderer.render(scene, camera);
    // Cubo armado y fuera de pantalla: no hace falta seguir dibujando; el scroll vuelve a encender el bucle
    const idle = st.target === 1 && st.assembled > 0.999 && !st.cubeOnScreen && !st.dragging;
    if (!reduce && !document.hidden && !idle) raf = requestAnimationFrame(frame);
  };

  function schedule() {
    if (!raf && !document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", schedule);

  resize();
  schedule();
}
