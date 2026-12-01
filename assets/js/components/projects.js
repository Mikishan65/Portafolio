import { projects } from '../data/portfolioData.js';

const names = ['CCEP<br>COIN.', 'FLUJO<br>VITAL.', 'BUEN<br>MATCH.', 'BY<br>DOSIER.', 'DATOS<br>CON ORDEN.', 'STOCK<br>EN FOCO.'];
const categories = ['devops', 'web', 'mobile', 'web', 'data', 'data'];
// Ilustraciones sin texto: solo formas, para que el protagonista sea el trabajo.
const arts = [
  '<div class="orbit-system"><span class="orbit-path path-a"></span><span class="orbit-path path-b"></span><span class="orbit-path path-c"></span><b>↗</b></div>',
  '<div class="paper-system"><span><i>DOCUMENTO</i><b>↗</b></span><span><i>REVISIÓN</i><b>✓</b></span><span><i>ARCHIVO</i><b>↳</b></span></div>',
  '<div class="match-system"><span class="match-eye eye-left"></span><span class="match-eye eye-right"></span><b>♡</b></div>',
  '<div class="plate-system"><div><span>by</span><strong>Dosier</strong></div></div>',
  '<div class="query-system"><span>{</span><b>*</b><span>}</span></div>',
  '<div class="bars-system"><i></i><i></i><i></i><i></i><i></i></div>'
];

export function createProjectsSection() {
  return `<section id="projects" class="motion-projects">
    <div class="work-heading">
      <span class="eyebrow">Proyectos</span>
      <h2>Trabajo<br><em>en movimiento.</em></h2>
    </div>
    <div class="filter-toolbar" role="group" aria-label="Filtrar proyectos">${[['all', 'Todo'], ['devops', 'DevOps'], ['web', 'Web'], ['mobile', 'Móvil'], ['data', 'Datos']].map(([id, label]) => `<button type="button" class="filter-btn ${id === 'all' ? 'is-active' : ''}" data-project-filter="${id}" aria-pressed="${id === 'all'}">${label}</button>`).join('')}<span id="project-results" aria-live="polite">6 proyectos</span></div>
    <div class="project-deck">${projects.map((p, i) => `<div class="project-marker" data-marker="${i}"></div><article class="project-card project-panel project-${i}" data-category="${categories[i]}" style="--panel-order:${i}"><div class="project-panel-top"><span>${p.statusLabel}</span><span aria-hidden="true">↗</span></div><div class="project-panel-layout"><div class="project-panel-copy"><h3>${names[i]}</h3><p>${p.description}</p><button type="button" class="project-details-button magnetic" data-project-open="${i}">Explorar proyecto <span>↗</span></button></div><div class="project-artwork" aria-hidden="true">${arts[i]}</div></div><div class="project-panel-bottom"><span>${p.title}</span></div></article>`).join('')}</div>
  </section><dialog id="project-dialog" aria-labelledby="project-dialog-title"><button type="button" class="dialog-close">Cerrar ×</button><div id="project-dialog-content"></div></dialog>`;
}

export function projectDetail(index) {
  const p = projects[index];
  return `<span class="eyebrow">${p.statusLabel}</span><h2 id="project-dialog-title">${p.title}</h2><p>${p.description}</p><div class="detail-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="underlink">Visitar proyecto ↗</a>` : '<p>Este proyecto no tiene una demo pública enlazada.</p><a class="underlink" href="#contact" data-close-dialog>Conversemos sobre el proyecto ↗</a>'}`;
}
