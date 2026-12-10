import type { CaseKind } from '../i18n/routes';

type Entry = { id: string; data: { kind: CaseKind } };

/**
 * Every case must exist in both locales with the same kind; otherwise the language switch
 * would point to a page that is never built.
 */
export function localeParityErrors(entries: Entry[]): string[] {
  const bySlug = new Map<string, Partial<Record<'pt-br' | 'en', CaseKind>>>();
  for (const e of entries) {
    const [locale, ...rest] = e.id.split('/');
    const slug = rest.join('/');
    bySlug.set(slug, { ...bySlug.get(slug), [locale]: e.data.kind });
  }
  const errors: string[] = [];
  for (const [slug, kinds] of bySlug) {
    for (const locale of ['pt-br', 'en'] as const) {
      if (!kinds[locale]) errors.push(`${slug}: missing in ${locale}`);
    }
    if (kinds['pt-br'] && kinds.en && kinds['pt-br'] !== kinds.en) {
      errors.push(`${slug}: kind differs (pt-br: ${kinds['pt-br']}, en: ${kinds.en})`);
    }
  }
  return errors;
}
