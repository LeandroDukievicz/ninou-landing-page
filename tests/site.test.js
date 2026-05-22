import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { landingHighlights, quickLinks, themeTokens } from '../src/data/site.js';
import { resolveTheme, themeLabel } from '../src/lib/theme.js';

const globalCss = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');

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
    expect(themeTokens.dark.moonColor).toBe('#D49330');
    expect(themeTokens.light.moonColor).toBe('#E09B35');
  });

  it('keeps the marketing copy set small and focused', () => {
    expect(landingHighlights).toHaveLength(8);
    expect(quickLinks).toHaveLength(11);
    expect(landingHighlights).toContain('Rotina noturna agendada');
  });
});

describe('moon theme colors', () => {
  it('keeps the moon color tied to theme tokens instead of screen accents', () => {
    const moonRule = globalCss.match(/\.moon\s*\{[\s\S]*?\n\}/)?.[0] ?? '';

    expect(moonRule).toContain('var(--moon-color)');
    expect(moonRule).not.toContain('--demo-accent');
  });

  it('keeps the moon glow consistent across demo screens', () => {
    const moonStageRule = globalCss.match(/\.moon-stage::before\s*\{[\s\S]*?\n\}/)?.[0] ?? '';
    const moonGlowRule = globalCss.match(/\.moon-glow\s*\{[\s\S]*?\n\}/)?.[0] ?? '';

    expect(moonStageRule).toContain('var(--moon-glow)');
    expect(moonGlowRule).toContain('var(--moon-glow)');
    expect(moonStageRule).not.toContain('--demo-orb');
    expect(moonGlowRule).not.toContain('--demo-orb');
  });
});
