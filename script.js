const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.main-nav');

if (toggle && menu) {
  const label = toggle.querySelector('.sr-only');

  const setMenuOpen = (isOpen) => {
    toggle.setAttribute('aria-expanded', String(isOpen));
    menu.classList.toggle('open', isOpen);

    if (label) {
      label.textContent = isOpen ? 'Fechar menu' : 'Abrir menu';
    }
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      setMenuOpen(false);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      toggle.focus();
    }
  });
}

const reveals = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach((element) => revealObserver.observe(element));
} else {
  reveals.forEach((element) => element.classList.add('is-visible'));
}

const dialog = document.querySelector('[data-lightbox-dialog]');
const dialogImage = dialog?.querySelector('img');
const dialogClose = document.querySelector('[data-lightbox-close]');

document.querySelectorAll('[data-lightbox] button').forEach((button) => {
  button.addEventListener('click', () => {
    if (!dialog || !dialogImage) return;

    const sourceImage = button.querySelector('img');
    if (!sourceImage) return;

    dialogImage.src = sourceImage.currentSrc || sourceImage.src;
    dialogImage.alt = sourceImage.alt;

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    }
  });
});

if (dialogClose && dialog) {
  dialogClose.addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();

const contactSection = document.querySelector('.contact');

if (contactSection && window.matchMedia('(hover: hover)').matches) {
  contactSection.addEventListener('pointermove', (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = contactSection.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 12;

    contactSection.style.setProperty('--viewfinder-x', `${x.toFixed(2)}px`);
    contactSection.style.setProperty('--viewfinder-y', `${y.toFixed(2)}px`);
  });

  contactSection.addEventListener('pointerleave', () => {
    contactSection.style.setProperty('--viewfinder-x', '0px');
    contactSection.style.setProperty('--viewfinder-y', '0px');
  });
}

const trabalhosLink = document.querySelector('.main-nav a[href="#trabalhos"]');
if (trabalhosLink) {
  trabalhosLink.addEventListener('click', (event) => {
    event.preventDefault();
    const trabalhos = document.getElementById('trabalhos');
    if (!trabalhos) return;

    const top = trabalhos.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: 'smooth' });
    window.history.pushState(null, '', '#trabalhos');
  });
}

// Cada cartão acadêmico já é um link HTML real com target="_blank".
// Não adicionamos listeners ou camadas JavaScript que possam interceptar o clique.
document.querySelectorAll('.academic-card').forEach((card) => {
  card.addEventListener('click', (event) => {
    event.preventDefault();
    window.open(card.href, '_blank', 'noopener,noreferrer');
  });
});
