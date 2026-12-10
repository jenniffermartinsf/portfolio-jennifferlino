---
title: "Colua"
kind: android
order: 3
tagline: "A baby's routine shared by the whole care network, even offline."
status: in-development
context: "Solo project · Kotlin and Jetpack Compose · planned for Google Play"
stack: ["Kotlin", "Jetpack Compose", "Material 3", "Navigation Compose", "Hilt", "Room", "DataStore", "WorkManager", "Coroutines + Flow", "Firebase", "ktlint", "detekt"]
stats:
  - value: "9"
    label: "Gradle modules"
  - value: "26"
    label: "test suites on every PR"
  - value: "100%"
    label: "of the UI in Compose"
  - value: "Offline"
    label: "first, syncs later"
architecture: |
  :app
   ├── :feature:today
   ├── :core:designsystem
   ├── :core:data ──> :core:database (Room)
   │              └─> :core:sync
   ├── :core:model
   └── :core:common
---

## The problem

When several people care for a baby (parents, grandparents, a nanny), the routine gets lost in chat messages: who did the last feeding, how long the baby has been sleeping, when the last diaper change was. And whoever is holding the baby doesn't always have internet or a free hand.

## The solution

Colua logs feedings, sleep, diaper changes and other moments in a few taps and shows the routine to the whole care network. The app works offline: it saves on the device first and syncs when there is a connection. The visual direction, which I called **Fio da rede** ("the thread of the network"), turns the timeline into a link between the people who care.

## Technical decisions

- **Modularization:** 9 Gradle modules with convention plugins and a version catalog. No feature depends on another, and `:core:model` and `:core:common` don't depend on Android.
- **Offline-first:** the UI observes local data through `Flow`. Room (with migration tests), DataStore and WorkManager store data and schedule sync with Firebase.
- **UI:** 100% Jetpack Compose, with type-safe Navigation Compose, ViewModel, StateFlow and Hilt.
- **Quality:** every PR runs 26 test suites and a GitHub Actions CI with ktlint, detekt and R8. Decisions are recorded in ADRs.

## Status

In active development, planned for Google Play. Colua is a commercial product, so the code is private. Screens will be added here as soon as they are ready.
