// Anillo de proyectos: las cartas giran alrededor del centro como un reloj.
// - Arrastrar para girar (con inercia y ajuste a la carta más cercana).
// - Flechas para avanzar o retroceder.
// - Tocar una carta de costado la lleva al frente; tocar la del frente abre el proyecto.
// - Giro automático lento cuando nadie interactúa; se detiene con el cursor encima.

const AUTO_DEG_PER_S = 7;
const SNAP_RATE = 8;
const INERTIA_DECAY = 3.2;
const STOP_SPEED = 14;
const RESUME_AFTER_S = 2.2;
const CLICK_PX = 6;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function initRing(root = document) {
  const ring = root.querySelector("[data-ring]");
  if (!ring) return;

  const stage = ring.querySelector("[data-ring-stage]");
  const track = ring.querySelector("[data-ring-track]");
  const items = [...track.querySelectorAll(".ring-item")];
  const countEl = ring.querySelector("[data-ring-count]");
  const prevBtn = ring.querySelector("[data-ring-prev]");
  const nextBtn = ring.querySelector("[data-ring-next]");
  const n = items.length;
  const step = 360 / n;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const st = {
    angle: 0,
    target: 0,
    velocity: 0,
    mode: reduce ? "idle" : "auto",
    idle: 0,
    hover: false,
    dragging: false,
    moved: 0,
    lastX: 0,
    samples: [],
    front: -1
  };

  ring.style.setProperty("--step", `${step}deg`);

  // Tamaño de las cartas y radio del anillo, para que no se solapen
  const layout = () => {
    const cw = window.innerWidth < 720 ? 200 : 240;
    const ch = Math.round(cw * 1.4);
    const r = Math.round(cw / (2 * Math.sin(Math.PI / n)) + 28);
    ring.style.setProperty("--cw", `${cw}px`);
    ring.style.setProperty("--ch", `${ch}px`);
    ring.style.setProperty("--r", `${r}px`);
  };

  const frontIndex = () => (((-Math.round(st.angle / step)) % n) + n) % n;

  const snapTo = (angle) => {
    st.target = angle;
    st.mode = "snap";
    st.velocity = 0;
  };

  // Lleva la carta i al frente por el camino más corto
  const bringToFront = (i) => {
    const k = Math.round(st.angle / step);
    let d = ((-i - k) % n + n) % n;
    if (d > n / 2) d -= n;
    snapTo((k + d) * step);
  };

  const move = (dir) => {
    const k = Math.round(st.angle / step);
    snapTo((k - dir) * step);
  };

  // Arrastre con el puntero: escucha en la ventana para no perder el gesto fuera del anillo
  const onMove = (event) => {
    if (!st.dragging) return;
    const dx = event.clientX - st.lastX;
    st.lastX = event.clientX;
    st.moved += Math.abs(dx);
    st.angle += dx * 0.22;
    st.samples.push({ x: event.clientX, t: performance.now() });
    if (st.samples.length > 6) st.samples.shift();
  };

  const onUp = () => {
    if (!st.dragging) return;
    st.dragging = false;
    stage.classList.remove("is-dragging");
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);

    const s = st.samples;
    if (s.length > 1) {
      const first = s[0];
      const last = s[s.length - 1];
      const dt = Math.max(0.016, (last.t - first.t) / 1000);
      st.velocity = clamp(((last.x - first.x) / dt) * 0.22, -900, 900);
    }
    if (Math.abs(st.velocity) > STOP_SPEED) {
      st.mode = "inertia";
    } else {
      snapTo(Math.round(st.angle / step) * step);
    }
  };

  stage.addEventListener("pointerdown", (event) => {
    st.dragging = true;
    st.moved = 0;
    st.lastX = event.clientX;
    st.samples = [{ x: event.clientX, t: performance.now() }];
    st.mode = "drag";
    stage.classList.add("is-dragging");
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  });

  // Captura: si fue un arrastre no abre el proyecto; si la carta no está al frente, la trae
  track.addEventListener(
    "click",
    (event) => {
      if (st.moved > CLICK_PX) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      const item = event.target.closest(".ring-item");
      if (!item) return;
      const i = items.indexOf(item);
      if (i !== frontIndex()) {
        event.preventDefault();
        event.stopPropagation();
        bringToFront(i);
      }
    },
    true
  );

  stage.addEventListener("pointerenter", () => {
    st.hover = true;
  });
  stage.addEventListener("pointerleave", () => {
    st.hover = false;
  });

  prevBtn?.addEventListener("click", () => move(-1));
  nextBtn?.addEventListener("click", () => move(1));

  // Estado visual: posición del anillo, carta al frente y opacidad según la cara
  const render = () => {
    track.style.setProperty("--angle", `${st.angle.toFixed(2)}deg`);

    const front = frontIndex();
    if (front !== st.front) {
      st.front = front;
      items.forEach((el, i) => el.classList.toggle("is-front", i === front));
      if (countEl) {
        countEl.textContent = `${String(front + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
      }
    }

    for (let i = 0; i < n; i++) {
      const world = ((st.angle + i * step) * Math.PI) / 180;
      const facing = (Math.cos(world) + 1) / 2; // 1 = de frente, 0 = de espaldas
      items[i].style.opacity = (0.2 + 0.8 * facing).toFixed(3);
    }
  };

  // Bucle: solo mientras el anillo está en pantalla y la pestaña visible
  let last = performance.now();
  let raf = 0;
  let inView = false;

  const frame = (now) => {
    raf = 0;
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;

    if (st.mode === "auto") {
      if (!st.hover) st.angle -= AUTO_DEG_PER_S * dt;
    } else if (st.mode === "inertia") {
      st.angle += st.velocity * dt;
      st.velocity *= Math.exp(-INERTIA_DECAY * dt);
      if (Math.abs(st.velocity) < STOP_SPEED) snapTo(Math.round(st.angle / step) * step);
    } else if (st.mode === "snap") {
      const diff = st.target - st.angle;
      st.angle += diff * (1 - Math.exp(-SNAP_RATE * dt));
      if (Math.abs(diff) < 0.05) {
        st.angle = st.target;
        st.mode = "idle";
        st.idle = 0;
      }
    } else if (st.mode === "idle") {
      st.idle += dt;
      if (!reduce && !st.hover && st.idle > RESUME_AFTER_S) st.mode = "auto";
    }

    render();
    if (inView && !document.hidden) raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (!raf && inView && !document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };

  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (inView) start();
  }).observe(ring);

  new ResizeObserver(layout).observe(stage);
  document.addEventListener("visibilitychange", start);

  layout();
  render();
  start();
}
