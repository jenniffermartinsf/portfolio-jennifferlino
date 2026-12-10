---
title: "Nori Weather"
kind: android
order: 2
tagline: "Previsão do tempo que vira decisão: o que vestir, se leva guarda-chuva, a melhor hora para sair."
status: in-development
context: "Hackathon 2026 da Escola Nova Era Tech · equipe The Bug Busters · Kotlin e Jetpack Compose"
stack: ["Kotlin", "Jetpack Compose", "MVVM + UiState", "Koin", "Room", "DataStore", "Retrofit", "OkHttp", "Coroutines", "Gemini API", "JUnit", "MockK", "MockWebServer"]
stats:
  - value: "15 de 19"
    label: "PRs mergeados são meus"
  - value: "~78%"
    label: "do código Kotlin"
  - value: "18 de 22"
    label: "arquivos de teste são meus"
  - value: "1"
    label: "requisição para todas as favoritas"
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

O Nori é um projeto de equipe, feito por quatro pessoas no hackathon. Fui a principal contribuidora: autora de 15 dos 19 PRs mergeados e de cerca de 78% do código Kotlin, além de revisar os PRs das telas do time.

- **Arquitetura para o time trabalhar em paralelo:** defini MVVM com `UiState`, Koin, Room e DataStore. Com repositórios fake desde o primeiro dia, cada pessoa construiu uma das telas sem esperar a API.
- **Chat com IA que não deixa a pessoa sem resposta:** liguei o chat ao Gemini pela API REST, com a resposta chegando aos poucos (streaming), sem SDK novo. Sem chave, sem internet ou com a cota esgotada, as respostas por regras assumem. O Gemini recebe só a cidade, a hora e os números da previsão, nunca as coordenadas, e a chave vai no header, nunca na URL.
- **Temperatura medida, e não estimada:** a previsão de modelo marcava 22 °C em São Paulo durante uma tempestade, enquanto os aeroportos mediam 25 °C. Passei a usar os boletins METAR da estação mais próxima (até 25 km, até 90 minutos, até 300 m de diferença de altitude) na tela Clima, na Busca e nas Favoritas.
- **A cidade certa na tela Clima:** antes ela mostrava sempre São Paulo, fixo no código. Agora vale a cidade escolhida, depois a localização do aparelho e, por último, São Paulo. A escolha fica salva no DataStore, e o "Local atual" usa o `LocationManager` do sistema, sem Play Services.
- **Favoritas em uma requisição:** a previsão de todas as cidades favoritas vem numa única chamada à API, com Retrofit e OkHttp (timeout e nova tentativa) e cache em Room que mantém os dados na tela sem rede.
- **Code review levado a sério:** revisei as telas de Busca e de Detalhes do time e entreguei as correções com testes. Depois do merge da Busca, o `master` nem compilava: corrigi, fiz os filtros usarem a condição real de cada cidade e guardei o filtro no `SavedStateHandle`. Criei 18 dos 22 arquivos de teste (JUnit, MockK, MockWebServer); hoje o projeto tem 135 testes.
- **Acessibilidade e tradução:** movi os textos para o `strings.xml`, criei ações para leitor de tela e respeitei a opção de reduzir animações.

## Status

Em desenvolvimento. As telas principais (Clima, Detalhes, Busca, Favoritas e Chat IA) já funcionam com dados reais. O app ainda não foi publicado na Google Play.
