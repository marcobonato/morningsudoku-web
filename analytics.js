(() => {
  'use strict';
  const id = 'G-D0CRTZ5M52';
  const key = 'ms.analytics.v1';
  const banner = document.querySelector('#analytics-choice');
  const settings = document.querySelector('#analytics-settings');
  const disable = 'ga-disable-' + id;
  const lifetime = 180 * 24 * 60 * 60;
  let loaded = false;
  function read() {
    try {
      const choice = JSON.parse(localStorage.getItem(key));
      if (choice?.until > Date.now() && typeof choice.enabled === 'boolean') return choice.enabled;
    } catch { /* Storage may be disabled. */ }
    return null;
  }

  function apply(enabled) {
    window[disable] = !enabled;
    banner.hidden = enabled !== null;
    settings.hidden = false;
    if (!enabled) {
      for (const name of ['_ga', '_ga_' + id.slice(2)]) {
        document.cookie = name + '=; Path=/; Max-Age=0; SameSite=Lax';
      }
      if (loaded) location.reload();
      return;
    }
    if (loaded) return;
    // The Google tag can restore query parameters from the browser even when
    // page_location is set. These static pages only use fragment navigation.
    if (location.search) {
      try { history.replaceState(history.state, '', location.pathname + location.hash); }
      catch { return; }
    }
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: 'none',
      cookie_expires: lifetime,
      cookie_update: false,
      page_location: location.origin + location.pathname,
      page_referrer: '',
      send_page_view: true
    });
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }

  settings.addEventListener('click', () => {
    banner.hidden = false;
    banner.focus();
  });
  for (const button of banner.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      const enabled = button.value === 'yes';
      try {
        localStorage.setItem(key, JSON.stringify({enabled, until: Date.now() + lifetime * 1000}));
      } catch { /* Honor the choice for this page only. */ }
      apply(enabled);
    });
  }
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) apply(read());
  });
  window.addEventListener('pageshow', e => { if (e.persisted) apply(read()); });
  apply(read());
})();
