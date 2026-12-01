import { siteMeta } from "../data/portfolioData.js";

export function createFooter() {
  return `
    <footer class="foot">
      <span>© <span data-current-year></span> ${siteMeta.professionalName}</span>
      <nav aria-label="Enlaces">
        <a href="${siteMeta.cvUrl}" target="_blank" rel="noopener noreferrer">CV PDF</a>
        <a href="${siteMeta.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="${siteMeta.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="${siteMeta.whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </nav>
    </footer>
  `;
}
