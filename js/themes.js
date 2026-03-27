/* =============================================================
   THEMES.JS
   Troca de paleta de cores via data-theme no <body>
   Persiste escolha no localStorage
   ============================================================= */

(function () {
  'use strict';

  var STORAGE_KEY = 'pilates-theme';
  var body        = document.body;
  var header      = document.getElementById('site-header');
  var themeBtns   = document.querySelectorAll('.theme-btn[data-theme]');

  /* ---- Aplica tema ---- */
  function applyTheme(theme) {
    if (theme) {
      body.setAttribute('data-theme', theme);
    } else {
      body.removeAttribute('data-theme');
    }

    /* Atualiza estado ativo dos botões */
    themeBtns.forEach(function (btn) {
      var isActive = btn.getAttribute('data-theme') === theme;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    /* Persiste preferência */
    try {
      if (theme) {
        localStorage.setItem(STORAGE_KEY, theme);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (e) { /* localStorage bloqueado (modo privado etc) */ }
  }

  /* ---- Clique nos botões ---- */
  themeBtns.forEach(function (btn) {
    btn.setAttribute('role', 'button');
    btn.setAttribute('aria-pressed', 'false');

    btn.addEventListener('click', function () {
      var theme = btn.getAttribute('data-theme');
      var currentTheme = body.getAttribute('data-theme');

      /* Clicar no tema ativo remove o tema (volta ao padrão teal) */
      applyTheme(currentTheme === theme ? null : theme);
    });
  });

  /* ---- Header: adiciona classe ao rolar ---- */
  if (header) {
    var ticking = false;

    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(function () {
          header.classList.toggle('is-scrolled', window.scrollY > 10);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ---- Restaura tema salvo ---- */
  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved) applyTheme(saved);
  } catch (e) { }

})();
