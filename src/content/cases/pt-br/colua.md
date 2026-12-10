---
title: "Colua"
kind: android
order: 3
tagline: "A rotina do bebê compartilhada por toda a rede de cuidado, mesmo sem internet."
status: in-development
context: "Projeto solo · Kotlin e Jetpack Compose · publicação prevista na Google Play"
stack: ["Kotlin", "Jetpack Compose", "Material 3", "Navigation Compose", "Hilt", "Room", "DataStore", "WorkManager", "Coroutines + Flow", "Firebase", "ktlint", "detekt"]
stats:
  - value: "9"
    label: "módulos Gradle"
  - value: "26"
    label: "suítes de teste rodando em cada PR"
  - value: "100%"
    label: "da interface em Compose"
  - value: "Offline"
    label: "primeiro, sincroniza depois"
architecture: |
  :app
   ├── :feature:today
   ├── :core:designsystem
   ├── :core:data ──> :core:database (Room)
   │              └─> :core:sync
   ├── :core:model
   └── :core:common
---

## O problema

Quando várias pessoas cuidam de um bebê (pais, avós, babá), a rotina se perde entre mensagens: quem deu a última mamada, há quanto tempo ele dorme, quando foi a última troca. E quem está com o bebê no colo nem sempre tem internet ou uma mão livre.

## A solução

O Colua registra mamadas, sono, trocas e outros momentos em poucos toques e mostra a rotina para toda a rede de cuidado. O app funciona offline: grava primeiro no aparelho e sincroniza quando houver conexão. A direção visual, que chamei de **Fio da rede**, transforma a linha do tempo num elo entre as pessoas que cuidam.

## Decisões técnicas

- **Modularização:** 9 módulos Gradle com convention plugins e version catalog. Uma feature não depende de outra, e `:core:model` e `:core:common` não dependem do Android.
- **Offline-first:** a interface observa dados locais por `Flow`. Room (com testes de migração), DataStore e WorkManager guardam e agendam a sincronização com o Firebase.
- **Interface:** 100% Jetpack Compose, com Navigation Compose tipada, ViewModel, StateFlow e Hilt.
- **Qualidade:** cada PR passa por 26 suítes de teste e por uma CI no GitHub Actions com ktlint, detekt e R8. As decisões ficam registradas em ADRs.

## Status

Em desenvolvimento ativo, com publicação prevista na Google Play. O Colua é um produto comercial, por isso o código é privado. As telas entram aqui assim que estiverem prontas.
