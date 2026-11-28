# 0001: Use Expo with development builds for the mobile app

Date: 2026-11-29
Status: Accepted

## Context
The project started as a React + Vite web app. It moved to React Native because
the app must read M-Pesa messages on the phone, which a browser cannot do.
The project first moved to the bare React Native CLI because Expo Go cannot run
native SMS libraries. That limit belongs to Expo Go only, not to Expo itself.

## Decision
Use Expo with custom development builds. Do not rely on Expo Go.

## Why
- Development builds support any native library, including SMS readers.
- Expo removes most Android toolchain setup (Gradle, SDK, environment variables).
- Upgrades, builds (EAS Build) and over-the-air updates are easier to maintain.
- Runtime performance is the same as bare React Native.
- Expo is the approach the React Native team recommends for new projects.

## Consequences
- The SMS permissions are declared in `mobile/app.json`.
- Testing happens on a real Android device using a development build.
- A native SMS library without an Expo config plugin needs a manual manifest change.
- The old bare React Native app was replaced inside the same repo, so existing
  links to the repository still work. History is kept in Git.