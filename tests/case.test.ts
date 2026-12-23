import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { DIST, page } from './dist';

test('every case study is built in both locales', () => {
  for (const route of [
    'trabalho/repertorio',
    'projetos/nori',
    'projetos/colua',
    'projetos/bryqo',
    'projetos/parlee',
    'en/work/repertorio',
    'en/projects/nori',
    'en/projects/colua',
    'en/projects/bryqo',
    'en/projects/parlee',
  ]) {
    expect(existsSync(join(DIST, route, 'index.html')), route).toBe(true);
  }
});

test('nori credits the team, links the repo and the release, and says it was delivered', () => {
  const html = page('projetos/nori');
  for (const handle of ['Madu-SD-Oliveira', 'jilvanx', 'borgesrenan', 'jenniffermartinsf']) {
    expect(html).toContain(`https://github.com/${handle}`);
  }
  expect(html).toContain('https://github.com/Madu-SD-Oliveira/NoriWeatherApp');
  expect(html).toContain('https://github.com/Madu-SD-Oliveira/NoriWeatherApp/releases/latest');
  expect(html).toContain('Entregue');
  expect(html).not.toContain('Em desenvolvimento');
  expect(html.match(/<video/g)?.length).toBe(1);
  expect(html).toContain('src="/media/nori/demo.mp4"');
  expect(html.match(/<img[^>]*src="\/media\/nori\/[^>]*alt="[^"]+"/g)?.length).toBe(4);
});

test.each([
  ['bryqo', 'https://github.com/jenniffermartinsf/bryqo-android-app', 3],
  ['parlee', 'https://github.com/jenniffermartinsf/parlee-app', 5],
])('%s links its repo and shows a video first, then still screens with alt text', (slug, repo, stills) => {
  for (const html of [page(`projetos/${slug}`), page(`en/projects/${slug}`)]) {
    expect(html).toContain(`href="${repo}"`);
    expect(html.match(/<video[^>]*style="aspect-ratio: 540 \/ \d+"/g)?.length).toBe(1);
    expect(html).toContain(`src="/media/${slug}/demo.mp4"`);
    expect(html.match(new RegExp(`<img[^>]*src="/media/${slug}/[^>]*alt="[^"]+"`, 'g'))?.length).toBe(stills);
  }
});

test('language switch on a case page goes to the same case', () => {
  expect(page('projetos/nori')).toMatch(/<a class="lang[^"]*"[^>]*href="\/en\/projects\/nori"/);
  expect(page('en/projects/nori')).toMatch(/<a class="lang[^"]*"[^>]*href="\/projetos\/nori"/);
});

test('colua shows a video first, then still screens, and no code link', () => {
  for (const html of [page('projetos/colua'), page('en/projects/colua')]) {
    expect(html.match(/<video[^>]*style="aspect-ratio: 540 \/ \d+"/g)?.length).toBe(1);
    expect(html).toContain('src="/media/colua/demo.mp4"');
    expect(html.match(/<img[^>]*src="\/media\/colua\/[^>]*alt="[^"]+"/g)?.length).toBe(4);
    expect(html).not.toContain('github.com/jenniffermartinsf/colua');
    expect(html).toContain(':shared (KMP)');
  }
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
