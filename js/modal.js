/* =============================================================
   MODAL.JS
   - Open / Close modal
   - Phone mask (BR format)
   - Form validation (name, email, phone)
   - Success state
   ============================================================= */

(function () {
  'use strict';

  /* ---- Elements ---- */
  const modal       = document.getElementById('modal-lead');
  const closeBtn    = document.getElementById('modal-close');
  const form        = document.getElementById('lead-form');
  const successBox  = document.getElementById('modal-success');

  const nameInput   = document.getElementById('field-name');
  const emailInput  = document.getElementById('field-email');
  const phoneInput  = document.getElementById('field-phone');

  const errorName   = document.getElementById('error-name');
  const errorEmail  = document.getElementById('error-email');
  const errorPhone  = document.getElementById('error-phone');

  if (!modal) return;

  /* ================================================================
     OPEN / CLOSE
  ================================================================ */
  function openModal() {
    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    resetForm();
    setTimeout(function () { nameInput && nameInput.focus(); }, 120);
  }

  function closeModal() {
    modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  /* CTA buttons scattered across the page */
  document.querySelectorAll('.open-modal[data-modal="lead"]').forEach(function (btn) {
    btn.addEventListener('click', openModal);
  });

  /* Close button */
  closeBtn && closeBtn.addEventListener('click', closeModal);

  /* Click outside modal box */
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });

  /* Escape key */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hasAttribute('hidden')) closeModal();
  });

  /* ================================================================
     PHONE MASK — Brazilian format: (XX) XXXXX-XXXX
  ================================================================ */
  phoneInput && phoneInput.addEventListener('input', function () {
    let value = phoneInput.value.replace(/\D/g, '').slice(0, 11);
    let formatted = '';

    if (value.length === 0) {
      formatted = '';
    } else if (value.length <= 2) {
      formatted = '(' + value;
    } else if (value.length <= 6) {
      formatted = '(' + value.slice(0, 2) + ') ' + value.slice(2);
    } else if (value.length <= 10) {
      /* Landline: (XX) XXXX-XXXX */
      formatted = '(' + value.slice(0, 2) + ') ' + value.slice(2, 6) + '-' + value.slice(6);
    } else {
      /* Mobile: (XX) XXXXX-XXXX */
      formatted = '(' + value.slice(0, 2) + ') ' + value.slice(2, 7) + '-' + value.slice(7);
    }

    phoneInput.value = formatted;
  });

  /* Prevent non-numeric paste junk */
  phoneInput && phoneInput.addEventListener('keydown', function (e) {
    const allowed = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Home', 'End'];
    if (allowed.includes(e.key)) return;
    if (!/^\d$/.test(e.key)) e.preventDefault();
  });

  /* ================================================================
     VALIDATION HELPERS
  ================================================================ */
  function setError(inputEl, errorEl, message) {
    inputEl.classList.add('is-invalid');
    inputEl.setAttribute('aria-invalid', 'true');
    errorEl.textContent = message;
  }

  function clearError(inputEl, errorEl) {
    inputEl.classList.remove('is-invalid');
    inputEl.removeAttribute('aria-invalid');
    errorEl.textContent = '';
  }

  function t(key) {
    return (window.i18n && window.i18n.t) ? window.i18n.t(key) : key;
  }

  function validateName(value) {
    const trimmed = value.trim();
    if (!trimmed) return t('validation.name.required');
    if (trimmed.length < 3) return t('validation.name.minLength');
    if (!/^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]+$/.test(trimmed)) return t('validation.name.invalid');
    if (trimmed.split(/\s+/).length < 2) return t('validation.name.fullName');
    return null;
  }

  function validateEmail(value) {
    const trimmed = value.trim();
    if (!trimmed) return t('validation.email.required');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(trimmed)) return t('validation.email.invalid');
    return null;
  }

  function validatePhone(value) {
    const digits = value.replace(/\D/g, '');
    if (!digits) return t('validation.phone.required');
    if (digits.length < 10) return t('validation.phone.short');
    if (digits.length > 11) return t('validation.phone.long');
    const ddd = parseInt(digits.slice(0, 2), 10);
    if (ddd < 11 || ddd > 99) return t('validation.phone.ddd');
    return null;
  }

  /* Live validation on blur */
  nameInput && nameInput.addEventListener('blur', function () {
    const err = validateName(nameInput.value);
    err ? setError(nameInput, errorName, err) : clearError(nameInput, errorName);
  });

  emailInput && emailInput.addEventListener('blur', function () {
    const err = validateEmail(emailInput.value);
    err ? setError(emailInput, errorEmail, err) : clearError(emailInput, errorEmail);
  });

  phoneInput && phoneInput.addEventListener('blur', function () {
    const err = validatePhone(phoneInput.value);
    err ? setError(phoneInput, errorPhone, err) : clearError(phoneInput, errorPhone);
  });

  /* Clear error on input (after first blur) */
  nameInput && nameInput.addEventListener('input', function () {
    if (nameInput.classList.contains('is-invalid')) {
      const err = validateName(nameInput.value);
      err ? setError(nameInput, errorName, err) : clearError(nameInput, errorName);
    }
  });

  emailInput && emailInput.addEventListener('input', function () {
    if (emailInput.classList.contains('is-invalid')) {
      const err = validateEmail(emailInput.value);
      err ? setError(emailInput, errorEmail, err) : clearError(emailInput, errorEmail);
    }
  });

  phoneInput && phoneInput.addEventListener('input', function () {
    if (phoneInput.classList.contains('is-invalid')) {
      const err = validatePhone(phoneInput.value);
      err ? setError(phoneInput, errorPhone, err) : clearError(phoneInput, errorPhone);
    }
  });

  /* ================================================================
     SUBMIT
  ================================================================ */
  form && form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nameErr  = validateName(nameInput.value);
    const emailErr = validateEmail(emailInput.value);
    const phoneErr = validatePhone(phoneInput.value);

    let hasError = false;

    if (nameErr)  { setError(nameInput,  errorName,  nameErr);  hasError = true; }
    else            { clearError(nameInput, errorName); }

    if (emailErr) { setError(emailInput, errorEmail, emailErr); hasError = true; }
    else            { clearError(emailInput, errorEmail); }

    if (phoneErr) { setError(phoneInput, errorPhone, phoneErr); hasError = true; }
    else            { clearError(phoneInput, errorPhone); }

    if (hasError) {
      /* Focus first invalid field */
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    /* Collect data */
    const leadData = {
      name:  nameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      timestamp: new Date().toISOString(),
    };

    console.info('[Lead captured]', leadData);
    /* TODO: replace with actual API call, e.g.:
       fetch('/api/leads', { method: 'POST', body: JSON.stringify(leadData), headers: { 'Content-Type': 'application/json' } })
    */

    showSuccess();
  });

  /* ================================================================
     SUCCESS STATE
  ================================================================ */
  function showSuccess() {
    form.setAttribute('hidden', '');
    successBox.removeAttribute('hidden');

    /* Auto-close after 5 s */
    setTimeout(function () {
      closeModal();
    }, 5000);
  }

  function resetForm() {
    if (form) {
      form.reset();
      form.removeAttribute('hidden');
      [nameInput, emailInput, phoneInput].forEach(function (el) {
        if (el) clearError(el, document.getElementById('error-' + el.id.replace('field-', '')));
      });
    }
    if (successBox) successBox.setAttribute('hidden', '');
  }

})();
