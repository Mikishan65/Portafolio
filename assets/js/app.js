import { createCierre } from "./components/cierre.js";
import { createFooter } from "./components/footer.js";
import { createHero } from "./components/hero.js";
import { createRecorrido } from "./components/recorrido.js";
import { createTopbar } from "./components/topbar.js";
import { createTrabajo } from "./components/trabajo.js";

// Cuatro bloques: hero, recorrido, proyectos + stack, credenciales + contacto.
export function renderApp(rootElement) {
  if (!rootElement) return;

  rootElement.innerHTML = `
    ${createTopbar()}
    <main id="main">
      ${createHero()}
      ${createRecorrido()}
      ${createTrabajo()}
      ${createCierre()}
    </main>
    ${createFooter()}

    <dialog id="project-dialog" class="dialog" aria-labelledby="project-dialog-title">
      <div class="dialog-inner">
        <button type="button" class="dialog-close" aria-label="Cerrar">×</button>
        <div id="project-dialog-content"></div>
      </div>
    </dialog>
  `;
}
