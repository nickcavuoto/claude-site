(function () {
  'use strict';

  function boot() {
    var form = document.querySelector('form[name="advisory-application"]');
    var success = document.querySelector('[data-advisory-success]');
    var error = document.querySelector('[data-advisory-error]');
    if (!form || !success || !error || form.dataset.advisoryBound === 'true') return;
    form.dataset.advisoryBound = 'true';

    function showSuccess() {
      form.hidden = true;
      error.hidden = true;
      success.hidden = false;
      success.focus();
    }

    var params = new URLSearchParams(window.location.search);
    if (params.get('submitted') === 'true') {
      showSuccess();
      return;
    }

    if (!window.fetch || !window.FormData || !window.URLSearchParams) return;

    form.addEventListener('submit', function (event) {
      if (!form.checkValidity()) return;
      event.preventDefault();

      var submit = form.querySelector('[type="submit"]');
      var label = submit && submit.querySelector('[data-submit-label]');
      form.setAttribute('aria-busy', 'true');
      error.hidden = true;
      if (submit) submit.disabled = true;
      if (label) label.textContent = 'Submitting';

      var body = new URLSearchParams(new FormData(form)).toString();
      window.fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body
      }).then(function (response) {
        if (!response.ok) throw new Error('Submission failed');
        window.history.replaceState({}, '', '/advisory/?submitted=true#application-response');
        showSuccess();
      }).catch(function () {
        error.hidden = false;
        error.focus();
      }).finally(function () {
        form.setAttribute('aria-busy', 'false');
        if (submit) submit.disabled = false;
        if (label) label.textContent = 'Submit your responses';
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
