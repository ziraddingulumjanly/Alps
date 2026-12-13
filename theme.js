(() => {
  'use strict';

  const storageKey = 'alps-world-theme';
  const root = document.documentElement;
  let theme = 'dark';

  try {
    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === 'light' || savedTheme === 'dark') theme = savedTheme;
  } catch {
    // The theme still works if browser storage is unavailable.
  }

  root.dataset.theme = theme;

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('themeButton');
    const themeColor = document.querySelector('meta[name="theme-color"]');

    function applyTheme() {
      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      const label = window.AlpsLanguage.t(`Switch to ${nextTheme} mode`);
      root.dataset.theme = theme;
      button.setAttribute('aria-label', label);
      button.title = label;
      themeColor.content = theme === 'dark' ? '#1d1c1e' : '#f5f5f6';
    }

    applyTheme();
    button.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // Keep the current theme even when it cannot be saved.
      }
    });
  });
})();
