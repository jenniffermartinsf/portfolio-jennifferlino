// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://portfolio-jennifferlino.vercel.app',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'pt-br', locales: { 'pt-br': 'pt-BR', en: 'en' } },
    }),
  ],
  i18n: {
    locales: ['pt-br', 'en'],
    defaultLocale: 'pt-br',
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    // material-color-utilities 0.4.0 ships an extensionless ESM import
    // (dynamiccolor/color_spec_2025.js → './dynamic_color'); bundling it lets Vite resolve it.
    ssr: { noExternal: ['@material/material-color-utilities'] },
  },
});
