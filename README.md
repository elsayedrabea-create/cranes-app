# EZDK Cranes – Rebars (pilot)

Bilingual (Arabic/English) phone app for the EZDK Rebars cranes operation team.
Installable PWA on Android and iPhone; store builds later with Capacitor.

- Pilot: 16 Rebars cranes (Billet Yard, Bar Mill 1, Bar Mill 2), **dummy data only**.
- Stack: React + Vite + vite-plugin-pwa, Supabase backend (step 2), GitHub Pages hosting.
- Each crane's QR code opens `…/cranes-app/#/crane/<code>`, e.g. `#/crane/BM1-OUT1`.

## Run locally

```
npm install
npm run dev
```

## Android APK

Every push to `main` builds a debug APK (GitHub Actions → release `latest-apk`).
Local build needs Node 24, JDK 21 and the Android SDK: `npm run build:app && cd android && ./gradlew assembleDebug`.

## Roadmap
1. App shell, crane register, install on phone ✅
2. Supabase: login, 8 roles, offline queue
3. QR breakdown logging
4. Approval flow + late-response alerts (critical 15 min / normal 2 h)
5. Excel export for Power BI
6. Capacitor: Android APK, then iPhone
