/* =========================================================
   DHIVYA PRAKASH J. — PORTFOLIO INTERACTIVITY
   Vanilla JS (ES6+) — Accessible, Fast, Zero Dependencies
   ========================================================= */

/**
 * Editable Configuration
 * Update resumePath, email, phone, or formEndpoint when ready.
 */
const PORTFOLIO_CONFIG = {
  resumePath: 'assets/Dhivya_Prakash_J_Resume.pdf',
  email: 'your.email@example.com',
  phone: '+91 00000 00000',
  // Set your backend or form service endpoint URL (e.g. Formspree / custom API)
  // Leave empty ('') to run the contact form in honest Demo Mode.
  formEndpoint: ''
};

const PROJECTS_DATA = {
  veldursen: {
    category: 'Full Stack Web & CMS',
    title: 'Veldursen Enterprise Website',
    image: 'assets/project-veldursen.svg',
    imageAlt: 'Veldursen Enterprise Website and Sanity CMS interface preview',
    description:
      'Developed an enterprise website with a content management system to simplify website content updates and management.',
    achievement: 'Achievement: Reduced content update effort by approximately 80%.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'Sanity CMS'],
    features: [
      'Dynamic content management',
      'Responsive user interface',
      'Backend integration with Node.js and Express.js',
      'Structured content management using Sanity CMS'
    ],
    note: '',
    githubUrl: 'https://github.com/J-DhivyaPrakash'
  },
  marks: {
    category: 'Desktop / Database Application',
    title: 'Marks Management System',
    image: 'assets/project-marks.svg',
    imageAlt: 'Marks Management System application preview',
    description:
      'Developed a student marks management application to manage student records, academic marks, and reports.',
    achievement: '',
    technologies: ['Java', 'MySQL'],
    features: [
      'Student record management',
      'Academic marks management',
      'Relational database integration with MySQL',
      'Organized academic information and reporting'
    ],
    note: '',
    githubUrl: 'https://github.com/J-DhivyaPrakash'
  },
  'oral-cancer': {
    category: 'Artificial Intelligence & Deep Learning',
    title: 'Oral Cancer Detection',
    image: 'assets/project-oral-cancer.svg',
    imageAlt: 'Oral Cancer Detection convolutional neural network pipeline preview',
    description:
      'Developed a deep learning-based image classification application to identify oral cancer-related patterns from medical images.',
    achievement: '',
    technologies: ['Python', 'TensorFlow', 'CNN'],
    features: [
      'Image preprocessing and normalization',
      'Convolutional Neural Network (CNN) classification',
      'Deep learning model training with TensorFlow',
      'AI-based pattern analysis'
    ],
    note: 'Note: Built as an academic deep-learning image classification project; not claimed as clinically validated or a substitute for medical diagnosis.',
    githubUrl: 'https://github.com/J-DhivyaPrakash'
  },
  'fish-iot': {
    category: 'IoT & Real-Time Automation',
    title: 'IoT-Based Fish Monitoring System',
    image: 'assets/project-fish-iot.svg',
    imageAlt: 'Smart aquaculture IoT water monitoring dashboard visual',
    description:
      'Developed an intelligent IoT-based Fish Monitoring System to continuously monitor fish pond water quality and automate essential water management operations.',
    achievement: '',
    technologies: ['IoT', 'Sensors', 'Automation', 'Real-Time Monitoring'],
    features: [
      '1. Continuously monitors water level',
      '2. Measures water pH',
      '3. Monitors water temperature',
      '4. Measures dissolved oxygen (DO)',
      '5. Automatically switches ON the motor when the water level falls below the defined threshold',
      '6. Sends notification alerts when required',
      '7. Activates a buzzer alert to notify users about water-level conditions'
    ],
    note: '',
    githubUrl: 'https://github.com/J-DhivyaPrakash'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initConfigurablePersonalDetails();
  initDynamicYear();
  initThemeToggle();
  initStickyHeader();
  initMobileDrawer();
  initActiveNavHighlighting();
  initTypingAnimation();
  initScrollReveal();
  initProjectFilters();
  initProjectModal();
  initResumeDownload();
  initContactForm();
  initBackToTop();
});

/* =========================================================
   1. CONFIGURABLE DETAILS & DYNAMIC YEAR
   ========================================================= */
