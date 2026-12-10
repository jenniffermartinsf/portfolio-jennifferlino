import {
  Hct,
  MaterialDynamicColors,
  SchemeFidelity,
  argbFromHex,
  hexFromArgb,
  type DynamicColor,
} from '@material/material-color-utilities';

export type WallpaperId = 'cobre' | 'oliva' | 'areia' | 'petroleo';
export type Mode = 'light' | 'dark';

export const WALLPAPERS: ReadonlyArray<{
  id: WallpaperId;
  seed: string;
  label: { 'pt-br': string; en: string };
}> = [
  { id: 'cobre', seed: '#A54E1C', label: { 'pt-br': 'Cobre', en: 'Copper' } },
  { id: 'oliva', seed: '#5E6B3A', label: { 'pt-br': 'Oliva', en: 'Olive' } },
  { id: 'areia', seed: '#B59A74', label: { 'pt-br': 'Areia', en: 'Sand' } },
  { id: 'petroleo', seed: '#3E5B6E', label: { 'pt-br': 'Petróleo', en: 'Petrol' } },
];

const TOKENS = {
  primary: MaterialDynamicColors.primary,
  'on-primary': MaterialDynamicColors.onPrimary,
  'primary-container': MaterialDynamicColors.primaryContainer,
  'on-primary-container': MaterialDynamicColors.onPrimaryContainer,
  'secondary-container': MaterialDynamicColors.secondaryContainer,
  'on-secondary-container': MaterialDynamicColors.onSecondaryContainer,
  'tertiary-container': MaterialDynamicColors.tertiaryContainer,
  'on-tertiary-container': MaterialDynamicColors.onTertiaryContainer,
  surface: MaterialDynamicColors.surface,
  'on-surface': MaterialDynamicColors.onSurface,
  'on-surface-variant': MaterialDynamicColors.onSurfaceVariant,
  'surface-container': MaterialDynamicColors.surfaceContainer,
  'surface-container-high': MaterialDynamicColors.surfaceContainerHigh,
  'outline-variant': MaterialDynamicColors.outlineVariant,
} satisfies Record<string, DynamicColor>;

export type TokenName = keyof typeof TOKENS;
export type Tokens = Record<TokenName, string>;

export function buildTokens(seed: string, mode: Mode): Tokens {
  const scheme = new SchemeFidelity(Hct.fromInt(argbFromHex(seed)), mode === 'dark', 0);
  const out = {} as Tokens;
  for (const [name, color] of Object.entries(TOKENS) as [TokenName, DynamicColor][]) {
    out[name] = hexFromArgb(color.getArgb(scheme)).toLowerCase();
  }
  return out;
}

export function tokensToCss(tokens: Tokens): string {
  return Object.entries(tokens)
    .map(([name, hex]) => `--md-sys-color-${name}: ${hex};`)
    .join('');
}
