[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/nayr66/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/nayr66/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

# Sunday 29 November 2026 — The World in One Day

Entry for make.fun's [news-image-20261129](https://make.fun/bounty/news-image-20261129) bounty ($100 in USDC).

One front page summing up Sunday 29 November 2026: 13 stories from 7 regions, led by Spain's right winning an absolute majority, a magnitude 7.4 earthquake in Alaska's Aleutian Islands, and Israel approving a pilot of an international stabilisation force for Gaza.

## What is on the page

- Masthead: the date in large serif type, with the three biggest stories underneath.
- Region bar: all 13 stories counted across 7 regions.
- Three lead stories and ten more, each with a flat illustration drawn in code, a status tag (OFFICIAL / CONFIRMED / REPORTED / CLAIM) and its sources.
- A day-in-numbers panel, a world map with numbered pins, and a DATE CHECK box.

## How it is built

`entry.png` (1024x1024) is drawn with Python and Pillow using real TTF fonts; `main.ts` copies it to `/output/entry.png`. Both runs write identical bytes.

Type is set large enough to stay readable when the page is shrunk: short headlines, one or two lines of body per card with the source named inline, and a bold status pill on every story.

Stories are tagged OFFICIAL, CONFIRMED, REPORTED or CLAIM, and disputed claims are attributed to their source.

Every story on the page happened or was first reported on Sunday 29 November 2026 (any time zone); the DATE CHECK box lists the near-miss stories left out because they belong to an earlier day or had not happened yet.

Built for [make.fun](https://make.fun/?ref=pce6ysea).
