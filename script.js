document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Sticky header shrink ---------- */
  var header = document.getElementById('header');
  function onScroll() {
    if (window.scrollY > 12) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var mobileNav = document.getElementById('mobile-nav');

  function closeMobileNav() {
    mobileNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  navToggle.addEventListener('click', function () {
    var isOpen = mobileNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMobileNav);
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Service card accordion ---------- */
  document.querySelectorAll('.service-card-trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.service-card');
      var isOpen = card.classList.contains('is-open');

      // close any other open card for a tidier single-open behaviour
      document.querySelectorAll('.service-card.is-open').forEach(function (openCard) {
        if (openCard !== card) {
          openCard.classList.remove('is-open');
          openCard.querySelector('.service-card-trigger').setAttribute('aria-expanded', 'false');
        }
      });

      card.classList.toggle('is-open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* ---------- File upload label ---------- */
  var fileInput = document.getElementById('upload');
  var fileText = document.getElementById('file-upload-text');
  if (fileInput) {
    fileInput.addEventListener('change', function () {
      if (fileInput.files.length === 0) {
        fileText.textContent = 'Odaberite datoteke (DWG, DXF, PDF, JPG, PNG)';
      } else if (fileInput.files.length === 1) {
        fileText.textContent = fileInput.files[0].name;
      } else {
        fileText.textContent = fileInput.files.length + ' datoteka odabrano';
      }
    });
  }

  /* ---------- Contact form ----------
     Forma je pripremljena za Netlify Forms (data-netlify="true" u HTML-u)
     i šalje se kao običan POST prema action="/hvala.html". JS ovdje samo
     blokira slanje ako obavezna polja nisu ispunjena — ne presreće samu
     predaju, jer stvarno slanje i preusmjeravanje na stranicu zahvale
     mora odraditi hosting servis (Netlify) ili alternativni backend
     (Formspree, Web3Forms i sl. — vidi README.md).
  ------------------------------------------------------------------ */
  var form = document.getElementById('contact-form');

  if (form) {
    form.addEventListener('submit', function (e) {
      if (!form.checkValidity()) {
        e.preventDefault();
        form.reportValidity();
      }
      // Valjana forma: pušta se zadana HTML predaja (POST na action).
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

});
