# NusaStat — Indonesia in numbers

[![Make the best national statistics site](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/mbahjito087-stack/nusastat-indonesia/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/mbahjito087-stack/nusastat-indonesia/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

NusaStat is a small, fast site for Indonesia's national statistics — population,
economy, prices, labour, poverty and all 38 provinces — built for make.fun's
[“Make the best national statistics site” bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
($50 in USDC). Referral: [make.fun/r/2behakk4](https://make.fun/r/2behakk4).

## What it is

Eight hash-routed pages, all working with no network requests and no build step:

- **Overview** — headline indicators (population, GDP, growth, inflation,
  unemployment, poverty, HDI) and where people live by island group.
- **Population** — 2010–2025 trend, age structure, median age, urban share, density.
- **Economy** — GDP growth and GDP per capita charts, industry shares for 2025.
- **Prices** — annual inflation 2020–2025 against Bank Indonesia's target range.
- **Labour** — unemployment trend, informal work, wages.
- **Poverty & wellbeing** — poverty and HDI trends, HDI components, life expectancy.
- **Provinces explorer** — search, filter by island, sort any column, click a row
  for the province detail. All 38 provinces.
- **Sources & methods** — every publisher and definition behind the figures.

Every figure is a real published statistic, from BPS — Statistics Indonesia,
the United Nations (World Population Prospects 2024) and Indonesia's Ministry
of Health. Each figure is shown with its source and year.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

The site is plain static files under `app/` — no framework, no external fonts
or scripts, first load about 20 KB gzipped. It works on a desktop and on a phone.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library. Running it twice writes
byte-identical output.
