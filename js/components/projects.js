import { engineeringProjects } from '../data/projects.js';

export function initProjects() {
  const list = document.getElementById('projects-list');
  if (!list) return;

  list.innerHTML = engineeringProjects
    .map(
      (proj) => `
      <a class="project-row reveal" href="${proj.url}" target="_blank" rel="noopener noreferrer">
        <span class="project-index">${proj.index}</span>
        <div>
          <h3 class="project-row-title">${proj.title}</h3>
          <p class="project-row-summary">${proj.summary}</p>
        </div>
        <span class="project-row-stack">${proj.stack}</span>
        <span class="project-row-arrow" aria-label="${proj.label || 'Open link'}">
          <i class="${proj.label === 'Play Store' ? 'fa-brands fa-google-play' : 'fa-solid fa-arrow-up-right-from-square'}" aria-hidden="true"></i>
        </span>
      </a>`
    )
    .join('');
}
