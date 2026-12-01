import { renderApp } from "./app.js";
import { initBuilds } from "./modules/builds.js";
import { initBubbles } from "./modules/bubbles.js";
import { initRing } from "./modules/ring.js";
import { initTerminal } from "./modules/terminal.js";
import { projectDetail } from "./components/trabajo.js";
import { siteMeta } from "./data/portfolioData.js";

renderApp(document.getElementById("app"));

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduceMotion) {
  document.documentElement.classList.remove("js-anim");
} else {
  initBuilds();
}

initClock();
initMold();
initBubbles(document);
initRing(document);
initTerminal(document);
initCopyEmail();
initProjectDialog();
initLiveStatus();
setCurrentYear();

function setCurrentYear() {
  document.querySelectorAll("[data-current-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });
}

// Hora local de Santa Cruz (America/La_Paz, UTC-4)
function initClock() {
  const nodes = document.querySelectorAll("[data-live-clock]");
  if (!nodes.length) return;

  let formatter;
  try {
    formatter = new Intl.DateTimeFormat("es-BO", {
      timeZone: "America/La_Paz",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
  } catch {
    formatter = null;
  }

  const tick = () => {
    const now = new Date();
    const text = formatter ? formatter.format(now) : now.toTimeString().split(" ")[0];
    nodes.forEach((node) => (node.textContent = text));
  };
  tick();
  setInterval(tick, 1000);
}

// Cubo 3D: se carga al final para no retrasar el primer render.
// Si Three.js no carga o WebGL no está disponible, el bloque se quita sin romper la página.
function initMold() {
  const container = document.querySelector("[data-mold]");
  if (!container) return;

  import("./modules/mold3d.js")
    .then((mod) => mod.initMold(container))
    .catch(() => container.remove());
}

// Estado de cada servicio en vivo: si el servidor responde a una petición desde el navegador.
// Es una comprobación básica: no lee datos del servidor ni garantiza que la app funcione por dentro.
function initLiveStatus() {
  document.querySelectorAll("[data-ping]").forEach((win) => {
    const dot = win.querySelector(".live-dot");
    const label = win.querySelector(".live-state");
    const set = (state, text) => {
      if (dot) dot.dataset.state = state;
      if (label) label.textContent = text;
    };

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    fetch(win.dataset.ping, { mode: "no-cors", cache: "no-store", signal: controller.signal })
      .then(() => set("online", "Responde"))
      .catch(() => set("offline", "Sin respuesta"))
      .finally(() => clearTimeout(timer));
  });
}

function initCopyEmail() {
  const button = document.getElementById("copy-email");
  const label = document.getElementById("copy-text");
  if (!button || !label) return;

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(siteMeta.email);
      label.textContent = "¡Copiado!";
    } catch {
      label.textContent = "Selecciona el correo";
    }
    setTimeout(() => (label.textContent = "Copiar correo"), 2200);
  });
}

function initProjectDialog() {
  const dialog = document.getElementById("project-dialog");
  const content = document.getElementById("project-dialog-content");
  if (!dialog || !content) return;

  document.querySelectorAll("[data-project-open]").forEach((button) => {
    button.addEventListener("click", () => {
      content.innerHTML = projectDetail(Number(button.dataset.projectOpen));
      dialog.showModal();
    });
  });

  // Cerrar: botón ×, enlace dentro del diálogo, o clic en el fondo (el target es el propio <dialog>)
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest(".dialog-close, [data-close]")) {
      dialog.close();
    }
  });
}
