/* =============================================================
   I18N.JS
   Sistema de internacionalização PT-BR / EN-US
   - Dicionário de traduções
   - Aplica textos via atributos data-i18n, data-i18n-html,
     data-i18n-placeholder, data-i18n-alt, data-i18n-aria
   - Persiste idioma no localStorage
   - Expõe window.i18n.t(key) para uso em outros scripts
   ============================================================= */

(function () {
  'use strict';

  /* ================================================================
     DICIONÁRIO
  ================================================================ */
  var translations = {

    /* ---------- PORTUGUÊS (BR) ---------- */
    pt: {
      /* página */
      'page.title': 'Pilates Studio | Descubra o Poder Transformador',

      /* header */
      'header.themeLabel': 'Tema',
      'theme.pink':   'Rosa',
      'theme.yellow': 'Amarelo',
      'theme.purple': 'Roxo',

      /* hero */
      'hero.title':    'Descubra o poder<br><span class="hero__title--accent">transformador</span> do<br>Pilates',
      'hero.subtitle': 'Agende a sua <strong class="hero__highlight">aula experimental gratuita</strong> agora mesmo!',
      'hero.cta':      'Comece sua aula hoje',
      'hero.imageAlt': 'Mulher praticando Pilates em posição elegante',

      /* journey */
      'journey.title':       'Sua Jornada de Transformação com o Pilates',
      'journey.card1.title': 'Agendamento de Aula Experimental',
      'journey.card1.text':  'Reserve sua vaga para a experiência que pode transformar seu corpo.',
      'journey.card2.title': 'Anamnese Personalizada',
      'journey.card2.text':  'Conhecemos você, suas necessidades e seus objetivos.',
      'journey.card3.title': 'Plano Sob Medida',
      'journey.card3.text':  'Desenvolvemos um plano personalizado para atender as suas metas.<br><em>(Escolha o melhor formato para você: Aulas Individual ou Aulas Coletivas com no máximo 3 pessoas.)</em>',
      'journey.card4.title': 'Acompanhamento Constante',
      'journey.card4.text':  'Estamos com você a cada passo do caminho, ajustando e otimizando para atingir seus resultados.',
      'journey.cta':         'Agende sua aula experimental',

      /* pain */
      'pain.title':    'Se você trabalha o dia inteiro sentado, é um atleta ou sofre com dores musculares, o Pilates pode ser a solução de todas essas dores:',
      'pain.item1':    'Dores nas Costas',
      'pain.item2':    'Problemas de Postura',
      'pain.item3':    'Lesões e Recuperação',
      'pain.item4':    'Mobilidade Limitada',
      'pain.item5':    'Falta de condicionamento Físico',
      'pain.item6':    'Stress e Tensão',
      'pain.item7':    'Saúde Mental',
      'pain.item8':    'Melhorias da qualidade de vida',
      'pain.item9':    'Prevenção de Lesões',
      'pain.cta':      'Experimente o Pilates agora',
      'pain.imageAlt': 'Mulher praticando Pilates no reformer',

      /* modal */
      'modal.close':         'Fechar modal',
      'modal.title':         'Agende sua Aula Experimental Gratuita',
      'modal.subtitle':      'Preencha os dados abaixo e entraremos em contato para confirmar sua aula!',
      'modal.name.label':    'Nome completo',
      'modal.name.placeholder': 'Ex: Maria da Silva',
      'modal.email.label':   'E-mail',
      'modal.email.placeholder': 'Ex: maria@email.com',
      'modal.phone.label':   'Telefone / WhatsApp',
      'modal.phone.placeholder': '(11) 99999-9999',
      'modal.submit':        'Quero minha aula gratuita!',
      'modal.privacy':       'Seus dados estão seguros. Não fazemos spam.',
      'modal.success.title': 'Perfeito! Recebemos seu contato.',
      'modal.success.text':  'Em breve entraremos em contato para confirmar sua aula experimental gratuita. Fique de olho no seu WhatsApp!',

      /* validações */
      'validation.name.required':   'Por favor, informe seu nome completo.',
      'validation.name.minLength':  'O nome deve ter pelo menos 3 caracteres.',
      'validation.name.invalid':    'O nome não pode conter números ou caracteres especiais.',
      'validation.name.fullName':   'Informe seu nome e sobrenome.',
      'validation.email.required':  'Por favor, informe seu e-mail.',
      'validation.email.invalid':   'Informe um e-mail válido. Ex: nome@email.com',
      'validation.phone.required':  'Por favor, informe seu telefone com DDD.',
      'validation.phone.short':     'Informe um telefone válido com DDD. Ex: (11) 99999-9999',
      'validation.phone.long':      'Telefone inválido.',
      'validation.phone.ddd':       'DDD inválido.',
    },

    /* ---------- ENGLISH (US) ---------- */
    en: {
      /* page */
      'page.title': 'Pilates Studio | Discover the Transforming Power',

      /* header */
      'header.themeLabel': 'Theme',
      'theme.pink':   'Pink',
      'theme.yellow': 'Yellow',
      'theme.purple': 'Purple',

      /* hero */
      'hero.title':    'Discover the <span class="hero__title--accent">Transforming</span><br>Power of Pilates',
      'hero.subtitle': 'Schedule your <strong class="hero__highlight">free trial class</strong> right now!',
      'hero.cta':      'Start your class today',
      'hero.imageAlt': 'Woman doing an elegant Pilates pose',

      /* journey */
      'journey.title':       'Your Transformation Journey with Pilates',
      'journey.card1.title': 'Trial Class Scheduling',
      'journey.card1.text':  'Reserve your spot for the experience that can transform your body.',
      'journey.card2.title': 'Personalized Assessment',
      'journey.card2.text':  'We get to know you, your needs and your goals.',
      'journey.card3.title': 'Custom Plan',
      'journey.card3.text':  'We develop a personalized plan to meet your goals.<br><em>(Choose the best format: Individual Classes or Group Classes with up to 3 people.)</em>',
      'journey.card4.title': 'Ongoing Support',
      'journey.card4.text':  'We are with you every step of the way, adjusting and optimizing to help you reach your results.',
      'journey.cta':         'Schedule your trial class',

      /* pain */
      'pain.title':    'Whether you sit at a desk all day, are an athlete, or suffer from muscle pain — Pilates can be the solution to all of this:',
      'pain.item1':    'Back Pain',
      'pain.item2':    'Posture Problems',
      'pain.item3':    'Injuries & Recovery',
      'pain.item4':    'Limited Mobility',
      'pain.item5':    'Lack of Physical Conditioning',
      'pain.item6':    'Stress & Tension',
      'pain.item7':    'Mental Health',
      'pain.item8':    'Quality of Life Improvement',
      'pain.item9':    'Injury Prevention',
      'pain.cta':      'Try Pilates now',
      'pain.imageAlt': 'Woman using Pilates reformer equipment',

      /* modal */
      'modal.close':         'Close modal',
      'modal.title':         'Schedule Your Free Trial Class',
      'modal.subtitle':      'Fill in the details below and we will contact you to confirm your class!',
      'modal.name.label':    'Full name',
      'modal.name.placeholder': 'E.g.: Jane Smith',
      'modal.email.label':   'Email',
      'modal.email.placeholder': 'E.g.: jane@email.com',
      'modal.phone.label':   'Phone / WhatsApp',
      'modal.phone.placeholder': '(11) 99999-9999',
      'modal.submit':        'I want my free class!',
      'modal.privacy':       'Your data is safe. We do not spam.',
      'modal.success.title': 'Perfect! We received your message.',
      'modal.success.text':  'We will reach out soon to confirm your free trial class. Keep an eye on your WhatsApp!',

      /* validations */
      'validation.name.required':   'Please enter your full name.',
      'validation.name.minLength':  'Name must be at least 3 characters.',
      'validation.name.invalid':    'Name cannot contain numbers or special characters.',
      'validation.name.fullName':   'Please enter your first and last name.',
      'validation.email.required':  'Please enter your email address.',
      'validation.email.invalid':   'Please enter a valid email. E.g.: name@email.com',
      'validation.phone.required':  'Please enter your phone number with area code.',
      'validation.phone.short':     'Please enter a valid phone with area code. E.g.: (11) 99999-9999',
      'validation.phone.long':      'Invalid phone number.',
      'validation.phone.ddd':       'Invalid area code.',
    }
  };

  /* ================================================================
     ESTADO
  ================================================================ */
  var STORAGE_KEY  = 'pilates-lang';
  var currentLang  = 'pt';

  /* ================================================================
     FUNÇÃO PRINCIPAL: traduz a página
  ================================================================ */
  function applyLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;

    var dict = translations[lang];

    /* <html lang="..."> */
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en-US';

    /* <title> */
    document.title = dict['page.title'] || document.title;

    /* data-i18n → textContent */
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    /* data-i18n-html → innerHTML */
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    /* data-i18n-placeholder → placeholder */
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.placeholder = dict[key];
    });

    /* data-i18n-alt → alt */
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) el.alt = dict[key];
    });

    /* data-i18n-aria → aria-label */
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });

    /* Atualiza estado visual dos botões de idioma */
    document.querySelectorAll('.lang-btn[data-lang]').forEach(function (btn) {
      var isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('lang-btn--active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    /* Persiste */
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  /* ================================================================
     EVENTOS DOS BOTÕES
  ================================================================ */
  document.querySelectorAll('.lang-btn[data-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var lang = btn.getAttribute('data-lang');
      if (lang !== currentLang) applyLanguage(lang);
    });
  });

  /* ================================================================
     API PÚBLICA: window.i18n.t(key)
     Usada pelo modal.js para mensagens de validação dinâmicas
  ================================================================ */
  window.i18n = {
    t: function (key) {
      return (translations[currentLang] && translations[currentLang][key]) || key;
    },
    lang: function () {
      return currentLang;
    }
  };

  /* ================================================================
     INICIALIZAÇÃO: restaura idioma salvo ou detecta o do navegador
  ================================================================ */
  (function init() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}

    if (saved && translations[saved]) {
      applyLanguage(saved);
    } else {
      /* Detecta idioma do navegador — se for en, aplica inglês */
      var browserLang = (navigator.language || navigator.userLanguage || 'pt').toLowerCase();
      applyLanguage(browserLang.startsWith('en') ? 'en' : 'pt');
    }
  })();

})();
