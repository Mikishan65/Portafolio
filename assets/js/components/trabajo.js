import { liveServices, projects, technologies } from "../data/portfolioData.js";
import { renderSolution } from "./solucion.js";

const PAPER = "#e9e7df";

// Colores muy oscuros (p. ej. el azul de Python) no se leen sobre la tinta: se usa papel.
function readableColor(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luminance < 0.4 ? PAPER : hex;
}

const escapeAttr = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Acabados de la paleta: naranja, ácido, papel y oliva (combinan entre sí)
const VARIANTS = ["v-orange", "v-acid", "v-paper", "v-olive"];

// Anillo de cartas: cada carta ocupa una posición del círculo (ver modules/ring.js)
function renderRingCard(project, i) {
  return `
    <div class="ring-item" style="--i: ${i};">
      <button type="button" class="ring-card ${VARIANTS[i % VARIANTS.length]}" data-project-open="${i}" aria-haspopup="dialog" aria-label="${escapeAttr(project.shortName)}: ver proyecto">
        <span class="ring-top">
          <span class="ring-n">0${i + 1}</span>
          <span class="ring-status">${project.statusLabel}</span>
        </span>
        <i class="${project.icon} ring-icon" aria-hidden="true"></i>
        <span class="ring-name">${project.shortName}</span>
        <span class="ring-line">${project.line}</span>
      </button>
    </div>
  `;
}

function renderRing(list) {
  return `
    <div class="ring" data-ring>
      <div class="ring-stage" data-ring-stage>
        <div class="ring-track" data-ring-track>
          ${list.map(renderRingCard).join("")}
        </div>
      </div>
      <div class="ring-controls">
        <button type="button" class="ring-btn" data-ring-prev aria-label="Proyecto anterior">←</button>
        <span class="ring-count" data-ring-count aria-live="polite">01 / ${String(list.length).padStart(2, "0")}</span>
        <button type="button" class="ring-btn" data-ring-next aria-label="Proyecto siguiente">→</button>
      </div>
    </div>
  `;
}

// Servicios en vivo: ventanas de navegador en dos filas que se desplazan en sentidos opuestos.
// Las copias (aria-hidden) hacen el bucle continuo; solo las originales se comprueban y se enfocan.
function renderLiveWindow(service, clone) {
  const host = new URL(service.url).host;
  const attrs = clone ? ' aria-hidden="true" tabindex="-1"' : ` data-ping="${service.url}"`;
  return `
    <a class="live-win" href="${service.url}" target="_blank" rel="noopener noreferrer" style="--c: ${service.color};"${attrs}>
      <span class="live-bar" aria-hidden="true"><i></i><i></i><i></i><span class="live-url">${host}</span></span>
      <span class="live-body"><i class="${service.icon}" aria-hidden="true"></i><strong>${service.name}</strong></span>
      <span class="live-foot">
        <span class="live-dot" data-state="checking" aria-hidden="true"></span>
        <span class="live-state">…</span>
      </span>
    </a>
  `;
}

function renderLive(services) {
  const half = Math.ceil(services.length / 2);
  const rows = [services.slice(0, half), services.slice(half)];
  const row = (list, direction) => `
    <div class="live-row ${direction}">
      <div class="live-track">
        ${list.map((s) => renderLiveWindow(s, false)).join("")}
        ${list.map((s) => renderLiveWindow(s, true)).join("")}
      </div>
    </div>
  `;
  return `
    <div class="live">
      <p class="kicker">En vivo · mi VPS</p>
      <div class="live-marquee">
        ${row(rows[0], "to-left")}
        ${row(rows[1], "to-right")}
      </div>
    </div>
  `;
}

function renderBubble(tech) {
  const label = tech.short ?? tech.name;
  return `
    <button type="button" class="bubble" data-name="${escapeAttr(tech.name)}" data-detail="${escapeAttr(tech.detail)}" style="--c: ${readableColor(tech.color)};" aria-label="${escapeAttr(tech.name)}">
      <span class="bubble-body">
        <i class="${tech.icon}" aria-hidden="true"></i>
        <span class="bubble-label">${label}</span>
      </span>
    </button>
  `;
}

export function createTrabajo() {
  return `
    <section id="proyectos" class="sec" data-build>
      <p class="kicker">02 · Proyectos</p>
      <h2 class="sec-title" data-split>Trabajo <em>en movimiento.</em></h2>

      ${renderRing(projects)}
      ${renderLive(liveServices)}

      <div class="stack">
        <div class="stack-head">
          <p class="kicker">Stack</p>
          <p class="bubble-detail" aria-live="polite">Arrástralas o toca una para ver cómo la uso.</p>
        </div>
        <div class="bubbles" data-bubbles>
          ${technologies.map(renderBubble).join("")}
        </div>
      </div>
    </section>
  `;
}

export function projectDetail(index) {
  const p = projects[index];
  return `
    <p class="kicker">${p.statusLabel}</p>
    <h2 id="project-dialog-title">${p.title}</h2>
    <p class="dialog-desc">${p.description}</p>
    ${renderSolution(p, p.title)}
    <div class="tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
  `;
}
