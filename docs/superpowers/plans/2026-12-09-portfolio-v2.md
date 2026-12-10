# Portfólio v2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Substituir o portfólio Next.js atual por um site Astro bilíngue (PT-BR/EN), no estilo Material You, com changelog da carreira e estudos de caso (Repertório, Nori, Colua).

**Architecture:** Site estático em Astro 7, com i18n nativo (PT em `/`, EN em `/en`). O conteúdo (changelog e estudos de caso) fica em content collections Markdown, uma pasta por idioma. As cores são tokens CSS gerados por `@material/material-color-utilities` a partir de uma cor base: os tokens da cor padrão são calculados no build, e um script pequeno no cliente recalcula quando o visitante troca o "papel de parede". Não há framework de UI no cliente, só `<script>` do Astro.

**Tech Stack:** Astro 7.4, TypeScript estrito, `@material/material-color-utilities` 0.4, `@astrojs/sitemap`, Vitest 5 + Astro Container API, pnpm 10, Node 24, Vercel.

**Spec:** `docs/superpowers/specs/2026-12-09-portfolio-v2-design.md`. Leia antes de começar. Fonte de verdade para números, cargos e datas: `/Users/jenniffermartinsf/Documents/Curriculum/Jenniffer-Martins-Android.pdf`.

## Global Constraints

- Branch `v2`. Nada vai para `main` neste plano.
- Locales: `pt-br` (padrão, sem prefixo) e `en` (prefixo `/en`). `<html lang>`: `pt-BR` / `en`.
- Rotas: `/`, `/trabalho/repertorio`, `/projetos/nori`, `/projetos/colua`; em inglês: `/en`, `/en/work/repertorio`, `/en/projects/nori`, `/en/projects/colua`.
- Headline do hero: PT "Passei 8 anos ouvindo usuários. Agora construo o que eles usam." / EN "I spent 8 years listening to users. Now I build what they use."
- Ordem da home: Hero → Trabalho → Android → Changelog → Meu jeito ninja → Contato.
- Nenhum e-mail, telefone, `mailto:` ou `tel:` no HTML gerado.
- Nenhum link para `github.com/jenniffermartinsf/colua-app` nem para `eujennifferlino`.
- Currículo servido em `/curriculo/jenniffer-martins-android.pdf` (cópia do PDF da spec). Na versão EN, rótulo "Résumé (PT-BR)".
- Redes, nesta ordem: LinkedIn `https://www.linkedin.com/in/jennifferlinof/`, GitHub `https://github.com/jenniffermartinsf`, YouTube `https://www.youtube.com/@jenniffermartinsf`, Instagram `https://www.instagram.com/jennimartinsf/`, TikTok `https://www.tiktok.com/@jennimartinsf`.
- Nori: projeto de hackathon em equipe (Escola Nova Era Tech, The Bug Busters), com os 4 membros creditados. Não publicar contagem de commits; usar os números do currículo (9 de 11 PRs, ~80% do Kotlin).
- Colua e Nori aparecem como "em desenvolvimento", nunca como publicados.
- Nada de imagem, logo, símbolo ou fonte de Naruto. A referência fica só no título "Meu jeito ninja" / "My ninja way".
- Papéis de parede (cor base → id): `cobre` `#A54E1C` (padrão), `oliva` `#5E6B3A`, `areia` `#B59A74`, `petroleo` `#3E5B6E`. Esquema: `SchemeFidelity`.
- Contraste mínimo: texto 4.5:1, componentes/destaque sobre superfície 3:1.
- Chaves de `localStorage`: `portfolio:wallpaper`, `portfolio:theme` (`light` | `dark`; ausente = segue o sistema).
- `site` no `astro.config`: `https://portfolio-jennifferlino.vercel.app`.

## Review Focus

