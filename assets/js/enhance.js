// Sitewide experience layer (owner design-elevation round two):
// scroll progress, header glass, command palette (Cmd/Ctrl+K), case-study
// scrollspy, count-up stats, cursor spotlight. Progressive enhancement:
// nothing here is required to read or use the site.
(function () {
  'use strict';
  var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- scroll progress hairline ----
  var bar = document.createElement('div');
  bar.className = 'sx-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  var ticking = false;
  function paintScroll() {
    ticking = false;
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, h.scrollTop / max) : 0) + ')';
    var header = document.querySelector('.site-header');
    if (header) header.classList.toggle('sx-scrolled', h.scrollTop > 8);
    if (nav) spy();
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(paintScroll); } }
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---- command palette ----
  var ROUTES = [
    ['Home', '/'], ['Work With Nick', '/work-with-nick/'], ['The Emergency Room', '/emergency-room/'],
    ['Private 1:1 Advisory', '/private-advisory/'], ['Fractional Executive', '/fractional-executive/'],
    ['Shoulder to Shoulder', '/shoulder-to-shoulder/'], ['Results', '/results/'],
    ['About', '/about/'], ['Speaking', '/speaking/'], ['Second to None', '/second-to-none/'],
    ['Insights', '/insights/'], ['Bottleneck Score', '/owners-bottleneck-score/'],
    ['Media Inquiries', '/media-inquiries/'], ['Contact', '/contact/'],
    ['West Bay Pools case', '/results/west-bay-pools/'], ['BMI Imaging case', '/results/bmi-imaging/'],
    ['Abundant Mines case', '/results/abundant-mines/'], ['Glass Therapy case', '/results/glass-therapy/'],
    ['Honey Rock case', '/results/honey-rock/'], ['Lord Studio case', '/results/lord-studio/'],
    ['Paychex case', '/results/paychex/']
  ];
  var kbar = null, kinput = null, klist = null, kidx = 0, kmatches = ROUTES;
  function buildKbar() {
    kbar = document.createElement('div');
    kbar.className = 'sx-kbar';
    kbar.setAttribute('role', 'dialog');
    kbar.setAttribute('aria-label', 'Quick navigation');
    kbar.innerHTML = '<div class="panel"><input type="text" placeholder="Where to?" aria-label="Search pages"><ul></ul>' +
      '<div class="hint"><span><b>&#8593;&#8595;</b> navigate</span><span><b>&#8629;</b> open</span><span><b>esc</b> close</span></div></div>';
    document.body.appendChild(kbar);
    kinput = kbar.querySelector('input');
    klist = kbar.querySelector('ul');
    kinput.addEventListener('input', function () { kidx = 0; renderK(); });
    kinput.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); kidx = Math.min(kidx + 1, kmatches.length - 1); renderK(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); kidx = Math.max(kidx - 1, 0); renderK(); }
      else if (e.key === 'Enter' && kmatches[kidx]) { window.location.href = kmatches[kidx][1]; }
    });
    kbar.addEventListener('click', function (e) { if (e.target === kbar) closeK(); });
    renderK();
  }
  function renderK() {
    var q = (kinput.value || '').trim().toLowerCase();
    kmatches = ROUTES.filter(function (r) { return r[0].toLowerCase().indexOf(q) !== -1; });
    klist.innerHTML = kmatches.map(function (r, i) {
      return '<li class="' + (i === kidx ? 'on' : '') + '"><a href="' + r[1] + '"><span>' + r[0] + '</span><span class="k">' + r[1] + '</span></a></li>';
    }).join('');
  }
  function openK() { if (!kbar) buildKbar(); kbar.classList.add('open'); kinput.value = ''; kidx = 0; renderK(); kinput.focus(); }
  function closeK() { if (kbar) kbar.classList.remove('open'); }
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); (kbar && kbar.classList.contains('open')) ? closeK() : openK(); }
    else if (e.key === 'Escape') closeK();
  });

  // ---- case-study scrollspy nav (present only when markup exists) ----
  var nav = document.querySelector('.sx-casenav');
  var spyTargets = [];
  if (nav) {
    spyTargets = Array.prototype.map.call(nav.querySelectorAll('a[href^="#"]'), function (a) {
      return { a: a, el: document.getElementById(a.getAttribute('href').slice(1)) };
    }).filter(function (t) { return t.el; });
  }
  function spy() {
    var y = window.scrollY + 120;
    var current = null;
    spyTargets.forEach(function (t) { if (t.el.offsetTop <= y) current = t; });
    spyTargets.forEach(function (t) { t.a.classList.toggle('on', t === current); });
  }

  // ---- count-up stats (Anton numerals in case stat bands) ----
  if (!rm && 'IntersectionObserver' in window) {
    var nodes = Array.prototype.filter.call(
      document.querySelectorAll("div[style*='Anton']"),
      function (el) {
        if (el.children.length) return false;
        var t = (el.textContent || '').trim();
        return /^[+\-~$]?[\d.,]+\s?[A-Za-z%+]{0,4}$/.test(t) && /\d/.test(t);
      });
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        var full = (e.target.textContent || '').trim();
        var m = full.match(/^([+\-~$]?)([\d.,]+)(.*)$/);
        if (!m) return;
        var target = parseFloat(m[2].replace(/,/g, ''));
        var decimals = (m[2].split('.')[1] || '').length;
        var hasComma = m[2].indexOf(',') !== -1;
        var t0 = null;
        function frame(ts) {
          if (t0 === null) t0 = ts;
          var p = Math.min(1, (ts - t0) / 900);
          var eased = 1 - Math.pow(1 - p, 3);
          var v = (target * eased).toFixed(decimals);
          if (hasComma) v = Number(v).toLocaleString('en-US', { minimumFractionDigits: decimals });
          e.target.textContent = m[1] + v + m[3];
          if (p < 1) requestAnimationFrame(frame); else e.target.textContent = full;
        }
        requestAnimationFrame(frame);
      });
    }, { threshold: 0.4 });
    nodes.forEach(function (n) { cio.observe(n); });
  }

  // ---- cursor spotlight ----
  document.addEventListener('pointermove', function (e) {
    var card = e.target.closest && e.target.closest('.sx-spot');
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty('--sx-mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--sx-my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  paintScroll();
})();

// ---- Strategic Lens 2.0 ----
(function () {
  'use strict';
  if (window.__ncStrategicLens) return;
  window.__ncStrategicLens = true;

  /* STRATEGIC_LENS_ENGINE_START */
  var LENS_ORDER = ['bottleneck', 'emergency', 'advisory', 'fractional', 'shoulder', 'speaking'];

  var LENS_QUESTIONS = [
    {
      id: 'pressure',
      title: 'Where is the pressure?',
      help: 'Choose the statement that feels closest. You can change it later.',
      options: [
        ['owner', 'Too much depends on me'],
        ['urgent', 'One urgent decision is blocking movement'],
        ['execution', 'Execution or revenue needs an owner'],
        ['advisor', 'I need an ongoing strategic counterpart'],
        ['peers', 'I need perspective from other owners'],
        ['room', 'I need to move a room or leadership team']
      ]
    },
    {
      id: 'horizon',
      title: 'What time horizon fits the situation?',
      help: 'Choose the pace the situation is asking of you.',
      options: [
        ['now', 'Right now'],
        ['quarter', 'This quarter'],
        ['ongoing', 'Ongoing'],
        ['long', 'The next 12 to 18 months'],
        ['event', 'A specific event or gathering']
      ]
    },
    {
      id: 'support',
      title: 'What kind of support would help most?',
      help: 'Choose the level of involvement that feels useful today.',
      options: [
        ['diagnostic', 'A self-guided diagnostic'],
        ['session', 'One focused working session'],
        ['advisory', 'Private ongoing advisory'],
        ['embedded', 'Embedded executive leadership'],
        ['peer', 'A trusted peer room'],
        ['speaking', 'Speaking or facilitation']
      ]
    }
  ];

  var LENS_WEIGHTS = [
    {
      owner: { bottleneck: 4, advisory: 2, shoulder: 1 },
      urgent: { emergency: 4, advisory: 1 },
      execution: { fractional: 4, advisory: 2 },
      advisor: { advisory: 4, emergency: 1 },
      peers: { shoulder: 4, advisory: 1 },
      room: { speaking: 4, advisory: 1 }
    },
    {
      now: { emergency: 3, bottleneck: 2 },
      quarter: { advisory: 3, emergency: 1, fractional: 1 },
      ongoing: { advisory: 3, shoulder: 2 },
      long: { fractional: 3, advisory: 1 },
      event: { speaking: 3 }
    },
    {
      diagnostic: { bottleneck: 8 },
      session: { emergency: 8 },
      advisory: { advisory: 8 },
      embedded: { fractional: 8 },
      peer: { shoulder: 8 },
      speaking: { speaking: 8 }
    }
  ];

  var LENS_RESULTS = {
    bottleneck: {
      id: 'bottleneck',
      title: 'Start with the Owner&rsquo;s Bottleneck Score.',
      copy: 'See where the business still depends on you before adding another initiative or engagement.',
      primary: ['Explore the Bottleneck Score', '/owners-bottleneck-score/'],
      alternative: ['Explore Private 1:1 Advisory', '/private-advisory/'],
      supporting: ['Read Nick&rsquo;s Insights', '/insights/']
    },
    emergency: {
      id: 'emergency',
      title: 'Bring it to The Emergency Room.',
      copy: 'Turn one live problem or decision into the clearest useful move in a focused 60-minute session.',
      primary: ['Enter The Emergency Room', '/emergency-room/'],
      alternative: ['Explore Private 1:1 Advisory', '/private-advisory/'],
      supporting: ['See Selected Results', '/results/']
    },
    advisory: {
      id: 'advisory',
      title: 'Explore Private 1:1 Advisory.',
      copy: 'Work with a strategic counterpart who stays close to the connected decisions shaping the business.',
      primary: ['Explore Private 1:1 Advisory', '/private-advisory/'],
      alternative: ['Start with one focused session', '/emergency-room/'],
      supporting: ['See Selected Results', '/results/']
    },
    fractional: {
      id: 'fractional',
      title: 'Start an executive conversation.',
      copy: 'Bring in executive ownership for a cross-functional initiative that must move from strategy into measurable execution.',
      primary: ['Explore Fractional Executive', '/fractional-executive/'],
      alternative: ['Compare Private Advisory', '/private-advisory/'],
      supporting: ['See Selected Results', '/results/']
    },
    shoulder: {
      id: 'shoulder',
      title: 'Step into Shoulder to Shoulder.',
      copy: 'Get perspective and accountability inside a private room of owners who understand the weight of the seat.',
      primary: ['Explore Shoulder to Shoulder', '/shoulder-to-shoulder/'],
      alternative: ['Explore Private 1:1 Advisory', '/private-advisory/'],
      supporting: ['Discover Second to None', '/second-to-none/']
    },
    speaking: {
      id: 'speaking',
      title: 'Bring Nick into the room.',
      copy: 'Give a leadership team or audience a sharper way to see the pattern and act on what matters next.',
      primary: ['Explore Speaking', '/speaking/'],
      alternative: ['Start a Speaking Inquiry', '/speaking-inquiry/'],
      supporting: ['Discover Second to None', '/second-to-none/']
    }
  };

  var LENS_REASONS = {
    owner: 'Too many decisions still depend on you',
    urgent: 'The decision is already active',
    execution: 'The issue needs ownership across execution or revenue',
    advisor: 'The work needs continuity, not another isolated opinion',
    peers: 'You want perspective from people who understand the seat',
    room: 'The outcome depends on shared understanding in the room',
    now: 'The moment calls for a useful move now',
    quarter: 'The next quarter needs sustained movement',
    ongoing: 'You are looking for an ongoing source of perspective',
    long: 'The initiative needs leadership across a longer horizon',
    event: 'A specific room or gathering creates the decision point',
    diagnostic: 'You want clarity before adding an engagement',
    session: 'A contained working session matches the moment',
    advisory: 'A private strategic counterpart fits the level of support',
    embedded: 'The team needs an executive who can own the outcome',
    peer: 'A trusted peer room fits how you want to work',
    speaking: 'Speaking or facilitation is the clearest delivery format'
  };

  function scoreLens(answers) {
    if (!answers || answers.length !== 3 || !answers[0] || !answers[1] || !answers[2]) return null;
    var scores = { bottleneck: 0, emergency: 0, advisory: 0, fractional: 0, shoulder: 0, speaking: 0 };
    answers.forEach(function (answer, index) {
      var weights = LENS_WEIGHTS[index][answer];
      if (!weights) return;
      Object.keys(weights).forEach(function (id) { scores[id] += weights[id]; });
    });
    var ranked = LENS_ORDER.slice().sort(function (a, b) {
      return scores[b] - scores[a] || LENS_ORDER.indexOf(a) - LENS_ORDER.indexOf(b);
    });
    return { id: ranked[0], scores: scores, ranked: ranked };
  }

  function getLensResult(answers) {
    var scored = scoreLens(answers);
    return scored ? LENS_RESULTS[scored.id] : null;
  }
  /* STRATEGIC_LENS_ENGINE_END */
})();
