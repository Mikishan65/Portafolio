import { siteMeta, technologies } from '../data/portfolioData.js';

export function createManifesto() {
  return `<section class="manifesto" aria-labelledby="manifesto-title"><h2 id="manifesto-title"><span class="manifesto-line">PIENSO<span class="manifesto-symbol">↘</span></span><span class="manifesto-line outline-type">CONSTRUYO.</span><span class="manifesto-line">LO HAGO <em>REAL.</em></span></h2><div class="manifesto-bottom"><p>Desarrollo, calidad e infraestructura.</p><a href="#experience" class="underlink">Mira el recorrido ↗</a></div></section>`;
}

export function createPlayground() {
  return `<section class="playground-section" id="technologies"><div class="playground-heading"><div><span class="eyebrow">Stack</span><h2>Fuera de<br>la <em>caja.</em></h2></div><div><p>Muévelo, mézclalo, descúbrelo.</p><button id="shuffle-stack" type="button" class="underlink">Reordenar las piezas ↻</button></div></div><div class="playground" aria-label="Tecnologías interactivas: selecciona una pieza para ver su uso; también puedes arrastrarla"><div class="playground-cross" aria-hidden="true">+</div>${technologies.map((t, i) => `<button class="stack-piece piece-${i % 4}" type="button" data-piece="${i}" style="--piece-index:${i}"><i class="${t.icon}" aria-hidden="true"></i><span>${t.name}</span><span class="piece-arrow" aria-hidden="true">↗</span></button>`).join('')}<span class="playground-instruction">Arrastra las piezas</span></div><p id="stack-description" class="stack-description" aria-live="polite">Selecciona una tecnología para conocer cómo la utilizo.</p></section>`;
}

export function createMotionAbout() {
  return `<section id="about" class="motion-about"><div class="about-photo-wrap"><div class="about-photo"><img src="${siteMeta.avatar}" alt="Miguel Angel Chavarria Coronado" width="640" height="640" loading="lazy"></div><span class="photo-orbit" aria-hidden="true">✳</span></div><div class="about-story"><span class="eyebrow">Sobre mí</span><h2>Ser curioso<br>es mi <em>forma<br>de trabajar.</em></h2><p class="about-lead">Me interesa lo que pasa entre una buena idea y una solución que alguien puede usar.</p><p>${siteMeta.bioShort}</p><a class="underlink" href="${siteMeta.cvUrl}" target="_blank" rel="noopener noreferrer">Mi recorrido en PDF ↗</a></div></section>`;
}
