---
title: "Bryqo"
kind: android
order: 3
tagline: "Learn to think like a programmer, one concept at a time."
status: in-development
context: "Solo project · Kotlin and Jetpack Compose · public code"
stack: ["Kotlin", "Jetpack Compose", "Hilt", "Room", "Coroutines + Flow", "Firebase Auth + Firestore", "Navigation Compose", "DataStore", "WorkManager", "Glance", "Retrofit", "OkHttp", "Credential Manager", "Superwall", "GitHub Actions", "ktlint"]
stats:
  - value: "17"
    label: "Gradle modules"
  - value: "324"
    label: "tests: 316 on the JVM and 8 on a device"
  - value: "85"
    label: "lessons in 3 tracks"
  - value: "40"
    label: "code challenges that run on the phone"
media:
  - src: "/media/bryqo/demo.mp4"
    ratio: "540 / 1100"
    poster: "/media/bryqo/vale.webp"
    alt: "Bryqo demo: the algorithms path, a binary search lesson solved in three steps, the reviews, the achievements and the Valley"
  - poster: "/media/bryqo/oficina.webp"
    alt: "Brix's Workshop: the function built with blocks, the case that failed and Brix's hint"
  - poster: "/media/bryqo/vale.webp"
    alt: "Valley: the diorama with Brix building the dam, the next lesson and the daily practice"
  - poster: "/media/bryqo/treino.webp"
    alt: "Daily practice: an interview-level question answered correctly"
  - poster: "/media/bryqo/licao.webp"
    alt: "Lesson: a question about the base case of factorial, answered correctly"
  - poster: "/media/bryqo/revisoes.webp"
    alt: "Reviews screen: three reviews due now, with the memory strength of each lesson"
links:
  - label: "Code on GitHub"
    href: "https://github.com/jenniffermartinsf/bryqo-android-app"
architecture: |
  :app
   ├── :feature:* (11 modules)
   │   ├─> :core:domain (pure Kotlin)
   │   └─> :core:designsystem
   ├── :core:data ─> :core:domain
   │   (Room, DataStore, Retrofit)
   ├── :core:testing (fakes)
   └── :widget (Glance)
---

## The problem

Many people start programming by memorizing the syntax of a framework and get stuck when they face a new problem. What is missing is the fundamentals: logic, algorithms, data structures, Big O.

## The solution

Bryqo teaches those fundamentals in short lessons, in Portuguese: a story, a concept, an exercise and a summary. The guide is **Brix**, a beaver who builds a valley as the learner moves forward. A finished lesson comes back at the right time through spaced repetition.

- **Three tracks:** Programming basics, Thinking like an engineer and AI fundamentals.
- **Brix's Workshop:** challenges where the learner builds a function with blocks, runs it and sees which case failed.
- **Daily practice:** quick questions about what was already studied, some at interview level, with a code challenge at the end.

The app also has day streaks, a daily goal, achievements, a reminder and a home screen widget.

## Technical decisions

- **Its own interpreter:** the challenges run on an interpreter written in pure Kotlin, with no internet and no external code. It accepts any correct solution, and a step limit turns an infinite loop into an error message.
- **Modularization:** 17 Gradle modules with convention plugins and a version catalog. No feature depends on another; `:app` connects the screens.
- **Pure Kotlin domain:** the rules (SM-2, streaks, hearts, XP, challenges) live in a module without Android. With an injected clock, the tests cover month changes, February 29 and midnight.
- **Content that opens offline:** lessons, questions and challenges come from GitHub with ETag, and a copy ships in the APK. An old, empty or invalid file never replaces the one that works.
- **Progress in the cloud:** the Firestore backup merges both sides without losing anything, and the progress of someone who signed out never goes to another account. The account can be deleted inside the app, with all its data.
- **Swappable subscription:** billing with Superwall sits behind a domain interface. In development, a simulated store goes through purchase, pending, declined and expired without charging anything.
- **Interoperability:** the review schedule uses a `RecyclerView` inside Compose, and the widget is built with Glance.
- **Quality:** on every push to `main`, a GitHub Actions CI runs ktlint, Android Lint, the unit tests and the build.

## Status

In the final phase. The screens, account, backup, reminder and widget are done, and subscription billing is already integrated. The accessibility audit, the Baseline Profile and the Google Play preparation are still to come. Bryqo started as an iOS app in SwiftUI that I built to study; the Android version was written from scratch.
