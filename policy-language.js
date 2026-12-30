// The entry point shared by all AdMob translations is the only page that redirects.
(() => {
  const links = Array.from(document.querySelectorAll('link[hreflang]'));
  function match(id) {
    try {
      const language = new Intl.Locale(id);
      const code = language.language;
      if (code === 'zh') return language.maximize().script === 'Hant' ? 'zh-Hant' : 'zh-Hans';
      if (code === 'pt') return 'pt-BR';
      return code;
    } catch { return ''; }
  }
  for (const id of [...(navigator.languages || []), navigator.language, 'en']) {
    const target = links.find(link => link.hreflang === match(id));
    if (target) {
      location.replace(new URL(target.href).pathname);
      break;
    }
  }
})();
