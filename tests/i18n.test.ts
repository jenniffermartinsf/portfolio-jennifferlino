import { expect, test } from 'vitest';
import { LOCALES, t, ui } from '../src/i18n/ui';
import { alternatePath, casePath } from '../src/i18n/routes';

test('every key exists and is non-empty in both locales', () => {
  const keys = Object.keys(ui['pt-br']);
  expect(Object.keys(ui.en).sort()).toEqual([...keys].sort());
  for (const locale of LOCALES) {
    for (const key of keys) expect(ui[locale][key as keyof (typeof ui)['en']].trim()).not.toBe('');
  }
});

test('hero headline matches the spec', () => {
  expect(t('pt-br', 'hero.headline')).toBe('Passei 8 anos ouvindo usuários. Agora construo o que eles usam.');
  expect(t('en', 'hero.headline')).toBe('I spent 8 years listening to users. Now I build what they use.');
});

test('EN résumé label says the PDF is in Portuguese', () => {
  expect(t('en', 'cta.resume')).toBe('Résumé (PT-BR)');
});

test('casePath builds localized case URLs', () => {
  expect(casePath('pt-br', 'work', 'repertorio')).toBe('/trabalho/repertorio');
  expect(casePath('pt-br', 'android', 'nori')).toBe('/projetos/nori');
  expect(casePath('en', 'work', 'repertorio')).toBe('/en/work/repertorio');
  expect(casePath('en', 'android', 'colua')).toBe('/en/projects/colua');
});

test('alternatePath maps to the equivalent page', () => {
  expect(alternatePath('/', 'en')).toBe('/en');
  expect(alternatePath('/en', 'pt-br')).toBe('/');
  expect(alternatePath('/en/', 'pt-br')).toBe('/');
  expect(alternatePath('/projetos/nori', 'en')).toBe('/en/projects/nori');
  expect(alternatePath('/en/work/repertorio', 'pt-br')).toBe('/trabalho/repertorio');
  expect(alternatePath('/projetos/nori/', 'en')).toBe('/en/projects/nori');
  expect(alternatePath('/projetos/nori', 'pt-br')).toBe('/projetos/nori');
});
