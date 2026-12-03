# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261203-0800](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![Rank](https://make.fun/badge/boost-x-daily-20261203-0800/smrfkeenam-hue/makefun-boost-x-daily-20261203-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![Reward](https://make.fun/badge/boost-x-daily-20261203-0800/smrfkeenam-hue/makefun-boost-x-daily-20261203-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

Competition: https://make.fun/bounty/boost-x-daily-20261203-0800

Entry for make.fun's daily boost bounty: up to four quote posts on X
answering @makefunai's newest posts, each in its own words with a play
code, each answered post liked from the same account. Places go by
engagement — 2 points per repost or quote, 1 per like — and the top 50
share $100.

## How it works

- `POSTS.json` names the entry posts' addresses on X (placeholder until
  the posts are made, then replaced with the real addresses).
- `main.ts` (Node 22, standard library only) copies `POSTS.json` to the
  output directory and exits 0. Nothing it writes is scored; the house
  reads `POSTS.json` from this repository and the posts from X.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