function initConfigurablePersonalDetails() {
  document.querySelectorAll('[data-resume-link]').forEach((link) => {
    link.setAttribute('href', PORTFOLIO_CONFIG.resumePath);
  });

  document.querySelectorAll('[data-email-link]').forEach((link) => {
    link.setAttribute('href', `mailto:${PORTFOLIO_CONFIG.email}`);
  });

  document.querySelectorAll('[data-email-text]').forEach((el) => {
    if (el.classList.contains('hero__email-hint')) {
      el.textContent = `${PORTFOLIO_CONFIG.email} (Editable)`;
    } else {
      el.textContent = PORTFOLIO_CONFIG.email;
    }
  });

  document.querySelectorAll('[data-phone-link]').forEach((link) => {
    const cleanPhone = PORTFOLIO_CONFIG.phone.replace(/[^\d+]/g, '');
    link.setAttribute('href', `tel:${cleanPhone || '+910000000000'}`);
  });

  document.querySelectorAll('[data-phone-text]').forEach((el) => {
    el.textContent = PORTFOLIO_CONFIG.phone;
  });
}

function initDynamicYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* =========================================================
   2. DARK / LIGHT THEME TOGGLE (PERSISTENT)
   ========================================================= */
function initThemeToggle() {
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const toggleBtn = document.getElementById('theme-toggle');
  if (!metaScheme || !toggleBtn) return;

  const applyScheme = (scheme) => {
    const normalized = scheme === 'light' ? 'light' : 'dark';
    metaScheme.setAttribute('content', normalized);
    toggleBtn.setAttribute('aria-pressed', normalized === 'light' ? 'true' : 'false');
    toggleBtn.setAttribute(
      'aria-label',
      normalized === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
    );
  };

  applyScheme(metaScheme.getAttribute('content'));

  toggleBtn.addEventListener('click', () => {
    const current = metaScheme.getAttribute('content') === 'light' ? 'light' : 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    applyScheme(next);
    try {
      localStorage.setItem('color-scheme', next);
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
  });

  window.addEventListener('storage', (event) => {
    if (event.key === 'color-scheme' && (event.newValue === 'light' || event.newValue === 'dark')) {
      applyScheme(event.newValue);
    }
  });
}

/* =========================================================
   3. STICKY HEADER & BACK TO TOP
   ========================================================= */
function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  backToTopBtn.addEventListener('click', () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth'
    });
  });
}

/* =========================================================
   4. MOBILE HAMBURGER DRAWER (<dialog>)
   ========================================================= */
function installDialogClosedByFallback(dialog) {
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

  let pressedOutside = false;
  const isOutside = (event) => {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  dialog.addEventListener('pointerdown', (event) => {
    pressedOutside = isOutside(event);
  });

  dialog.addEventListener('pointerup', (event) => {
    if (pressedOutside && isOutside(event)) {
      dialog.close();
    }
    pressedOutside = false;
  });
}

function initMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const openBtn = document.getElementById('drawer-open');
  const closeBtn = document.getElementById('drawer-close');
  if (!drawer || !openBtn || !closeBtn) return;

  installDialogClosedByFallback(drawer);

  const openDrawer = () => {
    if (!drawer.open) {
      drawer.showModal();
      openBtn.setAttribute('aria-expanded', 'true');
    }
  };

  const closeDrawer = () => {
    if (drawer.open) {
      drawer.close();
    }
  };

  openBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);

  drawer.addEventListener('close', () => {
    drawer.returnValue = '';
    openBtn.setAttribute('aria-expanded', 'false');
  });

  drawer.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });
}

/* =========================================================
   5. ACTIVE NAVIGATION HIGHLIGHTING
   ========================================================= */
function initActiveNavHighlighting() {
  const navLinks = Array.from(document.querySelectorAll('.nav-link, .mobile-nav-link'));
  const sections = Array.from(document.querySelectorAll('main > section[id]'));
  if (!navLinks.length || !sections.length) return;

  const setActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href')?.slice(1);
      link.classList.toggle('is-active', targetId === sectionId);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible.length > 0) {
        setActiveLink(visible[0].target.id);
      }
    },
    {
      rootMargin: '-25% 0px -55% 0px',
      threshold: [0.1, 0.35, 0.6]
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* =========================================================
   6. TYPING ANIMATION
   ========================================================= */
function initTypingAnimation() {
  const typingEl = document.getElementById('typing-text');
  if (!typingEl) return;

  const phrases = [
    'Full Stack Developer',
    'Software Developer',
    'AI/ML Enthusiast',
    'IoT Project Developer',
    'Problem Solver'
  ];

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typingEl.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = true;

  const tick = () => {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex -= 1;
      typingEl.textContent = currentPhrase.slice(0, charIndex);

      if (charIndex <= 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, 380);
        return;
      }
      setTimeout(tick, 42);
    } else {
      charIndex += 1;
      typingEl.textContent = currentPhrase.slice(0, charIndex);

      if (charIndex >= currentPhrase.length) {
        isDeleting = true;
        setTimeout(tick, 1750);
        return;
      }
      setTimeout(tick, 75);
    }
  };

  setTimeout(tick, 1600);
}

