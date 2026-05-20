import { resolveTheme, themeLabel } from '../lib/theme.js';

const storageKey = 'ninou_theme';
const root = document.documentElement;
const label = document.querySelector('[data-theme-label]');
const button = document.querySelector('[data-theme-toggle]');

if (button && label) {
  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    document.body.dataset.themeHost = theme;
    label.textContent = themeLabel(theme);
    button.setAttribute('aria-label', theme === 'dark' ? 'Alternar para modo claro' : 'Alternar para modo escuro');
    localStorage.setItem(storageKey, theme);
  };

  const preferred = resolveTheme({
    url: window.location.href,
    savedTheme: localStorage.getItem(storageKey) || undefined,
    prefersLight: window.matchMedia('(prefers-color-scheme: light)').matches,
  });

  applyTheme(preferred);

  button.addEventListener('click', () => {
    applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  });
}
