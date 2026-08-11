(function () {
  'use strict';

  var form = document.querySelector('[data-shoulder-interest]');
  if (!form || form.__ncShoulderInterestInitialized) return;

  var submit = form.querySelector('[data-submit]');
  var submitLabel = submit && submit.querySelector('[data-submit-label]');
  var submitArrow = submit && submit.querySelector('[data-submit-arrow]');
  var nameControl = form.querySelector('[name="name"]');
  var emailControl = form.querySelector('[name="email"]');
  var businessControl = form.querySelector('[name="business"]');
  var formName = form.querySelector('input[name="form-name"]');
  var errorReceipt = form.querySelector('[data-error]');
  var successReceipt = document.querySelector('[data-shoulder-success]');

  function controlMatches(control, name, type, autocomplete, required) {
    return Boolean(control) &&
      control.getAttribute('name') === name &&
      control.getAttribute('type') === type &&
      control.getAttribute('autocomplete') === autocomplete &&
      (control.getAttribute('required') !== null) === required;
  }

  var validSetup =
    form.getAttribute('name') === 'shoulder-to-shoulder' &&
    form.getAttribute('method') === 'POST' &&
    form.getAttribute('aria-busy') === 'false' &&
    submit && submit.getAttribute('type') === 'submit' &&
    submitLabel && submitLabel.textContent === 'Join the Founding Member List' &&
    submitArrow && submitArrow.getAttribute('aria-hidden') === 'true' &&
    controlMatches(nameControl, 'name', 'text', 'name', true) &&
    controlMatches(emailControl, 'email', 'email', 'email', true) &&
    controlMatches(businessControl, 'business', 'text', 'organization', false) &&
    formName && formName.getAttribute('type') === 'hidden' &&
    formName.value === 'shoulder-to-shoulder' &&
    errorReceipt && errorReceipt.getAttribute('role') === 'alert' &&
    errorReceipt.getAttribute('tabindex') === '-1' &&
    successReceipt && successReceipt.getAttribute('role') === 'status' &&
    successReceipt.getAttribute('tabindex') === '-1';

  if (!validSetup) return;

  var authorLabel = submitLabel.textContent;
  var busy = false;

  function emit(state) {
    window.dispatchEvent(new CustomEvent('nc:experience', {
      detail: {
        event: 'shoulder_interest_form',
        route: window.location.pathname,
        mode: 'shoulder',
        state: state,
        action: 'founding-interest'
      }
    }));
  }

  function restoreControlState() {
    busy = false;
    form.setAttribute('aria-busy', 'false');
    submit.disabled = false;
    submitLabel.textContent = authorLabel;
  }

  function fail() {
    if (!busy) return;
    restoreControlState();
    errorReceipt.hidden = false;
    errorReceipt.focus();
    emit('failed');
  }

  function succeed() {
    if (!busy) return;
    restoreControlState();
    form.reset();
    form.hidden = true;
    successReceipt.hidden = false;
    successReceipt.focus();
    emit('succeeded');
  }

  function submitInterest(event) {
    if (!form.checkValidity()) return;
    event.preventDefault();
    if (busy) return;

    busy = true;
    form.setAttribute('aria-busy', 'true');
    submit.disabled = true;
    errorReceipt.hidden = true;
    submitLabel.textContent = 'Sending\u2026';
    emit('submitting');

    var request;
    try {
      request = fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      });
    } catch (error) {
      fail();
      return;
    }

    Promise.resolve(request).then(function (response) {
      if (!response || !response.ok) throw new Error('Submission failed');
      succeed();
    }).catch(fail);
  }

  form.__ncShoulderInterestInitialized = true;
  form.addEventListener('submit', submitInterest);
})();
