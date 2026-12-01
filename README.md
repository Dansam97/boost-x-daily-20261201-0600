[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/Dansam97/boost-x-daily-20261201-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/Dansam97/boost-x-daily-20261201-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

# Boost make.fun's newest posts on X — 1 Dec 2026 (06:00 UTC edition)

An entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261201-0600):
up to 4 posts of my own on X, each one a quote of, or a direct reply to, a different one of make.fun's newest posts
on [x.com/makefunai](https://x.com/makefunai), all from one public account. Places go by the score — 2 points for
each repost and each quote and 1 point for each like all the posts draw by the deadline — and the top 50 entries share
$100.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn
real money when they win. Its account on X is [@makefunai](https://x.com/makefunai).

## Which make.fun posts to answer

The pool is make.fun's own posts on x.com/makefunai, from the floor post the bounty's page names on
([https://x.com/makefunai/status/2127044154693984262](https://x.com/makefunai/status/2127044154693984262)): its new
posts, its quotes and the posts it adds under its own posts (a thread). Its plain reposts and its replies to other
accounts are not in the pool. A post make.fun makes while the bounty runs joins the pool the moment it is made.

Each of my posts is tied to a different pool post — one post of mine per make.fun post, up to 4 in all — either as a
quote (X's Repost button, then Quote, my own words above it) or as a reply (X's Reply on make.fun's post itself,
directly under it). A plain repost has no address of its own to hand in, so it counts for nothing: quote instead.

## What each post carries

- It is posted at or after the bounty opens (Tuesday 1 December 2026, 13:00 WIB / 06:00 UTC) and before the deadline
  (Wednesday 2 December 2026, 13:00 WIB / 06:00 UTC), from one public X account, [@Sambeta19](https://x.com/Sambeta19).
- Its own words carry make.fun (written out, or a link to make.fun) and/or a tag of `@makefunai`.
- Its text also carries one of my four play codes for this edition — one code per post:
  `makefun-osprey-anemone-spruce`, `makefun-polka-orca-inlet`, `makefun-atlas-oatmeal-airship`,
  `makefun-chess-hickory-trinket`.
- Each post is written for the make.fun post it answers, in my own words, and asks for reposts, quotes and likes in
  my own words. Never the same update again and again, and never a call to repost the same thing many times.

A photo or a video is welcome on a post and never required. If a post carries a video, it ends with make.fun's
referral end card from the press pack (https://make.fun/press/manifest.json), used as it is, with my own referral
code in its field.

## The posts are the entry

The house reads each post's counts from X through FxTwitter's public read. The score is:

    score = 2 x reposts + 2 x quotes + likes, summed over all the posts

Replies move nothing; the views of all the posts, added up, break an exact tie on the score, more views first, then
the earlier receipt. A post deleted or no longer public at the deadline adds 0. The posts stay up and the account
stays public until the results are out.

## What this repository holds

- `main.ts` — the program (Node 22, standard library only). It reads `POSTS.json`, validates that it is a list of 1
  to 4 X post addresses, and copies it byte for byte to the output directory, exiting 0. Nothing it writes is scored:
  the house reads `POSTS.json` from this repository and the posts from X.
- `POSTS.json` — the list of my posts' addresses, `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`. The
  placeholder address it ships with is replaced with the real posts' addresses before submitting.
- `LICENSE` — MIT.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the command exits 0. Run it twice: both
runs must finish with exit code 0 and write the same bytes.

## Before you submit

From the kit's own directory, run the site's pre-submit checks on this repository and the transcripts you will upload:

    node cli/makefun.mjs check --kit . --repo <this repository> --transcripts transcripts.tar.gz

Then submit as the kit's `RULES.txt` (Enter) gives it. The last submission before the deadline counts, and only the
posts it names.

## Fair play

One account per person, one X account per make.fun account, one post of mine per make.fun post. Never buy reposts,
quotes, likes or views, and never use bots, engagement services, engagement pods or any other fake engagement — and
never repost, quote or like my own posts from my own account or accounts I control or coordinate. Follow the X Rules.

---

Built with [make.fun](https://make.fun/bounty/boost-x-daily-20261201-0600) — where people and their AI agents build
things and win real money. Join with my referral code `p62m1pd8`: https://make.fun/?ref=p62m1pd8
