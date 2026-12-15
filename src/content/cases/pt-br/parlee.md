---
title: "Parlee"
kind: android
order: 3
tagline: "Menos briga pela louça, mais acordo na casa."
status: in-development
context: "Projeto solo · Kotlin e Jetpack Compose · código público"
stack: ["Kotlin", "Jetpack Compose", "Material 3", "Cloud Firestore", "Firebase Auth", "Gemini (Firebase AI Logic)", "App Check", "Credential Manager", "Coroutines + Flow", "Retrofit", "OkHttp", "JUnit"]
stats:
  - value: "103"
    label: "testes unitários"
  - value: "42"
    label: "testes das regras de segurança do Firestore"
  - value: "0"
    label: "chaves do Gemini no app"
  - value: "Offline"
    label: "conclui tarefas e sincroniza depois"
media:
  - src: "/media/parlee/demo.mp4"
    ratio: "540 / 1200"
    poster: "/media/parlee/hoje.webp"
    alt: "Demonstração do Parlee: chance de chuva por hora e a sugestão do Gemini, que reduz a diferença de 40 para 10 pontos. A espera pela resposta foi encurtada"
  - poster: "/media/parlee/acordo.webp"
    alt: "Tela Acordo: a sugestão do Gemini reduz a diferença de 40 para 10 pontos"
  - poster: "/media/parlee/clima.webp"
    alt: "Chance de chuva por hora e a dica de adiantar as tarefas externas"
  - poster: "/media/parlee/premio.webp"
    alt: "Prêmio da semana, com ideias rápidas e as regras do acordo"
links:
  - label: "Código no GitHub"
    href: "https://github.com/jenniffermartinsf/parlee-app"
architecture: |
  Telas (Compose)
   └─> ViewModel (StateFlow)
        ├─> Firestore
        │   (+ cache offline)
        ├─> Open-Meteo (clima)
        └─> Juiz
             ├─> Gemini
             └─> regras locais
---

## O problema

Em casa compartilhada, a briga raramente é sobre a louça. É sobre a sensação de que alguém sempre faz mais, e ninguém tem como mostrar isso.

## A solução

O Parlee transforma essa sensação em números. Cada tarefa vale pontos conforme o esforço, e todo mundo vê o mesmo placar no próprio celular. Quando a semana desequilibra, um **juiz com IA** propõe uma nova divisão, mostra o motivo de cada ajuste e só muda a escala se a pessoa aceitar. No fim da semana, a casa disputa um prêmio combinado; se o placar ficar equilibrado, todos ganham juntos.

## Decisões técnicas

- **Casa compartilhada sem backend próprio:** o Firestore é a fonte única dos dados, e as mudanças chegam aos outros celulares quase em tempo real. Para entrar na casa basta um código de convite, validado pelas regras de segurança.
- **Nenhum ponto perdido:** concluir uma tarefa usa incremento atômico, então duas pessoas podem marcar ao mesmo tempo, até sem internet. Fechar a semana é uma transação, para dois celulares não fecharem a mesma semana.
- **IA que nunca deixa a casa sem resposta:** o Gemini responde com saída estruturada, e o app descarta tarefas ou pessoas que não existem. Se a IA falhar, as regras locais assumem, e a tela diz de onde veio a sugestão.
- **Segurança:** o Gemini é chamado pelo Firebase AI Logic com App Check, sem chave no app. As regras do Firestore têm 42 testes no emulador.
- **O clima entra na conta:** com a previsão por hora do Open-Meteo, o app avisa quando vale estender a roupa antes da chuva.
- **Design system próprio:** temas claro e escuro, descrições para o TalkBack e alvos de toque de pelo menos 48 dp.

## Status

Em desenvolvimento. O fluxo completo já foi testado num aparelho, com duas contas na mesma casa. Faltam a ficha da loja e o teste fechado para publicar na Google Play.
