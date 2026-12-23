---
title: "Bryqo"
kind: android
order: 3
tagline: "Aprenda a pensar como programador, um conceito por vez."
status: in-development
context: "Projeto solo · Kotlin e Jetpack Compose · código público"
stack: ["Kotlin", "Jetpack Compose", "Hilt", "Room", "Coroutines + Flow", "Firebase Auth + Firestore", "Navigation Compose", "DataStore", "WorkManager", "Glance", "Retrofit", "OkHttp", "Credential Manager", "Superwall", "GitHub Actions", "ktlint"]
stats:
  - value: "17"
    label: "módulos Gradle"
  - value: "324"
    label: "testes: 316 na JVM e 8 no aparelho"
  - value: "85"
    label: "lições em 3 trilhas"
  - value: "40"
    label: "desafios de código que rodam no celular"
media:
  - src: "/media/bryqo/demo.mp4"
    ratio: "540 / 1100"
    poster: "/media/bryqo/vale.webp"
    alt: "Demonstração do Bryqo: a trilha de algoritmos, uma lição de busca binária resolvida em três passos, as revisões, as conquistas e o Vale"
  - poster: "/media/bryqo/oficina.webp"
    alt: "Oficina do Brix: a função montada com blocos, o caso que falhou e a dica do Brix"
  - poster: "/media/bryqo/vale.webp"
    alt: "Vale: o diorama com o Brix construindo a barragem, a próxima lição e o treino do dia"
  - poster: "/media/bryqo/treino.webp"
    alt: "Treino do dia: pergunta de nível entrevista respondida corretamente"
  - poster: "/media/bryqo/licao.webp"
    alt: "Lição: questão sobre o caso base do fatorial respondida corretamente"
  - poster: "/media/bryqo/revisoes.webp"
    alt: "Tela Revisões: três revisões para agora, com a força da memória de cada lição"
links:
  - label: "Código no GitHub"
    href: "https://github.com/jenniffermartinsf/bryqo-android-app"
architecture: |
  :app
   ├── :feature:* (11 módulos)
   │   ├─> :core:domain (Kotlin puro)
   │   └─> :core:designsystem
   ├── :core:data ─> :core:domain
   │   (Room, DataStore, Retrofit)
   ├── :core:testing (fakes)
   └── :widget (Glance)
---

## O problema

Muita gente começa a programar decorando a sintaxe de um framework e trava quando precisa resolver um problema novo. Faltam os fundamentos: lógica, algoritmos, estruturas de dados, Big O.

## A solução

O Bryqo ensina esses fundamentos em lições curtas, em português: uma história, um conceito, um exercício e um resumo. Quem guia é o **Brix**, um castor que constrói um vale conforme a pessoa avança. A lição concluída volta na hora certa, pela revisão espaçada.

- **Três trilhas:** Base da programação, Pensar como engenheiro e Fundamentos de IA.
- **Oficina do Brix:** desafios em que a pessoa monta uma função com blocos, executa e vê qual caso falhou.
- **Treino do dia:** perguntas rápidas sobre o que já foi estudado, algumas no nível de entrevista, com um desafio de código no fim.

O app ainda tem sequência de dias, meta diária, conquistas, lembrete e um widget para a tela inicial.

## Decisões técnicas

- **Interpretador próprio:** os desafios rodam num interpretador escrito em Kotlin puro, sem internet e sem executar código externo. Ele aceita qualquer solução correta, e um limite de passos transforma o laço infinito numa mensagem de erro.
- **Modularização:** 17 módulos Gradle com convention plugins e version catalog. Uma feature não depende de outra; quem liga as telas é o `:app`.
- **Domínio em Kotlin puro:** as regras (SM-2, sequência, corações, XP, desafios) ficam num módulo sem Android. Com o relógio injetado, os testes cobrem virada de mês, 29 de fevereiro e meia-noite.
- **Conteúdo que abre sem internet:** lições, perguntas e desafios vêm do GitHub com ETag, e uma cópia vai no APK. Um arquivo antigo, vazio ou inválido nunca substitui o que já funciona.
- **Progresso na nuvem:** o backup no Firestore junta os dois lados sem perder nada, e o progresso de quem saiu nunca vai para outra conta. A conta pode ser excluída dentro do app, com todos os dados.
- **Assinatura trocável:** a cobrança com a Superwall fica atrás de uma interface do domínio. No desenvolvimento, uma loja simulada percorre compra, pendência, recusa e vencimento sem cobrar nada.
- **Interoperabilidade:** a agenda de revisões usa `RecyclerView` dentro do Compose, e o widget é feito em Glance.
- **Qualidade:** a cada push na `main`, a CI no GitHub Actions roda ktlint, Android Lint, os testes unitários e o build.

## Status

Em fase final. As telas, a conta, o backup, o lembrete e o widget estão prontos, e a cobrança da assinatura já está integrada. Faltam a auditoria de acessibilidade, o Baseline Profile e os preparativos para a Google Play. O Bryqo começou como um app iOS em SwiftUI, que fiz para estudar; a versão Android foi escrita do zero.