1. **Sem JavaScript ou sem `localStorage`** (modo privado, bloqueadores): o site renderiza com a paleta cobre, segue `prefers-color-scheme` e esconde o seletor. → teste na Task 5 (`theme bootstrap tolera localStorage indisponível`).
2. **Flash de cor errada no carregamento** para quem escolheu outro papel de parede ou tema: aplicar antes da primeira pintura. → teste na Task 5 (script inline no `<head>`, antes do CSS).
3. **`prefers-reduced-motion`:** vídeos não tocam sozinhos e mostram o `poster`. → teste na Task 6 (`PhoneMedia` sem `autoplay`, com `data-autoplay`, `preload="none"`, `poster`).
4. **Troca de idioma numa página de estudo de caso** leva à página equivalente, e não à home. → teste na Task 3 (`alternatePath`).
5. **Conteúdo faltando num idioma** (um estudo de caso só em PT): o build falha em vez de gerar link quebrado. → teste na Task 4 (paridade de ids entre locales).

---

## File Structure

```
astro.config.mjs            i18n, site, sitemap
vitest.config.ts            getViteConfig
vercel.json                 { "framework": "astro" }
public/curriculo/jenniffer-martins-android.pdf
public/media/nori/*.mp4, *.webp        vídeos e posters
src/assets/foto-perfil.png             foto (otimizada por astro:assets)
src/lib/color.ts            contrastRatio
src/lib/theme.ts            WALLPAPERS, buildTokens, tokensToCss
src/lib/theme-client.ts     applyWallpaper/applyTheme no navegador
src/i18n/ui.ts              dicionário de textos curtos + t()
src/i18n/routes.ts          caminhos por locale + alternatePath()
src/content.config.ts       coleções changelog e cases
src/content/changelog/{pt-br,en}/v*.md
src/content/cases/{pt-br,en}/{repertorio,nori,colua}.md
src/layouts/Base.astro      <head>, hreflang, OG, bootstrap do tema
src/components/*.astro      Hero, WorkSection, AndroidSection, PhoneMedia, Changelog, NinjaWay, Contact, Footer, LangSwitch, WallpaperPicker
src/pages/index.astro, en/index.astro                 → HomePage.astro
src/pages/trabalho/[slug].astro, projetos/[slug].astro, en/work/[slug].astro, en/projects/[slug].astro → CaseStudyPage.astro
scripts/check-links.mjs     verifica links internos em dist/
tests/*.test.ts
```

---

### Task 1: Trocar Next.js por Astro

**Files:**
- Delete: `app/`, `components/`, `hooks/`, `lib/`, `styles/`, `next.config.mjs`, `tailwind.config.ts`, `postcss.config.mjs`, `components.json`, `jest.config.js`, `jest.setup.js`, `.eslintrc.json`, `package-lock.json`, `public/JENNIFFER-FERREIRA_FS.pdf`, `public/profile.jpg`
- Create: `astro.config.mjs`, `vitest.config.ts`, `vercel.json`, `src/pages/index.astro` (temporário), `tests/smoke.test.ts`
- Modify: `package.json` (reescrito), `tsconfig.json` (estende `astro/tsconfigs/strict`), `.gitignore` (adiciona `dist/`, `.astro/`), `pnpm-lock.yaml` (regenerado; descarte a alteração não commitada que existe hoje com `git checkout pnpm-lock.yaml` antes de começar)

**Interfaces:**
- Produces: scripts `pnpm dev`, `pnpm build`, `pnpm test` (`vitest run`), `pnpm check` (`astro check`).

