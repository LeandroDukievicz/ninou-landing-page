const storageKey = 'ninou_theme';
const root = document.documentElement;
const label = document.querySelector('[data-theme-label]');
const button = document.querySelector('[data-theme-toggle]');

if (button && label) {
  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    document.body.dataset.themeHost = theme;
    label.textContent = theme === 'dark' ? 'Modo claro' : 'Modo escuro';
    button.setAttribute('aria-label', theme === 'dark' ? 'Alternar para modo claro' : 'Alternar para modo escuro');
    localStorage.setItem(storageKey, theme);
  };

  const urlTheme = new URL(window.location.href).searchParams.get('theme');
  const preferred = urlTheme
    || localStorage.getItem(storageKey)
    || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

  applyTheme(preferred);

  button.addEventListener('click', () => {
    applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  });
}
