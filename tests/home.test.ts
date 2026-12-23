import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, test } from 'vitest';
import PhoneMedia from '../src/components/PhoneMedia.astro';
import { SOCIAL } from '../src/data/social';
import { casePath } from '../src/i18n/routes';
import { t } from '../src/i18n/ui';
import { page } from './dist';

const LOCALES = ['pt-br', 'en'] as const;
const html: Record<string, string> = {};
let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
  html['pt-br'] = page('');
  html.en = page('en');
});

test('SOCIAL keeps the order and URLs from the spec', () => {
  expect(SOCIAL.map((s) => s.href)).toEqual([
    'https://www.linkedin.com/in/jennifferlinof/',
    'https://github.com/jenniffermartinsf',
    'https://x.com/jennimartinsf',
    'https://www.youtube.com/@jenniffermartinsf',
    'https://www.instagram.com/jennimartinsf/',
    'https://www.tiktok.com/@jennimartinsf',
  ]);
});

describe.each(LOCALES)('HomePage (%s)', (locale) => {
  test('shows the headline and links the résumé', () => {
    expect(html[locale]).toContain(t(locale, 'hero.headline'));
    expect(html[locale]).toContain('href="/curriculo/jenniffer-martins-android.pdf"');
  });

  test('sections come in the spec order', () => {
    const ids =
      locale === 'en'
        ? ['id="work"', 'id="android"', 'id="changelog"', 'id="how-i-work"', 'id="contact"']
        : ['id="trabalho"', 'id="android"', 'id="changelog"', 'id="como-eu-trabalho"', 'id="contato"'];
    const positions = ids.map((id) => html[locale].indexOf(id));
    for (const p of positions) expect(p).toBeGreaterThan(-1);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  test('principles section has a plain title, no ninja reference', () => {
    expect(html[locale]).toContain(locale === 'en' ? 'How I work' : 'Como eu trabalho');
    expect(html[locale].toLowerCase()).not.toContain('ninja');
  });

  test('links every social profile', () => {
    for (const s of SOCIAL) expect(html[locale]).toContain(`href="${s.href}"`);
  });

  test('exposes no contact data or private links', () => {
    for (const f of ['mailto:', 'tel:', '@gmail.com', 'colua-app', 'eujennifferlino']) {
      expect(html[locale]).not.toContain(f);
    }
  });

  test('links every case study', () => {
    expect(html[locale]).toContain(`href="${casePath(locale, 'work', 'repertorio')}"`);
    const at = ['colua', 'bryqo', 'parlee', 'nori'].map((slug) =>
      html[locale].indexOf(`href="${casePath(locale, 'android', slug)}"`),
    );
    expect(at).not.toContain(-1);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
  });

  test('changelog runs from v4.0 down to v0.x', () => {
    const v4 = html[locale].indexOf('v4.0');
    const v0 = html[locale].indexOf('v0.x');
    expect(v4).toBeGreaterThan(-1);
    expect(v4).toBeLessThan(v0);
  });

  test('marks each Android app with its own status', () => {
    const android = html[locale].slice(html[locale].indexOf('id="android"'), html[locale].indexOf('id="changelog"'));
    const count = (text: string) => android.split(text).length - 1;
    expect(count(t(locale, 'case.status.inProgress'))).toBe(2);
    expect(count(t(locale, 'case.status.completed'))).toBe(1);
    expect(count(t(locale, 'case.status.delivered'))).toBe(1);
  });

  test('language switch points to the other home', () => {
    expect(html[locale]).toContain(`href="${locale === 'en' ? '/' : '/en'}"`);
  });
});

test('PhoneMedia never autoplays on its own', async () => {
  const out = await container.renderToString(PhoneMedia, {
    props: { src: '/media/nori/chat-ia.mp4', poster: '/media/nori/chat-ia.webp', alt: 'Chat' },
  });
  expect(out).toContain('<video');
  expect(out).toContain('preload="none"');
  expect(out).toContain('poster="/media/nori/chat-ia.webp"');
  expect(out).toContain('data-autoplay');
  expect(out).toMatch(/<video[^>]*\smuted/);
  expect(out).toMatch(/<video[^>]*\splaysinline/);
  expect(out).not.toMatch(/\sautoplay[\s>=]/);
  expect(out).toMatch(/<video[^>]*\scontrols/);
});

test('PhoneMedia renders a still image when there is no clip', async () => {
  const out = await container.renderToString(PhoneMedia, {
    props: { poster: '/media/parlee/hoje.webp', alt: 'Hoje' },
  });
  expect(out).not.toContain('<video');
  expect(out).toMatch(/<img[^>]*src="\/media\/parlee\/hoje\.webp"/);
  expect(out).toMatch(/<img[^>]*alt="Hoje"/);
  expect(out).toMatch(/<img[^>]*loading="lazy"/);
});
