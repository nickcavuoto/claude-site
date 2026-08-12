(function () {
  'use strict';
  if (window.__ncPublicForm) return;
  window.__ncPublicForm = true;

  function emit(form, state) {
    try {
      window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
        event: 'public_form', route: location.pathname, mode: 'form', state: state,
        action: form.getAttribute('name') || 'unnamed'
      }}));
    } catch (error) { /* Submission remains usable when observability is unavailable. */ }
  }

  function install(form) {
    if (!form || form.getAttribute('data-public-form-ready') === 'true') return;
    var submit = form.querySelector('[data-submit]');
    var label = submit && submit.querySelector('[data-submit-label]');
    var error = form.querySelector('[data-error]');
    var success = document.getElementById(form.getAttribute('data-success-target'));
    var identity = form.querySelector('input[name="form-name"]');
    var name = form.getAttribute('name');
    var method = String(form.getAttribute('method') || '').toUpperCase();
    if (!submit || !label || !error || !success || !identity || identity.value !== name || method !== 'POST' || typeof window.fetch !== 'function' || typeof window.FormData !== 'function' || typeof window.URLSearchParams !== 'function') return;
    var idle = submit.getAttribute('data-idle-label');
    var busyLabel = submit.getAttribute('data-busy-label');
    if (!idle || !busyLabel || label.textContent.trim() !== idle) return;
    var busy = false;

    function settleFailure() {
      busy = false;
      submit.disabled = false;
      label.textContent = idle;
      form.setAttribute('aria-busy', 'false');
      error.hidden = false;
      error.focus();
      emit(form, 'failure');
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (busy || !form.reportValidity()) return;
      busy = true;
      error.hidden = true;
      submit.disabled = true;
      label.textContent = busyLabel;
      form.setAttribute('aria-busy', 'true');
      var request;
      try {
        request = window.fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(new FormData(form)).toString()
        });
      } catch (errorValue) {
        settleFailure();
        return;
      }
      Promise.resolve(request).then(function (response) {
        if (!response || !response.ok) throw new Error('Submission failed');
        form.setAttribute('aria-busy', 'false');
        form.hidden = true;
        success.hidden = false;
        success.focus();
        emit(form, 'success');
      }).catch(settleFailure);
    });
    form.setAttribute('aria-busy', 'false');
    form.setAttribute('data-public-form-ready', 'true');
  }

  function boot() {
    Array.prototype.forEach.call(document.querySelectorAll('form[data-public-form]'), install);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
}());
