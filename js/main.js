/* =============================================================
   MAIN.JS
   - Scroll-reveal (IntersectionObserver)
   - Journey CTA banner full-width fix
   ============================================================= */

(function () {
  'use strict';

  /* --- Scroll-reveal via IntersectionObserver --- */
  const animatedEls = document.querySelectorAll('[data-animate]');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    animatedEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    /* Fallback: show all immediately */
    animatedEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* --- Parallax-lite: slight vertical shift on pain image on scroll --- */
  const painImage = document.querySelector('.pain__image');
  if (painImage && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    window.addEventListener('scroll', function () {
      const rect = painImage.closest('.pain').getBoundingClientRect();
      const progress = 1 - (rect.top + rect.height) / (window.innerHeight + rect.height);
      const shift = (progress - 0.5) * 30;
      painImage.style.transform = 'translateY(' + shift + 'px)';
    }, { passive: true });
  }

})();
