---
title: "Nori Weather"
kind: android
order: 2
tagline: "Previsão do tempo que vira decisão: o que vestir, se leva guarda-chuva, a melhor hora para sair."
status: in-development
context: "Hackathon 2026 da Escola Nova Era Tech · equipe The Bug Busters · Kotlin e Jetpack Compose"
stack: ["Kotlin", "Jetpack Compose", "MVVM + UiState", "Koin", "Room", "DataStore", "Retrofit", "OkHttp", "Coroutines", "JUnit", "MockK", "MockWebServer"]
stats:
  - value: "9 de 11"
    label: "PRs do projeto são meus"
  - value: "~80%"
    label: "do código Kotlin"
  - value: "1"
    label: "requisição para todas as favoritas"
  - value: "10"
    label: "problemas de code review corrigidos com teste"
media:
  - src: "/media/nori/clima-periodos-e-tema.mp4"
    poster: "/media/nori/clima-periodos-e-tema.webp"
    alt: "Tela Clima do Nori trocando entre manhã, tarde e noite e entre os temas claro e escuro"
  - src: "/media/nori/busca-cidades.mp4"
    poster: "/media/nori/busca-cidades.webp"
    alt: "Busca de cidades no Nori, com resultados enquanto a pessoa digita"
  - src: "/media/nori/chat-ia.mp4"
    poster: "/media/nori/chat-ia.webp"
    alt: "Chat com IA do Nori respondendo uma pergunta sobre o clima"
links:
  - label: "Repositório no GitHub"
    href: "https://github.com/Madu-SD-Oliveira/NoriWeatherApp"
team:
  - name: "Maria Eduarda Oliveira"
    github: "Madu-SD-Oliveira"
  - name: "Jilvan Candido da Silva"
    github: "jilvanx"
  - name: "Renan Borges"
    github: "borgesrenan"
  - name: "Jenniffer Martins"
    github: "jenniffermartinsf"
---

## O problema

Apps de clima entregam números: 23°, 80% de chuva, UV 7. Quem transforma isso numa decisão é a pessoa, todo dia e com pressa. Saio de casaco? Dá para ir de bicicleta? Qual a melhor hora para correr?

## A solução

O Nori responde a essas perguntas a partir da previsão real da Open-Meteo: dicas do dia (roupa, guarda-chuva, atividades), a **Janela seca** com o melhor horário para sair, e um chat com IA que usa os dados da previsão. Funciona sem IA e sem login: se a IA falhar, as dicas calculadas por regras assumem.

## O meu papel

O Nori é um projeto de equipe, feito por quatro pessoas no hackathon. Fui a principal contribuidora: autora de 9 dos 11 PRs e de cerca de 80% do código Kotlin.

- **Arquitetura para o time trabalhar em paralelo:** defini MVVM com `UiState`, Koin, Room e DataStore. Com repositórios fake desde o primeiro dia, cada pessoa construiu uma das 4 telas sem esperar a API.
- **Favoritas em uma requisição:** a previsão de todas as cidades favoritas vem numa única chamada à API, com Retrofit e OkHttp (timeout e nova tentativa) e cache em Room que mantém os dados na tela sem rede.
- **Code review levado a sério:** corrigi 10 problemas apontados na revisão, como um cancelamento de coroutine que se perdia, e cobri cada um com teste (JUnit, MockK, MockWebServer) em 10 dos 11 arquivos de teste.
- **Acessibilidade e tradução:** movi cerca de 30 textos para o `strings.xml`, criei ações para leitor de tela e respeitei a opção de reduzir animações.

## Status

Em desenvolvimento. As telas principais (Clima, Busca, Favoritas e Chat IA) já funcionam com dados reais. O app ainda não foi publicado na Google Play.
