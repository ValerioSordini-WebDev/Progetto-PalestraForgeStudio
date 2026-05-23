// ===== SMOOTH SCROLL =====
function scrollTo(selector) {
  const el = document.querySelector(selector);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// ===== MOBILE MENU =====
let menuOpen = false;
function toggleMenu() {
  menuOpen = !menuOpen;
  const menu = document.getElementById('mobile-menu');
  const iconMenu = document.getElementById('icon-menu');
  const iconClose = document.getElementById('icon-close');
  menu.classList.toggle('open', menuOpen);
  iconMenu.style.display = menuOpen ? 'none' : 'block';
  iconClose.style.display = menuOpen ? 'block' : 'none';
}
function closeMenu() {
  menuOpen = false;
  document.getElementById('mobile-menu').classList.remove('open');
  document.getElementById('icon-menu').style.display = 'block';
  document.getElementById('icon-close').style.display = 'none';
}

// ===== HERO ENTRANCE =====
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.getElementById('hero-line').classList.add('loaded');
    document.getElementById('hero-tag').classList.add('loaded');
    document.getElementById('hero-h1').classList.add('loaded');
    document.getElementById('hero-sub').classList.add('loaded');
    document.getElementById('hero-ctas').classList.add('loaded');
    document.getElementById('hero-stats').classList.add('loaded');
    document.getElementById('hero-scroll').classList.add('loaded');
  }, 80);
});

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
  revealObserver.observe(el);
});

// ===== LIGHTBOX =====
function openLightbox(src) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}
// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// ===== CONTACT FORM =====
function submitForm(e) {
  e.preventDefault();
  const btn = document.getElementById('submit-btn');
  const spinner = document.getElementById('form-spinner');
  const submitText = document.getElementById('submit-text');

  btn.disabled = true;
  spinner.style.display = 'block';
  submitText.style.display = 'none';

  setTimeout(() => {
    document.getElementById('contact-form').style.display = 'none';
    const success = document.getElementById('form-success');
    success.style.display = 'flex';
  }, 1200);
}
