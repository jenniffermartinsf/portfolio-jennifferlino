import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, test } from 'vitest';
import Base from '../src/layouts/Base.astro';
import WallpaperPicker from '../src/components/WallpaperPicker.astro';

let container: AstroContainer;
beforeAll(async () => {
  container = await AstroContainer.create();
});

const renderBase = (locale: 'pt-br' | 'en', pathname: string) =>
  container.renderToString(Base, {
    props: { locale, title: 'Título', description: 'Descrição', pathname },
    slots: { default: '<p>conteúdo</p>' },
  });

describe('Base layout', () => {
  test('theme bootstrap runs before any stylesheet', async () => {
    const html = await renderBase('pt-br', '/');
    const script = html.indexOf('portfolio:wallpaper');
    expect(script).toBeGreaterThan(-1);
    const stylesheet = html.indexOf('rel="stylesheet"');
    if (stylesheet > -1) expect(script).toBeLessThan(stylesheet);
    expect(script).toBeLessThan(html.indexOf('<style'));
  });

  test('theme bootstrap tolera localStorage indisponível', async () => {
    const html = await renderBase('pt-br', '/');
    expect(html).toMatch(/try\s*{[\s\S]*localStorage[\s\S]*}\s*catch/);
  });

  test('ships copper tokens for light and dark', async () => {
    const html = await renderBase('pt-br', '/');
    expect(html).toMatch(/\[data-theme=light\][^}]*--md-sys-color-primary:/);
    expect(html).toMatch(/\[data-theme=dark\][^}]*--md-sys-color-primary:/);
  });

  test('declares hreflang alternates for the equivalent page', async () => {
    const html = await renderBase('pt-br', '/projetos/nori');
    expect(html).toContain('hreflang="pt-BR" href="https://portfolio-jennifferlino.vercel.app/projetos/nori"');
    expect(html).toContain('hreflang="en" href="https://portfolio-jennifferlino.vercel.app/en/projects/nori"');
    expect(html).toContain('hreflang="x-default" href="https://portfolio-jennifferlino.vercel.app/projetos/nori"');
  });

  test('sets lang and Open Graph locale', async () => {
    const pt = await renderBase('pt-br', '/');
    const en = await renderBase('en', '/en');
    expect(pt).toContain('lang="pt-BR"');
    expect(pt).toContain('property="og:locale" content="pt_BR"');
    expect(en).toContain('lang="en"');
    expect(en).toContain('property="og:title" content="Título"');
  });
});

test('WallpaperPicker renders four js-only toggle buttons', async () => {
  const html = await container.renderToString(WallpaperPicker, { props: { locale: 'pt-br' } });
  expect(html.match(/<button/g)).toHaveLength(4);
  expect(html.match(/aria-pressed=/g)).toHaveLength(4);
  expect(html).toContain('js-only');
  expect(html).toContain('aria-label="Cobre"');
});
