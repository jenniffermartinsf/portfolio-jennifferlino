---
title: "Nori Weather"
kind: android
order: 2
tagline: "A weather forecast that turns into a decision: what to wear, whether to bring an umbrella, the best time to go out."
status: in-development
context: "Escola Nova Era Tech Hackathon 2026 · team The Bug Busters · Kotlin and Jetpack Compose"
stack: ["Kotlin", "Jetpack Compose", "MVVM + UiState", "Koin", "Room", "DataStore", "Retrofit", "OkHttp", "Coroutines", "JUnit", "MockK", "MockWebServer"]
stats:
  - value: "9 of 11"
    label: "project PRs are mine"
  - value: "~80%"
    label: "of the Kotlin code"
  - value: "1"
    label: "request for all favorites"
  - value: "10"
    label: "code review issues fixed with tests"
media:
  - src: "/media/nori/clima-periodos-e-tema.mp4"
    poster: "/media/nori/clima-periodos-e-tema.webp"
    alt: "Nori's Weather screen switching between morning, afternoon and night, and between light and dark themes"
  - src: "/media/nori/busca-cidades.mp4"
    poster: "/media/nori/busca-cidades.webp"
    alt: "City search in Nori, showing results as the user types"
  - src: "/media/nori/chat-ia.mp4"
    poster: "/media/nori/chat-ia.webp"
    alt: "Nori's AI chat answering a question about the weather"
links:
  - label: "GitHub repository"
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

## The problem

Weather apps give you numbers: 23°, 80% chance of rain, UV 7. Turning that into a decision is up to you, every day and in a hurry. Do I need a coat? Can I bike? When is the best time to run?

## The solution

Nori answers those questions from the real Open-Meteo forecast: daily tips (clothes, umbrella, activities), the **Dry window** with the best time to go out, and an AI chat that uses the forecast data. It works without AI and without login: if the AI fails, the rule-based tips take over.

## My role

Nori is a team project, built by four people during the hackathon. I was the main contributor: author of 9 of the 11 PRs and about 80% of the Kotlin code.

- **An architecture the team could build in parallel:** I set up MVVM with `UiState`, Koin, Room and DataStore. With fake repositories from day one, each person built one of the 4 screens without waiting for the API.
- **Favorites in one request:** the forecast for every favorite city comes from a single API call, with Retrofit and OkHttp (timeout and retry) and a Room cache that keeps data on screen offline.
- **Taking code review seriously:** I fixed 10 issues raised in review, such as a lost coroutine cancellation, and covered each one with a test (JUnit, MockK, MockWebServer) across 10 of the 11 test files.
- **Accessibility and translation:** I moved about 30 strings into `strings.xml`, added screen reader actions and respected the reduce-motion setting.

## Status

In development. The main screens (Weather, Search, Favorites and AI Chat) already work with real data. The app is not on Google Play yet.
