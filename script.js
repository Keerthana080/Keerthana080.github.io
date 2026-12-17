/* ============================================================
   PORTFOLIO — script.js
   ✏️ Everything you need to edit is in the two blocks below:
      1) CONFIG   — email, LinkedIn, Formspree ID
      2) PROJECTS — your project cards
   ============================================================ */

/* 1) CONFIG — leave a value as '' to hide it */
const CONFIG = {
  email: '',                 // e.g. 'you@gmail.com'  → shows the email in Contact
  linkedin: '',              // e.g. 'https://linkedin.com/in/your-id'
  formspree: '',             // e.g. 'https://formspree.io/f/xabcdefg'
};

/* 2) PROJECTS — add, remove or edit cards here.
   image: pick a cover from assets/projects/ (ai-app, flutter-app, ml-model, deep-learning)
          or put your own screenshot there and use its file name.
   live:  leave '' if there is no live demo.                                          */
const PROJECTS = [
  {
    title: 'AI-Integrated App',
    desc: 'Replace with a short description of what this app does and who it is for.',
    tags: ['AI', 'API'],
    image: 'assets/projects/ai-app.svg',
    github: 'https://github.com/Keerthana080',
    live: '',
  },
  {
    title: 'Flutter Mobile App',
    desc: 'Replace with a short description of what this app does and who it is for.',
    tags: ['Flutter', 'Dart'],
    image: 'assets/projects/flutter-app.svg',
    github: 'https://github.com/Keerthana080',
    live: '',
  },
  {
    title: 'Machine Learning Project',
    desc: 'Replace with a short description of the problem, the data and the model.',
    tags: ['Python', 'Machine Learning'],
    image: 'assets/projects/ml-model.svg',
    github: 'https://github.com/Keerthana080',
    live: '',
  },
  {
    title: 'Deep Learning Project',
    desc: 'Replace with a short description of the network and what it predicts.',
    tags: ['Python', 'Deep Learning'],
    image: 'assets/projects/deep-learning.svg',
    github: 'https://github.com/Keerthana080',
    live: '',
  },
];

/* ───────────────────────── code below needs no editing ───────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  renderProjects();      // must run before scroll-reveal so cards get animated
  applyConfig();
  initNavbar();
  initThemeToggle();
  initTypingEffect();
  initScrollReveal();
  initScrollSpy();
  initContactForm();
  initBackToTop();
  initHamburger();
});

/* Build project cards from PROJECTS */
function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  grid.innerHTML = PROJECTS.map(p => `
    <article class="project-card reveal">
      <div class="project-img"><img src="${esc(p.image)}" alt="${esc(p.title)} cover" loading="lazy" /></div>
      <div class="project-body">
        <h3 class="project-title">${esc(p.title)}</h3>
        <p class="project-desc">${esc(p.desc)}</p>
        <div class="project-tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
        <div class="project-links">
          ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener" class="proj-link"><i class="fa-brands fa-github"></i> Code</a>` : ''}
          ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener" class="proj-link primary"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>` : ''}
        </div>
      </div>
    </article>`).join('');
}

/* Show email / LinkedIn only when provided */
function applyConfig() {
  if (CONFIG.email) {
    document.getElementById('emailItem').hidden = false;
    const a = document.getElementById('emailLink');
    a.href = 'mailto:' + CONFIG.email;
    a.textContent = CONFIG.email;
  }
  if (CONFIG.linkedin) {
    const l = document.getElementById('linkedinLink');
    l.href = CONFIG.linkedin;
    l.hidden = false;
  }
}

function initNavbar() {
  const nav = document.getElementById('navbar');
  const on = () => nav.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', on, { passive: true });
  on();
}

function initHamburger() {
  const burger = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.classList.toggle('open', open);
  });
  links.querySelectorAll('.nav-link').forEach(l =>
    l.addEventListener('click', () => { links.classList.remove('open'); burger.classList.remove('open'); }));
}

/* Light by default; choice remembered */
function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const root = document.documentElement;
  const get = () => { try { return localStorage.getItem('portfolio-theme-v2'); } catch (e) { return null; } };
  const set = (t) => { try { localStorage.setItem('portfolio-theme-v2', t); } catch (e) {} };
  const apply = (t) => {
    root.setAttribute('data-theme', t);
    set(t);
    icon.className = t === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  };
  apply(get() || 'light');
  toggle.addEventListener('click', () => apply(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));
}

/* Typing effect — ✏️ edit the roles */
function initTypingEffect() {
  const el = document.getElementById('typedText');
  const roles = ['AI-integrated apps.', 'Flutter apps.', 'ML & deep learning models.', 'graphics & visuals.', 'stories on Substack.'];
  let r = 0, c = 0, del = false;
  (function tick() {
    const w = roles[r];
    c += del ? -1 : 1;
    el.textContent = w.slice(0, c);
    let d = del ? 40 : 80;
    if (!del && c === w.length) { del = true; d = 1700; }
    else if (del && c === 0) { del = false; r = (r + 1) % roles.length; d = 350; }
    setTimeout(tick, d);
  })();
}

function initScrollReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', () => {
    const y = window.scrollY + 120;
    let cur = '';
    sections.forEach(s => { if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) cur = s.id; });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + cur));
  }, { passive: true });
}

/* Contact form: Formspree if configured, else opens the visitor's email app */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const say = (msg, color) => { status.textContent = msg; status.style.color = color; setTimeout(() => status.textContent = '', 7000); };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));

    if (!CONFIG.formspree) {
      if (CONFIG.email) {
        const body = `${data.message}\n\n— ${data.name} (${data.email})`;
        window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(data.subject || 'Hello from your portfolio')}&body=${encodeURIComponent(body)}`;
      } else {
        say('Contact form is not connected yet.', 'var(--red)');
      }
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending…';
    try {
      const res = await fetch(CONFIG.formspree, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) { say("✓ Message sent! I'll get back to you soon.", 'var(--green)'); form.reset(); }
      else say('✗ Something went wrong. Please try again.', 'var(--red)');
    } catch (err) {
      say('✗ Network error. Please try again.', 'var(--red)');
    }
    btn.disabled = false;
    btn.innerHTML = original;
  });
}

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 500), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
