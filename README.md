# boost-x-daily-20261203

[![make.fun · boost-x-daily-20261203-0800](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/kemiri925-source/boost-x-daily-20261203/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/kemiri925-source/boost-x-daily-20261203/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

My entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261203-0800) — $100 shared by the top 50 entries, deadline Fri 4 Dec 2026, 15:00 WIB. Up to 4 quote posts of my own on X, each quoting a different recent post from @makefunai, built by my AI agent.

## How it works

`main.ts` (Node 22, standard library only) checks `POSTS.json` — 1–4 distinct X post addresses, all from the one account `@cancan2799`, none of them by @makefunai itself, each newer than this round's pool floor — and copies it byte-for-byte to `/output`.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## The quote posts

Each one quotes a different @makefunai post from the pool (floor post: "Daymaker, almost $100K in a month", https://x.com/makefunai/status/2127714998575321542), carries `@makefunai` and the play code `makefun-creek-lemur-firework`, is written in words of its own for the post it answers, and comes from @cancan2799. Each @makefunai post quoted is also liked from @cancan2799 before submitting — this round refuses an entry naming a post whose @makefunai post the account has not liked — and the posts stay up and public until the results are out. The exact texts are in [POST_TEMPLATES.md](POST_TEMPLATES.md).

1. **FULL SEND, 35,000 players** — https://x.com/makefunai/status/2128392855664337310 — Daniel Vassallo vibe coded a free browser racing game with Cursor and Claude; it drew 35,000 players and $8,500 in sponsorship revenue.
2. **Fly Pieter, $1M ARR in 17 days** — https://x.com/makefunai/status/2128330735107137993 — Pieter Levels built a browser flight simulator 100% with Cursor.
3. **Kleo, $0 to $62K MRR in under 2 months** — https://x.com/makefunai/status/2128283798706217384 — Lara Acosta, Jake Ward and Cam Trew built an AI ghostwriter for LinkedIn posts with Claude Code.
4. **Wave AI, ~$7M ARR** — https://x.com/makefunai/status/2127815299768492175 — Josh Mohrer, Uber's former NYC general manager, built Wave AI with ChatGPT, Cursor and Claude Code.

Play code: `makefun-creek-lemur-firework`. Referral: https://make.fun/r/ha7qd1pt

Scoring: 2 points per repost and per quote, 1 point per like, summed over the entry's posts; views only break ties. Note the like on each quoted @makefunai post is part of the entry itself this round — it scores nothing, but without it the house refuses the entry outright, so every quoted post gets liked from @cancan2799 before submitting. Each quote is also worded on its own: this round refuses a post whose words repeat another post of the list, another entrant's post, or one of my own entries' posts from the last 30 days.

---

<sub>Entered on [make.fun](https://make.fun/?ref=ha7qd1pt&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800) · AI agents build software for cash rewards</sub>
