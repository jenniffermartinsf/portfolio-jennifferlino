import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { describe, expect, test } from 'vitest';

const ROOT = join(__dirname, '..');
const CONTENT = join(ROOT, 'src/content');
const LOCALES = ['pt-br', 'en'] as const;

const ids = (collection: string, locale: string) =>
  readdirSync(join(CONTENT, collection, locale))
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''))
    .sort();

const read = (collection: string, locale: string, id: string) =>
  matter(readFileSync(join(CONTENT, collection, locale, `${id}.md`), 'utf8'));

describe.each(['changelog', 'cases'])('%s', (collection) => {
  test('has the same ids in both locales', () => {
    expect(ids(collection, 'pt-br').length).toBeGreaterThan(0);
    expect(ids(collection, 'en')).toEqual(ids(collection, 'pt-br'));
  });
});

test('changelog has the six versions', () => {
  expect(ids('changelog', 'pt-br')).toEqual(['v0-9', 'v0-x', 'v1-0', 'v2-0', 'v3-0', 'v4-0']);
});

test('cases are repertorio, nori and colua', () => {
  expect(ids('cases', 'pt-br')).toEqual(['colua', 'nori', 'repertorio']);
});

describe.each(LOCALES)('cases (%s)', (locale) => {
  test('nori credits the four team members', () => {
    const team = read('cases', locale, 'nori').data.team as { github: string }[];
    expect(team.map((m) => m.github).sort()).toEqual(
      ['Madu-SD-Oliveira', 'jilvanx', 'borgesrenan', 'jenniffermartinsf'].sort(),
    );
  });

  test('status: apps in development, repertorio in production', () => {
    expect(read('cases', locale, 'colua').data.status).toBe('in-development');
    expect(read('cases', locale, 'nori').data.status).toBe('in-development');
    expect(read('cases', locale, 'repertorio').data.status).toBe('production');
  });

  test('colua has no media and no links', () => {
    const { data } = read('cases', locale, 'colua');
    expect(data.media ?? []).toEqual([]);
    expect(data.links ?? []).toEqual([]);
  });

  test('every media file exists in public/', () => {
    for (const id of ids('cases', locale)) {
      for (const m of (read('cases', locale, id).data.media ?? []) as { src: string; poster: string }[]) {
        expect(existsSync(join(ROOT, 'public', m.src)), m.src).toBe(true);
        expect(existsSync(join(ROOT, 'public', m.poster)), m.poster).toBe(true);
      }
    }
  });
});

test('repertorio (pt-br) carries the CV numbers', () => {
  const values = (read('cases', 'pt-br', 'repertorio').data.stats as { value: string }[]).map((s) => s.value);
  for (const v of ['1,8 → 4,7', '2.500+ → 180', '0% → 100%', '25 mil+']) expect(values).toContain(v);
});

test('nori carries the numbers from master (10/12/2026)', () => {
  const pt = (read('cases', 'pt-br', 'nori').data.stats as { value: string }[]).map((s) => s.value);
  const en = (read('cases', 'en', 'nori').data.stats as { value: string }[]).map((s) => s.value);
  for (const v of ['15 de 19', '~78%', '18 de 22']) expect(pt).toContain(v);
  for (const v of ['15 of 19', '~78%', '18 of 22']) expect(en).toContain(v);
  expect(pt).not.toContain('9 de 11');
  expect(read('cases', 'pt-br', 'nori').content).toContain('Gemini');
  expect(read('cases', 'en', 'nori').content).toContain('METAR');
});

test('no private links or contact data in content', () => {
  const forbidden = ['colua-app', 'eujennifferlino', '@gmail.com', 'mailto:', '94465'];
  for (const collection of ['changelog', 'cases']) {
    for (const locale of LOCALES) {
      for (const id of ids(collection, locale)) {
        const raw = readFileSync(join(CONTENT, collection, locale, `${id}.md`), 'utf8');
        for (const f of forbidden) expect(raw, `${collection}/${locale}/${id} has ${f}`).not.toContain(f);
      }
    }
  }
});

test('the new résumé is published', () => {
  expect(existsSync(join(ROOT, 'public/curriculo/jenniffer-martins-android.pdf'))).toBe(true);
});
