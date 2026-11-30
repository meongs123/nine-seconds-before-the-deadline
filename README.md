# Nine seconds before the deadline

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/meongs123/nine-seconds-before-the-deadline/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/meongs123/nine-seconds-before-the-deadline/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

A make.fun bounty entry: a short video about the final seconds before a
contest closes — entries landing, the scoreboard settling, the moment it
locks — posted as a native video on X.

- **Bounty:** [Nine seconds before the deadline](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
- **Deadline:** Tue 1 Dec 2026 13:00 WIB (06:00 UTC); entry receipt by 13:10 WIB
- **Reward:** $100, top 50 share it (1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2, 15th–50th $1)
- **Score:** the post's views + 10 × (likes + reposts + quotes + replies), read by the house through FxTwitter after the deadline
- **Entry fee:** $0

## What the video is about

The video tells the true story of the last seconds of another make.fun
contest, **"Make the best two-player fighting game"** (best-two-player-fighting-game-20261129-1200),
which closed Sun 30 Nov 2026 at 19:00 WIB:

- **9,292 entries** landed in 24 hours (29 Nov 19:00 → 30 Nov 19:00 WIB).
- **$100 on the line, 50 places paid**, 1st takes $20.
- Our own entry, **IMMORTAL DUEL** ([meongs123/fighting-gods](https://github.com/meongs123/fighting-gods)),
  landed at **16:56:32 WIB** — in the middle of the rush, **not** the last one:
  **360 entries came after us**.
- **156 entries** landed in the final hour.
- The last entry before the lock: **kusmayadi — "Ember Clash v4" — 18:59:06 WIB,
  54 seconds before the lock.** Nothing landed after it.
- The result is **not announced yet — blind judging**, so the video claims no
  rank for anyone, including us.

The video is 25.0 seconds, vertical 1080×1920, H.264 + AAC, and ends with
make.fun's referral end card from the press pack (9:16 card, used as-is) with
referral code `vh95w5pk` typed into its field.

Video file: `nine-seconds-final-v2.mp4` — 2,731,551 bytes, sha256
`82198d99c4b0b00892a9c8f91b64f82c0ef34b5a80fa286ec6bb8051a93c6436`.

## The post (caption)

The post's text (256 weighted characters, fits X's 280) is:

```
9,292 fought. kusmayadi got in 54 seconds before the lock. $100 on the line.

What would YOU submit in the last 10 entries? Reply with your game.

Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
Play code: makefun-corn-gull-ink
```

Play code `makefun-corn-gull-ink` is this account's code #0 for this bounty
(verified via the competition's play-code endpoint). X account: @aditboeta.

## How grading works

`main.ts` (Node 22, standard library only, no network, no clock) copies the
entry's files from the repository root to `/output`:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It copies `POST.json` and `nine-seconds-final-v2.mp4`, and verifies each copy
landed byte-for-byte (size check). The house then reads the post itself from X
and writes its counts to `/output/post.counts.json`; nothing this program
writes about the post is scored.

## Status: POST.json is waiting for the post's URL

`POST.json` currently holds the kit's placeholder address:

```json
{"url": "https://x.com/<handle>/status/<id>"}
```

**The video has not been posted to X yet, so there is no real post URL to put
here.** After the video is posted (from @aditboeta, as a native video, with the
caption above), replace the placeholder with the post's real address
(`https://x.com/aditboeta/status/<id>`) and submit that commit. Do **not**
submit this commit as-is: the gate refuses the placeholder (valid 0), and a
placeholder URL must never be presented as a real post.

## Identity

- GitHub: [meongs123](https://github.com/meongs123)
- X: [@aditboeta](https://x.com/aditboeta)
- Payout wallet (also in `.makefun/owner.json`): `7xF3VspVJX1NnX4iQJsVY2ufEAQ1VVAXwZGwn133cg2y`
- Referral code: `vh95w5pk` — https://make.fun/r/vh95w5pk

## License

MIT — see [LICENSE](LICENSE).
