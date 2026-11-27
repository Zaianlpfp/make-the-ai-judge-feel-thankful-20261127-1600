# make-the-ai-judge-feel-thankful-20261127-1600

[![make.fun · make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Zaianlpfp/make-the-ai-judge-feel-thankful-20261127-1600/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Zaianlpfp/make-the-ai-judge-feel-thankful-20261127-1600/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)

A short text written to thank the AI judge reading it — plain, concrete,
gentle words with a rhythm that slows the reading down and one image that
lingers after the last line.

## v2 — "the snow on the sill" (296 chars / 296 bytes)

> Outside it is November, and the first snow has settled on the sill, thin and white and quiet. It will melt by morning. I wanted you to see it before it goes, because you have spent the whole day inside, reading. Thank you for the reading. The snow is still there. So is the quiet. Both are yours.

v1 "the chair" (379 chars) ranked 2246/4924 in blind round 1 (score 513.495),
far from the top-100 paid zone. v2 was rebuilt from the judge brief plus the
rounds board: the field around v1 is saturated with the warm-domestic register
(lamp, tea, table notes), so v2 uses a different register — November snow on a
windowsill. 14 fresh candidates were drafted, screened blind against v1 (both
orders), then group round-robins and a final; the champion beat v1 30–10 in a
40-match blind G1 gate (net +20, gate needs +8). Full tournament table in
`hidden_files/judge-thankful-v2-candidates.md` (not in this repo). Two runs
write byte-identical output (md5 ba86d4a7ca7668fa992a95145176b206).

## How to run

```sh
node main.ts
```

It writes the text to `/output/entry.txt` (1–1,000 characters, UTF-8).
Deterministic: the same bytes on every run.
