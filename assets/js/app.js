const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
const themeToggle = document.querySelector('.theme-toggle');
const progressBar = document.querySelector('.scroll-progress span');
const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

/* Theme toggle */
let themeTransitionTimer;
const setTheme = (theme, animate = false) => {
  const isLight = theme === 'light';
  if (animate && !reduceMotionQuery.matches) {
    document.documentElement.classList.add('theme-transition');
    window.clearTimeout(themeTransitionTimer);
    themeTransitionTimer = window.setTimeout(() => {
      document.documentElement.classList.remove('theme-transition');
    }, 420);
  }
  document.documentElement.dataset.theme = isLight ? 'light' : 'dark';
  themeToggle?.setAttribute('aria-pressed', String(isLight));
  themeToggle?.setAttribute('aria-label', `Switch to ${isLight ? 'dark' : 'light'} mode`);
  themeToggle?.setAttribute('title', `Switch to ${isLight ? 'dark' : 'light'} mode`);
  const darkThemeColor = document.body.classList.contains('article-page') ? '#101826' : '#07131b';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isLight ? '#f5f7f2' : darkThemeColor);
};

setTheme(document.documentElement.dataset.theme || 'dark');
themeToggle?.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  setTheme(nextTheme, true);
  try {
    localStorage.setItem('portfolio-theme', nextTheme);
  } catch {}
});

/* Mobile navigation drawer */
const closeMenu = (restoreFocus = false) => {
  if (!nav?.classList.contains('open')) return;
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  if (restoreFocus) menuButton?.focus();
};

menuButton?.addEventListener('click', () => {
  const isOpen = nav?.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(Boolean(isOpen)));
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => closeMenu(false));
});

document.addEventListener('click', (event) => {
  if (!header?.contains(event.target)) {
    closeMenu(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav?.classList.contains('open')) {
    closeMenu(true);
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 760) {
    closeMenu(false);
  }
});

/* Sticky header & scroll progress */
let scrollRaf = 0;
const updateScrollUI = () => {
  scrollRaf = 0;
  const scrollY = window.scrollY;
  header?.classList.toggle('is-scrolled', scrollY > 24);
  if (progressBar) {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
  }
};

const requestScrollUpdate = () => {
  if (!scrollRaf) {
    scrollRaf = window.requestAnimationFrame(updateScrollUI);
  }
};

updateScrollUI();
window.addEventListener('scroll', requestScrollUpdate, { passive: true });
window.addEventListener('resize', requestScrollUpdate, { passive: true });

/* Active section highlight in nav */
const hashNavLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
if (hashNavLinks.length > 0) {
  const sectionMap = hashNavLinks
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      const section = id ? document.getElementById(id) : null;
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  const setActiveNav = (activeId) => {
    sectionMap.forEach(({ link, section }) => {
      link.classList.toggle('is-active', section.id === activeId);
    });
  };

  if (sectionMap.length > 0 && 'IntersectionObserver' in window) {
    const visibleRatios = new Map();
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      });
      let bestId = '';
      let bestScore = 0;
      visibleRatios.forEach((ratio, id) => {
        if (ratio > bestScore) {
          bestScore = ratio;
          bestId = id;
        }
      });
      if (bestId) {
        setActiveNav(bestId);
      } else if (window.scrollY < 160) {
        setActiveNav('');
      }
    }, { rootMargin: '-18% 0px -45% 0px', threshold: [0, 0.15, 0.4, 0.7] });

    sectionMap.forEach(({ section }) => navObserver.observe(section));
  }
}

/* Résumé modal */
const resumeButton = document.querySelector('#resume-button');
const resumeDialog = document.querySelector('#resume-dialog');
const resumeCloseButton = resumeDialog?.querySelector('.resume-dialog-close');

const closeResume = () => {
  resumeDialog?.close();
  resumeButton?.setAttribute('aria-expanded', 'false');
  resumeButton?.focus();
};

resumeButton?.addEventListener('click', () => {
  resumeDialog?.showModal();
  resumeButton.setAttribute('aria-expanded', 'true');
  resumeCloseButton?.focus();
});

resumeCloseButton?.addEventListener('click', closeResume);

resumeDialog?.addEventListener('click', (event) => {
  if (event.target === resumeDialog) closeResume();
});