- [ ] **Step 1:** Descartar o lockfile pendente, remover os arquivos Next listados e instalar `astro@^7.4`, `@astrojs/sitemap`, `@material/material-color-utilities@^0.4`, e como dev `vitest@^5`, `@astrojs/check`, `typescript`.
- [ ] **Step 2:** `astro.config.mjs` com `site` da Global Constraints, `integrations: [sitemap({ i18n: { defaultLocale: 'pt-br', locales: { 'pt-br': 'pt-BR', en: 'en' } } })]` e `i18n: { locales: ['pt-br','en'], defaultLocale: 'pt-br', routing: { prefixDefaultLocale: false } }`.
- [ ] **Step 3: Write the failing test** `tests/smoke.test.ts`: renderiza `src/pages/index.astro` com `experimental_AstroContainer` e espera `toContain('Jenniffer Martins')`.
- [ ] **Step 4:** `pnpm test` → FAIL (página não existe ainda ou vazia).
- [ ] **Step 5:** `src/pages/index.astro` mínimo com `<h1>Jenniffer Martins</h1>`.
- [ ] **Step 6:** `pnpm test && pnpm build && pnpm check` → PASS; `dist/index.html` existe.
- [ ] **Step 7: Commit** `chore: replace Next.js with Astro`

### Task 2: Tokens Material You

**Files:**
- Create: `src/lib/color.ts`, `src/lib/theme.ts`, `tests/theme.test.ts`

**Interfaces:**
- Produces:
  - `contrastRatio(a: string, b: string): number`: hex `#rrggbb`, fórmula WCAG 2.x.
  - `type WallpaperId = 'cobre' | 'oliva' | 'areia' | 'petroleo'`
  - `WALLPAPERS: ReadonlyArray<{ id: WallpaperId; seed: string; label: { 'pt-br': string; en: string } }>` (o primeiro é o padrão).
  - `type Mode = 'light' | 'dark'`
  - `buildTokens(seed: string, mode: Mode): Record<TokenName, string>`, onde `TokenName` = `primary | on-primary | primary-container | on-primary-container | secondary-container | on-secondary-container | tertiary-container | on-tertiary-container | surface | on-surface | on-surface-variant | surface-container | surface-container-high | outline-variant`. Valores em hex.
  - `tokensToCss(tokens): string`, que gera `--md-sys-color-<TokenName>: <hex>;` por token.

- [ ] **Step 1: Write the failing tests** em `tests/theme.test.ts`:
  - `contrastRatio('#000000','#ffffff')` ≈ 21 (`toBeCloseTo(21, 1)`); `contrastRatio('#777777','#777777')` = 1.
  - Para cada `WALLPAPERS` × `['light','dark']`: `contrastRatio(on-surface, surface) >= 4.5`, `contrastRatio(on-primary, primary) >= 4.5`, `contrastRatio(on-primary-container, primary-container) >= 4.5`, `contrastRatio(primary, surface) >= 3`.
  - `buildTokens('#A54E1C','light')` retorna as 14 chaves, todas `/^#[0-9a-f]{6}$/`.
  - `tokensToCss(buildTokens(...))` contém `--md-sys-color-primary: #`.
- [ ] **Step 2:** `pnpm test tests/theme.test.ts` → FAIL (módulos não existem).
- [ ] **Step 3:** Implementar com `SchemeFidelity(Hct.fromInt(argbFromHex(seed)), mode === 'dark', 0)` e `MaterialDynamicColors.<token>.getArgb(scheme)`. Se algum par falhar no contraste, ajuste o `contrastLevel` do esquema (0 → 0.5) para aquele modo; não troque as cores base.
- [ ] **Step 4:** `pnpm test tests/theme.test.ts` → PASS.
- [ ] **Step 5: Commit** `feat: generate Material You tokens from wallpaper seeds`

### Task 3: i18n e rotas

**Files:**
- Create: `src/i18n/ui.ts`, `src/i18n/routes.ts`, `tests/i18n.test.ts`

