---
title: "Repertório"
kind: work
order: 1
tagline: "App de estudos para o ENEM, em produção na Google Play e na App Store."
status: production
context: "Desenvolvedora Mobile desde fev/2025 · React Native e TypeScript · Android e iOS"
stack: ["React Native", "TypeScript", "Jest", "React Native Testing Library", "FlashList", "RevenueCat", "Sentry", "GitHub Actions"]
stats:
  - value: "25 mil+"
    label: "estudantes por dia"
  - value: "1,8 → 4,7"
    label: "nota nas lojas"
  - value: "2.500+ → 180"
    label: "bugs no Sentry em 6 meses"
  - value: "0% → 100%"
    label: "cobertura de testes em 28 dias"
links:
  - label: "Google Play"
    href: "https://play.google.com/store/apps/details?id=com.felipegoulart.repertorioapp"
  - label: "App Store"
    href: "https://apps.apple.com/br/app/repert%C3%B3rio-enem-e-vestibular/id6736602846"
---

## O problema

Quando cheguei, o app tinha nota 1,8 nas lojas e mais de 2.500 bugs abertos no Sentry. O pior era um crash de memória nas videoaulas, concentrado no Android, justamente o celular da maioria dos estudantes. Não havia nenhum teste automatizado nem CI.

## O meu papel

Fui contratada como full stack e pedi para cuidar do app. Hoje tomo as decisões técnicas do mobile e fui autora de 160 dos 271 pull requests aprovados (59%).

## O que eu fiz

- **Estabilidade:** corrigi o crash de memória das videoaulas e o ciclo de vida do player. Em seis meses, os bugs no Sentry caíram de mais de 2.500 para 180, e a nota nas lojas subiu de 1,8 para 4,7.
- **Testes:** levei a cobertura de 0% para 100% em 28 dias. Escrevi 93% dos testes (Jest e React Native Testing Library) e criei a primeira CI do projeto no GitHub Actions. Hoje são 3.760 testes em 339 suítes.
- **Performance em Android de entrada:** migrei a lista de questões para FlashList, eliminei re-renderizações e troquei um bitmap de 16 MB por imagens de até 42 KB. O carregamento ficou cerca de 80% mais rápido.
- **Pagamento:** quem comprava o plano PRO esperava até 37 segundos para ser liberado. Tornei a compra (RevenueCat) resiliente, com liberação imediata, novas tentativas automáticas e acesso mantido sem rede.
- **Privacidade e ruído:** centralizei 41 chamadas espalhadas em 17 arquivos num módulo de reporte. Isso cortou cerca de 600 eventos de ruído a cada 14 dias no Sentry e removeu 4 tipos de dado pessoal dos eventos (LGPD).
- **Tutor com IA:** redimensionei e comprimi as imagens antes do upload e passei a enviá-las em multipart, sem Base64. A latência caiu cerca de 90%.
- **Base de código:** migrei de JavaScript para TypeScript e entreguei dark mode, suporte a tablet e mais de 10 telas a partir do Figma.

## O que eu levo daqui

Medir antes de mexer. Cada número acima começou com uma pergunta ao Sentry ou ao perfilador, e não com um palpite. É o mesmo hábito que levo para o Android nativo.

*O código do app é da empresa, por isso este estudo de caso mostra só informações públicas e resultados.*
