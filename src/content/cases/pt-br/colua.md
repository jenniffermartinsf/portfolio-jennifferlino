---
title: "Colua"
kind: android
order: 2
tagline: "A rotina do bebê compartilhada por toda a rede de cuidado, mesmo sem internet."
status: in-development
context: "Projeto solo · Android nativo, regras em Kotlin Multiplatform e app irmão para iPhone"
stack: ["Kotlin", "Jetpack Compose", "Kotlin Multiplatform", "Hilt", "Room", "WorkManager", "Coroutines + Flow", "Material 3", "Navigation Compose", "Firebase Auth", "SwiftUI", "Cloudflare Workers", "TypeScript", "Maestro", "ktlint", "detekt"]
stats:
  - value: "19"
    label: "módulos Gradle"
  - value: "590"
    label: "testes em Kotlin: 534 na JVM e 56 no aparelho"
  - value: "2"
    label: "apps nativos com as mesmas regras em Kotlin"
  - value: "Offline"
    label: "primeiro, sincroniza depois"
media:
  - src: "/media/colua/demo.mp4"
    ratio: "540 / 1092"
    poster: "/media/colua/hoje.webp"
    alt: "Demonstração do Colua: abertura, registro de uma fralda, cronômetro de amamentação, histórico, passagem de turno e a rede de cuidado"
  - poster: "/media/colua/amamentacao.webp"
    alt: "Amamentação: cronômetro por lado, com o lado direito em andamento"
  - poster: "/media/colua/historico.webp"
    alt: "Histórico do dia: totais de mamadas, sono e fraldas, e a linha do tempo com quem fez cada registro"
  - poster: "/media/colua/turno.webp"
    alt: "Passagem de turno: resumo das últimas 24 horas para a avó Lu"
  - poster: "/media/colua/rede.webp"
    alt: "Rede: Carol, Lu e Rafa ligados pelo fio, com o botão Convidar"
architecture: |
  Android (Compose)  iOS (SwiftUI)
  :feature:* (11)    ColuaFeatures
  :core:data (Room)  ColuaData
                     (GRDB)
         └──────┬──────┘
         :shared (KMP)
         regras e sincronização
                │ HTTPS
        Cloudflare Worker
         ├─> D1 (registros)
         └─> R2 (fotos)
---

## O problema

Quando várias pessoas cuidam de um bebê (pais, avós, babá), a rotina se perde entre mensagens: quem deu a última mamada, há quanto tempo ele dorme, quando foi a última troca. E quem está com o bebê no colo nem sempre tem internet ou uma mão livre.

## A solução

O Colua registra mamadas, sono, fraldas, remédios e cuidados em poucos toques, com hora e autoria, e mostra tudo em uma linha do tempo. A direção visual, que chamei de **Fio da rede**, transforma essa linha em um elo entre as pessoas que cuidam.

- **Amamentação com cronômetro:** por lado, com pausa e troca, e controle pela notificação sem abrir o app.
- **Passagem de turno:** um resumo das últimas 24 horas, pronto para enviar a quem vai assumir.
- **Relatório para o pediatra:** PDF gerado no próprio aparelho.
- **Convites:** outra pessoa entra no diário por código ou link, com validade de 7 dias. Já funciona no Android; faltam as telas do iPhone.

## Decisões técnicas

- **Regras em um só lugar:** domínio, formato dos dados e regras da sincronização ficam em Kotlin Multiplatform e servem ao Android e ao iPhone. A interface é nativa em cada um: Jetpack Compose e SwiftUI.
- **Offline-first:** cada registro entra no Room e na fila de envio na mesma transação, então nada se perde entre o toque e o envio. O WorkManager sincroniza em segundo plano.
- **Conflito decidido por quem cuida:** se o mesmo registro muda em dois aparelhos, o app mostra as duas versões e a pessoa escolhe qual vale.
- **Servidor próprio:** um Cloudflare Worker em TypeScript, com D1 e R2, valida o login do Firebase em cada pedido e separa os dados de cada família.
- **Modularização:** 19 módulos Gradle com convention plugins. Uma feature não depende de outra.
- **Privacidade:** nada é enviado sem a autorização de dados de saúde, conferida também no servidor. Dá para exportar tudo em CSV e excluir a conta com os dados.
- **Qualidade:** a CI roda testes, ktlint, detekt e Android Lint. Os fluxos principais têm testes de ponta a ponta com Maestro, em um aparelho real.

## Status

Em desenvolvimento ativo. O uso diário e a sincronização entre Android e iPhone já funcionam. Faltam a assinatura e a publicação na Google Play e na App Store. O Colua é um produto comercial, por isso o código é privado.
