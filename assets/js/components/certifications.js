import { certificationsList } from "../data/portfolioData.js";

// La certificación marcada como "featured" (la licenciatura) es el destacado;
// el resto va en una lista compacta, sin descripciones ni filtros.
const featured = certificationsList.find((cert) => cert.featured);
const others = certificationsList.filter((cert) => !cert.featured);

function renderRow(cert) {
  return `
    <li class="cert-row reveal">
      <span class="cert-row-date">${cert.date}</span>
      <span class="cert-row-title">${cert.title}</span>
      <span class="cert-row-issuer">${cert.issuerShort}</span>
    </li>
  `;
}

export function createCertificationsSection() {
  return `
    <section id="certifications" class="section cert-section">
      <div class="section-shell">
        <header class="section-header reveal">
          <span class="eyebrow">Credenciales</span>
          <h2 class="section-title">Lo que respalda <em>el recorrido.</em></h2>
        </header>

        ${
          featured
            ? `<article class="cert-feature reveal">
                 <span class="cert-feature-icon" aria-hidden="true"><i class="${featured.icon}"></i></span>
                 <div>
                   <p class="cert-feature-kicker">Titulación · ${featured.date}</p>
                   <h3 class="cert-feature-title">${featured.title}</h3>
                   <p class="cert-feature-meta">${featured.issuer}</p>
                   <p class="cert-feature-desc">${featured.description}</p>
                 </div>
               </article>`
            : ""
        }

        <ul class="cert-list">
          ${others.map(renderRow).join("")}
        </ul>
      </div>
    </section>
  `;
}
