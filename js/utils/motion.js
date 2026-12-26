/* ==========================================================================
   Motion Engine — Scroll Progress, Spotlight Cards, Animated Counters
   ========================================================================== */

export function initMotion() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  initScrollProgress();
  if (!prefersReduced) {
    initCardSpotlight();
    initCounters();
  }
}

function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  let ticking = false;
  const update = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = `scaleX(${ratio})`;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
  update();
}

function initCardSpotlight() {
  const selector = '.product-card, .timeline-item, .skill-card';
  document.addEventListener(
    'pointermove',
    (e) => {
      const card = e.target.closest?.(selector);
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    },
    { passive: true }
  );
}

function initCounters() {
  const strip = document.getElementById('stats-strip');
  if (!strip || !('IntersectionObserver' in window)) return;

  const animateValue = (el) => {
    const raw = el.textContent.trim();
    // Skip ordinals like "2nd Runner-Up" so they don't count "0nd -> 2nd"
    if (/\d+(st|nd|rd|th)\b/i.test(raw)) return;
    const match = raw.match(/^([^0-9]*)(\d+)(.*)$/);
    if (!match) return;

    const [, prefix, numStr, suffix] = match;
    const target = parseInt(numStr, 10);
    if (!Number.isFinite(target) || target === 0) return;

    const duration = 950;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = `${prefix}${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = raw;
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        strip.querySelectorAll('.stat-value').forEach(animateValue);
        observer.unobserve(strip);
      });
    },
    { threshold: 0.25 }
  );

  observer.observe(strip);
}
