import { shippedProducts } from '../data/products.js';
import { openProductModal } from '../components/modal.js';

const TECH_ITEMS = [
  { label: 'Flutter', icon: 'fa-solid fa-mobile-screen-button' },
  { label: 'Dart', icon: 'fa-solid fa-code' },
  { label: 'Swift & SwiftUI', icon: 'fa-brands fa-apple' },
  { label: 'Go (Golang)', icon: 'fa-solid fa-bolt' },
  { label: 'AWS Cloud', icon: 'fa-brands fa-aws' },
  { label: 'PostgreSQL', icon: 'fa-solid fa-database' },
  { label: 'SQLite', icon: 'fa-solid fa-hard-drive' },
  { label: 'Firebase', icon: 'fa-solid fa-fire' },
  { label: 'Flame Engine', icon: 'fa-solid fa-gamepad' },
  { label: 'Riverpod & GetX', icon: 'fa-solid fa-layer-group' },
  { label: 'REST APIs', icon: 'fa-solid fa-plug' },
  { label: 'Google Play', icon: 'fa-brands fa-google-play' },
  { label: 'PWA', icon: 'fa-solid fa-globe' },
];

export function initEffects() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  renderFloatingApps();
  renderTechMarquee();
  initNavSlidingPill();
  initFilterSlidingPill();

  if (!prefersReduced && finePointer) {
    initTiltCards();
    initMagneticButtons();
    initPortraitParallax();
  }
}

/* ---------- Floating App Icons Around Portrait ---------- */
function renderFloatingApps() {
  const container = document.getElementById('floating-apps');
  if (!container) return;

  container.innerHTML = shippedProducts
    .map(
      (app, idx) => `
      <button
        type="button"
        class="float-app"
        data-slot="${idx}"
        data-float-app="${app.id}"
        aria-label="Preview ${app.name}"
      >
        <img src="${app.icon}" alt="${app.name}" loading="eager" />
        <span class="float-app-tip">${app.name.split(':')[0].split('(')[0].trim()}</span>
      </button>`
    )
    .join('');

  container.querySelectorAll('[data-float-app]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = shippedProducts.find((p) => p.id === btn.dataset.floatApp);
      if (found) openProductModal(found);
    });
  });
}

/* ---------- Clean Monochrome Tech Marquee ---------- */
function renderTechMarquee() {
  const track = document.getElementById('tech-marquee-track');
  if (!track) return;

  const groupHtml = TECH_ITEMS.map(
    (item) => `
      <span class="marquee-chip">
        <i class="${item.icon}" aria-hidden="true"></i>
        <span>${item.label}</span>
      </span>
      <span class="marquee-sep" aria-hidden="true"></span>`
  ).join('');

  // Duplicate twice for seamless infinite loop
  track.innerHTML = groupHtml + groupHtml;
}

/* ---------- Sliding Spring Pill Helper ---------- */
function attachSlidingPill(container, itemSelector, activeClass) {
  if (!container) return () => {};

  let pill = container.querySelector('.sliding-pill');
  if (!pill) {
    pill = document.createElement('span');
    pill.className = 'sliding-pill';
    pill.setAttribute('aria-hidden', 'true');
    container.prepend(pill);
  }

  const move = () => {
    const active = container.querySelector(`${itemSelector}.${activeClass}`);
    if (!active) {
      pill.style.opacity = '0';
      return;
    }
    const cRect = container.getBoundingClientRect();
    const aRect = active.getBoundingClientRect();
    if (cRect.width === 0 || aRect.width === 0) return;

    pill.style.width = `${aRect.width}px`;
    pill.style.height = `${aRect.height}px`;
    pill.style.top = `${aRect.top - cRect.top}px`;
    pill.style.transform = `translate3d(${aRect.left - cRect.left}px, 0, 0)`;
    pill.style.opacity = '1';
  };

  requestAnimationFrame(move);
  window.addEventListener('resize', move, { passive: true });
  window.addEventListener('load', move, { once: true });
  document.fonts?.ready.then(move).catch(() => {});
  return move;
}

function initNavSlidingPill() {
  const nav = document.querySelector('.nav-desktop');
  if (!nav) return;
  const move = attachSlidingPill(nav, 'a', 'is-active');
  window.addEventListener('nav:activechange', () => requestAnimationFrame(move));
  nav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => requestAnimationFrame(move));
  });
}

function initFilterSlidingPill() {
  const bar = document.getElementById('product-filters');
  if (!bar) return;
  const move = attachSlidingPill(bar, '.filter-tab', 'is-active');
  window.addEventListener('filter:activechange', () => requestAnimationFrame(move));
}

/* ---------- 3D Tilt + Glossy Sheen ---------- */
function initTiltCards() {
  const bindCard = (card, maxTilt) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = '1';

    let sheen = card.querySelector('.tilt-sheen');
    if (!sheen) {
      sheen = document.createElement('span');
      sheen.className = 'tilt-sheen';
      sheen.setAttribute('aria-hidden', 'true');
      card.appendChild(sheen);
    }

    let rafId = null;

    card.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      const rotY = (px - 0.5) * maxTilt * 2;
      const rotX = (0.5 - py) * maxTilt * 2;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        card.classList.add('is-tilting');
        card.style.setProperty('--sx', `${px * 100}%`);
        card.style.setProperty('--sy', `${py * 100}%`);
        card.style.transform = `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
      });
    });

    card.addEventListener('pointerleave', () => {
      if (rafId) cancelAnimationFrame(rafId);
      card.classList.remove('is-tilting');
      card.style.transform = '';
    });
  };

  const scan = () => {
    document.querySelectorAll('.portrait-card').forEach((c) => bindCard(c, 5));
    document.querySelectorAll('.product-card').forEach((c) => bindCard(c, 2.8));
  };

  scan();
  window.addEventListener('filter:activechange', () => setTimeout(scan, 20));
}

/* ---------- Magnetic Primary Buttons ---------- */
function initMagneticButtons() {
  document.querySelectorAll('.btn-primary').forEach((btn) => {
    btn.classList.add('btn-magnetic');
    btn.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = btn.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      btn.style.transform = `translate3d(${(dx * 0.14).toFixed(1)}px, ${(dy * 0.18 - 2).toFixed(1)}px, 0)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ---------- Subtle Scroll Parallax on Portrait Stage ---------- */
function initPortraitParallax() {
  const stage = document.querySelector('.portrait-stage');
  if (!stage) return;

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 600);
        stage.style.transform = `translate3d(0, ${(y * 0.055).toFixed(1)}px, 0)`;
        ticking = false;
      });
    },
    { passive: true }
  );
}
