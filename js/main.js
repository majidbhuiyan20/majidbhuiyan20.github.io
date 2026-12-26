import { profile } from './data/profile.js';
import { initHeader } from './components/header.js';
import { initShowcase } from './components/showcase.js';
import { initProjects } from './components/projects.js';
import { initExperienceAndSkills } from './components/experience.js';
import { initContact } from './components/contact.js';
import { initCvPreview } from './components/cvModal.js';
import { initReveal } from './utils/reveal.js';
import { initMotion } from './utils/motion.js';
import { initEffects } from './utils/effects.js';

function renderStats() {
  const strip = document.getElementById('stats-strip');
  if (!strip) return;
  strip.innerHTML = profile.stats
    .map(
      (s) => `
      <div class="stat-item">
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${s.label}</div>
      </div>`
    )
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderStats();
  initHeader();
  initShowcase();
  initProjects();
  initExperienceAndSkills();
  initContact();
  initCvPreview();
  initReveal();
  initMotion();
  initEffects();
});
