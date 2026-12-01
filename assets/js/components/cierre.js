import { academicHighlights, certificationsList, educationEntries, siteMeta } from "../data/portfolioData.js";

// Credenciales, formación y contacto en una sola sección.
export function createCierre() {
  const featured = certificationsList.find((cert) => cert.featured);
  const others = certificationsList.filter((cert) => !cert.featured);
  const group = (hidden) => `
    <div class="ticker-group"${hidden ? ' aria-hidden="true"' : ""}>
      ${others.map((cert) => `<span>${cert.title}</span>`).join("")}
    </div>`;

  return `
    <section id="contacto" class="sec" data-build>
      <p class="kicker">03 · Credenciales y contacto</p>

      <article class="degree">
        <p class="degree-kicker">Titulación · ${featured.date}</p>
        <h3 class="degree-title">${featured.title}</h3>
        <p class="degree-meta">Defensa aprobada · 89/100 · Distinguido</p>
      </article>

      <div class="edu">
        ${educationEntries
          .map(
            (entry) => `
          <div>
            <span class="edu-period">${entry.period}</span>
            <strong>${entry.subtitle}</strong>
            <small>${entry.title}</small>
          </div>`
          )
          .join("")}
      </div>

      <div class="ticker" aria-label="Otras certificaciones">
        <div class="ticker-track">${group(false)}${group(true)}</div>
      </div>

      <details class="notes">
        <summary>Notas destacadas +</summary>
        <ul>
          ${academicHighlights.map((item) => `<li><strong>${item.score}</strong><span>${item.subject}</span></li>`).join("")}
        </ul>
      </details>

      <h2 class="close-title" data-split>Hagamos <em>que pase.</em></h2>

      <div class="routes">
        <a class="route" href="mailto:${siteMeta.email}?subject=Oportunidad%20laboral%20para%20Miguel%20Angel">
          <span><small>Empresas y equipos</small>Súmame a tu equipo</span>
          <span aria-hidden="true">→</span>
        </a>
        <a class="route" href="${siteMeta.whatsappUrl}" target="_blank" rel="noopener noreferrer">
          <span><small>Proyectos y clientes</small>Tengo un proyecto</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>

      <div class="direct">
        <a href="mailto:${siteMeta.email}">${siteMeta.email}</a>
        <button class="copy" id="copy-email" type="button" aria-label="Copiar correo">
          <span id="copy-text">Copiar correo</span>
        </button>
        <a href="tel:${siteMeta.phone}">${siteMeta.phoneDisplay}</a>
        <span>${siteMeta.locationShort}</span>
      </div>
    </section>
  `;
}
