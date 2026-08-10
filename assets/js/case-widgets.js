// Case-study widgets: scroll reveals, quote carousel, inventory accordion,
// AI-agent day selector. Restores the original /results/ interactivity
// (decision #26) with plain JS. Progressive enhancement: without JS the
// first quote, all accordion rows, and the default agent are visible.
(function () {
  'use strict';

  function json(id) {
    var el = document.getElementById(id);
    if (!el) return null;
    try { return JSON.parse(el.textContent); } catch (e) { return null; }
  }

  function emitEvidence(action) {
    var state = action === 'accordion_open' ? 'open' : action === 'agent_select' ? 'selected' : 'changed';
    window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
      event: 'case_evidence',
      route: window.location.pathname,
      mode: 'case',
      caseId: document.querySelector('.case-page')?.getAttribute('data-case') || '',
      state: state,
      action: action
    }}));
  }

  // ---- scroll reveals (same curve as the original runtime) ----
  if ('IntersectionObserver' in window &&
      !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    nodes.forEach(function (n) {
      n.style.opacity = '0';
      n.style.transform = 'translateY(20px)';
      n.style.transition = 'opacity .8s cubic-bezier(.2,.65,.2,1), transform .8s cubic-bezier(.2,.65,.2,1)';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        el.style.transitionDelay = (parseFloat(el.getAttribute('data-delay') || '0')) + 'ms';
        el.style.opacity = '1';
        el.style.transform = 'none';
        io.unobserve(el);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    nodes.forEach(function (n) { io.observe(n); });
  }

  // ---- quote carousel (one per page) ----
  var quotes = json('cw-quotes');
  if (quotes && quotes.length) {
    var qEl = document.querySelector('[data-cq-q]');
    var cEl = document.querySelector('[data-cq-c]');
    var nEl = document.querySelector('[data-cq-n]');
    var qOutput = qEl && qEl.closest('[data-reveal]');
    var idx = 0;
    if (qOutput) {
      qOutput.classList.add('case-quote-output');
      qOutput.setAttribute('aria-live', 'polite');
      qOutput.setAttribute('aria-atomic', 'true');
    }
    function paintQ() {
      if (qEl) qEl.textContent = quotes[idx].q;
      if (cEl) cEl.textContent = quotes[idx].c;
      if (nEl) nEl.textContent = (idx + 1) + ' / ' + quotes.length;
    }
    function sizeQuoteOutput() {
      if (!qOutput || !qOutput.parentNode) return;
      var clone = qOutput.cloneNode(true);
      var cloneQuote = clone.querySelector('[data-cq-q]');
      var cloneCredit = clone.querySelector('[data-cq-c]');
      var width = qOutput.getBoundingClientRect().width;
      clone.removeAttribute('aria-live');
      clone.setAttribute('aria-hidden', 'true');
      clone.style.position = 'absolute';
      clone.style.visibility = 'hidden';
      clone.style.pointerEvents = 'none';
      clone.style.width = width + 'px';
      clone.style.height = 'auto';
      clone.style.minHeight = '0';
      qOutput.parentNode.appendChild(clone);
      var tallest = 0;
      quotes.forEach(function (quote) {
        if (cloneQuote) cloneQuote.textContent = quote.q;
        if (cloneCredit) cloneCredit.textContent = quote.c;
        tallest = Math.max(tallest, clone.scrollHeight);
      });
      clone.parentNode.removeChild(clone);
      qOutput.style.minHeight = Math.ceil(tallest) + 'px';
    }
    var prev = document.querySelector('[data-cq-prev]');
    var next = document.querySelector('[data-cq-next]');
    if (prev) prev.addEventListener('click', function () {
      idx = (idx - 1 + quotes.length) % quotes.length;
      paintQ();
      emitEvidence('quote_previous');
    });
    if (next) next.addEventListener('click', function () {
      idx = (idx + 1) % quotes.length;
      paintQ();
      emitEvidence('quote_next');
    });
    paintQ();
    sizeQuoteOutput();
    window.addEventListener('resize', sizeQuoteOutput);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sizeQuoteOutput);
  }

  // ---- inventory accordion (one open at a time; first open) ----
  var acc = document.querySelector('[data-accordion]');
  if (acc) {
    var rows = Array.prototype.slice.call(acc.querySelectorAll('[data-acc-row]'));
    function cancelPanelCollapse(panel) {
      if (!panel._caseCollapseFrame) return;
      window.cancelAnimationFrame(panel._caseCollapseFrame);
      panel._caseCollapseFrame = null;
    }
    function closePanel(panel) {
      cancelPanelCollapse(panel);
      if (panel.style.maxHeight === 'none') {
        panel.style.maxHeight = panel.scrollHeight + 'px';
        panel.offsetHeight;
        panel._caseCollapseFrame = window.requestAnimationFrame(function () {
          panel._caseCollapseFrame = null;
          if (panel.getAttribute('aria-hidden') === 'true') panel.style.maxHeight = '0px';
        });
      } else {
        panel.style.maxHeight = '0px';
      }
    }
    function setOpen(openIdx) {
      rows.forEach(function (row, i) {
        var open = i === openIdx;
        var btn = row.querySelector('button');
        var panel = row.querySelector('[data-acc-panel]');
        var num = row.querySelector('[data-acc-num]');
        var chev = row.querySelector('[data-acc-chev]');
        if (open) cancelPanelCollapse(panel);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        panel.setAttribute('aria-hidden', open ? 'false' : 'true');
        if (open) panel.style.maxHeight = panel.scrollHeight + 'px';
        else closePanel(panel);
        panel.style.opacity = open ? '1' : '0';
        if (num) num.style.color = open ? 'var(--accent,#1F8A5B)' : '#7A8492';
        if (chev) chev.style.transform = open ? 'rotate(45deg)' : 'none';
      });
    }
    function sizeOpenPanel() {
      rows.forEach(function (row) {
        var btn = row.querySelector('button');
        var panel = row.querySelector('[data-acc-panel]');
        if (btn.getAttribute('aria-expanded') === 'true' && panel.style.maxHeight !== 'none') {
          panel.style.maxHeight = panel.scrollHeight + 'px';
        }
      });
    }
    rows.forEach(function (row, i) {
      var button = row.querySelector('button');
      var panel = row.querySelector('[data-acc-panel]');
      var panelId = 'case-' + (document.querySelector('.case-page')?.getAttribute('data-case') || 'study') + '-accordion-panel-' + (i + 1);
      panel.id = panelId;
      button.setAttribute('aria-controls', panelId);
      panel.addEventListener('transitionend', function (event) {
        if (event.propertyName === 'max-height' && button.getAttribute('aria-expanded') === 'true') {
          panel.style.maxHeight = 'none';
        }
      });
      button.addEventListener('click', function () {
        var isOpen = button.getAttribute('aria-expanded') === 'true';
        if (isOpen) return;
        setOpen(i);
        emitEvidence('accordion_open');
      });
    });
    setOpen(0);
    window.addEventListener('resize', sizeOpenPanel);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sizeOpenPanel);
    if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', sizeOpenPanel);
  }

  // ---- AI agent day selector ----
  var agents = json('cw-agents');
  if (agents && agents.length) {
    var wrap = document.querySelector('[data-agents]');
    var aIdx = 1 < agents.length ? 1 : 0;
    var agentTabs = wrap ? Array.prototype.slice.call(wrap.querySelectorAll('[data-ag-tab]')) : [];
    var agentNameOutput = wrap && wrap.querySelector('[data-ag-name]');
    var agentPanel = agentNameOutput && agentNameOutput.parentElement ? agentNameOutput.parentElement.parentElement : null;
    var agentIdBase = 'case-' + (document.querySelector('.case-page')?.getAttribute('data-case') || 'study') + '-agent';
    function paintA() {
      var a = agents[aIdx];
      var set = function (sel, val) { var el = wrap.querySelector(sel); if (el) el.textContent = val; };
      set('[data-ag-time]', a.time);
      set('[data-ag-kind]', a.kind);
      set('[data-ag-name]', a.name);
      set('[data-ag-desc]', a.desc);
      set('[data-ag-receipt]', a.receipt);
      agentTabs.forEach(function (tab, i) {
        var on = i === aIdx;
        tab.style.opacity = on ? '1' : '.55';
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.setAttribute('tabindex', on ? '0' : '-1');
        var dot = tab.querySelector('[data-ag-dot]');
        if (dot) dot.style.background = on ? 'var(--accent,#1F8A5B)' : 'rgba(234,238,245,0.28)';
      });
      if (agentPanel && agentTabs[aIdx]) agentPanel.setAttribute('aria-labelledby', agentTabs[aIdx].id);
    }
    function selectAgent(nextIdx, focusTab) {
      aIdx = (nextIdx + agents.length) % agents.length;
      paintA();
      if (focusTab && agentTabs[aIdx]) agentTabs[aIdx].focus();
      emitEvidence('agent_select');
    }
    if (wrap) {
      if (agentTabs[0] && agentTabs[0].parentElement) {
        agentTabs[0].parentElement.classList.add('case-agent-tabs');
        agentTabs[0].parentElement.setAttribute('role', 'tablist');
        agentTabs[0].parentElement.setAttribute('aria-label', 'AI agent schedule');
      }
      agentTabs.forEach(function (tab, i) {
        tab.id = agentIdBase + '-tab-' + (i + 1);
        tab.setAttribute('role', 'tab');
        tab.setAttribute('aria-controls', agentIdBase + '-panel');
        tab.addEventListener('click', function () { selectAgent(i, false); });
        tab.addEventListener('keydown', function (e) {
          var nextIdx = aIdx;
          if (e.key === 'ArrowLeft') nextIdx = aIdx - 1;
          else if (e.key === 'ArrowRight') nextIdx = aIdx + 1;
          else if (e.key === 'Home') nextIdx = 0;
          else if (e.key === 'End') nextIdx = agents.length - 1;
          else return;
          e.preventDefault();
          selectAgent(nextIdx, true);
        });
      });
      if (agentPanel) {
        agentPanel.id = agentIdBase + '-panel';
        agentPanel.setAttribute('role', 'tabpanel');
      }
      var ap = wrap.querySelector('[data-ag-prev]');
      var an = wrap.querySelector('[data-ag-next]');
      if (ap) ap.addEventListener('click', function () { selectAgent(aIdx - 1, false); });
      if (an) an.addEventListener('click', function () { selectAgent(aIdx + 1, false); });
      paintA();
    }
  }
})();
