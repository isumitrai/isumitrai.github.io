/**
 * SITE_CONFIG & Shared Editorial Components
 * Single source of truth for contact details, navigation, keyboard shortcuts,
 * theme toggle (dark-first), sidebar hydration, scissors intro, and note reader.
 */
window.SITE_CONFIG = {
  name: 'Sumit Rai',
  role: 'Senior Product Designer | UX Designer',
  location: 'New Delhi, India',
  availability: 'Available to join immediately',
  email: 'sumitraiworks@gmail.com',
  studioUrl: 'https://www.raimagedesign.com',
  phone: '+91 81787 86462',
  website: 'https://isumitrai.github.io',
  handles: {
    linkedin: { label: 'LinkedIn', value: 'linkedin.com/in/isumitrai', url: 'https://www.linkedin.com/in/isumitrai/' },
    behance:  { label: 'Behance',  value: 'behance.net/isumitrai',     url: 'https://www.behance.net/isumitrai' },
    substack: { label: 'Substack', value: 'substack.com/@isumitrai',   url: 'https://substack.com/@isumitrai' },
    x:        { label: 'X / Twitter', value: 'x.com/isumitrai',        url: 'https://x.com/isumitrai' }
  },
  shortcuts: {
    w: 'projects.html',
    a: 'about.html',
    g: 'garden.html',
    b: 'writing.html',
    s: 'work-with-me.html',
    r: 'resources.html',
    p: 'playground.html',
    c: 'contact.html'
  }
};

