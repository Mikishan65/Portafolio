import { siteMeta } from "../data/portfolioData.js";

const esc = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Bloque "problema → cómo lo resolví → resultado" con enlaces públicos.
// Sin enlace público, ofrece pedir la demo por WhatsApp (los repositorios son privados).
// `demoTitle` indica el nombre del proyecto para el mensaje; si no se pasa, no se muestra el botón.
export function renderSolution(item, demoTitle) {
  // Experiencias: datos en `item.solution`. Proyectos: datos en el mismo objeto.
  const sol = item.solution ?? item;
  if (!sol.problem || !sol.steps) return "";

  const steps = sol.steps.map((step) => `<li>${esc(step)}</li>`).join("");
  const result = sol.result ? `<p class="sol-result">Resultado: ${esc(sol.result)}</p>` : "";

  const links = (sol.links ?? [])
    .map((link) => `<a class="pill pill-sm" href="${link.url}" target="_blank" rel="noopener noreferrer">${esc(link.label)} ↗</a>`)
    .join("");

  let actions = links;
  if (!links && demoTitle) {
    const phone = siteMeta.phone.replace("+", "");
    const text = encodeURIComponent(`Hola Miguel, quiero ver la demo de ${demoTitle}.`);
    actions = `<a class="pill pill-sm" href="https://wa.me/${phone}?text=${text}" target="_blank" rel="noopener noreferrer">Pedir demo por WhatsApp ↗</a>`;
  }

  return `
    <div class="sol">
      <p class="sol-problem"><span class="sol-label">Problema</span> ${esc(sol.problem)}</p>
      <div>
        <span class="sol-label">Cómo lo resolví</span>
        <ul class="sol-steps">${steps}</ul>
      </div>
      ${result}
      ${actions ? `<div class="sol-actions">${actions}</div>` : ""}
    </div>
  `;
}
