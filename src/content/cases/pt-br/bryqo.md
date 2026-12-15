---
title: "Bryqo"
kind: android
order: 2
tagline: "Aprenda a pensar como programador, um conceito por vez."
status: in-development
context: "Projeto solo · Kotlin e Jetpack Compose · código público"
stack: ["Kotlin", "Jetpack Compose", "Hilt", "Room", "Coroutines + Flow", "Firebase Auth + Firestore", "Navigation Compose", "DataStore", "WorkManager", "Glance", "Retrofit", "OkHttp", "Credential Manager", "GitHub Actions", "ktlint"]
stats:
  - value: "15"
    label: "módulos Gradle"
  - value: "174"
    label: "testes: 168 na JVM e 6 no aparelho"
  - value: "41"
    label: "lições em 12 unidades"
  - value: "SM-2"
    label: "revisão espaçada de cada lição"
media:
  - src: "/media/bryqo/demo.mp4"
    ratio: "540 / 1100"
    poster: "/media/bryqo/vale.webp"
    alt: "Demonstração do Bryqo: a trilha de algoritmos, uma lição de busca binária resolvida em três passos, as revisões, as conquistas e o Vale"
  - poster: "/media/bryqo/aprender.webp"
    alt: "Tela Aprender: trilha de lições da unidade de recursão"
  - poster: "/media/bryqo/licao.webp"
    alt: "Lição: questão sobre o caso base do fatorial respondida corretamente"
  - poster: "/media/bryqo/revisoes.webp"
    alt: "Tela Revisões: três revisões para agora, com a força da memória de cada lição"
links:
  - label: "Código no GitHub"
    href: "https://github.com/jenniffermartinsf/bryqo-android-app"
architecture: |
  :app
   ├── :feature:* (9 telas)
   │    ├─> :core:domain (Kotlin puro)
   │    └─> :core:designsystem
   ├── :core:data ─> :core:domain
   │   (Room, DataStore, Retrofit)
   ├── :core:testing (fakes)
   └── :widget (Glance)
---

## O problema

Muita gente começa a programar decorando a sintaxe de um framework e trava quando precisa resolver um problema novo. Faltam os fundamentos: lógica, algoritmos, estruturas de dados, Big O.

## A solução

O Bryqo ensina esses fundamentos em lições curtas, em português: uma história, um conceito, um exercício e um resumo. Quem guia é o **Brix**, um castor que constrói um vale conforme a pessoa avança. A lição concluída volta na hora certa, pela revisão espaçada. O app ainda tem sequência de dias, meta diária, conquistas, lembrete e um widget para a tela inicial.

## Decisões técnicas

- **Modularização:** 15 módulos Gradle com convention plugins e version catalog. Uma feature não depende de outra; quem liga as telas é o `:app`.
- **Domínio em Kotlin puro:** as regras (SM-2, sequência, corações, XP, busca binária) ficam num módulo sem Android. Com o relógio injetado, os testes cobrem virada de mês, 29 de fevereiro e meia-noite.
- **Conteúdo que abre sem internet:** o catálogo vem do GitHub com ETag e uma cópia vai no APK. Um catálogo antigo, vazio ou inválido nunca substitui o que já funciona.
- **Progresso na nuvem:** o backup no Firestore junta os dois lados sem perder nada, e o progresso de quem saiu nunca vai para outra conta. A conta pode ser excluída dentro do app, com todos os dados.
- **Interoperabilidade:** a agenda de revisões usa `RecyclerView` dentro do Compose, e o widget é feito em Glance.
- **Qualidade:** a cada push na `main`, a CI no GitHub Actions roda ktlint, Android Lint, os testes unitários e o build.

## Status

Em fase final. As telas, a conta, o backup, o lembrete e o widget estão prontos. Faltam a auditoria de acessibilidade, o Baseline Profile e os preparativos para a Google Play. O Bryqo começou como um app iOS em SwiftUI, que fiz para estudar; a versão Android foi escrita do zero.
