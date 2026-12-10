# Portfólio v2: design

**Data:** 09/12/2026
**Repositório:** `jenniffermartinsf/portfolio-jennifferlino`, branch `v2`
**Produção atual:** https://portfolio-jennifferlino.vercel.app (Next.js 15, uma página de cards)

## Intenção e o porquê

A Jenniffer está migrando de React Native para **Android nativo** (Kotlin/Compose) e quer trabalhar em grandes empresas no Brasil, principalmente bancos e fintechs, e também mirar vagas no exterior. O portfólio atual é uma grade de cards de projetos web/React Native, com todos os links quebrados (apontam para o usuário `eujennifferlino`, que não existe mais). Ele não conta a história dela nem mostra Android.

O novo portfólio existe para que **um recrutador ou tech lead de vaga Android** saia convencido de duas coisas:
1. ela já entrega em produção, com impacto medido (Repertório);
2. ela já faz isso em Kotlin (Colua e Nori Weather).

O diferencial é a **autenticidade**: a trajetória (8 anos de telemarketing → dev mobile → Android) é contada como release notes de um app, e o site tem cara de Android (Material You).

## Objetivos
- Recrutador entende em 10 segundos: quem é, que é dev Android, e tem um botão para o currículo.
- Impacto em produção da Repertório com números.
- Dois apps Kotlin apresentados como estudos de caso, com GIF/vídeo real.
- Bilíngue PT-BR e EN, com o mesmo conteúdo.
- Leve no celular, inclusive em Android de entrada.
- Fácil de atualizar: texto em Markdown, sem mexer em componente.

## Não objetivos (fora desta versão)
- Blog/artigos (o build in public fica no LinkedIn; o site só aponta para lá).
- Easter egg de Naruto.
- Site escrito em Compose Multiplatform (ideia guardada para uma v3).
- Projetos antigos de web/React Native com página própria (aparecem só no changelog).
- CMS, formulário de contato com backend e analytics complexos.

## Anti-objetivos (fracasso mesmo que funcione)
- Parecer fan page: nenhuma imagem, logo, símbolo ou fonte de Naruto.
- Qualquer link quebrado.
- Exagerar o estado dos apps: nenhum app aparece como publicado na Play Store; Colua e Nori são "em desenvolvimento".
- Atribuir a ela trabalho de equipe: o Nori é projeto de hackathon de 4 pessoas e precisa dizer o que foi dela.
- Inconsistência com o LinkedIn em datas e cargos.

## Restrições
- Hospedagem na Vercel (plano gratuito), mesmo projeto e domínio de hoje.
- Mesmo repositório; o `main` atual só é substituído quando a v2 estiver pronta.
- Conteúdo nos dois idiomas desde a primeira publicação.
- Ativos visuais apenas de autoria dela (prints, GIFs e fotos dela).

## Abordagens consideradas

| | Abordagem | Prós | Contras |
|---|---|---|---|
| **A (escolhida)** | **Astro** + i18n nativo + content collections em Markdown + "ilhas" interativas pequenas | Feito para sites de conteúdo; PT/EN nativo; envia pouco JS; estudos de caso e changelog como Markdown | Ela ainda não conhece Astro (curva curta) |
| B | Next.js atualizado + `next-intl` | Stack que ela domina; repo já é Next | Mais JS, i18n via biblioteca, framework pensado para aplicações |
| C | Compose Multiplatform (web/Wasm) | Prova Kotlin na própria página | Alvo web ainda beta, ruim para SEO, carregamento pesado |

**Escolha da Jenniffer: A (Astro)**, porque o site é quase todo conteúdo bilíngue e precisa ser leve no celular do recrutador.

## O que ela decidiu

### Conceito
1. **Changelog da carreira**: a trajetória como versões de um app, com as seções Added / Changed / Learned.
2. **Projetos como estudos de caso**: uma página por projeto, com problema, arquitetura, decisões, números e mídia em frame de celular.
3. **Identidade Material You**: paleta gerada a partir da foto dela e seletor de "papel de parede" para o visitante recolorir o site.

### Direção visual: **B · Material You expressivo**
Mockup aprovado: `.superpowers/brainstorm/1145-1796845301/content/direcao-visual-v2.html`, cartão B.
- Containers bem arredondados (≈28px), superfícies tonais, chips em pílula, botões preenchidos e tonais.
- Foto em forma orgânica (blob), e não em círculo.
- Paleta tirada da foto nova (`~/Projects/portfolio-assets/perfil/foto-perfil-2026.png`): **verde-oliva** do fundo, **cobre** do cabelo, **bege** da camisa. O cobre é a cor de destaque (e é também o aceno discreto ao laranja do Naruto).
- Referências do mockup: superfície `#F8F7EF`, container do hero `#E3E6CC`, destaque cobre `#A54E1C`, chip `#F5D5BC`, container de projeto `#D9E0BF`, oliva escuro `#4D5A2A`. São ponto de partida: a paleta final deve sair de `@material/material-color-utilities` com o cobre como cor base, e respeitar contraste AA.
- Seletor de papel de parede com 4 cores base (cobre, oliva e mais duas da foto/complementares). Recalcula os tokens tonais no navegador e guarda a escolha.
- Tema claro e escuro.

