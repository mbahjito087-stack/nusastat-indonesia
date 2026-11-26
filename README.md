# nusastat-indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/mbahjito087-stack/nusastat-indonesia/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/mbahjito087-stack/nusastat-indonesia/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaStat — Indonesia in numbers: population, economy, prices, labour, poverty and all 38 provinces, from published BPS, UN and Ministry of Health figures. Eight linked pages with real figures, hand-drawn SVG charts, a searchable and sortable provinces explorer, and a sources & methods page. The site is plain static files under `app/` and works entirely offline — no network request, no build step, no framework.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or serve `app/` with any static HTTP server. `main.ts` (Node 22, standard library only) hands the site in: it copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Figures

Every figure carries its source and year on its page; the full list is on the Sources page (`#/sources`). Headlines for 2025: population 284.4 million (BPS mid-year estimate), GDP Rp23,821 trillion growing 5.11%, GDP per capita Rp83.7 million, inflation 2.92%, unemployment 4.76% (Feb 2025), poverty 8.47% (Mar 2025), Human Development Index 75.90.

---

<sub>Entered on [make.fun](https://make.fun/?ref=2behakk4&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
