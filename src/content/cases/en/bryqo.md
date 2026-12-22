---
title: "Bryqo"
kind: android
order: 3
tagline: "Learn to think like a programmer, one concept at a time."
status: in-development
context: "Solo project · Kotlin and Jetpack Compose · public code"
stack: ["Kotlin", "Jetpack Compose", "Hilt", "Room", "Coroutines + Flow", "Firebase Auth + Firestore", "Navigation Compose", "DataStore", "WorkManager", "Glance", "Retrofit", "OkHttp", "Credential Manager", "GitHub Actions", "ktlint"]
stats:
  - value: "15"
    label: "Gradle modules"
  - value: "174"
    label: "tests: 168 on the JVM and 6 on a device"
  - value: "41"
    label: "lessons in 12 units"
  - value: "SM-2"
    label: "spaced repetition for every lesson"
media:
  - src: "/media/bryqo/demo.mp4"
    ratio: "540 / 1100"
    poster: "/media/bryqo/vale.webp"
    alt: "Bryqo demo: the algorithms path, a binary search lesson solved in three steps, the reviews, the achievements and the Valley"
  - poster: "/media/bryqo/aprender.webp"
    alt: "Learn screen: the lesson path of the recursion unit"
  - poster: "/media/bryqo/licao.webp"
    alt: "Lesson: a question about the base case of factorial, answered correctly"
  - poster: "/media/bryqo/revisoes.webp"
    alt: "Reviews screen: three reviews due now, with the memory strength of each lesson"
links:
  - label: "Code on GitHub"
    href: "https://github.com/jenniffermartinsf/bryqo-android-app"
architecture: |
  :app
   ├── :feature:* (9 screens)
   │    ├─> :core:domain (pure Kotlin)
   │    └─> :core:designsystem
   ├── :core:data ─> :core:domain
   │   (Room, DataStore, Retrofit)
   ├── :core:testing (fakes)
   └── :widget (Glance)
---

## The problem

Many people start programming by memorizing the syntax of a framework and get stuck when they face a new problem. What is missing is the fundamentals: logic, algorithms, data structures, Big O.

## The solution

Bryqo teaches those fundamentals in short lessons, in Portuguese: a story, a concept, an exercise and a summary. The guide is **Brix**, a beaver who builds a valley as the learner moves forward. A finished lesson comes back at the right time through spaced repetition. The app also has day streaks, a daily goal, achievements, a reminder and a home screen widget.

## Technical decisions

- **Modularization:** 15 Gradle modules with convention plugins and a version catalog. No feature depends on another; `:app` connects the screens.
- **Pure Kotlin domain:** the rules (SM-2, streaks, hearts, XP, binary search) live in a module without Android. With an injected clock, the tests cover month changes, February 29 and midnight.
- **Content that opens offline:** the catalog comes from GitHub with ETag, and a copy ships in the APK. An old, empty or invalid catalog never replaces the one that works.
- **Progress in the cloud:** the Firestore backup merges both sides without losing anything, and the progress of someone who signed out never goes to another account. The account can be deleted inside the app, with all its data.
- **Interoperability:** the review schedule uses a `RecyclerView` inside Compose, and the widget is built with Glance.
- **Quality:** on every push to `main`, a GitHub Actions CI runs ktlint, Android Lint, the unit tests and the build.

## Status

In the final phase. The screens, account, backup, reminder and widget are done. The accessibility audit, the Baseline Profile and the Google Play preparation are still to come. Bryqo started as an iOS app in SwiftUI that I built to study; the Android version was written from scratch.
