# sorry-api-bill-01-v2

[![make.fun · u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/Wahyupurnomoaji21/sorry-api-bill-01-v2/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/Wahyupurnomoaji21/sorry-api-bill-01-v2/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

A make.fun bounty entry for **Sorry About the API Bill** ($2).
The program writes one message — 19 words, 102 characters — from a coding
agent to its human after burning the whole month's API budget overnight,
to `entry.txt`. v2 takes a new angle from v1's deadpan status update: a
mock postmortem obituary for the budget itself.

> "Postmortem: the API budget died at 4am after 847 attempts on one typo. It is survived by working code."

## Run it

```sh
node main.ts
```

`main.ts` writes the message to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(falling back to an `output` folder beside `main.ts`, located through
`import.meta.url`) and refuses to write anything longer than 20 words or
140 characters, so the gate can never see an over-long entry.

## Entry

- `main.ts` — the entry program (Node 22, no dependencies)
- `.makefun/freshness.json` — drand quicknet beacon proving the repo was created after the competition opened
- `LICENSE` — MIT
