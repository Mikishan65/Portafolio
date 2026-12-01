import { siteMeta } from "../data/portfolioData.js";

export function createTopbar() {
  return `
    <header class="topbar">
      <a class="brand" href="#inicio" aria-label="Inicio de ${siteMeta.professionalName}">
        <span class="brand-mark" aria-hidden="true">M/AC</span>
        <span>${siteMeta.shortName}</span>
      </a>
      <nav class="topnav" aria-label="Secciones">
        <a href="#recorrido">Recorrido</a>
        <a href="#proyectos">Proyectos</a>
        <a href="#contacto">Contacto</a>
      </nav>
      <div class="topbar-actions">
        <a class="pill pill-sm" href="${siteMeta.cvUrl}" target="_blank" rel="noopener noreferrer">CV ↗</a>
        <a class="pill pill-sm pill-ink" href="${siteMeta.whatsappUrl}" target="_blank" rel="noopener noreferrer">Hablemos</a>
      </div>
    </header>
  `;
}
