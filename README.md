# Portfólio · Jenniffer Martins

Portfólio de desenvolvedora Android, em português (`/`) e inglês (`/en`). A carreira aparece como as notas de versão de um app, e os projetos como estudos de caso. O visual segue o Material You: as cores saem de uma cor base, e o visitante pode trocar o "papel de parede".

Produção: https://portfolio-jennifferlino.vercel.app

## Stack

- [Astro 7](https://astro.build), site estático com i18n nativo e content collections
- TypeScript estrito
- [`@material/material-color-utilities`](https://github.com/material-foundation/material-color-utilities) para gerar as paletas (esquema `SchemeFidelity`)
- Vitest com a Container API do Astro
- Hospedagem na Vercel

Não há framework de UI no navegador: o JavaScript do cliente se resume ao tema, ao seletor de papel de parede e aos vídeos que tocam ao rolar a página.

## Como rodar

Requisitos: Node 24 e pnpm 10.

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
| `pnpm test` | roda os testes (faz um build antes, porque parte dos testes lê o HTML gerado) |
| `pnpm check` | checagem de tipos do Astro |
| `pnpm check:links` | confere se todo link interno de `dist/` aponta para um arquivo que existe |
| `pnpm verify` | tudo acima, em sequência |

## Como editar o conteúdo

O texto fica em Markdown, sem mexer em componente. Cada arquivo existe nas duas línguas, com o mesmo nome; os testes falham se um idioma ficar sem o arquivo do outro.

- **Changelog:** `src/content/changelog/{pt-br,en}/v*.md`. O campo `order` define a posição (maior = mais recente), e `current: true` mostra o selo "Atual".
- **Estudos de caso:** `src/content/cases/{pt-br,en}/<slug>.md`. O frontmatter traz título, status, stack, números (`stats`), vídeos (`media`), links e equipe. O corpo é o texto da página. `kind: work` publica em `/trabalho/<slug>`, e `kind: android` em `/projetos/<slug>`.
- **Textos curtos da interface:** `src/i18n/ui.ts`.
- **Redes sociais:** `src/data/social.ts`. **Princípios do "Como eu trabalho":** `src/data/principles.ts`.
- **Mídia:** vídeos MP4 e posters WebP em `public/media/<projeto>/`. O currículo fica em `public/curriculo/`.

## Como adicionar um papel de parede

1. Acrescente uma entrada em `WALLPAPERS`, em `src/lib/theme.ts`, com `id`, a cor base (`seed`) e o nome nos dois idiomas.
2. Rode `pnpm test`. O teste de contraste confere, nos temas claro e escuro, se o texto tem pelo menos 4,5:1 sobre o fundo e se a cor de destaque tem pelo menos 3:1.

Os tokens de todos os papéis de parede são calculados no build e embutidos num script pequeno no `<head>`, que aplica a escolha salva antes da primeira pintura (sem piscar a cor errada).

## Observações

- `patches/` corrige um import sem extensão na versão 0.4.0 do `@material/material-color-utilities`. Ao atualizar a biblioteca, confira se o patch ainda é necessário.
- O código do Colua é privado. O estudo de caso descreve a arquitetura, mas não linka o repositório.
