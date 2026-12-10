import { describe, expect, test } from 'vitest';
import { contrastRatio } from '../src/lib/color';
import { WALLPAPERS, buildTokens, tokensToCss, type Mode } from '../src/lib/theme';

const MODES: Mode[] = ['light', 'dark'];

test('contrastRatio follows WCAG 2.x', () => {
  expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 1);
  expect(contrastRatio('#777777', '#777777')).toBe(1);
});

test('default wallpaper is cobre', () => {
  expect(WALLPAPERS[0]).toMatchObject({ id: 'cobre', seed: '#A54E1C' });
  expect(WALLPAPERS.map((w) => w.id)).toEqual(['cobre', 'oliva', 'areia', 'petroleo']);
});

describe.each(WALLPAPERS.flatMap((w) => MODES.map((m) => [w.id, w.seed, m] as const)))(
  '%s / %s / %s',
  (_id, seed, mode) => {
    const t = buildTokens(seed, mode);
    test('text on surface >= 4.5', () => {
      expect(contrastRatio(t['on-surface'], t.surface)).toBeGreaterThanOrEqual(4.5);
    });
    test('on-primary on primary >= 4.5', () => {
      expect(contrastRatio(t['on-primary'], t.primary)).toBeGreaterThanOrEqual(4.5);
    });
    test('on-primary-container on primary-container >= 4.5', () => {
      expect(contrastRatio(t['on-primary-container'], t['primary-container'])).toBeGreaterThanOrEqual(4.5);
    });
    test('primary stands out on the card containers (>= 3)', () => {
      expect(contrastRatio(t.primary, t['secondary-container'])).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(t.primary, t['surface-container-high'])).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(t.primary, t['surface-container'])).toBeGreaterThanOrEqual(3);
    });
    test('primary on surface >= 3', () => {
      expect(contrastRatio(t.primary, t.surface)).toBeGreaterThanOrEqual(3);
    });
  },
);

test('buildTokens returns the 14 tokens as lowercase hex', () => {
  const t = buildTokens('#A54E1C', 'light');
  expect(Object.keys(t).sort()).toEqual(
    [
      'primary', 'on-primary', 'primary-container', 'on-primary-container',
      'secondary-container', 'on-secondary-container', 'tertiary-container', 'on-tertiary-container',
      'surface', 'on-surface', 'on-surface-variant', 'surface-container', 'surface-container-high',
      'outline-variant',
    ].sort(),
  );
  for (const v of Object.values(t)) expect(v).toMatch(/^#[0-9a-f]{6}$/);
});

test('tokensToCss emits custom properties', () => {
  expect(tokensToCss(buildTokens('#A54E1C', 'light'))).toContain('--md-sys-color-primary: #');
});
