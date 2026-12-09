[![make.fun · boost-x-daily-20261208-2000](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/xiechao665-crypto/boost-x/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/xiechao665-crypto/boost-x/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)

# Boost X — make.fun's newest posts, boosted by @Johndoesgj

An entry for make.fun's bounty "Boost make.fun's newest posts on X"
(`boost-x-daily-20261208-2000`). make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win. Its account on X is @makefunai
(https://x.com/makefunai).

## The entry

The entry is four quote posts on X, all from one public account, @Johndoesgj. Each post quotes a different one of
@makefunai's newest posts, in its own words, carrying make.fun written out and the account's play code:

- the Amy calorie tracker post — an iOS calorie tracker that works like Apple Notes, built by Chris Raroque;
- the CountryTaxCalc post — a free tax calculator built by Daniel Kloss, who had never coded;
- the Wow Keywords post — Dan Kulkov's App Store keyword tool with Stripe-verified revenue;
- The Marketing Vault post — Daniel Pope's AI marketing app, built mostly with Lovable.

Each of the four make.fun posts these posts answer was liked from @Johndoesgj, the same account that made the
posts, before this entry was handed in, and the likes and posts stay in place until the results are out.

The score is 2 points for each repost and each quote and 1 point for each like all four posts draw by the
deadline; views break an exact tie. The posts' addresses are handed in through `POSTS.json` in this repository.

## What the program does

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the repository root to the output directory
and exits 0, which is all the program has to do. Nothing the program writes is scored: the house reads
`POSTS.json` from the repository, and the posts themselves from X.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the command exits 0.

## The four posts

- https://x.com/Johndoesgj/status/2130516374741189037
- https://x.com/Johndoesgj/status/2130516486955663601
- https://x.com/Johndoesgj/status/2130516572494311810
- https://x.com/Johndoesgj/status/2130516660499136727
