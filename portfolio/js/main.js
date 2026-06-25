// ─── LANGUAGE TOGGLE ──────────────────────────────────
const html = document.documentElement;
const toggle = document.getElementById('langToggle');
let isEN = false;

function setLang(en) {
  isEN = en;
  html.lang = en ? 'en' : 'fa';
  html.dir = en ? 'ltr' : 'rtl';
  toggle.textContent = en ? 'فا' : 'EN';

  document.querySelectorAll('[data-fa][data-en]').forEach(el => {
    el.textContent = en ? el.dataset.en : el.dataset.fa;
  });

  // Hero name visibility
  const nameFA = document.querySelector('.name-fa');
  const nameEN = document.querySelector('.name-en');
  if (nameFA && nameEN) {
    nameFA.style.display = en ? 'none' : 'block';
    nameEN.style.display = en ? 'block' : 'none';
  }
}

toggle.addEventListener('click', () => setLang(!isEN));

// ─── SCROLL ANIMATIONS ────────────────────────────────
const fadeEls = document.querySelectorAll(
  '.hero-inner, .skill-group, .timeline-item, .project-card, .edu-item, .contact-item'
);

fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

fadeEls.forEach(el => observer.observe(el));

// ─── NAV ACTIVE LINK ──────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.style.color = 'var(--rose-d)';
          }
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(s => navObserver.observe(s));
