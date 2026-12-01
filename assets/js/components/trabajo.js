import { projects, technologies } from "../data/portfolioData.js";

// Títulos y frases cortas para la lista; la descripción completa va en el diálogo.
const copy = [
  { name: "CCEP Coin", line: "VPS, Dokploy y SSL. Producción real en ccepcoin.tech" },
  { name: "Flujo Vital", line: "Flujo documental MVC para el sector salud" },
  { name: "Buen Match", line: "App móvil con perfiles, chat y geolocalización" },
  { name: "By Dosier", line: "Reservas, pedidos e inventario en tiempo real" },
  { name: "Datos con orden", line: "PostgreSQL, MySQL y BI con procedimientos y vistas" },
  { name: "Stock en foco", line: "Inventario y reportes en C# con SQL Server" }
];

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

      <ul class="works">
        ${projects
          .map(
            (project, i) => `
          <li class="work">
            <button type="button" data-project-open="${i}" aria-haspopup="dialog">
              <span class="work-n">0${i + 1}</span>
              <span class="work-name">${copy[i].name}</span>
              <span class="work-line">${copy[i].line}</span>
              <span class="work-arrow" aria-hidden="true">↗</span>
            </button>
          </li>`
          )
          .join("")}
      </ul>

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
  const action = p.liveUrl
    ? `<a class="pill pill-ink" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer">Visitar proyecto ↗</a>`
    : `<a class="pill" href="#contacto" data-close>Conversemos sobre el proyecto ↗</a>`;
  return `
    <p class="kicker">${p.statusLabel}</p>
    <h2 id="project-dialog-title">${p.title}</h2>
    <p>${p.description}</p>
    <div class="tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
    ${action}
  `;
}
