// Construcciones de entrada con Anime.js 3 (cargado en index.html).
// Cada bloque se arma una sola vez cuando entra en pantalla. No hay animación ligada al scroll.
// Los estados iniciales viven en CSS bajo `.js-anim`, así que sin JS o con movimiento reducido
// todo el contenido se ve tal cual.

const EASE = "easeOutExpo";

// Envuelve cada letra en un span para animarla. Conserva los <em> del título.
function splitChars(el) {
  const chars = [];
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        // Cada palabra va en un bloque sin saltos: así las letras no se parten en móvil
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((token) => {
          if (!token) return;
          if (/^\s+$/.test(token)) {
            frag.appendChild(document.createTextNode(" "));
            return;
          }
          const word = document.createElement("span");
          word.className = "wd";
          [...token].forEach((ch) => {
            const span = document.createElement("span");
            span.className = "ch";
            span.setAttribute("aria-hidden", "true");
            span.textContent = ch;
            word.appendChild(span);
            chars.push(span);
          });
          frag.appendChild(word);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    });
  };
  el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
  walk(el);
  return chars;
}

function buildHero() {
  anime
    .timeline({ easing: EASE })
    .add({ targets: ".hero-top > *", opacity: [0, 1], duration: 700, delay: anime.stagger(80) })
    .add({ targets: ".hero-line > span", translateY: ["110%", "0%"], duration: 1000, delay: anime.stagger(130) }, "-=500")
    .add({ targets: ".pipe-track", scaleX: [0, 1], duration: 900, easing: "easeInOutCubic" }, "-=600")
    .add({ targets: ".pipe-step", opacity: [0, 1], translateY: [16, 0], duration: 650, delay: anime.stagger(130) }, "-=650")
    .add({ targets: ".hero-foot > *", opacity: [0, 1], translateY: [12, 0], duration: 650, delay: anime.stagger(90) }, "-=450");
}

function buildRecorrido(section) {
  const chars = section.querySelectorAll(".ch");
  anime
    .timeline({ easing: EASE })
    .add({ targets: chars, opacity: [0, 1], translateY: [22, 0], duration: 600, delay: anime.stagger(20) })
    .add({ targets: section.querySelector(".trail-rail"), scaleX: [0, 1], duration: 900, easing: "easeInOutCubic" }, "-=350")
    .add({ targets: section.querySelectorAll(".trail-item"), opacity: [0, 1], translateX: [-26, 0], duration: 750, delay: anime.stagger(110) }, "-=650");
}

function buildProyectos(section) {
  const chars = section.querySelectorAll(".ch");
  anime
    .timeline({ easing: EASE })
    .add({ targets: chars, opacity: [0, 1], translateY: [22, 0], duration: 600, delay: anime.stagger(20) })
    .add({
      targets: section.querySelectorAll(".fan-card"),
      opacity: [0, 1],
      translateY: [70, 0],
      scale: [0.9, 1],
      duration: 800,
      delay: anime.stagger(70, { from: "center" })
    }, "-=300")
    .add({
      targets: section.querySelectorAll(".bubble-body"),
      opacity: [0, 1],
      scale: [0.5, 1],
      rotate: [-12, 0],
      duration: 800,
      easing: "easeOutBack",
      delay: anime.stagger(45)
    }, "-=300");
}

function buildCierre(section) {
  const chars = section.querySelectorAll(".close-title .ch");
  anime
    .timeline({ easing: EASE })
    .add({ targets: section.querySelector(".degree"), clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"], duration: 1000, easing: "easeInOutQuart" })
    .add({ targets: section.querySelectorAll(".degree > *"), opacity: [0, 1], translateY: [14, 0], duration: 600, delay: anime.stagger(100) }, "-=600")
    .add({ targets: section.querySelectorAll(".edu > div"), opacity: [0, 1], translateY: [12, 0], duration: 600, delay: anime.stagger(90) }, "-=300")
    .add({ targets: section.querySelectorAll(".kicker, .notes, .direct > *"), opacity: [0, 1], duration: 600, delay: anime.stagger(60) }, "-=400")
    .add({ targets: chars, opacity: [0, 1], translateY: [30, 0], duration: 700, delay: anime.stagger(26) }, "-=500")
    .add({ targets: section.querySelectorAll(".route"), opacity: [0, 1], translateY: [18, 0], duration: 700, delay: anime.stagger(120) }, "-=400");
}

const BUILDERS = {
  recorrido: buildRecorrido,
  proyectos: buildProyectos,
  contacto: buildCierre
};

// Activa las construcciones. Devuelve false si Anime.js no cargó (el contenido queda visible).
export function initBuilds() {
  const root = document.documentElement;
  if (typeof window.anime === "undefined") {
    root.classList.remove("js-anim");
    return false;
  }

  document.querySelectorAll("[data-split]").forEach(splitChars);

  buildHero();

  const sections = [...document.querySelectorAll("[data-build]")];
  const run = (section) => BUILDERS[section.id]?.(section);

  if (!("IntersectionObserver" in window)) {
    sections.forEach(run);
    return true;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        run(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  sections.forEach((section) => observer.observe(section));
  return true;
}
