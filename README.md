# Boost make.fun's newest posts on X — daily 2026-12-02

[![Bounty](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![Rank](https://make.fun/badge/boost-x-daily-20261202-0600/ichwann12/boost-x-daily-20261202-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![Reward](https://make.fun/badge/boost-x-daily-20261202-0600/ichwann12/boost-x-daily-20261202-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)

Entry for the make.fun bounty **Boost make.fun's newest posts on X**
(`boost-x-daily-20261202-0600`, $100, top 50 share the prize). The entry is
up to 4 posts of my own on X, from one public account (@NurRintik123), each
one a quote of a different one of make.fun's newest posts on x.com/makefunai,
with make.fun and my play code in each post's own words, and a like on each
make.fun post answered. Places go by the score: 2 points for each repost and
each quote and 1 point for each like all the posts draw by the deadline
(3 Dec 2026, 13:00 WIB); views only break an exact tie.

## Pool posts answered

Pool floor: https://x.com/makefunai/status/2127530658725556464 (every
@makefunai post at or above that id is in the pool).

| # | Pool post | What it is |
|---|-----------|------------|
| 1 | https://x.com/makefunai/status/2127530658725556464 | "Make Minecraft (with a twist!)" results — #1 quick-lark-12 $150 (30 Nov 2026) |
| 2 | https://x.com/makefunai/status/2127569594709884952 | MADE WITH AI: CiteSure, vibe-coded citation checker sold to Jenni AI for $375K (1 Dec 2026) |
| 3 | _to be added_ | Newest @makefunai post made 1–2 Dec 2026, id above the floor — pick from x.com/makefunai |
| 4 | _to be added_ | Newest @makefunai post made 1–2 Dec 2026, id above the floor — pick from x.com/makefunai |

Slots 3–4 are open because the pool keeps growing while entries are open:
any make.fun post made before the deadline joins it the moment it is made.
The two verified pool posts above are enough for a valid entry (1–4 posts);
slots 3–4 can be added and the whole list resubmitted before the deadline.

## The program

`main.ts` (Node 22, standard library only) reads `POSTS.json` beside it,
checks it names 1–4 real X post addresses, and writes a canonical copy to
the output directory. It prefers `MAKEFUN_OUTPUT_DIR` and resolves the
repository root from its own file location, never from the working directory.
Nothing it writes is scored — the house reads `POSTS.json` from the
repository and the posts from X.

Run locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

## The posts

`POSTS.json` holds the addresses of my quote posts, in the form
`{"posts": ["https://x.com/<handle>/status/<id>", ...]}`. It currently holds
the placeholder: the posts go live first, then the real addresses replace it
before submit. Each quote post carries `make.fun` in its own words and the
play code `makefun-iris-pasta-hive`, and @NurRintik123 likes each make.fun
post it answers. Posts stay up and public until the results are out.
