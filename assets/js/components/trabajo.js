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

// Cuatro acabados de la paleta del sitio, rotando entre cartas
const VARIANTS = ["v-orange", "v-acid", "v-paper", "v-ink"];

function renderCard(project, i, total) {
  return `
    <div class="fan-slot" style="--i: ${i};">
      <button type="button" class="fan-card ${VARIANTS[i % VARIANTS.length]}" data-project-open="${i}" aria-haspopup="dialog" aria-label="${escapeAttr(project.shortName)}: ver proyecto">
        <span class="fan-top">
          <span class="fan-n">0${i + 1}</span>
          <span class="fan-status">${project.statusLabel}</span>
        </span>
        <i class="${project.icon} fan-icon" aria-hidden="true"></i>
        <span class="fan-bottom">
          <span class="fan-name">${project.shortName}</span>
          <span class="fan-line">${project.line}</span>
        </span>
      </button>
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
  const total = projects.length;
  return `
    <section id="proyectos" class="sec" data-build>
      <p class="kicker">02 · Proyectos</p>
      <h2 class="sec-title" data-split>Trabajo <em>en movimiento.</em></h2>

      <div class="fan" style="--mid: ${(total - 1) / 2};">
        ${projects.map((project, i) => renderCard(project, i, total)).join("")}
      </div>
      <p class="fan-hint">Toca una carta para ver el problema, la solución y los enlaces.</p>

      ${renderLive()}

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

// Servicios en vivo: cada uno es una "ventana" de navegador con su dominio y enlace.
function renderLive() {
  const windows = liveServices
    .map((service) => {
      const host = new URL(service.url).host;
      return `
        <a class="live-win" href="${service.url}" target="_blank" rel="noopener noreferrer" data-ping="${service.url}" style="--c: ${service.color};">
          <span class="live-bar" aria-hidden="true">
            <i></i><i></i><i></i>
            <span class="live-url">${host}</span>
          </span>
          <span class="live-body">
            <i class="${service.icon}" aria-hidden="true"></i>
            <strong>${service.name}</strong>
            <small>${service.note}</small>
          </span>
          <span class="live-foot">
            <span class="live-dot" data-state="checking" aria-hidden="true"></span>
            <span class="live-state">Comprobando…</span>
            <span class="live-go">Abrir ↗</span>
          </span>
        </a>
      `;
    })
    .join("");

  return `
    <div class="live">
      <div class="live-head">
        <p class="kicker">En vivo · mi VPS</p>
        <p class="live-hint">Proyectos publicados. Toca una ventana para abrirla.</p>
      </div>
      <div class="live-grid">${windows}</div>
    </div>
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
