(function () {
  'use strict';
  if (window.NCRouteContext) return;

  /* ROUTE_CONTEXT_ENGINE_START */
  var ALLOWED_INTENTS = Object.assign(Object.create(null), {
    advisory: ['service', 'advisory'], fractional: ['service', 'fractional'],
    emergency: ['service', 'emergency'], shoulder: ['service', 'shoulder'],
    speaking: ['contact', 'speaking'], media: ['contact', 'media'],
    show: ['contact', 'show'], general: ['contact', 'general']
  });

  function dock(mode, eyebrow, message, label, href, action) {
    return { mode: mode, eyebrow: eyebrow, message: message, label: label, href: href, action: action };
  }

  var ROUTES = {
    '/': { family: 'discovery', progress: true, dock: dock('discovery', 'A clearer next step', 'See which kind of help fits', 'Find your next move', '/work-with-nick/', 'lens') },
    '/about/': { family: 'discovery', progress: true, dock: dock('discovery', 'A clearer next step', 'See which kind of help fits', 'Find your next move', '/work-with-nick/', 'lens') },
    '/work-with-nick/': { family: 'discovery', progress: true, dock: dock('discovery', 'Choose the useful path', 'Four ways to move the right thing', 'Use the Strategic Lens', '/work-with-nick/', 'lens') },
    '/owners-bottleneck-score/': { family: 'discovery', progress: true, dock: dock('owner-dependence', 'Owner dependence', 'See which path fits the constraint', 'Use the Strategic Lens', '/work-with-nick/', 'lens') },
    '/emergency-room/': { family: 'offer', progress: true, dock: dock('emergency', 'The Emergency Room', 'Bring the live problem into the room', 'Book the session', 'https://calendly.com/nickcavuoto/the-emergency-room-60-minute-session', 'link') },
    '/private-advisory/': { family: 'offer', progress: true, dock: dock('advisory', 'Private advisory', 'See whether this partnership fits', 'Start the application', '/private-advisory-application/', 'link') },
    '/fractional-executive/': { family: 'offer', progress: true, dock: dock('fractional', 'Fractional executive', 'Put one executive behind the outcome', 'Start the inquiry', '/fractional-executive-inquiry/', 'link') },
    '/shoulder-to-shoulder/': { family: 'offer', progress: true, dock: dock('shoulder', 'Shoulder to Shoulder', 'Follow the founding path', 'Register your interest', '#founding-interest', 'anchor') },
    '/results/': { family: 'case', progress: true, dock: dock('results', 'Move from evidence to fit', 'Find the relevant way to work together', 'Explore the paths', '/work-with-nick/', 'link') },
    '/results/west-bay-pools/': { family: 'case', progress: true, dock: dock('fractional', 'Relevant service path', 'Explore direct executive ownership', 'Explore Fractional Executive', '/fractional-executive/', 'link') },
    '/results/bmi-imaging/': { family: 'case', progress: true, dock: dock('fractional', 'Relevant service path', 'Explore direct executive ownership', 'Explore Fractional Executive', '/fractional-executive/', 'link') },
    '/results/abundant-mines/': { family: 'case', progress: true, dock: dock('fractional', 'Relevant service path', 'Explore direct executive ownership', 'Explore Fractional Executive', '/fractional-executive/', 'link') },
    '/results/paychex/': { family: 'case', progress: true, dock: dock('fractional', 'Relevant service path', 'Explore direct executive ownership', 'Explore Fractional Executive', '/fractional-executive/', 'link') },
    '/results/glass-therapy/': { family: 'case', progress: true, dock: dock('advisory', 'Relevant service path', 'Explore the private advisory relationship', 'Explore Private Advisory', '/private-advisory/', 'link') },
    '/results/honey-rock/': { family: 'case', progress: true, dock: dock('advisory', 'Relevant service path', 'Explore the private advisory relationship', 'Explore Private Advisory', '/private-advisory/', 'link') },
    '/results/lord-studio/': { family: 'case', progress: true, dock: dock('advisory', 'Relevant service path', 'Explore the private advisory relationship', 'Explore Private Advisory', '/private-advisory/', 'link') },
    '/speaking/': { family: 'public', progress: true, dock: dock('speaking', 'Bring the idea into the room', 'Planning an event?', 'Start a speaking inquiry', '/speaking-inquiry/', 'link') },
    '/second-to-none/': { family: 'public', progress: true, dock: dock('show', 'Second to None', 'Follow the conversations from the beginning', 'Get launch updates', '#follow', 'anchor') },
    '/insights/': { family: 'public', progress: true, dock: dock('insights', 'Ideas worth carrying', 'Get the next essay directly', 'Join the editorial list', '#subscribe', 'anchor') },
    '/media-inquiries/': { family: 'public', progress: true, dock: dock('media', 'Press and media', 'Build an approved angle for the request', 'Submit a Media Inquiry', '#media-form', 'anchor') },
    '/contact/': { family: 'task', progress: false, dock: null },
    '/private-advisory-application/': { family: 'task', progress: false, dock: null },
    '/fractional-executive-inquiry/': { family: 'task', progress: false, dock: null },
    '/speaking-inquiry/': { family: 'task', progress: false, dock: null },
    '/privacy-policy/': { family: 'utility', progress: false, dock: null },
    '/terms/': { family: 'utility', progress: false, dock: null },
    '/disclaimer/': { family: 'utility', progress: false, dock: null },
    '/accessibility/': { family: 'utility', progress: false, dock: null },
    '/404.html': { family: 'utility', progress: false, dock: null },
    '/design-system/': { family: 'utility', progress: false, dock: null }
  };

  function resolveRouteContext(pathname) {
    var config = Object.prototype.hasOwnProperty.call(ROUTES, pathname) ? ROUTES[pathname] : null;
    return config ? Object.assign({ route: pathname }, config, {
      dock: config.dock ? Object.assign({}, config.dock) : null
    }) : null;
  }

  function readRouteIntent(input) {
    input = input || {};
    var query = new URLSearchParams(input.search || '').get('intent');
    var referrer = String(input.referrer || '').trim();
    var referrerPath = '';
    if (/^\/(?!\/)/.test(referrer)) {
      referrerPath = referrer.split(/[?#]/)[0];
    } else {
      var absolute = referrer.match(/^https?:\/\/([^/?#]+)(\/[^?#]*)?(?:[?#]|$)/i);
      var host = absolute ? absolute[1].toLowerCase() : '';
      if (host === 'nickcavuoto.com' || host === 'www.nickcavuoto.com') referrerPath = absolute[2] || '/';
    }
    var referrerIntents = Object.assign(Object.create(null), {
      '/private-advisory/': 'advisory', '/fractional-executive/': 'fractional',
      '/emergency-room/': 'emergency', '/shoulder-to-shoulder/': 'shoulder',
      '/speaking/': 'speaking', '/media-inquiries/': 'media', '/second-to-none/': 'show'
    });
    var referrerIntent = Object.prototype.hasOwnProperty.call(referrerIntents, referrerPath) ? referrerIntents[referrerPath] : '';
    var raw = query || input.lensResult || referrerIntent;
    var allowed = Object.prototype.hasOwnProperty.call(ALLOWED_INTENTS, raw) ? ALLOWED_INTENTS[raw] : null;
    if (!allowed) return null;
    return { kind: allowed[0], value: allowed[1], source: query ? 'query' : input.lensResult ? 'lens' : 'referrer' };
  }
  /* ROUTE_CONTEXT_ENGINE_END */

  window.NCRouteContext = Object.freeze({ resolve: resolveRouteContext, readIntent: readRouteIntent });
})();