**Interfaces:**
- Produces:
  - `type Locale = 'pt-br' | 'en'`; `LOCALES: Locale[]`.
  - `ui: Record<Locale, Record<UiKey, string>>` e `t(locale: Locale, key: UiKey): string`. Chaves mínimas: `hero.headline`, `hero.role` ("Desenvolvedora Android" / "Android Developer"), `hero.badge` ("v4.0 · Android nativo" / "v4.0 · Native Android"), `cta.resume` ("Currículo" / "Résumé (PT-BR)"), `nav.work`, `nav.android`, `nav.changelog`, `nav.ninja` ("Meu jeito ninja" / "My ninja way"), `nav.contact`, `case.status.inProgress` ("Em desenvolvimento" / "In development"), `case.team`, `case.back`, `wallpaper.label`, `theme.toggle`, `lang.switch` ("English" / "Português").
  - `casePath(locale: Locale, kind: 'work' | 'android', slug: string): string`: `/trabalho/x`, `/projetos/x`, `/en/work/x`, `/en/projects/x`.
  - `alternatePath(pathname: string, to: Locale): string`.
- [ ] **Step 1: Write the failing tests:**
  - todas as `UiKey` existem e são não vazias nos dois locales;
  - `t('pt-br','hero.headline')` e `t('en','hero.headline')` iguais às da Global Constraints;
  - `alternatePath('/', 'en') === '/en'`, `alternatePath('/en', 'pt-br') === '/'`, `alternatePath('/projetos/nori', 'en') === '/en/projects/nori'`, `alternatePath('/en/work/repertorio', 'pt-br') === '/trabalho/repertorio'`, `alternatePath('/projetos/nori/', 'en') === '/en/projects/nori'` (barra final).
- [ ] **Step 2:** `pnpm test tests/i18n.test.ts` → FAIL.
- [ ] **Step 3:** Implementar. Rascunhe o EN a partir do PT; a Jenniffer revisa depois.
- [ ] **Step 4:** → PASS.
- [ ] **Step 5: Commit** `feat: add i18n dictionary and localized routes`

### Task 4: Conteúdo (changelog e estudos de caso)

**Files:**
- Create: `src/content.config.ts`, `src/content/queries.ts`, `src/content/changelog/{pt-br,en}/{v4-0,v3-0,v2-0,v1-0,v0-9,v0-x}.md`, `src/content/cases/{pt-br,en}/{repertorio,nori,colua}.md`, `tests/content.test.ts`, `public/media/nori/` (3 MP4 de `~/Projects/portfolio-assets/nori/videos/` + posters WebP gerados com `ffmpeg -i x.mp4 -frames:v 1 -vf scale=360:-1 x.webp`), `public/curriculo/jenniffer-martins-android.pdf`

**Interfaces:**
- Produces (schemas):
  - `changelog`: `{ version: string; title: string; period: string; order: number; current: boolean; added: string[]; changed: string[]; learned: string[] }`. O id vem do nome do arquivo, e o locale da pasta.
  - `cases`: `{ title: string; kind: 'work' | 'android'; order: number; tagline: string; status: 'production' | 'in-development'; context: string; stack: string[]; stats: { value: string; label: string }[]; media?: { src: string; poster: string; alt: string }[]; links?: { label: string; href: string }[]; team?: { name: string; github: string }[] }`. O corpo Markdown é o texto do estudo de caso (problema, papel dela, decisões, resultado).
  - Helpers em `src/content/queries.ts` (criar): `getChangelog(locale): Promise<Entry[]>` (ordenado por `order` desc) e `getCases(locale, kind?): Promise<Entry[]>` (ordenado por `order`). O slug é o nome do arquivo sem a pasta do locale.
- [ ] **Step 1: Write the failing tests** em `tests/content.test.ts`, lendo os arquivos de `src/content` com `fs` e `gray-matter` (dev dep) para não depender do runtime do Astro:
  - ids de `changelog` e de `cases` iguais nos dois locales (Review Focus 5);
  - `nori` tem `team` com exatamente estes 4 `github`: `Madu-SD-Oliveira`, `jilvanx`, `borgesrenan`, `jenniffermartinsf`;
  - `colua` e `nori` têm `status: 'in-development'`; `repertorio` tem `status: 'production'`;
  - nenhum arquivo de conteúdo contém `colua-app`, `eujennifferlino`, `@gmail.com`, `mailto:` ou `94465`;
  - `repertorio` (pt-br) contém nos `stats` os valores `1,8 → 4,7`, `2.500+ → 180`, `0% → 100%`, `25 mil+`;
  - todo `media.src` e `media.poster` existe em `public/`;
  - `public/curriculo/jenniffer-martins-android.pdf` existe.
