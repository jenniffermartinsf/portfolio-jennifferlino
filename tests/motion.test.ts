import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, test } from 'vitest';
import { page } from './dist';

const ROOT = join(__dirname, '..');
const read = (f: string) => readFileSync(join(ROOT, f), 'utf8');
const stripComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '').trim();

describe('motion.css', () => {
  const css = existsSync(join(ROOT, 'src/styles/motion.css')) ? stripComments(read('src/styles/motion.css')) : '';

  test('every animation lives inside prefers-reduced-motion: no-preference', () => {
    expect(css.startsWith('@media (prefers-reduced-motion: no-preference) {')).toBe(true);
    // The opening brace of that block must close at the very end of the file.
    let depth = 0;
    let closedAt = -1;
    for (let i = css.indexOf('{'); i < css.length; i++) {
      if (css[i] === '{') depth++;
      if (css[i] === '}' && --depth === 0) {
        closedAt = i;
        break;
      }
    }
    expect(closedAt).toBe(css.length - 1);
  });

  test('defines the hero entrance, the breathing photo and the scroll reveal', () => {
    expect(css).toContain('@keyframes enter-up');
    expect(css).toContain('@keyframes blob-breathe');
    expect(css).toContain('@keyframes reveal');
    // Scroll reveal is CSS-only and opt-in by support: content never depends on JS to appear.
    expect(css).toContain('@supports (animation-timeline: view())');
    expect(css).toContain('animation-timeline: view()');
  });

  test('is loaded by the global stylesheet', () => {
    expect(read('src/styles/global.css')).toContain("@import './motion.css'");
  });
});

describe.each([
  ['pt-br', ''],
  ['en', 'en'],
])('home (%s)', (_locale, route) => {
  const html = page(route);

  test('hero pieces are marked for the entrance', () => {
    expect(html.match(/data-enter/g)?.length ?? 0).toBeGreaterThanOrEqual(5);
  });

  test('sections and cards are marked for the scroll reveal', () => {
    // 4 section headers below the hero + work card + 2 app cards + 6 releases + 3 principles + contact card
    expect(html.match(/data-reveal/g)?.length ?? 0).toBeGreaterThanOrEqual(17);
  });
});

test('theme and wallpaper changes animate with a view transition, skipped for reduced motion', () => {
  const src = read('src/lib/theme-client.ts');
  expect(src).toContain('startViewTransition');
  expect(src).toContain('prefers-reduced-motion: reduce');
});
