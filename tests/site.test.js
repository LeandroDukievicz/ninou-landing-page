import { describe, expect, it } from 'vitest';
import { landingHighlights, quickLinks, themeTokens } from '../src/data/site.js';
import { resolveTheme, themeLabel } from '../src/lib/theme.js';

describe('theme utilities', () => {
  it('prefers explicit URL theme over saved and system values', () => {
    expect(resolveTheme({ url: 'https://example.com/?theme=light', savedTheme: 'dark', prefersLight: false })).toBe('light');
    expect(resolveTheme({ url: 'https://example.com/?theme=dark', savedTheme: 'light', prefersLight: true })).toBe('dark');
  });

  it('falls back to saved theme and then system preference', () => {
    expect(resolveTheme({ savedTheme: 'light', prefersLight: false })).toBe('light');
    expect(resolveTheme({ prefersLight: true })).toBe('light');
    expect(resolveTheme({ prefersLight: false })).toBe('dark');
  });

  it('maps the toggle label correctly', () => {
    expect(themeLabel('dark')).toBe('Modo claro');
    expect(themeLabel('light')).toBe('Modo escuro');
  });
});

describe('landing content', () => {
  it('keeps the screenshot palette values stable', () => {
    expect(themeTokens.dark.pageBg).toBe('#020203');
    expect(themeTokens.light.pageBg).toBe('#8A6826');
    expect(themeTokens.dark.accentPurple).toBe('#5F2CFF');
    expect(themeTokens.light.accentGold).toBe('#F0C16B');
  });

  it('keeps the marketing copy set small and focused', () => {
    expect(landingHighlights).toHaveLength(8);
    expect(quickLinks).toHaveLength(11);
    expect(landingHighlights).toContain('Rotina noturna agendada');
  });
});
