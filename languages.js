(() => {
  'use strict';
  const picker = document.querySelector('.languages');
  if (!picker) return;
  document.addEventListener('click', event => {
    if (!picker.contains(event.target)) picker.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });
  // Carry only the public page anchors to another language.
  function anchors() {
    const hash = location.hash;
    for (const link of picker.querySelectorAll('a')) {
      if (hash === '#choices' || hash === '#scelte')
        link.hash = link.hreflang === 'it' ? 'scelte' : 'choices';
      else link.hash = ['#app', '#faq', '#main'].includes(hash) ? hash : '';
    }
  }
  anchors();
  addEventListener('hashchange', anchors);
})();
