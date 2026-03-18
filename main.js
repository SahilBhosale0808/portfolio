// Theme
function toggleTheme() {
  const html = document.documentElement;
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  document.getElementById('theme-icon').textContent = next === 'dark' ? '☀' : '☾';
  document.getElementById('theme-label').textContent = next === 'dark' ? 'Light' : 'Dark';
  localStorage.setItem('sb-theme', next);
}

function initTheme() {
  const saved = localStorage.getItem('sb-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  document.getElementById('theme-icon').textContent = saved === 'dark' ? '☀' : '☾';
  document.getElementById('theme-label').textContent = saved === 'dark' ? 'Light' : 'Dark';
}

// Scroll reveal
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Active nav on scroll
function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const a = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (a) a.classList.add('active');
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => observer.observe(s));
}

// Easter egg — type PARATA anywhere
function initEasterEgg() {
  const secret = 'PARATA';
  let typed = '';
  const toast = document.getElementById('easter-egg');

  document.addEventListener('keydown', (e) => {
    typed += e.key.toUpperCase();
    if (typed.length > secret.length) typed = typed.slice(-secret.length);
    if (typed === secret) {
      toast.setAttribute('aria-hidden', 'false');
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
        toast.setAttribute('aria-hidden', 'true');
      }, 3000);
      typed = '';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initReveal();
  initNavHighlight();
  initEasterEgg();
});
