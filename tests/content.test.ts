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

test('cases are bryqo, colua, nori, parlee and repertorio', () => {
  expect(ids('cases', 'pt-br')).toEqual(['bryqo', 'colua', 'nori', 'parlee', 'repertorio']);
});

describe.each(LOCALES)('cases (%s)', (locale) => {
  test('nori credits the four team members', () => {
    const team = read('cases', locale, 'nori').data.team as { github: string }[];
    expect(team.map((m) => m.github).sort()).toEqual(
      ['Madu-SD-Oliveira', 'jilvanx', 'borgesrenan', 'jenniffermartinsf'].sort(),
    );
  });

  test('status: bryqo and colua in development, parlee completed, nori delivered, repertorio in production', () => {
    for (const id of ['bryqo', 'colua']) {
      expect(read('cases', locale, id).data.status, id).toBe('in-development');
    }
    expect(read('cases', locale, 'parlee').data.status).toBe('completed');
    expect(read('cases', locale, 'nori').data.status).toBe('delivered');
    expect(read('cases', locale, 'repertorio').data.status).toBe('production');
  });

  test('colua has no links, because its code is private', () => {
    const { data } = read('cases', locale, 'colua');
    expect(data.links ?? []).toEqual([]);
  });

  test('every media file exists in public/', () => {
    for (const id of ids('cases', locale)) {
      for (const m of (read('cases', locale, id).data.media ?? []) as { src?: string; poster: string }[]) {
        if (m.src) expect(existsSync(join(ROOT, 'public', m.src)), m.src).toBe(true);
        expect(existsSync(join(ROOT, 'public', m.poster)), m.poster).toBe(true);
      }
    }
  });
});

test('repertorio (pt-br) carries the CV numbers', () => {
  const values = (read('cases', 'pt-br', 'repertorio').data.stats as { value: string }[]).map((s) => s.value);
  for (const v of ['1,8 → 4,7', '2.500+ → 180', '0% → 100%', '25 mil+']) expect(values).toContain(v);
});

test('nori carries the numbers of the delivered app (v1.1.0, 15/12/2026)', () => {
  const pt = (read('cases', 'pt-br', 'nori').data.stats as { value: string }[]).map((s) => s.value);
  const en = (read('cases', 'en', 'nori').data.stats as { value: string }[]).map((s) => s.value);
  for (const v of ['23 de 37', '~58%', '28 de 42']) expect(pt).toContain(v);
  for (const v of ['23 of 37', '~58%', '28 of 42']) expect(en).toContain(v);
  expect(read('cases', 'pt-br', 'nori').content).toContain('Gemini');
  expect(read('cases', 'en', 'nori').content).toContain('METAR');
});

describe.each(LOCALES)('solo android apps (%s)', (locale) => {
  const values = (id: string) => (read('cases', locale, id).data.stats as { value: string }[]).map((s) => s.value);

  test('bryqo carries the numbers from the repo (23/12/2026)', () => {
    expect(values('bryqo')).toEqual(expect.arrayContaining(['17', '324', '85', '40']));
  });

  test('parlee carries the numbers from the repo (23/12/2026)', () => {
    expect(values('parlee')).toEqual(expect.arrayContaining(['150', '44', '0']));
  });

  test('colua carries the numbers from the repo (21/12/2026)', () => {
    expect(values('colua')).toEqual(expect.arrayContaining(['19', '590', '2']));
  });

  test('android cases come as colua, bryqo, parlee, nori', () => {
    const order = ['colua', 'bryqo', 'parlee', 'nori'].map((id) => read('cases', locale, id).data.order as number);
    expect(new Set(order).size).toBe(4);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });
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
