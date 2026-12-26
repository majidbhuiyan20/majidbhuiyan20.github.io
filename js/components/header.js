const THEME_KEY = 'mb-portfolio-theme';

export function initHeader() {
  const header = document.getElementById('site-header');
  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const themeLabel = document.getElementById('theme-label');
  const menuBtn = document.getElementById('menu-toggle');
  const menuIcon = document.getElementById('menu-icon');
  const drawer = document.getElementById('mobile-drawer');
  const navLinks = document.querySelectorAll('[data-nav-link]');
  const sections = document.querySelectorAll('main section[id]');

  const applyTheme = (theme, animate = false) => {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeIcon) {
      themeIcon.className = theme === 'light' ? 'fa-regular fa-moon' : 'fa-regular fa-sun';
    }
    if (themeLabel) {
      themeLabel.textContent = theme === 'light' ? 'Dark' : 'Light';
    }
    if (themeBtn) {
      themeBtn.setAttribute(
        'aria-label',
        theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'
      );
      if (animate) {
        themeBtn.classList.remove('is-switching');
        void themeBtn.offsetWidth;
        themeBtn.classList.add('is-switching');
      }
    }
  };

  const savedTheme = localStorage.getItem(THEME_KEY);
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');

  themeBtn?.addEventListener('click', (e) => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    localStorage.setItem(THEME_KEY, next);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || prefersReduced) {
      applyTheme(next, true);
      return;
    }

    const rect = themeBtn.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      applyTheme(next, true);
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 540,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {});
  });

  const setDrawerOpen = (open) => {
    if (!drawer || !menuBtn || !menuIcon) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open));
    menuIcon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    document.body.style.overflow = open ? 'hidden' : '';
  };

  menuBtn?.addEventListener('click', () => {
    const isOpen = drawer?.classList.contains('is-open');
    setDrawerOpen(!isOpen);
  });

  drawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && drawer?.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });

  const updateScrollState = () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    }

    let activeId = 'top';
    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    });

    let changed = false;
    navLinks.forEach((link) => {
      const target = link.getAttribute('href')?.replace('#', '');
      const shouldBeActive = target === activeId;
      if (link.classList.contains('is-active') !== shouldBeActive) {
        changed = true;
      }
      link.classList.toggle('is-active', shouldBeActive);
    });
    if (changed) {
      window.dispatchEvent(new CustomEvent('nav:activechange'));
    }
  };

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();
}