resumeDialog?.addEventListener('cancel', () => {
  resumeButton?.setAttribute('aria-expanded', 'false');
});

/* Section-scoped reveal choreography */
const revealElements = document.querySelectorAll('.reveal');
if (revealElements.length > 0) {
  if (reduceMotionQuery.matches || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('visible'));
  } else {
    const sectionCounts = new WeakMap();
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

    revealElements.forEach((element) => {
      const scope = element.closest('section') || document.body;
      const orderInScope = sectionCounts.get(scope) || 0;
      sectionCounts.set(scope, orderInScope + 1);
      element.style.transitionDelay = `${Math.min(orderInScope, 4) * 65}ms`;
      revealObserver.observe(element);
    });
  }
}

/* Zero-CLS hero typing animation */
const typeLines = document.querySelectorAll('.type-line');
const sleep = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

const typeName = async () => {
  for (const line of typeLines) {
    const target = line.querySelector('.type-output') || line;
    const text = line.dataset.text || '';
    target.textContent = '';
    target.classList.add('typing');
    for (const character of text) {
      target.textContent += character;
      await sleep(58);
    }
    target.classList.remove('typing');
    await sleep(125);
  }
  const lastLine = typeLines[typeLines.length - 1];
  const lastTarget = lastLine?.querySelector('.type-output') || lastLine;
  lastTarget?.classList.add('typing', 'caret-settled');
};

if (typeLines.length > 0) {
  if (reduceMotionQuery.matches) {
    typeLines.forEach((line) => {
      const target = line.querySelector('.type-output') || line;
      target.textContent = line.dataset.text || '';
    });
  } else {
    window.setTimeout(typeName, 220);
  }
}

/* Interactive pointer micro-animations (desktop fine pointers) */
if (finePointerQuery.matches && !reduceMotionQuery.matches) {
  const circleLink = document.querySelector('.circle-link');
  if (circleLink) {
    circleLink.addEventListener('pointermove', (event) => {
      const rect = circleLink.getBoundingClientRect();
      const offsetX = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
      const offsetY = ((event.clientY - rect.top) / rect.height - 0.5) * 16;
      circleLink.style.setProperty('--mag-x', `${offsetX.toFixed(1)}px`);
      circleLink.style.setProperty('--mag-y', `${offsetY.toFixed(1)}px`);
    });
    circleLink.addEventListener('pointerleave', () => {
      circleLink.style.setProperty('--mag-x', '0px');
      circleLink.style.setProperty('--mag-y', '0px');
    });
  }

  const featuredProject = document.querySelector('.featured-project');
  if (featuredProject) {
    let spotRaf = 0;
    let nextX = 50;
    let nextY = 50;
    featuredProject.addEventListener('pointermove', (event) => {
      const rect = featuredProject.getBoundingClientRect();
      nextX = ((event.clientX - rect.left) / rect.width) * 100;
      nextY = ((event.clientY - rect.top) / rect.height) * 100;
      if (!spotRaf) {
        spotRaf = window.requestAnimationFrame(() => {
          spotRaf = 0;
          featuredProject.style.setProperty('--spot-x', `${nextX.toFixed(1)}%`);
          featuredProject.style.setProperty('--spot-y', `${nextY.toFixed(1)}%`);
        });
      }
    });
  }
}

/* One-click email copy */
const copyEmailButton = document.querySelector('.copy-email');
const copyFeedback = document.querySelector('.copy-feedback');
if (copyEmailButton) {
  let copyTimer;
  const label = copyEmailButton.querySelector('.copy-email-label');

  const showCopiedState = () => {
    copyEmailButton.classList.add('is-copied');
    if (label) label.textContent = 'Copied ✓';
    if (copyFeedback) {
      copyFeedback.textContent = 'Email copied to clipboard';
      copyFeedback.classList.add('visible');
    }
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      copyEmailButton.classList.remove('is-copied');
      if (label) label.textContent = 'Copy email';
      if (copyFeedback) {
        copyFeedback.classList.remove('visible');
      }
    }, 2400);
  };

  copyEmailButton.addEventListener('click', async () => {
    const email = copyEmailButton.dataset.email || '';
    if (!email) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      showCopiedState();
    } catch {
      if (copyFeedback) {
        copyFeedback.textContent = 'Press Ctrl+C to copy';
        copyFeedback.classList.add('visible');
      }
    }
  });
}
