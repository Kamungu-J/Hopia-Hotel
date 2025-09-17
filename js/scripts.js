// js/scripts.js
// Hopia Hotel interactions: mobile menu, modals, contact form and gallery lightbox.

document.addEventListener('DOMContentLoaded', function () {
  // Year placeholders in footer
  const yearEls = document.querySelectorAll('[id^="year"]');
  const thisYear = new Date().getFullYear();
  yearEls.forEach(el => el.textContent = thisYear);

  // Mobile nav toggle
  const navToggleButtons = document.querySelectorAll('#navToggle');
  navToggleButtons.forEach(btn => {
    btn.addEventListener('click', function () {
      const nav = document.getElementById('primaryNav');
      const list = nav.querySelector('.nav-list');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      if (list) list.classList.toggle('show');
    });
  });

  // Modal (confirmation) shared across pages
  const modal = document.getElementById('modal');
  const modalCloseBtns = document.querySelectorAll('.modal-close, .modal-ok');
  if (modal) {
    modalCloseBtns.forEach(b => b.addEventListener('click', hideModal));
    modal.addEventListener('click', function (e) {
      if (e.target === modal) hideModal();
    });
    function showModal() {
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      // Move focus to modal
      const ok = modal.querySelector('.modal-ok');
      if (ok) ok.focus();
    }
    function hideModal() {
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    // Contact form submission handling (if present on page)
    const form = document.getElementById('contactForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        // simple validation
        const name = form.querySelector('#name');
        const email = form.querySelector('#email');
        const message = form.querySelector('#message');

        if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
          // show a simple inline alert (accessible)
          alert('Please fill in all fields before sending.');
          return;
        }
        // Here you would normally post the form using fetch() to your server
        // For this assignment: show confirmation modal
        showModal();

        // optionally clear the form after a short delay
        setTimeout(() => form.reset(), 300);
      });
    }
  }

  // Gallery lightbox
  const galleryButtons = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  if (galleryButtons && lightbox) {
    galleryButtons.forEach(btn => {
      btn.addEventListener('click', function () {
        const src = btn.getAttribute('data-full');
        const alt = btn.querySelector('img').getAttribute('alt') || '';
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        lightboxCaption.textContent = alt;
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    });

    const lbClose = document.querySelector('.lightbox-close');
    lbClose && lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    function closeLightbox() {
      lightbox.setAttribute('aria-hidden', 'true');
      lightboxImg.src = '';
      document.body.style.overflow = '';
    }
  }

  // Keyboard accessibility: ESC to close modals/lightbox
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      const modalOpen = document.querySelector('.modal[aria-hidden="false"]');
      const lbOpen = document.querySelector('.lightbox[aria-hidden="false"]');
      if (modalOpen) modalOpen.setAttribute('aria-hidden', 'true');
      if (lbOpen) lbOpen.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  });

});
