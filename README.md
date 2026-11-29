# DayWise

**Your everyday tools. Your daily knowledge. One platform.**

DayWise is a fast, privacy-conscious everyday utility and personal-planning platform. The first release focuses on useful tools that work without an account: calculations, date and text utilities, tasks, notes, and a focus timer.

## Product direction

- Worldwide audience; mobile-first responsive web app and installable PWA.
- Local-first data storage. No registration is required for core use.
- Optional cloud sync and Android packaging are planned as later stages.
- Free development stack; hosting and advertising are subject to provider quotas and approval.
- Ads must be clearly labelled and must never interrupt or obscure a tool's result.

## MVP stack

- Next.js App Router, React, TypeScript
- Tailwind CSS v4
- Dexie + IndexedDB for local persistence
- Lucide icons
- Vitest for unit tests

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run lint
npm run test
npm run build
```

## Current MVP modules

- Standard calculator
- Percentage calculator
- Age calculator
- Date difference calculator
- Unit converter
- Word and character counter
- Tasks and notes saved in the browser
- Focus timer
- Light, dark, and system theme
- Responsive dashboard and tool directory

## Privacy

MVP tasks and notes are stored in the current browser using IndexedDB. Clearing browser data may remove local records. Do not store highly sensitive information in this early version. Cloud accounts, analytics, notifications, and advertising are not enabled by default.

## Roadmap

1. MVP foundation and local-first tools
2. PWA installation, offline caching, accessibility and QA
3. Optional account and cross-device sync
4. Capacitor Android packaging
5. Daily learning, habits, finance and information modules
6. Advertising integration after policy review and approval

## Project status

Early MVP implementation. Features and build status should be verified against the latest commit before production use.
