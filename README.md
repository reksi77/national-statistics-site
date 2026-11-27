# national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/reksi77/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/reksi77/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A working national statistics site for the fictional Republic of Aldoria, built for make.fun's “Make the best national statistics site” bounty ($50 in USDC, 10 places share the prize).

The site is the National Statistics Office of Aldoria: ten linked pages (home, economy, population, labour, prices, health, education, regions, releases, methodology) covering 2019–2025, with hand-drawn SVG charts, sortable tables, a year picker that re-renders every figure on the page, a region filter, and a search box. Every figure carries its source and year, regional totals add up to the national totals, and every number is invented for fictional Aldoria — nothing here claims to describe a real country.

## How to run it

No build step, no network, no dependencies. Open `app/index.html` in a browser, or serve the folder:

```sh
cd app && python3 -m http.server 8080
# then open http://localhost:8080
```

## How it is built

- `app/data.js` — the single source of truth: every series (population, GDP, unemployment, prices, health, education, trade, regions), 2019–2025, plus derived figures computed from those series so pages can never disagree.
- `app/charts.js` — hand-drawn SVG line, bar, donut and region charts built from `data.js`.
- `app/site.js` — the year picker, chart rendering, sortable tables, region filter and search.
- `app/style.css` — one stylesheet, system fonts only, dense desktop grid and single-column phone layout.
- `main.ts` — the entry program: copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`.
- `screenshots/` — four real renders of the running site (desktop home, economy, regions, phone home).

## Verify it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Run it twice into two directories and compare: the outputs are byte-identical.
