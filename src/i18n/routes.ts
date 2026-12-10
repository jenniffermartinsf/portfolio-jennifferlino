import type { Locale } from './ui';

export type CaseKind = 'work' | 'android';

const SEGMENT: Record<Locale, Record<CaseKind, string>> = {
  'pt-br': { work: 'trabalho', android: 'projetos' },
  en: { work: 'work', android: 'projects' },
};

const prefix = (locale: Locale) => (locale === 'en' ? '/en' : '');

export function homePath(locale: Locale): string {
  return locale === 'en' ? '/en' : '/';
}

export function casePath(locale: Locale, kind: CaseKind, slug: string): string {
  return `${prefix(locale)}/${SEGMENT[locale][kind]}/${slug}`;
}

/** The same page in another locale. Unknown paths fall back to that locale's home. */
export function alternatePath(pathname: string, to: Locale): string {
  const parts = pathname.split('/').filter(Boolean);
  const from: Locale = parts[0] === 'en' ? 'en' : 'pt-br';
  if (from === 'en') parts.shift();
  if (parts.length === 0) return homePath(to);
  const [segment, slug] = parts;
  const kind = (Object.keys(SEGMENT[from]) as CaseKind[]).find((k) => SEGMENT[from][k] === segment);
  if (!kind || !slug) return homePath(to);
  return casePath(to, kind, slug);
}
