# Portfólio · Jenniffer Martins

Portfólio de desenvolvedora Android, em português (`/`) e inglês (`/en`). A carreira aparece como as notas de versão de um app, e os projetos como estudos de caso. O visual segue o Material You: as cores saem de uma cor base, e o visitante pode trocar o "papel de parede".

Produção: https://jenniffermartinsdev.vercel.app

## Páginas

| Português | Inglês | Conteúdo |
|---|---|---|
| `/` | `/en` | Home: hero, Trabalho, Android, Changelog, Como eu trabalho e Contato |
| `/trabalho/repertorio` | `/en/work/repertorio` | Estudo de caso da Repertório (app em produção) |
| `/projetos/bryqo` | `/en/projects/bryqo` | Estudo de caso do Bryqo (fundamentos da computação) |
| `/projetos/parlee` | `/en/projects/parlee` | Estudo de caso do Parlee (tarefas da casa) |
| `/projetos/nori` | `/en/projects/nori` | Estudo de caso do Nori Weather (hackathon, em equipe, entregue) |
| `/projetos/colua` | `/en/projects/colua` | Estudo de caso do Colua (código privado) |

O botão de idioma leva sempre à página equivalente no outro idioma. O currículo é o mesmo PDF em português nas duas versões; em inglês, o botão se chama "CV (PT-BR)".

## Stack