### Idiomas
PT-BR e EN. Português em `/` e inglês em `/en` (i18n nativo do Astro, `prefixDefaultLocale: false`). Troca de idioma visível no hero/topo, mantendo a página equivalente.

### Estrutura

```
/  e  /en
 ├─ Hero              foto (blob) · "Passei 8 anos ouvindo usuários. Agora construo o que eles usam."
 │                    selo "v4.0 · Android nativo" · Currículo · GitHub · LinkedIn · PT/EN · papel de parede
 ├─ Trabalho          Repertório com números → estudo de caso
 ├─ Android           Colua e Nori em frames de celular com GIF/vídeo → estudos de caso
 ├─ Changelog         v4.0 → v0.x
 ├─ Meu jeito ninja   3 princípios
 └─ Contato
/projetos/colua · /projetos/nori · /trabalho/repertorio   (e equivalentes em /en)
```

Ordem: **Trabalho antes de Android** (impacto em produção é a prova mais forte; os apps Kotlin mostram para onde ela vai).

### Conteúdo-fonte

**Changelog** (datas do LinkedIn, 09/12/2026):

| Versão | Período | Conteúdo |
|---|---|---|
| v4.0 Android nativo | dez/2026 · atual | Kotlin, Compose, Hilt, Room, Coroutines/Flow. Colua (solo, modular) e Nori Weather (hackathon Escola Nova Era Tech). Aprendeu Swift antes e escolheu Android pela demanda no Brasil. Build in public no LinkedIn. |
| v3.0 Repertório · Desenvolvedora Mobile | fev/2025 · atual | Contratada como full stack, pediu para cuidar do mobile e toma as decisões técnicas do app RN/TS. Números abaixo. |
| v2.0 Kresko Tech · Dev Mobile Júnior | jul/2024 – fev/2025 | Começou em Angular; o produto web foi descontinuado e ela passou para React Native, onde se apaixonou por mobile. App das primeiras versões até produção, 40+ bugs críticos, Clean Architecture, CI/CD no Azure DevOps. |
| v1.0 Estágio de TI · Prefeitura de SP (UBS) | jun/2023 – jul/2024 | Suporte técnico a profissionais de saúde. |
| v0.9 Transição | ago/2022 | Entrou em ADS na Uninove. |
| v0.x Atendimento | ~8 anos antes | Telemarketing; descobriu programação pelos stories do Instagram. |

**Repertório (estudo de caso de trabalho)**, a partir do LinkedIn: app RN/TS para Android e iOS, 25 mil estudantes; 160 de 271 PRs (59%); de zero testes a 100% de cobertura em 28 dias (~3.760 testes, 339 suítes); primeira CI (GitHub Actions); bugs no Sentry de 2.500+ para 180 em 6 meses; nota nas lojas de 1,8 para 4,7 (contribuição); Sentry ajustado (−600 eventos de ruído a cada 14 dias, traces de 100% para 2%); adequação à LGPD; otimização para Android de entrada (FlashList, bitmap de 16 MB → 42 KB); crashes de videoaula corrigidos (carregamento −80%); latência do AI Tutor −90%; migração JS → TS feature-first, dark mode, tablet. Links das lojas: Google Play e App Store (Repertório: ENEM e vestibular). **Sem código-fonte nem prints internos**: o app é da empresa; usar só informação pública e os números do LinkedIn.

**Nori Weather (estudo de caso Android)**: `~/Projects/NoriWeatherApp`, repositório `Madu-SD-Oliveira/NoriWeatherApp`. Hackathon 2026 da Escola Nova Era Tech, equipe The Bug Busters (4 pessoas, creditadas por nome); ela fez 40 dos 54 commits. Kotlin, Compose, MVVM com `UiState`, Koin, Room, DataStore, Open-Meteo, offline-first, regras de domínio testadas (Janela seca, dicas), Lottie, Chat IA. Mídia pronta em `~/Projects/portfolio-assets/nori/` (`screens/` com 11 PNGs claro/escuro, `videos/` com 3 MP4s e `gifs/` com os mesmos 3).

**Colua (estudo de caso Android)**: repositório privado `jenniffermartinsf/colua-app` (não linkar). Solo, ~100 commits, em desenvolvimento ativo. Rotina do bebê compartilhada pela rede de cuidado, offline-first. Modular (`:app`, `:feature:today`, `:core:*`), Hilt, Room, Navigation Compose tipada, convention plugins, ktlint/detekt, ADRs, direção visual "Fio da rede". **As telas estão sendo produzidas pela Jenniffer.**

**Meu jeito ninja**: 3 princípios em linguagem profissional, por exemplo "Aprendo em público", "Penso primeiro em quem usa", "Não desisto do bug". Texto final a validar com ela.

