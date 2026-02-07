/* ============================================
   SCREAMING O LANDING PAGE - SHARED JS
   Scroll Reveal + FAQ Accordion
   ============================================ */

(function () {
  'use strict';

  /* ---------- Scroll Reveal ---------- */
  function initReveal() {
    var items = document.querySelectorAll('.so-reveal');
    if (!items.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var delay = parseInt(entry.target.getAttribute('data-delay') || '0', 10);
          setTimeout(function () {
            entry.target.classList.add('is-visible');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    items.forEach(function (item) { observer.observe(item); });
  }

  /* ---------- FAQ Accordion ---------- */
  function initAccordion() {
    var triggers = document.querySelectorAll('.so-accordion-trigger');
    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var item = this.closest('.so-accordion-item');
        var isOpen = item.classList.contains('is-open');

        // Close all siblings
        var parent = item.parentElement;
        if (parent) {
          parent.querySelectorAll('.so-accordion-item.is-open').forEach(function (openItem) {
            openItem.classList.remove('is-open');
          });
        }

        // Toggle current
        if (!isOpen) {
          item.classList.add('is-open');
        }
      });
    });
  }

  /* ---------- Init ---------- */
  function init() {
    initReveal();
    initAccordion();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
