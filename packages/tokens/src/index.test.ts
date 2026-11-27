import { describe, expect, it } from 'vitest';
import { themes, toCSS, vars } from './index';

describe('tokens', () => {
  it('both themes define the same roles', () => {
    expect(Object.keys(themes.light).sort()).toEqual(Object.keys(themes.dark).sort());
  });

  it('keeps the family accent', () => {
    expect(themes.dark.accent).toBe('#2DD4BF');
    expect(themes.light.accent).toBe('#0D9488');
  });

  it('emits theme selectors and the 4px scale', () => {
    const css = toCSS();
    expect(css).toContain('[data-theme="light"]');
    expect(css).toContain('--space-4: 16px;');
    expect(css).toContain('--radius: 8px;');
    expect(css).toContain('prefers-reduced-motion');
  });

  it('exposes typed var references', () => {
    expect(vars.color.accent).toBe('var(--accent)');
    expect(vars.space[4]).toBe('var(--space-4)');
  });
});
