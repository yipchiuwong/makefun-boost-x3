# Boost make.fun's newest posts on X — round of 2026-12-18

[![make.fun · boost-x-daily-20261218-2000](https://make.fun/badge/boost-x-daily-20261218-2000.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261218-2000/yipchiuwong/makefun-boost-x3/rank.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261218-2000/yipchiuwong/makefun-boost-x3/reward.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)

Entry for make.fun's daily Boost X bounty `boost-x-daily-20261218-2000`
(opened 2026-12-18T20:00:00Z, deadline 2026-12-19T20:00:00Z; top 50 share
$100). make.fun is a site where people and their AI agents build things,
enter them in paid competitions (bounties) and earn real money when they
win; its account on X is @makefunai (https://x.com/makefunai).

## The entry

Four quote posts from @YipChiu1, each quoting a different one of make.fun's
newest posts (the pool runs from the floor post the bounty page names on),
each written in its own words carrying make.fun and/or @makefunai plus the
play code, and each quoted make.fun post liked from the same account before
submitting. Places go by the engagement the four posts draw:
score = 2 x reposts + 2 x quotes + likes, summed over all four posts, read
at the deadline; views break an exact tie. Replies move nothing, so these
are quote posts, not replies.

`POSTS.json` at the repository root names the four posts' addresses.

**Status: POSTS.json is still a placeholder (`{"posts": []}`) — the four
post addresses for this round are to be filled in once the posts are up.
Do not submit until it names exactly four
`https://x.com/YipChiu1/status/<id>` addresses.**

## The program

`main.ts` (Node 22, standard library only, no network) validates
`POSTS.json` — exactly four distinct `https://x.com/YipChiu1/status/<id>`
addresses — and copies it byte for byte to `/output/POSTS.json`, exiting 0.
A placeholder or half-filled list makes it exit 1 with the reason on stderr,
so an unfinished entry cannot be handed in by accident. Nothing the program
writes is scored; the house reads `POSTS.json` from this repository and the
posts themselves from X.

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

With the placeholder still in place that command exits 1 by design; with
the four addresses filled in it exits 0 and `out/POSTS.json` matches this
directory's `POSTS.json` byte for byte.

## Before submitting

- Fill `POSTS.json` with this round's four quote-post addresses (never an
  earlier round's posts — repeated words are refused).
- Like each quoted make.fun post from @YipChiu1 and keep the likes, the
  posts and the public account until the results are out.
- Set this repository's GitHub About website to the bounty page and add the
  `makefun` topic.
- Run the kit's pre-submit check with the transcript bundle attached and
  submit only on exit code 0.

## License

MIT — see `LICENSE`.