(function initSite() {
  const html = document.documentElement;
  const savedTheme = localStorage.getItem('folio_theme') || 'dark';
  const savedLayout = localStorage.getItem('folio_layout') || 'bento';
  html.setAttribute('data-theme', savedTheme);
  html.setAttribute('data-layout', savedLayout);

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('folio_theme', theme);
    document.querySelectorAll('[data-theme-set]').forEach((btn) => {
      const active = btn.dataset.themeSet === theme;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function toggleTheme() {
    const cur = html.getAttribute('data-theme') || 'dark';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  }

  function applyLayout(layout) {
    html.setAttribute('data-layout', layout);
    localStorage.setItem('folio_layout', layout);
    document.querySelectorAll('[data-layout-set]').forEach((btn) => {
      const active = btn.dataset.layoutSet === layout;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(savedTheme);
    applyLayout(savedLayout);

    /* Mount Apple-style Theme & Layout Switchers */
    document.querySelectorAll('[data-theme-set]').forEach((btn) => {
      btn.addEventListener('click', () => applyTheme(btn.dataset.themeSet));
    });
    document.querySelectorAll('[data-theme-toggle], #themeToggle').forEach((btn) => {
      if (!btn.hasAttribute('data-theme-set')) {
        btn.addEventListener('click', toggleTheme);
      }
    });
    document.querySelectorAll('[data-layout-set]').forEach((btn) => {
      btn.addEventListener('click', () => applyLayout(btn.dataset.layoutSet));
    });

    /* Hydrate Contact + Social Handles block if present */
    document.querySelectorAll('[data-contact-strip]').forEach((el) => {
      const cfg = window.SITE_CONFIG;
      const isProjectsPage = document.body.dataset.page === 'projects';
      el.className = `contact-block${document.body.dataset.page === 'index' ? ' is-home-contact' : ''}`;
      el.innerHTML = `
        ${isProjectsPage ? '' : `<div class="contact-direct-row">
          <div class="contact-direct-left">
            <span class="contact-direct-tag">Contact [C]</span>
            <div class="contact-direct-links">
              <div class="contact-direct-item">
                <span class="contact-direct-caption">Email</span>
                <a class="contact-email-address" href="mailto:${cfg.email}">${cfg.email}</a>
              </div>
              <div class="contact-direct-item">
                <span class="contact-direct-caption">Phone</span>
                <a class="contact-phone-address" href="tel:${cfg.phone.replace(/\s+/g, '')}">${cfg.phone}</a>
              </div>
            </div>
          </div>
          <div class="contact-direct-actions">
            <button type="button" class="copy-email-btn" data-copy-email aria-label="Copy email address">
              <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5" y="2.5" width="8" height="10" rx="1.5"/><path d="M3 5.5v7A1.5 1.5 0 0 0 4.5 14H10"/></svg>
              <span class="copy-action-label">Copy email</span>
            </button>
            <button type="button" class="copy-email-btn" data-copy-phone aria-label="Copy phone number">
              <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5" y="2.5" width="8" height="10" rx="1.5"/><path d="M3 5.5v7A1.5 1.5 0 0 0 4.5 14H10"/></svg>
              <span class="copy-action-label">Copy phone</span>
            </button>
          </div>
        </div>`}
        <div class="contact-strip">
          <a href="${cfg.handles.linkedin.url}" target="_blank" rel="noopener" class="contact-strip-cell">
            <span class="cs-label">LINKEDIN</span>
            <span class="cs-val">isumitrai <span>&nearr;</span></span>
          </a>
          <a href="${cfg.handles.behance.url}" target="_blank" rel="noopener" class="contact-strip-cell">
            <span class="cs-label">BEHANCE</span>
            <span class="cs-val">isumitrai <span>&nearr;</span></span>
          </a>
          <a href="${cfg.handles.substack.url}" target="_blank" rel="noopener" class="contact-strip-cell">
            <span class="cs-label">SUBSTACK</span>
            <span class="cs-val">isumitrai <span>&nearr;</span></span>
          </a>
          <a href="${cfg.handles.x.url}" target="_blank" rel="noopener" class="contact-strip-cell">
            <span class="cs-label">X / TWITTER</span>
            <span class="cs-val">isumitrai <span>&nearr;</span></span>
          </a>
        </div>
      `;
    });

    /* Scissors Intro Interaction (Home & About) */
    document.querySelectorAll('[data-scissors-root]').forEach((root) => {
      const wrap = root.querySelector('.scissors-wrap') || root;
      const trigger = root.querySelector('[data-scissors-trigger]');
      const foldBack = root.querySelector('[data-scissors-fold]');
      const extra = root.querySelector('[data-scissors-extra]');
      const hint = root.querySelector('.scissors-hint');
      if (!trigger || !extra) return;

      const setExpanded = (open) => {
        trigger.setAttribute('aria-expanded', String(open));
        wrap.classList.toggle('is-unfolded', open);
        extra.setAttribute('aria-hidden', String(!open));
        if (hint) hint.textContent = open ? 'Snipped open' : 'Cut to read more';
        if (!open) trigger.focus();
      };

      trigger.addEventListener('click', () => {
        const isOpen = trigger.getAttribute('aria-expanded') === 'true';
        setExpanded(!isOpen);
      });

      if (foldBack) {
        foldBack.addEventListener('click', () => setExpanded(false));
      }
    });

    /* Optional Accessible Coral Square Cursor (Toggleable) */
    const hasFineMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cursorDisabled = localStorage.getItem('folio_cursor') === 'off';

    if (hasFineMouse && !reducedMotion) {
      const marker = document.createElement('div');
      marker.className = 'coral-cursor-marker';
      marker.setAttribute('aria-hidden', 'true');
      if (cursorDisabled) marker.style.display = 'none';
      document.body.appendChild(marker);

      let mx = -100, my = -100, cx = -100, cy = -100;
      let active = !cursorDisabled;

      function loop() {
        if (active) {
          cx += (mx - cx) * 0.22;
          cy += (my - cy) * 0.22;
          marker.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        }
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);

      document.addEventListener('mousemove', (e) => {
        mx = e.clientX + 10;
        my = e.clientY + 10;
        if (active) marker.style.opacity = '1';
      }, { passive: true });

      document.addEventListener('mouseleave', () => {
        marker.style.opacity = '0';
      });

      document.querySelectorAll('[data-cursor-toggle]').forEach((btn) => {
        btn.textContent = active ? 'Marker: On' : 'Marker: Off';
        btn.setAttribute('aria-pressed', String(active));
        btn.addEventListener('click', () => {
          active = !active;
          localStorage.setItem('folio_cursor', active ? 'on' : 'off');
          marker.style.display = active ? 'block' : 'none';
          btn.textContent = active ? 'Marker: On' : 'Marker: Off';
          btn.setAttribute('aria-pressed', String(active));
        });
      });
    }

    /* Ensure consistent footer on all inner pages */
    const page = document.body.dataset.page;
    if (page && page !== 'index' && !document.querySelector('footer.home-footer')) {
      const container = document.querySelector('.inner-main') || document.querySelector('.note-reader-shell');
      if (container) {
        const footer = document.createElement('footer');
        footer.className = 'home-footer';
        footer.innerHTML = `
          <div class="home-footer-meta">
            <span>&copy; 2026 Sumit Rai</span>
            <span class="home-footer-dot" aria-hidden="true">&middot;</span>
            <span>New Delhi</span>
            <span class="home-footer-dot" aria-hidden="true">&middot;</span>
            <time id="liveClockText">IST</time>
          </div>
          <nav class="home-footer-actions" aria-label="Footer navigation">
            <a href="index.html" class="home-footer-contact">
              <span>Home [Esc]</span>
            </a>
            <a href="contact.html" class="home-footer-contact">
              <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.75" y="3" width="12.5" height="10" rx="2"/><path d="m2.5 4 5.5 4.25L13.5 4"/></svg>
              <span>Contact me</span>
            </a>
          </nav>
        `;
        container.appendChild(footer);
      }
    }

    /* Live Delhi Clock */
    function updateClock() {
      const el = document.getElementById('liveClockText');
      if (!el) return;
      try {
        el.textContent = new Date().toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }) + ' IST';
      } catch (e) {
        el.textContent = 'IST';
      }
    }
    updateClock();
    setInterval(updateClock, 30000);

    /* Copy contact details */
    document.querySelectorAll('[data-copy-email], [data-copy-phone]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.hasAttribute('data-copy-phone') ? window.SITE_CONFIG.phone : window.SITE_CONFIG.email;
        const label = btn.querySelector('.copy-action-label');
        if (!label) return;
        const original = label.textContent;
        try {
          await navigator.clipboard.writeText(value);
          label.textContent = 'Copied ✓';
          btn.setAttribute('aria-label', btn.hasAttribute('data-copy-phone') ? 'Phone number copied' : 'Email address copied');
        } catch {
          label.textContent = 'Copy unavailable';
        }
        window.setTimeout(() => {
          label.textContent = original;
          btn.setAttribute('aria-label', btn.hasAttribute('data-copy-phone') ? 'Copy phone number' : 'Copy email address');
        }, 1800);
      });
    });

    /* Click-to-Reveal Phone Number */
    document.querySelectorAll('[data-phone-reveal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const revealed = btn.getAttribute('aria-expanded') === 'true';
        if (revealed) {
          btn.setAttribute('aria-expanded', 'false');
          btn.textContent = 'Show number';
        } else {
          btn.setAttribute('aria-expanded', 'true');
          btn.innerHTML = `<a href="tel:${window.SITE_CONFIG.phone.replace(/\s+/g, '')}" onclick="event.stopPropagation()" style="color: inherit; text-decoration: none;">${window.SITE_CONFIG.phone}</a>`;
        }
      });
    });

    /* Interactive Featured Work Switcher inside Home Bento Tile */
    const bentoProjects = {
      community: {
        title: 'Community — Peer Learning & Engagement',
        desc: 'Student learning hub built around peer Q&A, shared course resources, and engagement.',
        img: './assets/proj_community.png',
        href: 'projects.html#community'
      },
      quayo: {
        title: 'Quayo Basket — Grocery App & Brand Identity',
        desc: 'Grocery mobile application paired with a brand identity system for rapid checkout.',
        img: './assets/proj_quayo.jpg',
        href: 'projects.html#quayo'
      },
      edumanage: {
        title: 'EduManage — Institution Dashboard & CMS',
        desc: 'Modern institution dashboard unifying academic operations, student records, and CMS workflows.',
        img: './assets/proj_edumanage.png',
        href: 'projects.html#edumanage'
      },
      musafir: {
        title: 'Musafir — Travel Marketplace Redesign',
        desc: 'Travel marketplace landing page redesigned for stronger conversion paths and destination discovery.',
        img: './assets/proj_musafir.png',
        href: 'projects.html#musafir'
      }
    };

    document.querySelectorAll('[data-bento-proj]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const p = bentoProjects[tab.dataset.bentoProj];
        if (!p) return;
        document.querySelectorAll('[data-bento-proj]').forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        const titleEl = document.getElementById('bentoProjTitle');
        const descEl = document.getElementById('bentoProjDesc');
        const imgEl = document.getElementById('bentoProjImg');
        const linkEl = document.getElementById('bentoProjLink');
        const mediaLink = document.getElementById('bentoProjMediaLink');
        if (titleEl) titleEl.textContent = p.title;
        if (descEl) descEl.textContent = p.desc;
        if (imgEl) { imgEl.src = p.img; imgEl.alt = p.title; }
        if (linkEl) linkEl.href = p.href;
        if (mediaLink) mediaLink.href = p.href;
      });
    });

    const workShowcase = document.querySelector('[data-work-showcase]');
    if (workShowcase) {
      const slides = [
        { name: 'Healthcare & AI', image: './assets/proj_healthcare.png', href: 'projects.html#healthcare', alt: 'Healthcare and AI digital brand experience' },
        { name: 'myPAT', image: './assets/proj_mypat.jpg', href: 'projects.html#mypat', alt: 'myPAT student landing page redesign' },
        { name: 'Musafir', image: './assets/proj_musafir.png', href: 'projects.html#musafir', alt: 'Musafir travel marketplace redesign' },
        { name: 'Community', image: './assets/proj_community.png', href: 'projects.html#community', alt: 'Community student learning platform' },
        { name: 'EduManage', image: './assets/proj_edumanage.png', href: 'projects.html#edumanage', alt: 'EduManage institution dashboard' },
        { name: 'Quayo Basket', image: './assets/proj_quayo.jpg', href: 'projects.html#quayo', alt: 'Quayo Basket grocery app' }
      ];
      let current = 0;
      const image = workShowcase.querySelector('[data-work-image]');
      const name = workShowcase.querySelector('[data-work-name]');
      setInterval(() => {
        current = (current + 1) % slides.length;
        const slide = slides[current];
        image.src = slide.image;
        image.alt = slide.alt;
        name.textContent = slide.name;
        workShowcase.href = slide.href;
      }, 3200);
    }

    const projectLinks = document.querySelectorAll('.project-jump-list a');
    const projectSections = Array.from(projectLinks, (link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
    if (projectLinks.length && projectSections.length) {
      const allProjectsLink = document.querySelector('[data-project-select="all"]');
      const setCurrentProject = (id, updateUrl = false) => {
        const showAll = id === 'all';
        projectSections.forEach((section) => {
          const selected = section.id === id;
          section.hidden = !showAll && !selected;
          section.classList.toggle('is-selected-project', selected && !showAll);
        });
        projectLinks.forEach((link) => {
          const active = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('is-current', active);
          if (active) link.setAttribute('aria-current', 'page');
          else link.removeAttribute('aria-current');
        });
        if (allProjectsLink) allProjectsLink.classList.toggle('is-current', showAll);
        if (updateUrl) history.replaceState(null, '', showAll ? location.pathname : `#${id}`);
        if (!showAll) window.scrollTo({ top: 0, behavior: 'smooth' });
      };
      projectLinks.forEach((link) => link.addEventListener('click', (event) => {
        event.preventDefault();
        setCurrentProject(link.hash.slice(1), true);
      }));
      allProjectsLink?.addEventListener('click', (event) => {
        event.preventDefault();
        setCurrentProject('all', true);
      });
      const initialId = window.location.hash.slice(1);
      setCurrentProject(projectSections.some((section) => section.id === initialId) ? initialId : 'all');
    }

    /* Subtle Scroll Reveal */
    const reveals = document.querySelectorAll('.reveal-on-scroll');
    if (!reducedMotion && 'IntersectionObserver' in window && reveals.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06 });
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }
  });

  /* Command Palette Live Filter & Backdrop Close */
  document.addEventListener('DOMContentLoaded', () => {
    const cmdModal = document.getElementById('cmdModal');
    const cmdInput = document.getElementById('cmdInput');
    if (cmdModal) {
      cmdModal.addEventListener('click', (e) => {
        if (e.target === cmdModal) {
          cmdModal.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    }
    if (cmdInput) {
      cmdInput.addEventListener('input', () => {
        const q = cmdInput.value.trim().toLowerCase();
        document.querySelectorAll('#cmdList .cmd-item').forEach((item) => {
          const match = item.textContent.toLowerCase().includes(q);
          item.style.display = match ? '' : 'none';
        });
      });
    }
  });

  /* Command Palette & Global Keyboard Shortcuts */
  document.addEventListener('keydown', (e) => {
    const cmdModal = document.getElementById('cmdModal');
    const gardenModal = document.getElementById('gardenModal');

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      if (cmdModal) {
        e.preventDefault();
        const open = cmdModal.classList.toggle('active');
        document.body.style.overflow = open ? 'hidden' : '';
        if (open) cmdModal.querySelector('input')?.focus();
      }
      return;
    }

    if (e.key === 'Escape') {
      if (gardenModal && gardenModal.classList.contains('active')) {
        window.closeGardenNote?.();
        return;
      }
      if (cmdModal && cmdModal.classList.contains('active')) {
        cmdModal.classList.remove('active');
        document.body.style.overflow = '';
        return;
      }
      if (document.body.dataset.page && document.body.dataset.page !== 'index') {
        window.location.href = 'index.html';
        return;
      }
    }

    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    const key = e.key.toLowerCase();
    if (key === 't') {
      toggleTheme();
      return;
    }

    const dest = window.SITE_CONFIG.shortcuts[key];
    if (dest) {
      window.location.href = dest;
    }
  });

  /* Global Note / Article Reader Modal */
  window.openGardenNote = function (noteId) {
    const list = window.GARDEN_DATA || [];
    const note = list.find((n) => n.id === noteId);
    const modal = document.getElementById('gardenModal');
    const body = document.getElementById('gardenModalBody');
    if (!note || !modal || !body) return;

    body.innerHTML = `
      <div class="modal-meta-row">
        <span class="mono-tag">${note.topic || note.category || 'Note'}</span>
        <span class="mono-muted">${note.date || ''} ${note.read ? '&middot; ' + note.read : ''}</span>
      </div>
      <h2 class="modal-title">${note.title}</h2>
      <div class="modal-prose">${note.content || '<p>This note is still taking shape.</p>'}</div>
    `;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.closeGardenNote = function () {
    const modal = document.getElementById('gardenModal');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
  };
})();