/* =========================================================
   7. SCROLL REVEAL & STAGGERED SKILL CARDS
   ========================================================= */
function initScrollReveal() {
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (!revealEls.length) return;

  // Add subtle stagger to skill cards
  document.querySelectorAll('.skill-category.reveal').forEach((card, index) => {
    card.style.transitionDelay = `${Math.min(index * 55, 280)}ms`;
  });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* =========================================================
   8. PROJECT FILTERING BY TECHNOLOGY
   ========================================================= */
function initProjectFilters() {
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const emptyState = document.getElementById('projects-empty');
  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';

      filterBtns.forEach((otherBtn) => {
        const isSelected = otherBtn === btn;
        otherBtn.classList.toggle('is-active', isSelected);
        otherBtn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      });

      let visibleCount = 0;
      projectCards.forEach((card) => {
        const category = card.dataset.category || '';
        const matches = filter === 'all' || category === filter;
        card.hidden = !matches;
        if (matches) {
          visibleCount += 1;
          card.classList.add('is-visible');
        }
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
    });
  });
}

/* =========================================================
   9. INTERACTIVE PROJECT DETAIL MODAL (<dialog>)
   ========================================================= */
function initProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  installDialogClosedByFallback(modal);

  const categoryEl = document.getElementById('modal-project-category');
  const titleEl = document.getElementById('modal-project-title');
  const imageEl = document.getElementById('modal-project-image');
  const descEl = document.getElementById('modal-project-desc');
  const achievementEl = document.getElementById('modal-project-achievement');
  const techListEl = document.getElementById('modal-project-tech');
  const featuresListEl = document.getElementById('modal-project-features');
  const noteEl = document.getElementById('modal-project-note');
  const githubLinkEl = document.getElementById('modal-github-link');
  const closeBtn = document.getElementById('modal-close-btn');

  const openProjectModal = (projectId) => {
    const project = PROJECTS_DATA[projectId];
    if (!project) return;

    categoryEl.textContent = project.category;
    titleEl.textContent = project.title;
    imageEl.src = project.image;
    imageEl.alt = project.imageAlt;
    descEl.textContent = project.description;

    if (project.achievement) {
      achievementEl.textContent = project.achievement;
      achievementEl.hidden = false;
    } else {
      achievementEl.textContent = '';
      achievementEl.hidden = true;
    }

    techListEl.replaceChildren(
      ...project.technologies.map((tech) => {
        const li = document.createElement('li');
        li.textContent = tech;
        return li;
      })
    );

    featuresListEl.replaceChildren(
      ...project.features.map((feature) => {
        const li = document.createElement('li');
        li.textContent = feature;
        return li;
      })
    );

    if (project.note) {
      noteEl.textContent = project.note;
      noteEl.hidden = false;
    } else {
      noteEl.textContent = '';
      noteEl.hidden = true;
    }

    githubLinkEl.href = project.githubUrl;
    modal.showModal();
  };

  document.querySelectorAll('[data-project-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.dataset.projectId);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => modal.close());
  }

  modal.addEventListener('close', () => {
    modal.returnValue = '';
  });
}

/* =========================================================
   10. CONFIGURABLE RESUME DOWNLOAD HANDLER
   ========================================================= */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 5500);
}

function initResumeDownload() {
  const resumeLinks = document.querySelectorAll('[data-resume-link]');
  resumeLinks.forEach((link) => {
    link.addEventListener('click', async (event) => {
      if (window.location.protocol === 'file:') {
        return; // Let native browser download link handle file:// directly
      }

      event.preventDefault();
      const targetUrl = PORTFOLIO_CONFIG.resumePath;

      try {
        const response = await fetch(targetUrl, { method: 'HEAD' });
        if (response.ok) {
          const tempLink = document.createElement('a');
          tempLink.href = targetUrl;
          tempLink.download = targetUrl.split('/').pop() || 'Resume.pdf';
          document.body.appendChild(tempLink);
          tempLink.click();
          tempLink.remove();
          showToast('Downloading resume...');
        } else {
          showToast(
            `Resume PDF not uploaded yet. Place your PDF at "${targetUrl}" or update PORTFOLIO_CONFIG.resumePath in script.js.`
          );
        }
      } catch (_) {
        showToast(
          `Unable to verify resume file. Ensure your PDF is uploaded at "${targetUrl}".`
        );
      }
    });
  });
}

