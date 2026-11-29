# DayWise

**Your everyday tools. Your daily knowledge. One platform.**

DayWise is a mobile-first, local-first everyday utility platform: calculators, converters, date tools, a word counter, a focus timer, tasks, notes and a daily planner. No account is required and personal data stays in the browser.

## Stack

- Next.js 15 App Router, React 19 and TypeScript
- Tailwind CSS 4 with the DayWise design tokens (teal / light / dark)
- Dexie + IndexedDB for local persistence (tasks, notes, plans, favourites, recents)
- Lucide icons, Vitest for unit tests

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (all tool pages are statically generated) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (Next core-web-vitals + TypeScript) |
| `npm test` | Vitest unit tests for all calculation/conversion/date/text/timer logic |

## Implemented today

**MVP tools (all statically generated at `/tools/<slug>`, with per-tool metadata and "how it works" sections):**

- Calculator — two operands, four operations, division-by-zero and overflow handling
- Percentage calculator — documented formula `value × percentage ÷ 100`
- Age calculator — completed years/months/days, calendar-aware, future dates rejected
- Date difference — absolute calendar days, exclusive of the start day, leap-year safe
- Unit converter — km/mi, kg/lb, °C/°F with displayed factors; categories are extensible
- Word counter — live words/characters, reading-time estimate, copy and clear
- Focus timer — 25-minute session computed from wall-clock timestamps (background-tab safe)
- Task list — add, complete, delete with undo; persisted in IndexedDB

**Release 1.1 features:**

- Notes — create, edit (debounced autosave with visible saved state), search, delete
- Daily planner — per-date free-form plan with autosave, plus the shared task list
- Pinned favourites and a device-local recently used list on the dashboard

**Platform:**

- Light/dark/system theme with no flash on load; preference persists
- Mobile bottom navigation and desktop header navigation; skip-to-content link
- Settings with theme choice, JSON data export and clear-local-data controls
- Privacy notice and About pages, 404 page, `sitemap.xml` and `robots.txt` routes
- PWA manifest with SVG icons (maskable variant included)

## Verification status

- `npm test` — 45 unit tests covering calculator, percentage, age (including leap-day birthdays), date difference, unit conversion factors, word counting and timer math
- `npm run lint` and `npm run build` are expected to pass before merging any change
- Tool acceptance cases follow the test matrix in the product prototype document

## Project structure

```
src/
├── app/                    # Routes: home, tools/[slug], tools, planner, notes, settings, privacy, about
├── components/
│   ├── layout/             # Header, mobile bottom nav, footer, theme init script
│   ├── dashboard/          # ToolBrowser (search + pinned + recents)
│   ├── tools/              # One client component per tool + shared renderer
│   ├── notes/ planner/ settings/
│   └── ui/                 # ResultCard, storage notice
├── features/               # Pure logic + per-feature local services + unit tests
├── hooks/                  # useTheme (system/light/dark, persisted)
└── lib/                    # Dexie schema, tool registry, formatters, site URL
```

## Privacy

Everything user-generated stays on the device: IndexedDB for tasks/notes/plans/favourites/recents, local storage for the theme. Calculations and text counting run in the browser. No account, cloud sync, analytics or advertising is configured. See `/privacy` in the app for the full notice. Avoid storing highly sensitive information in local storage — it is not a backup.

## Before production

1. Set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) so metadata, sitemap and robots use the real domain.
2. Generate PNG/ICO app icons for full PWA install support on all browsers (SVG icons work in modern Chromium/Firefox; PNG is still needed for iOS touch icons and some stores).
3. Add a service worker (e.g. Serwist) for offline caching before claiming offline support.
4. Verify accessibility and Core Web Vitals on real devices.
5. Review hosting quotas and keep advertising disabled until consent, policy and approval checks are complete.

## Known limitations

- PWA icons are SVG-only for now; iOS install/touch-icon support needs PNGs (Release 1.2).
- No offline shell yet — tools require at least an initial page load (Release 1.2).
- Cloud sync, accounts and Android packaging are future releases per the roadmap; nothing is advertised in the UI before they exist.

This is an early-stage MVP, not yet a production-ready or revenue-generating release. Validate calculations, accessibility, browser compatibility, security, privacy notices and deployment configuration before public launch.
