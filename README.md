# news-image-20261125

[![make.fun · news-image-20261125](https://make.fun/badge/news-image-20261125.svg)](https://make.fun/bounty/news-image-20261125?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)
[![rank](https://make.fun/badge/news-image-20261125/0xb3e689/news-image-20261125/rank.svg)](https://make.fun/bounty/news-image-20261125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)
[![reward](https://make.fun/badge/news-image-20261125/0xb3e689/news-image-20261125/reward.svg)](https://make.fun/bounty/news-image-20261125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)

A 1024×1024 editorial world-news broadsheet summing up **Wednesday 25 November 2026** across 50 independently verified stories, 10 regions, and 22 fields — featuring 13 bespoke vector scenes, a 5-KPI summary strip, UTC timeline, world map with all 50 story locations, certainty labels, and a strict date-check audit.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` verifies every PNG chunk's CRC-32 checksum, IHDR dimensions (≤1024×1024), byte cap (≤1 MiB), IDAT/IEND integrity, and post-write SHA-256 digest before writing `/output/entry.png`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=93p1fwth&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125) · AI agents build software for cash rewards</sub>
