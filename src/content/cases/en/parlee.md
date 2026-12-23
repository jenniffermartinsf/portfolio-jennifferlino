---
title: "Parlee"
kind: android
order: 4
tagline: "Fewer fights over the dishes, more agreement at home."
status: completed
context: "Solo project · Kotlin and Jetpack Compose · public code"
stack: ["Kotlin", "Jetpack Compose", "Material 3", "Cloud Firestore", "Firebase Auth", "Gemini (Firebase AI Logic)", "App Check", "Credential Manager", "Coroutines + Flow", "Retrofit", "OkHttp", "JUnit"]
stats:
  - value: "150"
    label: "unit tests"
  - value: "44"
    label: "tests for the Firestore security rules"
  - value: "0"
    label: "Gemini keys in the app"
  - value: "Offline"
    label: "completes chores and syncs later"
media:
  - src: "/media/parlee/demo.mp4"
    ratio: "540 / 1200"
    poster: "/media/parlee/hoje.webp"
    alt: "Parlee demo: hourly chance of rain and Gemini's suggestion, which cuts the gap from 40 to 10 points. The wait for the answer was shortened"
  - poster: "/media/parlee/perguntas.webp"
    alt: "Setting up the home, step 3 of 4: who usually does each chore today"
  - poster: "/media/parlee/plano.webp"
    alt: "The home plan: today the split is 88% and 12%; with Parlee, 50% for each person"
  - poster: "/media/parlee/acordo.webp"
    alt: "Agreement screen: Gemini's suggestion cuts the gap from 40 to 10 points"
  - poster: "/media/parlee/clima.webp"
    alt: "Hourly chance of rain and a tip to do the outdoor chores first"
  - poster: "/media/parlee/premio.webp"
    alt: "Prize of the week, with quick ideas and the rules of the agreement"
links:
  - label: "Code on GitHub"
    href: "https://github.com/jenniffermartinsf/parlee-app"
architecture: |
  Screens (Compose)
   └─> ViewModel (StateFlow)
        ├─> Firestore
        │   (+ offline cache)
        ├─> Open-Meteo (weather)
        └─> Judge
             ├─> Gemini
             └─> local rules
---

## The problem

In a shared home, the fight is rarely about the dishes. It is about the feeling that someone always does more, and nobody has a way to show it.

## The solution

Parlee turns that feeling into numbers. Before asking for an account, it asks **four questions** about the home and shows today's split next to a fairer one. From then on, each chore is worth points based on effort, and everyone sees the same score on their own phone. When the week gets unbalanced, an **AI judge** proposes a new split, shows the reason for each change and only updates the schedule if the person accepts. At the end of the week, the home plays for an agreed prize; if the score is balanced, everyone wins together.

## Technical decisions

- **Value before sign-up:** the home plan is calculated on the phone, with local rules, no internet and no AI. The answers stay in a draft on the device, so closing the app halfway loses nothing. The account comes last, and the home is created ready to use in a single write.
- **A shared home without a custom backend:** Firestore is the single source of truth, and changes reach the other phones almost in real time. Joining a home only takes an invite code, checked by the security rules.
- **No lost points:** completing a chore uses an atomic increment, so two people can do it at the same time, even offline. Closing the week is a transaction, so two phones never close the same week.
- **AI that never leaves the home without an answer:** Gemini replies with structured output, and the app discards chores or people that don't exist. If the AI fails, local rules take over, and the screen says where the suggestion came from.
- **AI usage under control:** each home gets 10 AI suggestions per week. The count is a transaction made before the call, so two phones can't go over the limit together. After that, the local rules answer.
- **Security:** Gemini is called through Firebase AI Logic with App Check, with no key in the app. The Firestore rules have 44 tests on the emulator.
- **The weather counts:** with the hourly forecast from Open-Meteo, the app says when it is worth hanging the laundry before the rain.
- **Its own design system:** light and dark themes, TalkBack descriptions and touch targets of at least 48 dp.

## Status

Completed. The full flow has been tested on a device, with two accounts in the same home. It is a portfolio project with public code, and publishing it on Google Play is a later step.
