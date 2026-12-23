---
title: "Parlee"
kind: android
order: 4
tagline: "Menos briga pela louça, mais acordo na casa."
status: completed
context: "Projeto solo · Kotlin e Jetpack Compose · código público"
stack: ["Kotlin", "Jetpack Compose", "Material 3", "Cloud Firestore", "Firebase Auth", "Gemini (Firebase AI Logic)", "App Check", "Credential Manager", "Coroutines + Flow", "Retrofit", "OkHttp", "JUnit"]
stats:
  - value: "150"
    label: "testes unitários"
  - value: "44"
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
  - poster: "/media/parlee/perguntas.webp"
    alt: "Montar a casa, passo 3 de 4: quem costuma fazer cada tarefa hoje"
  - poster: "/media/parlee/plano.webp"
    alt: "O plano da casa: hoje a divisão é de 88% e 12%; com o Parlee, 50% para cada pessoa"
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

O Parlee transforma essa sensação em números. Antes de pedir uma conta, ele faz **quatro perguntas** sobre a casa e mostra a divisão de hoje ao lado de uma mais justa. A partir daí, cada tarefa vale pontos conforme o esforço, e todo mundo vê o mesmo placar no próprio celular. Quando a semana desequilibra, um **juiz com IA** propõe uma nova divisão, mostra o motivo de cada ajuste e só muda a escala se a pessoa aceitar. No fim da semana, a casa disputa um prêmio combinado; se o placar ficar equilibrado, todos ganham juntos.

## Decisões técnicas

- **Valor antes do cadastro:** o plano da casa é calculado no próprio celular, com as regras locais, sem internet e sem IA. As respostas ficam num rascunho no aparelho, então fechar o app no meio não perde nada. A conta vem por último, e a casa nasce pronta numa gravação só.
- **Casa compartilhada sem backend próprio:** o Firestore é a fonte única dos dados, e as mudanças chegam aos outros celulares quase em tempo real. Para entrar na casa basta um código de convite, validado pelas regras de segurança.
- **Nenhum ponto perdido:** concluir uma tarefa usa incremento atômico, então duas pessoas podem marcar ao mesmo tempo, até sem internet. Fechar a semana é uma transação, para dois celulares não fecharem a mesma semana.
- **IA que nunca deixa a casa sem resposta:** o Gemini responde com saída estruturada, e o app descarta tarefas ou pessoas que não existem. Se a IA falhar, as regras locais assumem, e a tela diz de onde veio a sugestão.
- **Uso da IA sob controle:** cada casa tem 10 sugestões da IA por semana. A contagem é uma transação feita antes da chamada, para dois celulares não passarem juntos do limite. Depois disso, quem responde são as regras locais.
- **Segurança:** o Gemini é chamado pelo Firebase AI Logic com App Check, sem chave no app. As regras do Firestore têm 44 testes no emulador.
- **O clima entra na conta:** com a previsão por hora do Open-Meteo, o app avisa quando vale estender a roupa antes da chuva.
- **Design system próprio:** temas claro e escuro, descrições para o TalkBack e alvos de toque de pelo menos 48 dp.

## Status

Concluído. O fluxo completo foi testado num aparelho, com duas contas na mesma casa. É um projeto de portfólio, com código público, e a publicação na Google Play fica para uma próxima etapa.
