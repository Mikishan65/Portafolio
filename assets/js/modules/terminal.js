// Recorrido como terminal: cada experiencia se "escribe" como código.
// Se elige con las pestañas; el detalle de cómo lo resolviste queda plegado.
import { experienceEntries } from "../data/portfolioData.js";

const VAR = {
  "exp-udi": "licenciatura",
  "exp-ccepcoin": "ccepcoin",
  "exp-sofia": "sofia",
  "exp-datec": "datec",
  "exp-hospital": "hospital"
};

const TAB = {
  "exp-udi": "Licenciatura",
  "exp-ccepcoin": "CCEP Coin",
  "exp-sofia": "Sofía",
  "exp-datec": "DATEC QA",
  "exp-hospital": "Hospital"
};

const yearOf = (period) => (period.match(/\d{4}/) || ["—"])[0];

// Código que se escribe para cada experiencia
function codeFor(entry) {
  const lines = [
    `const ${VAR[entry.id] ?? "experiencia"} = {`,
    `  rol: "${entry.role}",`,
    `  lugar: "${entry.company}",`,
    `  periodo: "${entry.period}",`,
    `  stack: [${entry.tags.slice(0, 4).map((tag) => `"${tag}"`).join(", ")}],`
  ];
  if (entry.solution?.result) lines.push(`  resultado: "${entry.solution.result}",`);
  lines.push("};");
  return lines.join("\n");
}

export function renderTerminal() {
  const tabs = experienceEntries
    .map(
      (entry, i) => `
        <button type="button" class="term-tab" data-term="${i}" aria-pressed="false">
          <span class="term-year">${yearOf(entry.period)}</span>
          <span class="term-name">${TAB[entry.id] ?? entry.company}</span>
        </button>`
    )
    .join("");

  return `
    <div class="term" data-term-root>
      <div class="term-tabs" role="group" aria-label="Experiencias">${tabs}</div>
      <div class="term-win">
        <div class="term-bar" aria-hidden="true"><i></i><i></i><i></i><span>experiencia.js</span></div>
        <pre class="term-code" data-term-code></pre>
        <div class="term-steps" data-term-steps hidden></div>
        <button type="button" class="term-more" data-term-more aria-expanded="false">Cómo lo resolví +</button>
      </div>
    </div>
  `;
}

export function initTerminal(root = document) {
  const wrap = root.querySelector("[data-term-root]");
  if (!wrap) return;

  const code = wrap.querySelector("[data-term-code]");
  const stepsEl = wrap.querySelector("[data-term-steps]");
  const more = wrap.querySelector("[data-term-more]");
  const tabs = [...wrap.querySelectorAll("[data-term]")];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let open = false;
  let token = null;

  // Escribe el texto de a pocos caracteres; si se cambia de pestaña, la escritura anterior se cancela
  const typeCode = (text) => {
    const mine = {};
    token = mine;
    if (reduce) {
      code.textContent = text;
      return;
    }
    code.textContent = "";
    let i = 0;
    const tick = () => {
      if (token !== mine) return;
      i = Math.min(text.length, i + 3);
      code.textContent = text.slice(0, i);
      if (i < text.length) setTimeout(tick, 16);
    };
    tick();
  };

  const renderSteps = (entry) => {
    stepsEl.textContent = "";
    const list = document.createElement("ol");
    (entry.solution?.steps ?? []).forEach((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      list.appendChild(li);
    });
    stepsEl.appendChild(list);
    stepsEl.hidden = !open;
  };

  const show = (i) => {
    const entry = experienceEntries[i];
    tabs.forEach((tab, k) => {
      tab.classList.toggle("is-active", k === i);
      tab.setAttribute("aria-pressed", String(k === i));
    });
    typeCode(codeFor(entry));
    renderSteps(entry);
  };

  tabs.forEach((tab, i) =>
    tab.addEventListener("click", () => {
      started = true; // la elección del visitante no la sobrescribe la escritura automática
      show(i);
    })
  );

  more.addEventListener("click", () => {
    open = !open;
    stepsEl.hidden = !open;
    more.textContent = open ? "Ocultar detalle −" : "Cómo lo resolví +";
    more.setAttribute("aria-expanded", String(open));
  });

  // Se escribe la primera experiencia cuando la sección entra en pantalla
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    show(0);
  };

  if (reduce || !("IntersectionObserver" in window)) {
    start();
  } else {
    new IntersectionObserver(
      ([entry], observer) => {
        if (!entry.isIntersecting) return;
        start();
        observer.disconnect();
      },
      { threshold: 0.3 }
    ).observe(wrap);
  }
}
