import { siteMeta } from "../data/portfolioData.js";
import { renderTerminal } from "../modules/terminal.js";

// Recorrido: una terminal donde cada experiencia se escribe como código.
export function createRecorrido() {
  return `
    <section id="recorrido" class="sec" data-build>
      <p class="kicker">01 · Recorrido</p>
      <h2 class="sec-title" data-split>Del código a <em>producción.</em></h2>
      ${renderTerminal()}
      <a class="link-cv" href="${siteMeta.cvUrl}" target="_blank" rel="noopener noreferrer">Ver el CV completo en PDF ↗</a>
    </section>
  `;
}
