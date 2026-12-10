---
title: "Nori Weather"
kind: android
order: 2
tagline: "A weather forecast that turns into a decision: what to wear, whether to bring an umbrella, the best time to go out."
status: in-development
context: "Escola Nova Era Tech Hackathon 2026 · team The Bug Busters · Kotlin and Jetpack Compose"
stack: ["Kotlin", "Jetpack Compose", "MVVM + UiState", "Koin", "Room", "DataStore", "Retrofit", "OkHttp", "Coroutines", "Gemini API", "JUnit", "MockK", "MockWebServer"]
stats:
  - value: "15 of 19"
    label: "merged PRs are mine"
  - value: "~78%"
    label: "of the Kotlin code"
  - value: "18 of 22"
    label: "test files are mine"
  - value: "1"
    label: "request for all favorites"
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

Nori is a team project, built by four people during the hackathon. I was the main contributor: author of 15 of the 19 merged PRs and about 78% of the Kotlin code, and I also reviewed the team's screen PRs.

- **An architecture the team could build in parallel:** I set up MVVM with `UiState`, Koin, Room and DataStore. With fake repositories from day one, each person built a screen without waiting for the API.
- **An AI chat that always answers:** I connected the chat to Gemini through its REST API, streaming the answer as it arrives, with no new SDK. Without a key, without internet or with the quota used up, rule-based answers take over. Gemini only receives the city, the time and the forecast numbers, never the coordinates, and the key goes in a header, never in the URL.
- **Measured temperature, not estimated:** during a storm in São Paulo the model forecast said 22 °C while the airports measured 25 °C. I switched to METAR reports from the nearest station (within 25 km, at most 90 minutes old, at most 300 m of altitude difference) on the Weather, Search and Favorites screens.
- **The right city on the Weather screen:** it used to always show São Paulo, hard-coded. Now it uses the chosen city, then the device location, then São Paulo. The choice is saved in DataStore, and "Current location" uses the system `LocationManager`, without Play Services.
- **Favorites in one request:** the forecast for every favorite city comes from a single API call, with Retrofit and OkHttp (timeout and retry) and a Room cache that keeps data on screen offline.
- **Taking code review seriously:** I reviewed the team's Search and Details screens and shipped the fixes with tests. After Search was merged, `master` didn't even compile: I fixed it, made the filters use each city's real condition and kept the filter in `SavedStateHandle`. I created 18 of the 22 test files (JUnit, MockK, MockWebServer); the project now has 135 tests.
- **Accessibility and translation:** I moved the strings into `strings.xml`, added screen reader actions and respected the reduce-motion setting.

## Status

In development. The main screens (Weather, Details, Search, Favorites and AI Chat) already work with real data. The app is not on Google Play yet.