**Links**: GitHub `github.com/jenniffermartinsf`; LinkedIn dela; currículo PDF (`public/JENNIFFER-FERREIRA_FS.pdf` hoje, que deve ser atualizado para a versão Android).

## Respostas à revisão do builder

**Já decidido na conversa:**
- **Colua no lançamento:** entra com as telas que a Jenniffer estiver produzindo. Se não estiverem prontas a tempo, o estudo de caso sai como "em construção", com arquitetura (diagrama de módulos), ADRs e decisões técnicas, sem GIF. O lançamento não espera pelo Colua.
- **Equipe do Nori** (nomes como estão no README do projeto): Maria Eduarda Oliveira (@Madu-SD-Oliveira), Jilvan Candido da Silva (@jilvanx), Renan Borges (@borgesrenan) e Jenniffer Martins (@jenniffermartinsf).
- **LinkedIn:** `https://www.linkedin.com/in/jennifferlinof/` (conferido em 09/12/2026).

**Respondido pela Jenniffer (09/12/2026):**
- **Currículo:** `/Users/jenniffermartinsf/Documents/Curriculum/Jenniffer-Martins-Android.pdf`, em português e só uma versão. Substitui o PDF antigo e é a fonte de verdade para cargos, datas e números. As contribuições dela no Nori vêm dele: 9 dos 11 PRs e cerca de 80% do código Kotlin; definiu a arquitetura (MVVM, UiState, Koin, Room, DataStore) para o time construir as 4 telas em paralelo com repositórios fake; favoritas em 1 única requisição com Retrofit/OkHttp e cache em Room; corrigiu 10 problemas de code review com testes (JUnit, MockK, MockWebServer); acessibilidade e strings para tradução. Colua: 9 módulos Gradle, WorkManager, sincronização com Firebase, 26 suítes de teste, CI no GitHub Actions, publicação prevista na Google Play. Formação: pós em Engenharia de Software para Dispositivos Móveis (UNINTER, 09/2026 – atual) e ADS concluído (Uninove).
- **Colua é privado e vai continuar assim** (app comercial, será monetizado). O estudo de caso **não linka código**: mostra arquitetura, decisões e, quando houver, telas, tudo no próprio site. Nenhum trecho de código do Colua é publicado sem ela aprovar.
- **Redes:** LinkedIn `https://www.linkedin.com/in/jennifferlinof/`, GitHub `https://github.com/jenniffermartinsf`, YouTube `https://www.youtube.com/@jenniffermartinsf`, Instagram `https://www.instagram.com/jennimartinsf/`, TikTok `https://www.tiktok.com/@jennimartinsf`.
- A Jenniffer aprovou o design e pediu para começar o desenvolvimento.
- **10/12/2026:** a seção "Meu jeito ninja" passou a se chamar **"Como eu trabalho"** (EN "How I work"), porque quem lê não entendia a referência. O aceno ao Naruto fica só no cobre da paleta. O botão do currículo em inglês virou "CV (PT-BR)". Ela pediu animações no estilo expressivo do Material, sempre respeitando o movimento reduzido.

**Decisões minhas (Claude), que a Jenniffer pode corrigir:**
- **Contato:** só as redes acima; nenhum e-mail ou telefone aparece no HTML do site. LinkedIn e GitHub vêm primeiro; YouTube, Instagram e TikTok ficam no contato e no rodapé.
- **Currículo na versão EN:** linka o mesmo PDF em português, com o rótulo "CV (PT-BR)" (escolha da Jenniffer em 10/12/2026), até existir uma versão em inglês.
- **Números do site seguem o currículo:** onde o LinkedIn e o currículo divergirem, vale o currículo.
- **Contagem de commits do Nori:** o número muda conforme a contagem (40/54 no `HEAD`, 50/65 em `--all`). O site **não publica a contagem**: descreve o que ela fez e diz "principal contribuidora".
- **Troca de versão:** a v2 é validada no preview da Vercel do branch `v2` e só depois entra no `main`. O preset de framework do projeto na Vercel muda de Next.js para Astro. Não são necessários redirects, porque a v1 tem uma única página.

## O que fica a cargo do builder
- Estrutura de pastas do Astro, configuração das content collections e schema do frontmatter.
- Como gerar e aplicar os tokens Material You (CSS custom properties) e onde guardar a escolha do papel de parede.
- Se as ilhas usam React, Preact ou TS puro.
- Tipografia exata dentro da direção B (sans arredondada estilo Google Sans/Roboto Flex; o mockup usou Google Sans Flex).
- Formato de mídia: preferir MP4/WebM em loop com `poster` no lugar de GIF, com fallback.
- Metadados de SEO/Open Graph por idioma, `hreflang` e sitemap.
- Testes: verificação de links e checagens básicas de build/acessibilidade. Não é preciso replicar a suíte Jest atual.
- Rascunho dos textos EN a partir do PT, que a Jenniffer revisa.
