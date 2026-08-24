(function () {
  'use strict';

  function boot() {
    var form = document.querySelector('form[name="advisory-application"]');
    var error = document.querySelector('[data-advisory-error]');
    var applicationLink = document.querySelector('.advisory-hero__action[href="#application"]');
    var applicationTitle = document.getElementById('application-title');

    function focusApplication() {
      if (!applicationTitle) return;
      window.requestAnimationFrame(function () {
        applicationTitle.focus({ preventScroll: true });
      });
    }

    if (applicationLink && applicationTitle) {
      applicationLink.addEventListener('click', function () {
        window.setTimeout(focusApplication, 0);
      });
    }
    if (window.location.hash === '#application') window.setTimeout(focusApplication, 0);

    if (!form || !error || form.dataset.advisoryBound === 'true') return;
    form.dataset.advisoryBound = 'true';

    if (!window.fetch || !window.FormData || !window.URLSearchParams) return;
    var busy = false;

    function restore() {
      var submit = form.querySelector('[type="submit"]');
      var label = submit && submit.querySelector('[data-submit-label]');
      busy = false;
      form.setAttribute('aria-busy', 'false');
      if (submit) submit.disabled = false;
      if (label) label.textContent = 'Submit your responses';
    }

    function fail() {
      restore();
      error.hidden = false;
      error.focus();
    }

    form.addEventListener('submit', function (event) {
      if (busy) {
        event.preventDefault();
        return;
      }
      if (!form.reportValidity()) return;
      event.preventDefault();

      var submit = form.querySelector('[type="submit"]');
      var label = submit && submit.querySelector('[data-submit-label]');
      busy = true;
      form.setAttribute('aria-busy', 'true');
      error.hidden = true;
      if (submit) submit.disabled = true;
      if (label) label.textContent = 'Submitting\u2026';

      var request;
      try {
        var body = new URLSearchParams(new FormData(form)).toString();
        request = window.fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body
        });
      } catch (requestError) {
        fail();
        return;
      }

      Promise.resolve(request).then(function (response) {
        if (!response || !response.ok) throw new Error('Submission failed');
        form.reset();
        window.location.assign(form.action);
      }).catch(fail);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