- [ ] **Step 2:** `pnpm test tests/content.test.ts` → FAIL.
- [ ] **Step 3:** Escrever os 18 arquivos. Fontes:
  - changelog: tabela "Conteúdo-fonte" da spec, com números conferidos no currículo;
  - Repertório: bullets do currículo (sem prints nem código; links apenas para as lojas);
  - Nori: README de `~/Projects/NoriWeatherApp` + bullets do currículo, com o link do repositório `https://github.com/Madu-SD-Oliveira/NoriWeatherApp` e media com os 3 vídeos;
  - Colua: bullets do currículo + README do repo (arquitetura de módulos como lista/diagrama em texto), sem `media` e sem `links`.
  - Escreva em português natural e direto, primeira pessoa, sem jargão de marketing. Em seguida, faça o EN equivalente.
- [ ] **Step 4:** `pnpm test && pnpm build` → PASS (o build valida os schemas).
- [ ] **Step 5: Commit** `feat: add bilingual changelog and case study content`

### Task 5: Layout base, tema e seletor de papel de parede

**Files:**
- Create: `src/layouts/Base.astro`, `src/lib/theme-client.ts`, `src/components/WallpaperPicker.astro`, `src/components/ThemeToggle.astro`, `src/styles/global.css`, `tests/layout.test.ts`

**Interfaces:**
- Consumes: `WALLPAPERS`, `buildTokens`, `tokensToCss` (Task 2); `Locale`, `t`, `alternatePath` (Task 3).
- Produces: `<Base locale: Locale; title: string; description: string; pathname: string>` com slot default. Expõe nos elementos `data-wallpaper` e `data-theme` no `<html>`.
  - `theme-client.ts`: `applyWallpaper(id: WallpaperId): void`, `applyTheme(mode: Mode | 'system'): void`. Os dois gravam em `localStorage` dentro de `try/catch`.
- Comportamento:
  - No build, `Base` gera dois blocos `:root[data-theme=light]` / `:root[data-theme=dark]` com os tokens do `cobre`.
  - Script `is:inline` no topo do `<head>` (antes de qualquer `<link rel=stylesheet>`) lê as duas chaves de `localStorage` em `try/catch`, define `data-theme` (stored ou `prefers-color-scheme`) e `data-wallpaper`, e, se o papel de parede não for `cobre`, injeta os tokens daquele seed. Para não depender do bundle, os tokens dos 4 papéis × 2 modos são pré-calculados no build e embutidos como JSON nesse script (~8 objetos pequenos).
  - `WallpaperPicker` são 4 botões redondos (`aria-label` com `label` do locale e `aria-pressed`). Ficam escondidos com a classe `js-only`, que só aparece quando o script inline marca `<html class="js">`.
  - `<head>`: `<link rel="alternate" hreflang>` para `pt-BR`, `en` e `x-default` (= PT), `og:title`, `og:description`, `og:locale`.
  - Fontes: Google Sans Flex (fallback `system-ui`) via `@fontsource-variable` se disponível, senão Google Fonts com `display=swap`. Escolha livre.
- [ ] **Step 1: Write the failing tests** (`tests/layout.test.ts`, Container API):
  - o HTML de `Base` contém `<script` com `portfolio:wallpaper` **antes** do primeiro `rel="stylesheet"` (comparar `indexOf`);
  - o script inline está envolto em `try`/`catch` (regex `/try\s*{[\s\S]*localStorage[\s\S]*}\s*catch/`);
  - contém `--md-sys-color-primary` para `data-theme=light` e para `data-theme=dark`;
  - contém `hreflang="pt-BR"`, `hreflang="en"`, `hreflang="x-default"` com os hrefs de `alternatePath`;
  - `WallpaperPicker` renderiza 4 `button` com `aria-pressed` e a classe `js-only`.
