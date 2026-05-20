export function resolveTheme({ url, savedTheme, prefersLight = false } = {}) {
  if (url) {
    try {
      const candidate = new URL(url).searchParams.get('theme');
      if (candidate === 'dark' || candidate === 'light') {
        return candidate;
      }
    } catch {
      // Ignore malformed URLs and fall back to stored/system preference.
    }
  }

  if (savedTheme === 'dark' || savedTheme === 'light') {
    return savedTheme;
  }

  return prefersLight ? 'light' : 'dark';
}

export function themeLabel(theme) {
  return theme === 'dark' ? 'Modo claro' : 'Modo escuro';
}
