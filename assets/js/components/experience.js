import { experienceEntries, siteMeta } from "../data/portfolioData.js";

// Recorrido: una línea de tiempo corta. Cada hito muestra fecha, rol, lugar y
// una sola frase; los logros quedan plegados para no saturar la vista.
function renderItem(entry) {
  const tags = entry.tags
    .slice(0, 3)
    .map((tag) => `<span class="rec-chip">${tag}</span>`)
    .join("");

  const live = entry.liveUrl
    ? `<a class="rec-chip rec-live" href="${entry.liveUrl}" target="_blank" rel="noopener noreferrer"><span class="live-blink" aria-hidden="true"></span>ccepcoin.tech ↗</a>`
    : "";

  const logros = entry.tasks.length
    ? `<details class="rec-more">
         <summary>Ver logros <span aria-hidden="true">+</span></summary>
         <ul>${entry.tasks.map((task) => `<li>${task}</li>`).join("")}</ul>
       </details>`
    : "";

  return `
    <li id="${entry.id}" class="rec-item reveal${entry.hito ? " is-hito" : ""}" style="--accent: ${entry.color};">
      <span class="rec-node" aria-hidden="true"><i class="${entry.icon}"></i></span>
      <article class="rec-card">
        <p class="rec-period">${entry.period}</p>
        <h3 class="rec-role">${entry.role}</h3>
        <p class="rec-company">${entry.company} <span>· ${entry.location}</span></p>
        <p class="rec-summary">${entry.summary}</p>
        <div class="rec-foot">${tags}${live}</div>
        ${logros}
      </article>
    </li>
  `;
}

export function createExperienceSection() {
  return `
    <section id="experience" class="section rec-section">
      <div class="section-shell">
        <header class="rec-head reveal">
          <span class="eyebrow">Recorrido</span>
          <h2 class="section-title">Del código a <em>producción.</em></h2>
        </header>

        <ol class="rec-list reveal">
          ${experienceEntries.map(renderItem).join("")}
        </ol>

        <a class="underlink rec-cv" href="${siteMeta.cvUrl}" target="_blank" rel="noopener noreferrer">Ver el CV completo en PDF ↗</a>
      </div>
    </section>
  `;
}