- [ ] **Step 2:** → FAIL.
- [ ] **Step 3:** Implementar. Estilo de componentes da direção B: raios de 28px nos containers e 16px nos botões, chips em pílula, superfícies tonais por `--md-sys-color-surface-container*`.
- [ ] **Step 4:** → PASS.
- [ ] **Step 5: Commit** `feat: add base layout with Material You theming and wallpaper picker`

### Task 6: Home

**Files:**
- Create: `src/components/{Hero,WorkSection,AndroidSection,PhoneMedia,Changelog,NinjaWay,Contact,Footer,LangSwitch}.astro`, `src/components/HomePage.astro`, `src/data/social.ts`, `src/assets/foto-perfil.png` (de `~/Projects/portfolio-assets/perfil/foto-perfil-2026.png`), `tests/home.test.ts`
- Modify: `src/pages/index.astro`, create `src/pages/en/index.astro` (ambos só renderizam `<HomePage locale=…/>`)

**Interfaces:**
- Consumes: Tasks 2 a 5 (`getChangelog`, `getCases`, `casePath`, `t`, `Base`).
- Produces: `SOCIAL: { id: 'linkedin'|'github'|'youtube'|'instagram'|'tiktok'; href: string; label: string }[]` na ordem da Global Constraints; `<PhoneMedia src poster alt />`.
- Comportamento:
  - Hero: foto com `<Image>` e `clip-path`/`border-radius` orgânico, badge, headline, role, botões Currículo (`/curriculo/jenniffer-martins-android.pdf`, `download` não, `target=_blank rel=noopener`), LinkedIn, GitHub, `LangSwitch`, `ThemeToggle`, `WallpaperPicker`.
  - WorkSection: card da Repertório com os `stats`, que leva para `casePath(locale,'work','repertorio')`.
  - AndroidSection: um card por case `kind:'android'` com `PhoneMedia` do primeiro `media` (Nori) ou um bloco de arquitetura (Colua, sem media) e o chip `case.status.inProgress`.
  - `PhoneMedia`: `<video muted loop playsinline preload="none" poster=… data-autoplay>` **sem** `autoplay`. O script toca o vídeo quando ele entra na viewport (`IntersectionObserver`), apenas se `!matchMedia('(prefers-reduced-motion: reduce)').matches`.
  - NinjaWay: 3 princípios (texto no dicionário `ui` ou num pequeno `src/data/ninja.ts` por locale). PT: "Aprendo em público", "Penso primeiro em quem usa", "Não desisto do bug", cada um com uma frase curta de apoio.
  - Contact + Footer: `SOCIAL`, sem e-mail.
- [ ] **Step 1: Write the failing tests** (`tests/home.test.ts`, renderizando `HomePage` nos dois locales):
  - contém a headline do locale e `href="/curriculo/jenniffer-martins-android.pdf"`;
  - a ordem das seções por `id` é `trabalho|work` < `android` < `changelog` < `ninja` < `contato|contact` (comparar `indexOf`);
  - contém os 5 hrefs de `SOCIAL`;
  - não contém `mailto:`, `tel:`, `@gmail.com`, `colua-app`, `eujennifferlino`;
  - contém links para `casePath(locale,'work','repertorio')`, `casePath(locale,'android','nori')` e `casePath(locale,'android','colua')`;
  - `PhoneMedia`: o HTML tem `<video`, `preload="none"`, `poster=`, `data-autoplay` e **não** contém ` autoplay` (Review Focus 3);
  - o changelog renderiza `v4.0` antes de `v0.x`.
- [ ] **Step 2:** → FAIL.
- [ ] **Step 3:** Implementar.
- [ ] **Step 4:** `pnpm test && pnpm build` → PASS.
- [ ] **Step 5: Commit** `feat: build bilingual home page`

