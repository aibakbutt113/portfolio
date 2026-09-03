// Mobile navigation toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIconOpen = document.getElementById('icon-open');
const menuIconClose = document.getElementById('icon-close');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden');
    menuIconOpen.classList.toggle('hidden');
    menuIconClose.classList.toggle('hidden');
    menuBtn.setAttribute('aria-expanded', String(!isOpen));
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuIconOpen.classList.remove('hidden');
      menuIconClose.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Active nav-link highlighting on scroll
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const highlightNav = () => {
  let currentId = '';
  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle('text-orange-500', link.getAttribute('href') === `#${currentId}`);
    link.classList.toggle('text-neutral-900', link.getAttribute('href') !== `#${currentId}`);
  });
};

window.addEventListener('scroll', highlightNav);
highlightNav();

// Resume section: clicking a tab button swaps the right-side panel
const resumeTabBtns = document.querySelectorAll('.resume-tab-btn');
const resumePanels = document.querySelectorAll('.resume-panel');

if (resumeTabBtns.length && resumePanels.length) {
  resumeTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');

      resumeTabBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('bg-ink', isActive);
        b.classList.toggle('text-white', isActive);
        b.classList.toggle('bg-white', !isActive);
        b.classList.toggle('text-ink', !isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });

      resumePanels.forEach((panel) => {
        panel.classList.toggle('hidden', panel.getAttribute('data-panel') !== target);
      });
    });
  });
}

// Scroll-reveal animations (AOS - Animate On Scroll)
if (window.AOS) {
  AOS.init({
    duration: 700,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
    anchorPlacement: 'top-bottom',
  });
}

// Footer year
const yearEl = document.getElementById('current-year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// "Back to top" button
const backToTop = document.getElementById('back-to-top');
if (backToTop) {
  backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
