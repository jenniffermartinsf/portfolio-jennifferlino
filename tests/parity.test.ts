import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { localeParityErrors } from '../src/content/parity';

const e = (id: string, kind: 'work' | 'android') => ({ id, data: { kind } });

test('matching locales produce no errors', () => {
  expect(localeParityErrors([e('pt-br/nori', 'android'), e('en/nori', 'android')])).toEqual([]);
});

test('a case missing in one locale is reported', () => {
  expect(localeParityErrors([e('pt-br/nori', 'android')])).toEqual(['nori: missing in en']);
});

test('a case whose kind differs between locales is reported', () => {
  expect(localeParityErrors([e('pt-br/repertorio', 'work'), e('en/repertorio', 'android')])).toEqual([
    'repertorio: kind differs (pt-br: work, en: android)',
  ]);
});

test('every case route checks parity at build time', () => {
  for (const f of ['trabalho', 'projetos', 'en/work', 'en/projects']) {
    const src = readFileSync(join(__dirname, '..', 'src/pages', f, '[slug].astro'), 'utf8');
    expect(src, f).toContain('assertLocaleParity');
  }
});

test('package.json pins pnpm 10 so the dependency patch is applied on deploy', () => {
  const pkg = JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf8'));
  expect(pkg.packageManager).toMatch(/^pnpm@10\./);
  expect(pkg.engines?.node).toBeTruthy();
});
