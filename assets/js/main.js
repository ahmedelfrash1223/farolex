/* FAROLEX – site scripts (requires Bootstrap 5 bundle) */
(function () {
  'use strict';

  // Navbar: transparent over the hero, solid after scrolling
  var nav = document.querySelector('.fx-navbar');
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal-on-scroll animations
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Forms (Contact + Request a PDA): Bootstrap validation, then a success message.
  // NOTE for the developer: connect the submit to your backend / email service
  // (e.g. a PHP mailer, Formspree, or an API endpoint) where marked below.
  document.querySelectorAll('form.js-form').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        event.stopPropagation();
        form.classList.add('was-validated');
        var firstInvalid = form.querySelector(':invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // TODO: send the data, e.g.
      // fetch(form.action, { method: 'POST', body: new FormData(form) })

      var success = document.getElementById(form.dataset.success);
      if (success) {
        var ref = success.querySelector('[data-ref]');
        if (ref) ref.textContent = 'PDA-' + Date.now().toString().slice(-6);
        form.classList.add('d-none');
        success.classList.add('show');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  document.querySelectorAll('[data-reset-form]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var form = document.getElementById(btn.dataset.resetForm);
      var success = btn.closest('.form-success');
      if (!form) return;
      form.reset();
      form.classList.remove('was-validated', 'd-none');
      if (success) success.classList.remove('show');
    });
  });
})();
