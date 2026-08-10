(function () {
  'use strict';
  if (window.__ncConversionDock) return;
  window.__ncConversionDock = true;

  /* CONVERSION_DOCK_ENGINE_START */
  var DOCK_CONFIGS = {
    discovery: {
      mode: 'discovery', threshold: 0.30,
      eyebrow: 'A clearer next step', message: 'Not sure where to start?',
      label: 'Find your next move', href: '/work-with-nick/'
    },
    case: {
      mode: 'case', threshold: 0.28,
      eyebrow: 'After this case', message: 'See what this could unlock for you',
      label: 'Talk with Nick', href: 'https://calendly.com/nickcavuoto/15min'
    },
    offer: {
      mode: 'offer', threshold: 0.24,
      eyebrow: 'A direct conversation', message: 'Talk through whether this fits',
      label: 'Book 15 minutes', href: 'https://calendly.com/nickcavuoto/15min'
    }
  };

  var DISCOVERY_ROUTES = ['/', '/about/', '/results/', '/insights/', '/speaking/', '/second-to-none/', '/media-inquiries/'];
  var OFFER_ROUTES = ['/work-with-nick/', '/owners-bottleneck-score/', '/emergency-room/', '/private-advisory/', '/fractional-executive/', '/shoulder-to-shoulder/'];
  var CASE_ROUTES = ['/results/west-bay-pools/', '/results/bmi-imaging/', '/results/abundant-mines/', '/results/glass-therapy/', '/results/honey-rock/', '/results/lord-studio/', '/results/paychex/'];

  function resolveDockConfig(pathname) {
    if (CASE_ROUTES.indexOf(pathname) !== -1) return DOCK_CONFIGS.case;
    if (OFFER_ROUTES.indexOf(pathname) !== -1) return DOCK_CONFIGS.offer;
    if (DISCOVERY_ROUTES.indexOf(pathname) !== -1) return DOCK_CONFIGS.discovery;
    return null;
  }

  function shouldRevealDock(config, state) {
    return Boolean(config && (state.markerReached || state.progress >= config.threshold));
  }
  /* CONVERSION_DOCK_ENGINE_END */
})();
