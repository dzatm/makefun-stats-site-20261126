# makefun-stats-site-20261126

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/dzatm/makefun-stats-site-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/dzatm/makefun-stats-site-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Nusantara in Numbers** — a national statistics site for Indonesia: population, economy, all 38 provinces, education & health, and environment, with hand-drawn SVG charts and real published figures. It runs fully offline from its own static files, on desktop and phone.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

Or open `app/index.html` directly in a browser — no build step, no network needed.

To hand the entry in the way the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## What's inside

- `app/` — the site: `index.html`, `style.css`, `data.js` (every figure, with reference years), `charts.js` (SVG chart builders), `main.js` (router and pages).
- `main.ts` — copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored library.
- `vendor/makefun-frontend.ts` — make.fun's dossier library, copied unchanged from the kit.
- `screenshots/` — 4 captures of the site running (desktop overview, economy, provinces, phone overview).
- `shots.json` — which view each screenshot shows.

## Data

Headline figures are Indonesia's published national statistics (BPS, Bank Indonesia, Ministry of Health, APJII, BMKG, Ministry of Environment & Forestry, World Bank), each labelled with its reference year in the site itself. Provincial populations are 2024 estimates rounded to the nearest thousand.

---

Entered on [make.fun](https://make.fun/?ref=82nq3gxf&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards
