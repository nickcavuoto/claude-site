(function () {
  'use strict';

  /* MEDIA_ANGLE_ENGINE_START */
  var MEDIA_LABELS = {
    formats: { interview: 'Interview', podcast: 'Podcast', television: 'Television', editorial: 'Editorial feature', live: 'Live conversation', commentary: 'Expert commentary' },
    audiences: { 'business-owners': 'business owners and entrepreneurs', executives: 'CEOs and executive teams', 'sales-marketing': 'sales and marketing leaders', 'service-franchise': 'service-business and franchise groups', general: 'a general business audience' }
  };
  function buildMediaBrief(records, selection) {
    selection = selection || {};
    var safe = /^[a-z0-9-]+$/;
    if (!Array.isArray(records) || ![selection.topic, selection.angle, selection.format, selection.audience].every(function (value) { return safe.test(String(value || '')); })) return null;
    var record = records.find(function (item) { return item.id === selection.angle && item.topic === selection.topic; });
    var format = MEDIA_LABELS.formats[selection.format];
    var audience = MEDIA_LABELS.audiences[selection.audience];
    if (!record || !format || !audience) return null;
    return { id: record.id, topic: record.topic, angle: record.angle, format: format, audience: audience, text: format + ' for ' + audience + ': ' + record.angle };
  }
  /* MEDIA_ANGLE_ENGINE_END */

  function copyText(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(value);
    return new Promise(function (resolve, reject) {
      var field = document.createElement('textarea');
      field.value = value;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      var copied = document.execCommand('copy');
      field.remove();
      if (copied) resolve();
      else reject(new Error('copy failed'));
    });
  }

  function installBioCopies() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (button) {
      button.addEventListener('click', function () {
        var source = document.getElementById(button.getAttribute('data-copy'));
        if (!source) return;
        var idle = button.textContent;
        copyText(source.textContent.trim()).then(function () {
          button.textContent = 'Copied';
          window.setTimeout(function () { button.textContent = idle; }, 1800);
        }).catch(function () { button.textContent = 'Copy failed'; });
      });
    });
  }

  function boot() {
    installBioCopies();
    var root = document.querySelector('[data-media-angle-builder]');
    if (!root || root.getAttribute('data-media-ready') === 'true') return;
    var topic = root.querySelector('[data-media-topic]');
    var angle = root.querySelector('[data-media-angle-select]');
    var format = root.querySelector('[data-media-format]');
    var audience = root.querySelector('[data-media-audience]');
    var brief = root.querySelector('[data-media-brief]');
    var status = root.querySelector('[data-media-status]');
    var copy = root.querySelector('[data-media-copy]');
    var use = root.querySelector('[data-media-use]');
    var controls = root.querySelector('[data-media-controls]');
    if (!topic || !angle || !format || !audience || !brief || !status || !copy || !use || !controls) return;
    var angleOptions = Array.prototype.slice.call(root.querySelectorAll('[data-media-angle]'));
    if (angleOptions.length !== 11) return;
    var records = angleOptions.map(function (option) {
      return { id: option.value, topic: option.getAttribute('data-topic'), angle: option.textContent.trim() };
    });
    var current = null;
    var lastAction = '';

    function syncAngles() {
      var first = '';
      angleOptions.forEach(function (option) {
        var available = option.getAttribute('data-topic') === topic.value;
        option.hidden = !available;
        option.disabled = !available;
        if (available && !first) first = option.value;
      });
      var selected = angleOptions.find(function (option) { return option.value === angle.value && !option.disabled; });
      if (!selected) angle.value = first;
    }

    function update(emit) {
      current = buildMediaBrief(records, { topic: topic.value, angle: angle.value, format: format.value, audience: audience.value });
      brief.textContent = current ? current.text : 'Choose a topic, angle, format, and audience.';
      copy.disabled = !current;
      use.disabled = !current;
      status.textContent = current ? 'Approved brief ready.' : 'Complete all four choices to build the brief.';
      if (emit && current && current.id !== lastAction) {
        lastAction = current.id;
        window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
          event: 'media_angle', route: location.pathname, mode: 'media', state: 'ready', action: current.id
        }}));
      }
    }

    root.addEventListener('change', function (event) {
      if (event.target === topic) syncAngles();
      update(true);
    });
    copy.addEventListener('click', function () {
      if (!current) return;
      copyText(current.text).then(function () { status.textContent = 'Brief copied.'; })
        .catch(function () { status.textContent = 'Copy failed. Select the brief text and copy it manually.'; });
    });
    use.addEventListener('click', function () {
      if (!current) return;
      var request = document.querySelector('[data-media-request]');
      if (!request) return;
      if (request.value.trim()) {
        status.textContent = 'Your inquiry already has text. Clear it before using the brief.';
        request.focus();
        return;
      }
      request.value = current.text;
      request.dispatchEvent(new Event('input', { bubbles: true }));
      status.textContent = 'Brief added to the inquiry. You can edit it before sending.';
      request.focus();
    });
    syncAngles();
    controls.hidden = false;
    root.setAttribute('data-media-ready', 'true');
    update(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
}());
