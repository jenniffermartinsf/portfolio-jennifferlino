---
title: "Nori Weather"
kind: android
order: 5
tagline: "A weather forecast that turns into a decision: what to wear, whether to bring an umbrella, the best time to go out."
status: delivered
context: "Escola Nova Era Tech Hackathon 2026 · team The Bug Busters · Kotlin and Jetpack Compose"
stack: ["Kotlin", "Jetpack Compose", "MVVM + UiState", "Koin", "Room", "DataStore", "Retrofit", "OkHttp", "Coroutines", "Gemini API", "JUnit", "MockK", "MockWebServer"]
stats:
  - value: "23 of 37"
    label: "merged PRs are mine"
  - value: "~58%"
    label: "of the Kotlin code"
  - value: "28 of 42"
    label: "test files are mine"
  - value: "2.8 MB"
    label: "in the published APK (v1.1.0)"
media:
  - src: "/media/nori/demo.mp4"
    ratio: "540 / 1212"
    poster: "/media/nori/clima.webp"
    alt: "Nori demo: times of day, Details, Search, Favorites, a question in the chat and the switch to the dark theme"
  - poster: "/media/nori/detalhes.webp"
    alt: "Details screen: humidity, wind, pressure, visibility and air quality"
  - poster: "/media/nori/busca.webp"
    alt: "City search, with weather filters and the temperature of each capital"
  - poster: "/media/nori/favoritas.webp"
    alt: "Favorite cities in the dark theme, with the low and high of each one"
  - poster: "/media/nori/chat.webp"
    alt: "AI chat answering whether it is a good day to do the laundry"
links:
  - label: "GitHub repository"
    href: "https://github.com/Madu-SD-Oliveira/NoriWeatherApp"
  - label: "Download the APK (GitHub)"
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

## The problem

Weather apps give you numbers: 23°, 80% chance of rain, UV 7. Turning that into a decision is up to you, every day and in a hurry. Do I need a coat? Can I bike? When is the best time to run?

## The solution

Nori answers those questions from the real Open-Meteo forecast: daily tips (clothes, umbrella, activities), the **Dry window** with the best time to go out, and an AI chat that uses the forecast data. It works without AI and without login: if the AI fails, the rule-based tips take over.

## My role

Nori is a team project, built by four people during the hackathon. I was the main contributor: author of 23 of the 37 merged PRs and about 58% of the Kotlin code. Together with me, the team built the Search and Details screens, the Settings in three languages, the chat history, the accessibility contrast and the UI tests.

- **An architecture the team could build in parallel:** I set up MVVM with `UiState`, Koin, Room and DataStore. With fake repositories from day one, each person built their screen without waiting for the API.
- **An AI chat that always answers:** I connected the chat to Gemini through its REST API, streaming the answer as it arrives, with no new SDK. Without a key, without internet or with the quota used up, rule-based answers take over. Gemini never receives the coordinates, and the key goes in a header, never in the URL.
- **Measured temperature, not estimated:** during a storm in São Paulo the model forecast said 22 °C while the airports measured 25 °C. I switched to METAR reports from the nearest station (within 25 km, at most 90 minutes old) on the Weather, Search and Favorites screens.
- **The right city on the Weather screen:** it uses the chosen city, then the device location, then São Paulo. "Current location" uses the system `LocationManager`, without Play Services.
- **Favorites in one request:** the forecast for every favorite city comes from a single API call, with a Room cache that keeps data on screen offline.
- **Code review and tests:** I reviewed the team's Search and Details screens and shipped the fixes with tests. I created 28 of the 42 test files, including the network tests with MockWebServer (error 500, timeout and unexpected JSON). The project ended with 217 unit tests and 32 on a device.
- **From the last phase to the release:** I built the splash screen and the privacy policy, validated the R8 APK (2.8 MB, against a 15 MB goal), set up signing and published versions 1.0.0 and 1.1.0.

## Status

Delivered. Every phase planned for the hackathon is done, and version 1.1.0 came out on December 15, 2026. The APK is on GitHub, for Android 8 or newer; the app is not on Google Play.
