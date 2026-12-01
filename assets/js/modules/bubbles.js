// Stack en burbujas: cada tecnología flota, rebota en los bordes y contra las demás,
// se aparta del cursor, y se puede arrastrar y lanzar. Física simple, sin librerías.
// Solo corre mientras el campo está en pantalla. Con movimiento reducido muestra una cuadrícula estática.

const RESTITUTION = 0.85;      // rebote entre burbujas
const WALL_RESTITUTION = 0.75; // rebote en bordes
const DRIFT_ACCEL = 30;        // px/s², deriva suave de cada burbuja
const MIN_SPEED = 20;          // px/s, para que nunca se queden quietas
const MAX_SPEED = 900;
const FLEE_PX = 80;            // distancia a la que el cursor empuja
const FLEE_FORCE = 460;
const CLICK_PX = 6;

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

export function initBubbles(root) {
  const field = root.querySelector("[data-bubbles]");
  if (!field) return;

  const caption = root.querySelector(".bubble-detail");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nodes = [...field.querySelectorAll(".bubble")];

  if (reduce) {
    field.classList.add("is-static");
    return;
  }

  let W = 0;
  let H = 0;
  let R = 44;
  let placed = false;
  let selected = null;
  const pointer = { x: 0, y: 0, inside: false };

  const bodies = nodes.map((el, i) => ({
    el,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    r: R,
    phase: i * 2.399, // desfase estable por burbuja
    drag: null
  }));

  const measure = () => {
    W = field.clientWidth;
    H = field.clientHeight;
    R = Math.round(Math.max(38, Math.min(66, Math.min(W, H) * 0.115)));
  };

  // Colocación inicial sin solapes (muestreo aleatorio)
  const place = () => {
    const done = [];
    bodies.forEach((b) => {
      b.r = R;
      let x = R;
      let y = R;
      for (let tries = 0; tries < 300; tries++) {
        const cx = R + Math.random() * Math.max(1, W - 2 * R);
        const cy = R + Math.random() * Math.max(1, H - 2 * R);
        if (done.every((o) => Math.hypot(o.x - cx, o.y - cy) >= o.r + R + 8)) {
          x = cx;
          y = cy;
          break;
        }
      }
      b.x = x;
      b.y = y;
      b.vx = (Math.random() - 0.5) * 60;
      b.vy = (Math.random() - 0.5) * 60;
      done.push(b);
    });
  };

  const layout = () => {
    measure();
    bodies.forEach((b) => {
      b.r = R;
      b.el.style.width = `${R * 2}px`;
      b.el.style.height = `${R * 2}px`;
      b.x = clamp(b.x, b.r, Math.max(b.r, W - b.r));
      b.y = clamp(b.y, b.r, Math.max(b.r, H - b.r));
    });
    if (!placed && W > 0 && H > 0) {
      place();
      placed = true;
    }
  };

  const draw = () => {
    for (const b of bodies) {
      b.el.style.transform = `translate3d(${(b.x - b.r).toFixed(1)}px, ${(b.y - b.r).toFixed(1)}px, 0)`;
    }
  };

  const bounce = (b) => {
    if (b.x - b.r < 0) {
      b.x = b.r;
      b.vx = Math.abs(b.vx) * WALL_RESTITUTION;
    } else if (b.x + b.r > W) {
      b.x = W - b.r;
      b.vx = -Math.abs(b.vx) * WALL_RESTITUTION;
    }
    if (b.y - b.r < 0) {
      b.y = b.r;
      b.vy = Math.abs(b.vy) * WALL_RESTITUTION;
    } else if (b.y + b.r > H) {
      b.y = H - b.r;
      b.vy = -Math.abs(b.vy) * WALL_RESTITUTION;
    }
  };

  const step = (dt, t) => {
    for (const b of bodies) {
      if (b.drag) continue;

      b.vx += Math.cos(t * 0.35 + b.phase) * DRIFT_ACCEL * dt;
      b.vy += Math.sin(t * 0.29 + b.phase * 1.7) * DRIFT_ACCEL * dt;

      if (pointer.inside) {
        const dx = b.x - pointer.x;
        const dy = b.y - pointer.y;
        const d = Math.hypot(dx, dy);
        const reach = b.r + FLEE_PX;
        if (d < reach && d > 0.1) {
          const f = ((reach - d) / FLEE_PX) * FLEE_FORCE * dt;
          b.vx += (dx / d) * f;
          b.vy += (dy / d) * f;
        }
      }

      // Fricción suave, pero nunca quietas
      const damp = Math.exp(-dt * 0.5);
      b.vx *= damp;
      b.vy *= damp;
      const sp = Math.hypot(b.vx, b.vy);
      if (sp < MIN_SPEED) {
        const k = 1 + 1.6 * dt;
        b.vx *= k;
        b.vy *= k;
      } else if (sp > MAX_SPEED) {
        b.vx = (b.vx / sp) * MAX_SPEED;
        b.vy = (b.vy / sp) * MAX_SPEED;
      }

      b.x += b.vx * dt;
      b.y += b.vy * dt;
      bounce(b);
    }

    // Colisiones entre pares (masas iguales; las burbujas arrastradas son fijas)
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i];
        const c = bodies[j];
        const aFixed = !!a.drag;
        const cFixed = !!c.drag;
        if (aFixed && cFixed) continue;

        const dx = c.x - a.x;
        const dy = c.y - a.y;
        const d = Math.hypot(dx, dy) || 0.001;
        const min = a.r + c.r;
        if (d >= min) continue;

        const nx = dx / d;
        const ny = dy / d;
        const overlap = min - d;
        const wa = aFixed ? 0 : cFixed ? 1 : 0.5;
        a.x -= nx * overlap * wa;
        a.y -= ny * overlap * wa;
        c.x += nx * overlap * (1 - wa);
        c.y += ny * overlap * (1 - wa);

        const rv = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
        if (rv < 0) {
          const inv = (aFixed ? 0 : 1) + (cFixed ? 0 : 1);
          const impulse = (-(1 + RESTITUTION) * rv) / inv;
          if (!aFixed) {
            a.vx -= impulse * nx;
            a.vy -= impulse * ny;
          }
          if (!cFixed) {
            c.vx += impulse * nx;
            c.vy += impulse * ny;
          }
        }
      }
    }

    for (const b of bodies) if (!b.drag) bounce(b);
  };

  // Selección: muestra el detalle de la tecnología en el texto de arriba
  const select = (b) => {
    selected = b;
    nodes.forEach((n) => n.classList.toggle("is-selected", n === b.el));
    if (caption) caption.textContent = `${b.el.dataset.name}: ${b.el.dataset.detail}`;
  };

  const localPoint = (event) => {
    const rect = field.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  // Arrastre, lanzamiento y clic
  bodies.forEach((b) => {
    const el = b.el;

    el.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      el.setPointerCapture?.(event.pointerId);
      const p = localPoint(event);
      b.drag = {
        id: event.pointerId,
        ox: p.x - b.x,
        oy: p.y - b.y,
        startX: event.clientX,
        startY: event.clientY,
        moved: 0,
        samples: [{ x: p.x, y: p.y, t: performance.now() }]
      };
      b.vx = 0;
      b.vy = 0;
      el.classList.add("is-dragging");
      schedule();
    });

    el.addEventListener("pointermove", (event) => {
      if (!b.drag || b.drag.id !== event.pointerId) return;
      const p = localPoint(event);
      b.x = clamp(p.x - b.drag.ox, b.r, Math.max(b.r, W - b.r));
      b.y = clamp(p.y - b.drag.oy, b.r, Math.max(b.r, H - b.r));
      b.drag.moved += Math.abs(event.clientX - b.drag.startX) + Math.abs(event.clientY - b.drag.startY);
      b.drag.startX = event.clientX;
      b.drag.startY = event.clientY;
      const now = performance.now();
      b.drag.samples.push({ x: b.x, y: b.y, t: now });
      b.drag.samples = b.drag.samples.filter((s) => now - s.t < 100);
      schedule();
    });

    const endDrag = (event) => {
      if (!b.drag || b.drag.id !== event.pointerId) return;
      const { samples, moved } = b.drag;
      if (moved < CLICK_PX) {
        select(b);
      } else if (samples.length > 1) {
        // Lanzamiento con la velocidad de los últimos ~100 ms
        const first = samples[0];
        const last = samples[samples.length - 1];
        const dt = Math.max(0.016, (last.t - first.t) / 1000);
        b.vx = clamp((last.x - first.x) / dt, -MAX_SPEED, MAX_SPEED);
        b.vy = clamp((last.y - first.y) / dt, -MAX_SPEED, MAX_SPEED);
      }
      b.drag = null;
      el.classList.remove("is-dragging");
      schedule();
    };
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);

    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        select(b);
      }
    });
  });

  field.addEventListener("pointermove", (event) => {
    const p = localPoint(event);
    pointer.x = p.x;
    pointer.y = p.y;
    pointer.inside = true;
    schedule();
  });
  field.addEventListener("pointerleave", () => {
    pointer.inside = false;
  });

  // Bucle: solo mientras el campo está en pantalla y la pestaña visible
  let raf = 0;
  let last = performance.now();
  let t = 0;
  let inView = false;

  const frame = (now) => {
    raf = 0;
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    t += dt;
    step(dt, t);
    draw();
    if (inView && !document.hidden) raf = requestAnimationFrame(frame);
  };

  function schedule() {
    if (!raf && inView && !document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }

  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (inView) schedule();
  }).observe(field);

  new ResizeObserver(() => {
    layout();
    draw();
    schedule();
  }).observe(field);

  document.addEventListener("visibilitychange", schedule);

  layout();
  draw();
  schedule();
}
