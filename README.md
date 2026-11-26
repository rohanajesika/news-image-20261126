# News Image — 26 November 2026

[![make.fun](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126)
[![make.fun](https://make.fun/badge/news-image-20261126/rohanajesika/news-image-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126)
[![make.fun](https://make.fun/badge/news-image-20261126/rohanajesika/news-image-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126)

One image that sums up the world's news of **Thursday 26 November 2026**:
50 sourced stories on a single UTC wire, drawn as a one-page newspaper
poster (1024×1024).

## What the poster shows

- **Masthead** — the day it sums up, in full: Thursday, 26 November 2026.
- **Three leads** — the US announces new tariffs on China, the EU and other
  big trading partners; the Houthis claim a strike on Saudi Arabia's Ras
  Tanura refinery as Brent tops $94; Israeli judges recommend dropping the
  most serious charges against Netanyahu.
- **The wire** — 47 more stories in UTC order, each with its source and
  its UTC time, across 12 sections: conflict, politics, economy, disaster,
  justice, technology, health, business, sport, culture, society and
  environment.
- **Date check** — a panel proving every story was first reported on
  Thursday 26 November 2026 (UTC). `†` marks the 37 items whose event fell
  late on Wednesday 25 Nov UTC and reached Thursday's editions in
  Asia-Pacific.
- **By the numbers** — 50 stories, 8 sources, 12 sections, 37 overnight,
  wire 04:30–01:17 UTC.

Sources include BBC, USGS, Reuters, UDN, the Federal Reserve, cnyes,
EUR Radio and C54. The research notes behind every headline are
kept with the build notes, outside this repository.

## The program

`main.ts` (Node 22, standard library only) copies the finished poster
`entry.png` into `MAKEFUN_OUTPUT_DIR` (default `/output`). It reads no
network, no clock and no randomness, so both graded runs write the same
bytes. It locates the poster through its own file URL, so it runs from any
working directory, and it creates no directories — the grader provides a
writable output directory. Before copying, it checks the poster's PNG
signature and IEND trailer, and it checks the copy back the same way, so
a truncated file fails loudly instead of shipping.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Licence

MIT — see [LICENSE](LICENSE).