- [Astro 7](https://astro.build), site estático com i18n nativo e content collections
- TypeScript estrito
- [`@material/material-color-utilities`](https://github.com/material-foundation/material-color-utilities) para gerar as paletas (esquema `SchemeFidelity`)
- Google Sans Flex (`@fontsource-variable/google-sans-flex`)
- Vitest, com a Container API do Astro e testes sobre o HTML gerado
- Hospedagem na Vercel

Não há framework de UI no navegador. O JavaScript do cliente se resume ao tema, ao seletor de papel de parede, à transição de cor e aos vídeos que tocam ao rolar a página.

## Como rodar

Requisitos: Node 22.12 ou mais novo (o projeto usa o 24) e pnpm 10. A versão do pnpm está fixada no `packageManager` do `package.json`; com o Corepack ativo (`corepack enable`), ela é usada automaticamente.

```bash
pnpm install
```

```bash
pnpm dev
```

| Script | O que faz |
|---|---|
| `pnpm dev` | servidor de desenvolvimento em http://localhost:4321 |
| `pnpm build` | gera o site em `dist/` |
| `pnpm preview` | serve o `dist/` localmente |
| `pnpm test` | roda os testes; faz um build antes, porque parte dos testes lê o HTML gerado |
| `pnpm check` | checagem de tipos do Astro |
| `pnpm check:links` | confere se todo link interno de `dist/` aponta para um arquivo que existe, e lista os externos |
| `pnpm verify` | checagem de tipos, testes, build e links, em sequência. Rode antes de cada push |

## Estrutura

```
src/
  content/         changelog e estudos de caso em Markdown, uma pasta por idioma
  content.config.ts  schema do frontmatter
  i18n/            textos curtos da interface (ui.ts) e rotas por idioma (routes.ts)
  data/            redes sociais e princípios do "Como eu trabalho"
  components/      seções da home, página de estudo de caso, seletor de tema e de papel de parede
  layouts/Base.astro  <head>, hreflang, Open Graph e o script de tema
  lib/             geração das paletas, contraste e o código do tema no navegador
  styles/          global.css e motion.css
  pages/           rotas em português e em inglês
public/
  media/<projeto>/ vídeos MP4 e posters WebP
  curriculo/       currículo em PDF
scripts/check-links.mjs
tests/
```

## Como editar o conteúdo

O texto fica em Markdown, sem mexer em componente. Cada arquivo existe nas duas línguas, com o mesmo nome.

- **Changelog:** `src/content/changelog/{pt-br,en}/v*.md`. O campo `order` define a posição (maior = mais recente), e `current: true` mostra o selo "Atual".
- **Estudos de caso:** `src/content/cases/{pt-br,en}/<slug>.md`. O frontmatter traz título, status (`production`, `delivered`, `completed` ou `in-development`), contexto, stack, números (`stats`), vídeos (`media`), links, equipe e, opcionalmente, a árvore de módulos (`architecture`). O corpo é o texto da página. `kind: work` publica em `/trabalho/<slug>`, e `kind: android` em `/projetos/<slug>`.
- **Textos curtos da interface:** `src/i18n/ui.ts`. Um teste confere se toda chave existe nos dois idiomas.
- **Redes sociais:** `src/data/social.ts`. **Princípios do "Como eu trabalho":** `src/data/principles.ts`.

Se um estudo de caso existir em um idioma só, ou tiver `kind` diferente entre os dois, **o build falha** com a lista do que está faltando. Assim, o botão de idioma nunca aponta para uma página que não existe.

### Vídeos e telas dos apps

Coloque o MP4 em `public/media/<projeto>/` e gere o poster (uma tela do app, em WebP). Depois aponte os dois no `media` do estudo de caso:

```yaml
media:
  - src: "/media/<projeto>/<tela>.mp4"
    ratio: "540 / 1200"
    poster: "/media/<projeto>/<tela>.webp"
    alt: "Descrição do que o vídeo mostra"
```

O `ratio` é a largura e a altura do vídeo: a moldura já nasce do tamanho certo, antes de ele carregar. Use MP4 (H.264) com 540 px de largura, 30 fps e sem áudio.

Se o app ainda não tiver vídeo, deixe o `src` de fora: o `poster` aparece como uma tela parada, inteira, sem corte. Use capturas com 720 px de largura e dados de teste.

Os vídeos não têm som, tocam em loop só enquanto estão na tela e sempre mostram os controles. Quem ativa "reduzir movimento" no sistema vê o poster e toca o vídeo se quiser.

### Currículo

Substitua `public/curriculo/jenniffer-martins-android.pdf` mantendo o mesmo nome. Os botões das duas versões apontam para esse caminho.

## Tema e papéis de parede

Os tokens de cor (`--md-sys-color-*`) de todos os papéis de parede, nos temas claro e escuro, são calculados no build. Um script pequeno no topo do `<head>` aplica a escolha salva antes da primeira pintura, sem piscar a cor errada. Sem JavaScript ou sem `localStorage`, o site usa o cobre e segue o tema do sistema.

Para adicionar um papel de parede:

1. Acrescente uma entrada em `WALLPAPERS`, em `src/lib/theme.ts`, com `id`, a cor base (`seed`) e o nome nos dois idiomas.
2. Rode `pnpm test`. O teste de contraste confere, nos temas claro e escuro, se o texto tem pelo menos 4,5:1 sobre o fundo e se a cor de destaque tem pelo menos 3:1 sobre a superfície e sobre os containers dos cards.

## Animações

As animações ficam em `src/styles/motion.css`, inteiras dentro de `@media (prefers-reduced-motion: no-preference)`. Quem pede menos movimento no sistema vê a página parada.

- **Entrada do hero:** elementos com `data-enter` aparecem em sequência; a ordem vem de `style="--enter-index:N"`. A foto entra com um pequeno giro e depois a forma dela "respira" devagar.
- **Ao rolar:** elementos com `data-reveal` sobem e aparecem quando entram na tela. É só CSS (scroll-driven animations); em navegador sem suporte, tudo aparece no lugar, sem animação.
- **Hover:** cards e botões sobem um pouco. Usa a propriedade `translate`, separada do `transform` das outras animações.
- **Troca de tema e de papel de parede:** a cor nova se espalha num círculo a partir do botão clicado (View Transitions, em `src/lib/theme-client.ts`).

## Testes

`pnpm test` cobre, entre outros:

- contraste de todas as paletas;
- rotas e troca de idioma para a página equivalente;
- paridade de conteúdo entre os idiomas e os números dos estudos de caso;
- ordem das seções da home, redes sociais e ausência de e-mail, telefone ou links privados no HTML;
- vídeos sem autoplay e com controles;
- regras de movimento;
- o verificador de links.

## Deploy

A Vercel publica o `main` em produção e gera um preview para cada branch que recebe push. O `vercel.json` define o framework como Astro. Os previews são protegidos pela Vercel: só quem está logado na conta consegue abrir.

## Observações

- `patches/` corrige imports sem extensão na versão 0.4.0 do `@material/material-color-utilities`. O patch é aplicado pelo pnpm 10 (`pnpm-workspace.yaml`). Ao atualizar a biblioteca, confira se ele ainda é necessário.
- O código do Colua é privado. O estudo de caso descreve a arquitetura, mas não linka o repositório.
- O Nori é um projeto de equipe. O estudo de caso credita as quatro pessoas e descreve só o que foi feito pela Jenniffer.