### Task 7: Páginas de estudo de caso

**Files:**
- Create: `src/components/CaseStudyPage.astro`, `src/pages/trabalho/[slug].astro`, `src/pages/projetos/[slug].astro`, `src/pages/en/work/[slug].astro`, `src/pages/en/projects/[slug].astro`, `tests/case.test.ts`

**Interfaces:**
- Consumes: `getCases`, `casePath`, `alternatePath`, `Base`, `PhoneMedia`.
- Each page: `getStaticPaths` com `getCases(locale, kind)` → `params.slug`; renderiza `<CaseStudyPage entry locale />`.
- Comportamento: cabeçalho com título, tagline, chip de status, `context`, stack em chips, stats, galeria de `media` (todas), corpo Markdown (`render(entry)`), `team` (nome + link GitHub) quando houver, `links` quando houver, link "voltar" para a seção da home do mesmo locale. O `LangSwitch` usa `alternatePath(Astro.url.pathname, outro)`.
- [ ] **Step 1: Write the failing tests:**
  - após `pnpm build`, existem `dist/trabalho/repertorio/index.html`, `dist/projetos/{nori,colua}/index.html`, `dist/en/work/repertorio/index.html` e `dist/en/projects/{nori,colua}/index.html` (rode o build num `beforeAll` ou separe em `tests/build.test.ts`);
  - `dist/projetos/nori/index.html` contém os 4 handles do time, `NoriWeatherApp` e `Em desenvolvimento`; o link de idioma aponta para `/en/projects/nori`;
  - `dist/projetos/colua/index.html` não contém `<video` nem `github.com/jenniffermartinsf/colua`;
  - `dist/en/work/repertorio/index.html` tem `lang="en"`.
- [ ] **Step 2:** → FAIL.
- [ ] **Step 3:** Implementar.
- [ ] **Step 4:** → PASS.
- [ ] **Step 5: Commit** `feat: add localized case study pages`

### Task 8: Checagem de links, README e deploy de preview

**Files:**
- Create: `scripts/check-links.mjs`, `tests/links.test.ts`
- Modify: `package.json` (`"check:links": "node scripts/check-links.mjs"`, e `"verify": "pnpm check && pnpm test && pnpm build && pnpm check:links"`), `README.md` (reescrever: stack, como rodar, como editar conteúdo em `src/content`, como adicionar um papel de parede)

**Interfaces:**
- `check-links.mjs`: percorre `dist/**/*.html`, extrai `href`/`src` internos (começando com `/`) e falha (exit 1) listando os que não existem em `dist/`. Links externos não são acessados; só são listados ao final para conferência manual.
- [ ] **Step 1: Write the failing test** `tests/links.test.ts`: roda o script num `dist` temporário com um HTML contendo `href="/nao-existe"` e espera exit code 1 e a saída contendo `/nao-existe`. Com só links válidos, exit 0.
- [ ] **Step 2:** → FAIL.
- [ ] **Step 3:** Implementar.
- [ ] **Step 4:** `pnpm verify` → tudo PASS.
- [ ] **Step 5:** Verificação visual: `pnpm dev`, abrir `/`, `/en`, `/projetos/nori` e `/en/projects/colua` em 1280px e 360px, nos temas claro e escuro, e com os 4 papéis de parede. Conferir que nada transborda em 360px, que o papel escolhido sobrevive a um reload sem piscar e que os vídeos tocam ao rolar. Tirar screenshots para a Jenniffer.
- [ ] **Step 6: Commit** `chore: add link checker and update README`
- [ ] **Step 7:** Push do branch `v2` **só com o OK da Jenniffer**. A Vercel gera um preview do branch. A troca de preset do projeto (Next.js → Astro) é feita pelo `vercel.json`; se o preview falhar por preset, avisar a Jenniffer para ajustar em Settings → Build.
