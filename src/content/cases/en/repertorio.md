---
title: "Repertório"
kind: work
order: 1
tagline: "A study app for Brazil's national exam (ENEM), live on Google Play and the App Store."
status: production
context: "Mobile Developer since Feb 2025 · React Native and TypeScript · Android and iOS"
stack: ["React Native", "TypeScript", "Jest", "React Native Testing Library", "FlashList", "RevenueCat", "Sentry", "GitHub Actions"]
stats:
  - value: "25k+"
    label: "students a day"
  - value: "1.8 → 4.7"
    label: "store rating"
  - value: "2,500+ → 180"
    label: "Sentry bugs in 6 months"
  - value: "0% → 100%"
    label: "test coverage in 28 days"
links:
  - label: "Google Play"
    href: "https://play.google.com/store/apps/details?id=com.felipegoulart.repertorioapp"
  - label: "App Store"
    href: "https://apps.apple.com/br/app/repert%C3%B3rio-enem-e-vestibular/id6736602846"
---

## The problem

When I joined, the app was rated 1.8 in the stores and had more than 2,500 open bugs in Sentry. The worst was a memory crash in the video lessons, concentrated on Android, which is the phone most students use. There were no automated tests and no CI.

## My role

I was hired as a full stack developer and asked to take over the app. Today I make the technical decisions for mobile, and I authored 160 of the 271 approved pull requests (59%).

## What I did

- **Stability:** I fixed the video lesson memory crash and the player lifecycle. In six months, Sentry bugs dropped from 2,500+ to 180 and the store rating went from 1.8 to 4.7.
- **Tests:** I took coverage from 0% to 100% in 28 days. I wrote 93% of the tests (Jest and React Native Testing Library) and set up the project's first CI on GitHub Actions. Today there are 3,760 tests in 339 suites.
- **Performance on low-end Android:** I moved the question list to FlashList, removed re-renders and replaced a 16 MB bitmap with images of at most 42 KB. Loading got about 80% faster.
- **Payments:** people who bought the PRO plan waited up to 37 seconds to get access. I made the purchase flow (RevenueCat) resilient, with instant unlock, automatic retries and access kept offline.
- **Privacy and noise:** I moved 41 calls spread across 17 files into one reporting module. That cut about 600 noise events every 14 days in Sentry and removed 4 kinds of personal data from events (LGPD, Brazil's data protection law).
- **AI Tutor:** I resized and compressed images before upload and sent them as multipart instead of Base64. Latency dropped about 90%.
- **Codebase:** I migrated from JavaScript to TypeScript and shipped dark mode, tablet support and 10+ screens from Figma.

## What I take from it

Measure before changing anything. Every number above started with a question to Sentry or the profiler, not a guess. It's the same habit I bring to native Android.

*The app's code belongs to the company, so this case study shows only public information and results.*
