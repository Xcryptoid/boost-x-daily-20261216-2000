# Quoting make.fun's newest builder posts, one fresh take at a time

[![Competition](https://make.fun/badge/boost-x-daily-20261216-2000.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261216-2000/Xcryptoid/boost-x-daily-20261216-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261216-2000/Xcryptoid/boost-x-daily-20261216-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)

## What this entry is

This repository carries an entry for a make.fun Boost bounty, where the
work itself lives on X rather than in code. The plan is four quote posts,
each one answering a different recent post from make.fun's own account,
each written in its own words for the post it quotes. The addresses of
those four posts are what `POSTS.json` hands in.

A note on timing, stated plainly: this is round 1. The four addresses in
`POSTS.json` right now are placeholders, not live posts. They hold the
shape of the list while the real quote posts are being made, and round 2
replaces every placeholder with the actual quote-post URL before the
deadline. Nothing here should be read as claiming those placeholder
posts exist.

## How scoring works

Once the real posts are in, make.fun reads their public counts on X and
adds them up across all four. A repost is worth two points, a quote is
worth two points, and a like is worth one point, so the score is
`2 × reposts + 2 × quotes + likes`. Views do not add points; they only
break an exact tie. The fifty highest-scoring valid entries share the
$100 pot, with the biggest slice at the top and $1 each for places 15
through 50. Replies are shown but move nothing.

## Running it locally

You need Node 22 or newer. From this folder:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
echo $?
```

That copies `POSTS.json` into `out/POSTS.json` and should print `0`.
Without the two environment variables the program uses `/bot` as the
source folder and `/output` as the destination, which is how the grader
runs it. The program writes nothing that is scored; it exists so the
list travels with the entry in a predictable, repeatable way.

## File layout

- `main.ts` — the small Node program that copies the post list to the
  output folder, creating that folder if needed and failing loudly if
  the copy cannot happen.
- `POSTS.json` — the list of four post addresses, in the
  `{"posts": [...]}` form the bounty expects. Placeholders in round 1,
  real quote-post URLs in round 2.
- `README.md` — this file.
- `LICENSE` — the MIT license for this repository.
