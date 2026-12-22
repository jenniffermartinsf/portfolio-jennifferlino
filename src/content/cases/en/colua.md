---
title: "Colua"
kind: android
order: 2
tagline: "A baby's routine shared by the whole care network, even offline."
status: in-development
context: "Solo project · Native Android, rules in Kotlin Multiplatform and a sibling iPhone app"
stack: ["Kotlin", "Jetpack Compose", "Kotlin Multiplatform", "Hilt", "Room", "WorkManager", "Coroutines + Flow", "Material 3", "Navigation Compose", "Firebase Auth", "SwiftUI", "Cloudflare Workers", "TypeScript", "Maestro", "ktlint", "detekt"]
stats:
  - value: "19"
    label: "Gradle modules"
  - value: "590"
    label: "Kotlin tests: 534 on the JVM and 56 on a device"
  - value: "2"
    label: "native apps sharing the same Kotlin rules"
  - value: "Offline"
    label: "first, syncs later"
media:
  - src: "/media/colua/demo.mp4"
    ratio: "540 / 1092"
    poster: "/media/colua/hoje.webp"
    alt: "Colua demo: opening, logging a diaper, the breastfeeding timer, history, shift handover and the care network"
  - poster: "/media/colua/amamentacao.webp"
    alt: "Breastfeeding: a timer per side, with the right side running"
  - poster: "/media/colua/historico.webp"
    alt: "History of the day: totals for feedings, sleep and diapers, and the timeline with who logged each record"
  - poster: "/media/colua/turno.webp"
    alt: "Shift handover: a summary of the last 24 hours for grandma Lu"
  - poster: "/media/colua/rede.webp"
    alt: "Network: Carol, Lu and Rafa linked by the thread, with the Invite button"
architecture: |
  Android (Compose)  iOS (SwiftUI)
  :feature:* (11)    ColuaFeatures
  :core:data (Room)  ColuaData
                     (GRDB)
         └──────┬──────┘
         :shared (KMP)
         rules and sync
                │ HTTPS
        Cloudflare Worker
         ├─> D1 (records)
         └─> R2 (photos)
---

## The problem

When several people care for a baby (parents, grandparents, a nanny), the routine gets lost in chat messages: who did the last feeding, how long the baby has been sleeping, when the last diaper change was. And whoever is holding the baby doesn't always have internet or a free hand.

## The solution

Colua logs feedings, sleep, diapers, medicine and care in a few taps, with time and author, and shows it all on one timeline. The visual direction, which I called **Fio da rede** ("the thread of the network"), turns that timeline into a link between the people who care.

- **Breastfeeding timer:** per side, with pause and switch, controlled from the notification without opening the app.
- **Shift handover:** a summary of the last 24 hours, ready to send to whoever takes over.
- **Report for the pediatrician:** a PDF generated on the device.
- **Invites:** another person joins the diary with a code or link, valid for 7 days. It already works on Android; the iPhone screens are still missing.

## Technical decisions

- **Rules in one place:** domain, data format and sync rules live in Kotlin Multiplatform and serve both Android and iPhone. The UI is native on each: Jetpack Compose and SwiftUI.
- **Offline-first:** every record goes into Room and the outgoing queue in the same transaction, so nothing is lost between the tap and the upload. WorkManager syncs in the background.
- **Conflicts settled by the caregiver:** if the same record changes on two devices, the app shows both versions and the person picks the right one.
- **Own server:** a Cloudflare Worker in TypeScript, with D1 and R2, validates the Firebase login on every request and keeps each family's data apart.
- **Modularization:** 19 Gradle modules with convention plugins. No feature depends on another.
- **Privacy:** nothing is sent without the health data authorization, which the server also checks. People can export everything as CSV and delete the account along with its data.
- **Quality:** CI runs tests, ktlint, detekt and Android Lint. The main flows have end-to-end Maestro tests on a real device.

## Status

In active development. Daily use and sync between Android and iPhone already work. Still to come: the subscription and the release on Google Play and the App Store. Colua is a commercial product, so the code is private.
