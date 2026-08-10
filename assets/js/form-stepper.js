// Stepped-form engine for application/inquiry routes (brief §§8.9, 8.11, 8.14).
// Progressive enhancement: without JS the form renders as one long native form
// that posts to Netlify. With JS: one visible step at a time, Step n of N,
// Back/Continue with per-step native validation, a review panel with edit
// links, sessionStorage persistence (restored on load, cleared on success),
// and truthful submit handling (success only on confirmed 2xx; failure keeps
// every value and focuses a persistent error summary).
(function () {
  'use strict';

  function init(form) {
    var steps = Array.prototype.slice.call(form.querySelectorAll('[data-step]'));
    if (!steps.length) return;
    var nav = form.querySelector('[data-fnav]');
    var back = form.querySelector('[data-back]');
    var next = form.querySelector('[data-next]');
    var counter = form.querySelector('[data-counter]');
    var errBox = form.querySelector('[data-error]');
    var review = form.querySelector('[data-review-list]');
    var storeKey = 'stepper:' + (form.getAttribute('name') || location.pathname);
    var current = 0;
    var submitting = false;

    // ---- persistence ----
    function save() {
      try {
        var data = {};
        Array.prototype.forEach.call(form.elements, function (el) {
          if (!el.name || el.type === 'hidden' || el.name === 'bot-field') return;
          if (el.type === 'checkbox' || el.type === 'radio') {
            if (el.checked) data[el.name + '::' + el.value] = true;
          } else data[el.name] = el.value;
        });
        sessionStorage.setItem(storeKey, JSON.stringify(data));
      } catch (e) {}
    }
    function restore() {
      try {
        var raw = sessionStorage.getItem(storeKey);
        if (!raw) return;
        var data = JSON.parse(raw);
        Array.prototype.forEach.call(form.elements, function (el) {
          if (!el.name || el.type === 'hidden' || el.name === 'bot-field') return;
          if (el.type === 'checkbox' || el.type === 'radio') {
            if (data[el.name + '::' + el.value]) el.checked = true;
          } else if (data[el.name] != null) el.value = data[el.name];
        });
      } catch (e) {}
    }
    function clearStore() { try { sessionStorage.removeItem(storeKey); } catch (e) {} }

    // ---- step display ----
    function show(i, focusHeading) {
      current = Math.max(0, Math.min(i, steps.length - 1));
      steps.forEach(function (s, idx) { s.hidden = idx !== current; });
      var last = current === steps.length - 1;
      back.hidden = current === 0;
      next.textContent = last ? (next.getAttribute('data-submit-label') || 'Submit') : 'Continue';
      counter.textContent = 'Step ' + (current + 1) + ' of ' + steps.length;
      if (steps[current].hasAttribute('data-review')) buildReview();
      if (focusHeading) {
        var h = steps[current].querySelector('legend, h2, h3');
        if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
        window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 120, behavior: 'auto' });
      }
    }

    function stepValid(i) {
      var ok = true;
      var controls = steps[i].querySelectorAll('input, select, textarea');
      for (var c = 0; c < controls.length; c++) {
        if (!controls[c].checkValidity()) { controls[c].reportValidity(); return false; }
      }
      return ok;
    }

    // ---- review panel ----
    function labelFor(el) {
      if (el.id) {
        var l = form.querySelector('label[for="' + el.id + '"]');
        if (l) return l.textContent.replace(/\((required|optional)\)/i, '').trim();
      }
      var fs = el.closest('fieldset');
      if (fs && fs.querySelector('legend')) return fs.querySelector('legend').textContent.replace(/\((required|optional)\)/i, '').trim();
      return el.name;
    }
    function buildReview() {
      if (!review) return;
      review.innerHTML = '';
      var seen = {};
      steps.forEach(function (s, idx) {
        if (s.hasAttribute('data-review')) return;
        var controls = s.querySelectorAll('input, select, textarea');
        var rows = [];
        Array.prototype.forEach.call(controls, function (el) {
          if (!el.name || el.type === 'hidden' || el.name === 'bot-field') return;
          var val = '';
          if (el.type === 'checkbox' || el.type === 'radio') {
            if (seen[el.name]) return;
            var checked = form.querySelectorAll('[name="' + el.name + '"]:checked');
            if (!checked.length) return;
            seen[el.name] = true;
            val = Array.prototype.map.call(checked, function (c) {
              var lab = form.querySelector('label[for="' + c.id + '"]');
              return lab ? lab.textContent.trim() : c.value;
            }).join(', ');
            rows.push([labelFor(el), val]);
            return;
          }
          if (!el.value.trim()) return;
          rows.push([labelFor(el), el.value.trim()]);
        });
        if (!rows.length) return;
        var h = document.createElement('div');
        h.className = 'rev-group';
        var t = s.querySelector('legend, h2, h3');
        var title = t ? t.textContent.trim() : 'Step ' + (idx + 1);
        var edit = document.createElement('button');
        edit.type = 'button';
        edit.className = 'rev-edit';
        edit.textContent = 'Edit';
        edit.setAttribute('aria-label', 'Edit ' + title);
        edit.addEventListener('click', function () { show(idx, true); });
        var head = document.createElement('div');
        head.className = 'rev-head';
        head.innerHTML = '<span>' + title + '</span>';
        head.appendChild(edit);
        h.appendChild(head);
        var dl = document.createElement('dl');
        rows.forEach(function (r) {
          var dt = document.createElement('dt'); dt.textContent = r[0];
          var dd = document.createElement('dd'); dd.textContent = r[1];
          dl.appendChild(dt); dl.appendChild(dd);
        });
        h.appendChild(dl);
        review.appendChild(h);
      });
      if (!review.children.length) review.innerHTML = '<p class="rev-empty">Nothing entered yet.</p>';
    }

    // ---- submit ----
    function fail() {
      submitting = false;
      next.disabled = false;
      next.textContent = next.getAttribute('data-submit-label') || 'Submit';
      errBox.hidden = false;
      errBox.focus();
    }
    function succeed() {
      clearStore();
      var ok = document.querySelector('[data-success]');
      form.hidden = true;
      if (ok) {
        ok.hidden = false;
        ok.setAttribute('tabindex', '-1');
        ok.focus();
      }
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (submitting) return;
      for (var i = 0; i < steps.length; i++) {
        if (!stepValid(i)) { show(i); return; }
      }
      submitting = true;
      errBox.hidden = true;
      next.disabled = true;
      next.textContent = 'Sending…';
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
      }).then(function (res) {
        if (!res.ok) throw new Error(String(res.status));
        succeed();
      }).catch(fail);
    });

    // ---- wire ----
    next.addEventListener('click', function () {
      if (current === steps.length - 1) { form.requestSubmit(); return; }
      if (!stepValid(current)) return;
      save();
      show(current + 1, true);
    });
    back.addEventListener('click', function () { save(); show(current - 1, true); });
    form.addEventListener('input', save);
    // range outputs
    Array.prototype.forEach.call(form.querySelectorAll('input[type="range"]'), function (r) {
      var out = form.querySelector('output[for="' + r.id + '"]');
      if (out) {
        out.value = r.value;
        r.addEventListener('input', function () { out.value = r.value; });
      }
    });

    restore();
    nav.hidden = false;
    show(0, false);
  }

  function boot() {
    Array.prototype.forEach.call(document.querySelectorAll('form[data-stepper]'), init);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
