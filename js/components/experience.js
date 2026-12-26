import { experience, skillGroups, education, achievements } from '../data/experience.js';

export function initExperienceAndSkills() {
  const timeline = document.getElementById('experience-timeline');
  if (timeline) {
    timeline.innerHTML = experience
      .map(
        (item) => `
        <article class="timeline-item reveal">
          <div>
            <div class="timeline-period">${item.period}</div>
            <div class="timeline-location">${item.location}</div>
          </div>
          <div>
            <div class="timeline-role-row">
              <h3 class="timeline-role">${item.role}</h3>
              ${item.award ? `<span class="timeline-award"><i class="fa-solid fa-trophy" aria-hidden="true"></i> ${item.award}</span>` : ''}
            </div>
            <p class="timeline-company">${item.company}</p>
            <ul class="timeline-points">
              ${item.points.map((pt) => `<li>${pt}</li>`).join('')}
            </ul>
          </div>
        </article>`
      )
      .join('');
  }

  const skillsGrid = document.getElementById('skills-grid');
  if (skillsGrid) {
    skillsGrid.innerHTML = skillGroups
      .map(
        (group) => `
        <div class="skill-card reveal">
          <div class="skill-card-head">
            <span class="skill-icon" aria-hidden="true">
              <i class="${group.icon}"></i>
            </span>
            <h3 class="skill-title">${group.title}</h3>
          </div>
          <p class="skill-items">${group.items}</p>
        </div>`
      )
      .join('');
  }

  const eduCard = document.getElementById('education-card');
  if (eduCard) {
    eduCard.innerHTML = `
      <div>
        <div class="edu-label">Education</div>
        <h3 class="edu-school">${education.school}</h3>
        <p class="edu-degree">${education.degree}</p>
      </div>
      <p class="edu-coursework"><strong>Coursework:</strong> ${education.coursework}</p>
    `;
  }

  const achGrid = document.getElementById('achievements-grid');
  if (achGrid) {
    achGrid.innerHTML = achievements
      .map(
        (ach) => `
        <article class="achievement-card reveal">
          <span class="achievement-icon" aria-hidden="true">
            <i class="${ach.icon}"></i>
          </span>
          <h3 class="achievement-title">${ach.title}</h3>
          <p class="achievement-desc">${ach.desc}</p>
        </article>`
      )
      .join('');
  }
}
