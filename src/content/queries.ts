import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/ui';
import type { CaseKind } from '../i18n/routes';
import { localeParityErrors } from './parity';

export type ChangelogEntry = CollectionEntry<'changelog'>;
export type CaseEntry = CollectionEntry<'cases'>;

/** Ids look like `pt-br/nori`: the folder is the locale, the file name is the slug. */
export const slugOf = (entry: { id: string }) => entry.id.split('/').slice(1).join('/');
const inLocale = (locale: Locale) => (entry: { id: string }) => entry.id.startsWith(`${locale}/`);

export async function getChangelog(locale: Locale): Promise<ChangelogEntry[]> {
  const entries = await getCollection('changelog', inLocale(locale));
  return entries.sort((a, b) => b.data.order - a.data.order);
}

export async function getCases(locale: Locale, kind?: CaseKind): Promise<CaseEntry[]> {
  const entries = await getCollection('cases', (e) => inLocale(locale)(e) && (!kind || e.data.kind === kind));
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** Fails the build when a case exists in only one locale or changes kind between locales. */
export async function assertLocaleParity(): Promise<void> {
  const errors = localeParityErrors(await getCollection('cases'));
  if (errors.length) throw new Error(`Case studies out of sync between locales:\n${errors.join('\n')}`);
}
