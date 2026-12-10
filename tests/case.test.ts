import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { DIST, page } from './dist';

test('every case study is built in both locales', () => {
  for (const route of [
    'trabalho/repertorio',
    'projetos/nori',
    'projetos/colua',
    'en/work/repertorio',
    'en/projects/nori',
    'en/projects/colua',
  ]) {
    expect(existsSync(join(DIST, route, 'index.html')), route).toBe(true);
  }
});

test('nori credits the team, links the repo and says it is in development', () => {
  const html = page('projetos/nori');
  for (const handle of ['Madu-SD-Oliveira', 'jilvanx', 'borgesrenan', 'jenniffermartinsf']) {
    expect(html).toContain(`https://github.com/${handle}`);
  }
  expect(html).toContain('https://github.com/Madu-SD-Oliveira/NoriWeatherApp');
  expect(html).toContain('Em desenvolvimento');
  expect(html.match(/<video/g)?.length).toBe(3);
});

test('language switch on a case page goes to the same case', () => {
  expect(page('projetos/nori')).toMatch(/<a class="lang[^"]*"[^>]*href="\/en\/projects\/nori"/);
  expect(page('en/projects/nori')).toMatch(/<a class="lang[^"]*"[^>]*href="\/projetos\/nori"/);
});

test('colua shows no video and no code link', () => {
  const html = page('projetos/colua');
  expect(html).not.toContain('<video');
  expect(html).not.toContain('github.com/jenniffermartinsf/colua');
  expect(html).toContain(':core:designsystem');
});

test('english case pages are marked as english', () => {
  expect(page('en/work/repertorio')).toContain('lang="en"');
  expect(page('trabalho/repertorio')).toContain('lang="pt-BR"');
});

test('case pages render the markdown body and a way back home', () => {
  const html = page('trabalho/repertorio');
  expect(html).toContain('<h2');
  expect(html).toContain('160 dos 271');
  expect(html).toMatch(/href="\/#trabalho"/);
  expect(page('en/projects/colua')).toMatch(/href="\/en#android"/);
});

test('sitemap and canonical URLs use the production domain', () => {
  const sitemap = readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8');
  expect(sitemap).toContain('https://jenniffermartinsdev.vercel.app/projetos/nori');
  expect(sitemap).not.toContain('portfolio-jennifferlino.vercel.app');
  expect(page('')).toContain('rel="canonical" href="https://jenniffermartinsdev.vercel.app/"');
});
