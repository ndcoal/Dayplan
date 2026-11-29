# DayWise

**Your everyday tools. Your daily knowledge. One platform.**

DayWise is a mobile-first, local-first everyday utility platform. This repository contains the first MVP foundation.

## Stack

- Next.js 15 App Router, React 19 and TypeScript
- Tailwind CSS 4
- Dexie + IndexedDB for local task persistence
- Lucide icons

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Included MVP tools

- Two-number addition calculator
- Percentage-of-value calculator
- Age calculator
- Date difference calculator
- Length, mass and temperature converter
- Word and character counter with reading-time estimate
- 25-minute focus timer
- Local task list at `/tools/tasks`
- Light and dark theme
- Searchable tool directory and responsive dashboard

## Privacy

The task list uses IndexedDB in the current browser. Clearing browser/site data may erase those records. Calculations and text counting run locally. No account, cloud sync, analytics or advertising is configured in this MVP. Avoid storing highly sensitive information.

## Roadmap

1. Complete and QA core tools, accessibility and responsive states
2. Add notes, richer planner, favourites and recently used tools
3. Add installable/offline PWA caching
4. Add optional account and cloud sync
5. Package Android with Capacitor
6. Consider advertising after consent, policy review and provider approval

## Build checks

```bash
npm run lint
npm run build
```

This is an early-stage MVP foundation, not yet a production-ready or revenue-generating release. Validate calculations, accessibility, browser compatibility, security, privacy notices and deployment configuration before public launch. Hosting and advertising availability depend on provider quotas, approval and applicable policies.
