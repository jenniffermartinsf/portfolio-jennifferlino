import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';

const src = (f: string) => readFileSync(join(__dirname, '..', 'src', f), 'utf8');
const rule = (css: string, selector: string) => css.slice(css.indexOf(`${selector} {`)).split('}')[0];

// primary-container (= the seed itself in SchemeFidelity) and tertiary-container are ~1.5:1 against
// primary, which hides the filled button and the focus ring; cards use tonal containers instead.
test('work and android cards sit on containers where primary reaches 3:1', () => {
  expect(rule(src('components/WorkSection.astro'), '.work-card')).not.toMatch(/primary-container|tertiary-container/);
  expect(rule(src('components/AndroidSection.astro'), '.app-card')).not.toMatch(/primary-container|tertiary-container/);
});

test('focus ring is two-tone so it shows on any background', () => {
  const focus = rule(src('styles/global.css'), ':focus-visible');
  expect(focus).toContain('--md-sys-color-on-surface');
  expect(focus).toContain('box-shadow');
});
