---
title: "Nori Weather"
kind: android
order: 5
tagline: "Previsão do tempo que vira decisão: o que vestir, se leva guarda-chuva, a melhor hora para sair."
status: delivered
context: "Hackathon 2026 da Escola Nova Era Tech · equipe The Bug Busters · Kotlin e Jetpack Compose"
stack: ["Kotlin", "Jetpack Compose", "MVVM + UiState", "Koin", "Room", "DataStore", "Retrofit", "OkHttp", "Coroutines", "Gemini API", "JUnit", "MockK", "MockWebServer"]
stats:
  - value: "23 de 37"
    label: "PRs mergeados são meus"
  - value: "~58%"
    label: "do código Kotlin"
  - value: "28 de 42"
    label: "arquivos de teste são meus"
  - value: "2,8 MB"
    label: "no APK publicado (v1.1.0)"
media:
  - src: "/media/nori/demo.mp4"
    ratio: "540 / 1212"
    poster: "/media/nori/clima.webp"
    alt: "Demonstração do Nori: períodos do dia, Detalhes, Busca, Favoritas, uma pergunta no chat e a troca para o tema escuro"
  - poster: "/media/nori/detalhes.webp"
    alt: "Tela Detalhes: umidade, vento, pressão, visibilidade e qualidade do ar"
  - poster: "/media/nori/busca.webp"
    alt: "Busca de cidades, com filtros por clima e a temperatura de cada capital"
  - poster: "/media/nori/favoritas.webp"
    alt: "Cidades favoritas no tema escuro, com a mínima e a máxima de cada uma"
  - poster: "/media/nori/chat.webp"
    alt: "Chat com IA respondendo se é um bom dia para lavar e secar roupa"
links:
  - label: "Repositório no GitHub"
    href: "https://github.com/Madu-SD-Oliveira/NoriWeatherApp"
  - label: "Baixar o APK (GitHub)"
    href: "https://github.com/Madu-SD-Oliveira/NoriWeatherApp/releases/latest"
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

O Nori é um projeto de equipe, feito por quatro pessoas no hackathon. Fui a principal contribuidora: autora de 23 dos 37 PRs mergeados e de cerca de 58% do código Kotlin. O time fez comigo as telas de Busca e Detalhes, as Configurações em três idiomas, o histórico do chat, o contraste de acessibilidade e os testes de interface.

- **Arquitetura para o time trabalhar em paralelo:** defini MVVM com `UiState`, Koin, Room e DataStore. Com repositórios fake desde o primeiro dia, cada pessoa construiu a sua tela sem esperar a API.
- **Chat com IA que não deixa a pessoa sem resposta:** liguei o chat ao Gemini pela API REST, com a resposta chegando aos poucos (streaming), sem SDK novo. Sem chave, sem internet ou com a cota esgotada, as respostas por regras assumem. O Gemini nunca recebe as coordenadas, e a chave vai no header, nunca na URL.
- **Temperatura medida, e não estimada:** a previsão de modelo marcava 22 °C em São Paulo durante uma tempestade, enquanto os aeroportos mediam 25 °C. Passei a usar os boletins METAR da estação mais próxima (até 25 km e até 90 minutos) na tela Clima, na Busca e nas Favoritas.
- **A cidade certa na tela Clima:** vale a cidade escolhida, depois a localização do aparelho e, por último, São Paulo. O "Local atual" usa o `LocationManager` do sistema, sem Play Services.
- **Favoritas em uma requisição:** a previsão de todas as cidades favoritas vem numa única chamada à API, com cache em Room que mantém os dados na tela sem rede.
- **Code review e testes:** revisei as telas de Busca e de Detalhes do time e entreguei as correções com testes. Criei 28 dos 42 arquivos de teste, incluindo os de rede com MockWebServer (erro 500, timeout e JSON inesperado). O projeto terminou com 217 testes unitários e 32 no aparelho.
- **Da última fase à release:** fiz a splash e a política de privacidade, validei o APK com R8 (2,8 MB, para uma meta de 15 MB), configurei a assinatura e publiquei as versões 1.0.0 e 1.1.0.

## Status

Entregue. Todas as fases planejadas para o hackathon foram concluídas, e a versão 1.1.0 saiu em 15/12/2026. O APK está no GitHub, para Android 8 ou mais novo; o app não está na Google Play.
