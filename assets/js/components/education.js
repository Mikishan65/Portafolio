import { academicHighlights, educationEntries } from "../data/portfolioData.js";

export function createEducationSection() {
  return `
    <section id="education" class="section edu-section">
      <div class="section-shell">
        <header class="section-header reveal">
          <span class="eyebrow">Formación</span>
          <h2 class="section-title">Formación <em>académica.</em></h2>
        </header>

        <ul class="edu-list">
          ${educationEntries
            .map(
              (entry) => `
            <li class="edu-row reveal">
              <span class="edu-row-period">${entry.period}</span>
              <div>
                <h3 class="edu-row-title">${entry.subtitle}</h3>
                <p class="edu-row-sub">${entry.title}</p>
              </div>
              <span class="edu-row-badge">${entry.statusBadge}</span>
            </li>`
            )
            .join("")}
        </ul>

        <details class="notes-more reveal">
          <summary>Notas destacadas <span aria-hidden="true">+</span></summary>
          <ul class="notes-list">
            ${academicHighlights
              .map((item) => `<li><strong>${item.score}</strong><span>${item.subject}</span></li>`)
              .join("")}
          </ul>
        </details>
      </div>
    </section>
  `;
}
