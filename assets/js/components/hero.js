import { siteMeta } from "../data/portfolioData.js";

// El hero es la firma: el título y el recorrido de una entrega (construir → verificar → desplegar).
const steps = [
  ["01", "Construir", "Full Stack · PHP · React Native · C#"],
  ["02", "Verificar", "QA con Jira y Zephyr · 0 regresiones"],
  ["03", "Desplegar", "VPS Linux · Dokploy · Docker"]
];

export function createHero() {
  return `
    <header id="inicio" class="hero">
      <div class="mold" data-mold role="button" tabindex="0" aria-label="Cubo 3D interactivo: arrastra para girarlo, toca o pulsa Enter para romperlo y volver a armarlo">
        <p class="mold-hud" aria-hidden="true">Arrastra · toca para romper</p>
      </div>

      <div class="hero-top">
        <span>${siteMeta.professionalName}</span>
        <span>${siteMeta.locationShort} · <span data-live-clock></span></span>
      </div>

      <h1 class="hero-title" aria-label="Romper el molde.">
        <span class="hero-line" aria-hidden="true"><span>Romper</span></span>
        <span class="hero-line" aria-hidden="true"><span>el <em>molde.</em></span></span>
      </h1>

      <div class="pipe" role="group" aria-label="Recorrido de una entrega">
        <span class="pipe-track" aria-hidden="true"></span>
        <ol class="pipe-steps">
          ${steps
            .map(
              ([n, label, text]) => `
            <li class="pipe-step">
              <span class="pipe-n">${n}</span>
              <strong>${label}</strong>
              <small>${text}</small>
            </li>`
            )
            .join("")}
          <li class="pipe-step">
            <a class="pipe-live" href="https://ccepcoin.tech/" target="_blank" rel="noopener noreferrer">
              <span class="pipe-dot" aria-hidden="true"></span>En producción · ccepcoin.tech ↗
            </a>
          </li>
        </ol>
      </div>

      <div class="hero-foot">
        <p>Las ideas no nacieron para quedarse en papel. <span>Las convierto en software que funciona.</span></p>
        <div class="hero-cta">
          <a class="pill pill-ink" href="#contacto">Súmame a tu equipo ↗</a>
          <a class="pill" href="#contacto">Tengo un proyecto</a>
        </div>
      </div>
    </header>
  `;
}
