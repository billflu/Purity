// Purity Linen Services — app.js
(function () {
  'use strict';

  // ── Helpers ────────────────────────────────────────────────
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Footer year ────────────────────────────────────────────
  var yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ── Header scroll effect ───────────────────────────────────
  var header = document.getElementById('site-header');

  function onScroll() {
    if (!header) return;
    if (window.scrollY > 10) {
      header.classList.add('site-header--scrolled');
    } else {
      header.classList.remove('site-header--scrolled');
    }
    updateActiveNav();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  // ── Mobile hamburger ───────────────────────────────────────
  var hamburger = document.getElementById('hamburger');
  var siteNav   = document.getElementById('site-nav');

  function openNav() {
    siteNav.classList.add('is-open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.addEventListener('keydown', onNavKeydown);
    document.addEventListener('click', onOutsideClick, true);
  }

  function closeNav() {
    siteNav.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.removeEventListener('keydown', onNavKeydown);
    document.removeEventListener('click', onOutsideClick, true);
  }

  function onNavKeydown(e) {
    if (e.key === 'Escape') {
      closeNav();
      hamburger.focus();
    }
  }

  function onOutsideClick(e) {
    if (!siteNav.contains(e.target) && !hamburger.contains(e.target)) {
      closeNav();
    }
  }

  if (hamburger && siteNav) {
    hamburger.addEventListener('click', function () {
      var isOpen = hamburger.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeNav();
      } else {
        openNav();
      }
    });

    // Close nav when a link is clicked (mobile scroll)
    siteNav.querySelectorAll('.nav__link').forEach(function (link) {
      link.addEventListener('click', function () {
        closeNav();
      });
    });
  }

  // ── Active nav link on scroll ──────────────────────────────
  var sections = Array.from(document.querySelectorAll('section[id]'));
  var navLinks  = Array.from(document.querySelectorAll('.nav__link'));

  function updateActiveNav() {
    var scrollY = window.scrollY + 90; // offset for fixed header
    var current = '';

    sections.forEach(function (sec) {
      if (sec.offsetTop <= scrollY) {
        current = sec.id;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('is-active');
      var href = link.getAttribute('href');
      if (href === '#' + current) {
        link.classList.add('is-active');
      }
    });
  }

  // ── Stat counters (IntersectionObserver) ───────────────────
  var statEls = Array.from(document.querySelectorAll('.stat-item__number[data-target]'));

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function animateCounter(el) {
    var target  = parseFloat(el.getAttribute('data-target'));
    var suffix  = el.getAttribute('data-suffix') || '';
    var duration = 1600;

    if (prefersReducedMotion) {
      el.textContent = target.toLocaleString() + suffix;
      return;
    }

    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var elapsed  = timestamp - startTime;
      var progress = Math.min(elapsed / duration, 1);
      var value    = Math.round(easeOutCubic(progress) * target);
      el.textContent = value.toLocaleString() + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window && statEls.length) {
    var statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    statEls.forEach(function (el) {
      statsObserver.observe(el);
    });
  } else {
    // Fallback — no observer support
    statEls.forEach(function (el) {
      var target = parseFloat(el.getAttribute('data-target'));
      var suffix = el.getAttribute('data-suffix') || '';
      el.textContent = target.toLocaleString() + suffix;
    });
  }

  // ── Contact form validation ────────────────────────────────
  var form       = document.getElementById('contact-form');
  var formStatus = document.getElementById('form-status');

  var rules = {
    'field-name':    { required: true, label: 'Full Name' },
    'field-email':   { required: true, label: 'Email', email: true },
    'field-company': { required: true, label: 'Facility / Company' },
    'field-message': { required: true, label: 'Message' }
  };

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(fieldId, msg) {
    var input = document.getElementById(fieldId);
    var errorEl = document.getElementById('error-' + fieldId.replace('field-', ''));
    if (input) {
      input.classList.add('is-invalid');
      input.setAttribute('aria-describedby', 'error-' + fieldId.replace('field-', ''));
    }
    if (errorEl) {
      errorEl.textContent = msg;
    }
  }

  function clearError(fieldId) {
    var input = document.getElementById(fieldId);
    var errorEl = document.getElementById('error-' + fieldId.replace('field-', ''));
    if (input) {
      input.classList.remove('is-invalid');
      input.removeAttribute('aria-describedby');
    }
    if (errorEl) {
      errorEl.textContent = '';
    }
  }

  function clearAllErrors() {
    Object.keys(rules).forEach(function (id) {
      clearError(id);
    });
    formStatus.textContent = '';
    formStatus.className = 'form__status';
  }

  function validateForm() {
    var valid = true;
    Object.keys(rules).forEach(function (id) {
      var rule  = rules[id];
      var input = document.getElementById(id);
      if (!input) return;
      var val = input.value.trim();

      if (rule.required && !val) {
        setError(id, rule.label + ' is required.');
        valid = false;
      } else if (rule.email && val && !emailRe.test(val)) {
        setError(id, 'Please enter a valid email address.');
        valid = false;
      } else {
        clearError(id);
      }
    });
    return valid;
  }

  // Inline validation on blur
  if (form) {
    Object.keys(rules).forEach(function (id) {
      var input = document.getElementById(id);
      if (!input) return;
      input.addEventListener('blur', function () {
        var rule = rules[id];
        var val  = input.value.trim();
        if (rule.required && !val) {
          setError(id, rule.label + ' is required.');
        } else if (rule.email && val && !emailRe.test(val)) {
          setError(id, 'Please enter a valid email address.');
        } else {
          clearError(id);
        }
      });
      input.addEventListener('input', function () {
        if (input.classList.contains('is-invalid')) {
          clearError(id);
        }
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearAllErrors();

      if (!validateForm()) {
        // Focus the first invalid field
        var firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        formStatus.textContent = 'Please correct the errors above and try again.';
        formStatus.className = 'form__status form__status--error';
        return;
      }

      // Simulated submission — replace with real backend call
      var submitBtn = form.querySelector('[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending\u2026';

      setTimeout(function () {
        formStatus.textContent = 'Thank you! Your message has been sent. We\u2019ll be in touch shortly.';
        formStatus.className = 'form__status form__status--success';
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
        formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 900);
    });
  }

})();