/* =========================================================
   11. ACCESSIBLE CONTACT FORM VALIDATION & DEMO-MODE NOTICE
   ========================================================= */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  const submitBtn = document.getElementById('contact-submit-btn');
  if (!form || !statusEl || !submitBtn) return;

  const fields = Array.from(form.querySelectorAll('input, textarea'));
  const supportsUserInvalid = typeof CSS !== 'undefined' && CSS.supports('selector(:user-invalid)');

  // Single polite live region for screen reader error announcements
  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.appendChild(announcer);

  let announceTimer;
  const dirtyFields = new WeakSet();
  const announcedFields = new WeakSet();

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announceFieldError = (el) => {
    const errorEl = document.getElementById(el.dataset.error || '');
    if (!errorEl) return;
    const labelText = el.labels?.[0]?.textContent?.trim() || '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announceTimer = setTimeout(() => {
      announcer.textContent = labelText ? `${labelText}: ${errorEl.textContent}` : errorEl.textContent;
    }, 350);
  };

  const syncFieldState = (el, { forceShow = false, announce = false } = {}) => {
    if (!el.matches('input, textarea')) return;

    // Trim whitespace-only values before validity check
    if (el.value && el.value.trim().length === 0) {
      el.setCustomValidity('This field cannot be blank spaces only.');
    } else {
      el.setCustomValidity('');
    }

    const isInvalid = supportsUserInvalid
      ? forceShow
        ? !el.validity.valid
        : el.matches(':user-invalid')
      : (forceShow || dirtyFields.has(el)) && !el.validity.valid;

    if (!supportsUserInvalid && (forceShow || dirtyFields.has(el))) {
      el.classList.toggle('user-invalid-fallback', !el.validity.valid);
    }

    if (isInvalid) {
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      if (announce && !announcedFields.has(el)) {
        announceFieldError(el);
        announcedFields.add(el);
      }
    } else {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      announcedFields.delete(el);
    }
  };

  // Start every field at aria-invalid="false"
  fields.forEach((field) => field.setAttribute('aria-invalid', 'false'));

  form.addEventListener(
    'blur',
    (event) => {
      const target = event.target;
      if (!target.matches?.('input, textarea')) return;
      dirtyFields.add(target);
      syncFieldState(target, { announce: true });
    },
    true
  );

  form.addEventListener('input', (event) => {
    const target = event.target;
    if (!target.matches?.('input, textarea')) return;
    if (dirtyFields.has(target) || target.getAttribute('aria-invalid') === 'true') {
      syncFieldState(target);
    }
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusEl.hidden = true;
    statusEl.className = 'form-status';

    fields.forEach((field) => {
      dirtyFields.add(field);
      syncFieldState(field, { forceShow: true });
    });

    const firstInvalid = fields.find((field) => !field.validity.valid);
    if (firstInvalid) {
      firstInvalid.focus();
      statusEl.className = 'form-status form-status--error';
      statusEl.textContent = 'Please fix the highlighted fields before submitting.';
      statusEl.hidden = false;
      return;
    }

    const payload = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      subject: form.subject.value.trim(),
      message: form.message.value.trim()
    };

    // Honest Demo Mode if no backend/email service endpoint is configured
    if (!PORTFOLIO_CONFIG.formEndpoint) {
      statusEl.className = 'form-status form-status--demo';
      statusEl.textContent =
        'Validation passed! Note: This contact form is currently in demo mode because no backend or email service endpoint is configured in PORTFOLIO_CONFIG.formEndpoint (script.js). Please reach out directly via the email placeholder or LinkedIn.';
      statusEl.hidden = false;
      return;
    }

    submitBtn.disabled = true;
    try {
      const response = await fetch(PORTFOLIO_CONFIG.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      statusEl.className = 'form-status form-status--success';
      statusEl.textContent = 'Thank you! Your message has been sent successfully.';
      statusEl.hidden = false;
      form.reset();
      fields.forEach((field) => {
        dirtyFields.delete(field);
        announcedFields.delete(field);
        field.classList.remove('user-invalid-fallback');
        field.setAttribute('aria-invalid', 'false');
        linkError(field, false);
      });
    } catch (_) {
      statusEl.className = 'form-status form-status--error';
      statusEl.textContent =
        'Could not send the message right now. Please try again later or connect via LinkedIn / email.';
      statusEl.hidden = false;
    } finally {
      submitBtn.disabled = false;
    }
  });
}
