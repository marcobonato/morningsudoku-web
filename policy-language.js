// Only shared entry points redirect. Explicit language choices always win.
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
      const choices = ['#choices', '#scelte'].includes(location.hash);
      const anchor = choices ? (target.hreflang === 'it' ? '#scelte' : '#choices')
        : location.hash === '#main' ? '#main' : '';
      location.replace(new URL(target.href).pathname + anchor);
      break;
    }
  }
})();
