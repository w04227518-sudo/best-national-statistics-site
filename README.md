# Korea in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/w04227518-sudo/best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/w04227518-sudo/best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A working national statistics site for South Korea, built from static files:
eight headline indicators with sparklines, a population story (1960–2024),
fertility and ageing charts, GDP growth and trade, a regional atlas, and a
searchable, sortable data explorer with a real CSV download. Every figure
carries its source and year — Statistics Korea (Ministry of Data and
Statistics), Bank of Korea, MOTIE, Destatis, World Bank, OECD.

## Run it

Serve `app/` with any static server, or open `app/index.html` directly:

```sh
python3 -m http.server 8080 --directory app
# open http://localhost:8080/
```

## Build the submission

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` into the output directory and
writes `dossier.json` with the kit's `buildDossier`. Two runs write
byte-identical output.
