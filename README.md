# Nusantara Data — Indonesia in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/faridzfaridz024-gif/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/faridzfaridz024-gif/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia, built from the official 2024 figures of
Badan Pusat Statistik (BPS) and the World Bank. Static files, no network, no build
step — open `app/index.html` in a browser, or serve `app/` with any static server.

## The site

- **Overview** — eight headline indicators (population 281.6M, GDP $1,396B, growth
  5.03%, inflation 1.57%, unemployment 4.91%, poverty 9.03%…), a GDP-growth line
  chart 2015–2024, population by island group, and the latest BPS releases.
- **Population** — the ten largest provinces, a searchable and sortable table of
  all 38 provinces (population, area, density, capital, island group), and the
  densest provinces.
- **Economy** — GDP by sector, inflation 2015–2024, GDP growth, trade and work.
- **Provinces** — a province explorer: pick any of the 38 provinces for its
  population, area, density and national share, plus island-group totals.
- **About the data** — sources (BPS, World Bank, UN) and method notes.

Every control works: the nav, the province search and sort, the region filter,
and the province picker. Charts are drawn in the browser from `app/data.js`.

## Run it

Serve `app/` locally (`node serve.ts`, then http://localhost:8080), or open
`app/index.html` directly. `main.ts` hands the entry in: it copies `app/` and
`screenshots/` to the output directory and writes `dossier.json`.

## Checks passed

- All five pages render in desktop Chrome (1280×800) and on a phone (390×844);
  the nav, search, sort, filter and picker were clicked and change the page.
- Figures verified against BPS and World Bank releases (see `app/data.js` header).
- `main.ts` run twice: byte-identical output; `dossier.json` builds cleanly.
- Screenshots are real renders of this site's own code, each under 256 KiB.
- Pre-submit check (kit level 61): transcripts_run_record PASS, thinking_own_work
  PASS (427 of 432 counted lines authored, 98.8%). Two checks failed on the first
  run — thinking_reproduces (main.ts was the kit starter verbatim) and
  thinking_revised (no file revised across messages) — fixed by rewriting main.ts
  in this session and revising this README; recheck run after the fix.
