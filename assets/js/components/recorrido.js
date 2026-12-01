import { experienceEntries, siteMeta } from "../data/portfolioData.js";
import { renderSolution } from "./solucion.js";

// Cada hito es una fila: fecha, rol, lugar y una frase. Al abrirlo se ve cómo lo resolviste.
function renderItem(entry) {
  const tags = entry.tags
    .slice(0, 4)
    .map((tag) => `<span class="tag">${tag}</span>`)
    .join("");

  // Solo el hito de la licenciatura tiene proyecto demostrable (se pide demo)
  const demoTitle = entry.hito ? "Aymara-Voz" : undefined;

  return `
    <li class="trail-item${entry.hito ? " is-hito" : ""}">
      <details>
        <summary>
          <span class="trail-period">${entry.period}</span>
          <span class="trail-main">
            <span class="trail-role">${entry.role}</span>
            <span class="trail-org">${entry.company} · ${entry.location}</span>
          </span>
          <span class="trail-sum">${entry.summary}</span>
          <span class="trail-plus" aria-hidden="true">+</span>
        </summary>
        <div class="trail-body">
          <div class="tags">${tags}</div>
          ${renderSolution(entry, demoTitle)}
        </div>
      </details>
    </li>
  `;
}

export function createRecorrido() {
  return `
    <section id="recorrido" class="sec" data-build>
      <p class="kicker">01 · Recorrido</p>
      <h2 class="sec-title" data-split>Del código a <em>producción.</em></h2>
      <p class="trail-hint">Toca cada hito para ver el problema, cómo lo resolví y el resultado.</p>
      <div class="trail">
        <span class="trail-rail" aria-hidden="true"></span>
        <ol class="trail-list">
          ${experienceEntries.map(renderItem).join("")}
        </ol>
      </div>
      <a class="link-cv" href="${siteMeta.cvUrl}" target="_blank" rel="noopener noreferrer">Ver el CV completo en PDF ↗</a>
    </section>
  `;
}
