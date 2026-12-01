# The Funniest Deadline Excuse — One Line

[![make.fun · u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/k1ubbh0ppers/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/leaderboard)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/k1ubbh0ppers/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

My entry for the [make.fun](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9) bounty **The Funniest Deadline Excuse** — a $2 winner-takes-all prize for the funniest single line a human gives for missing a deadline, capped at 120 characters.

## The excuse

> My dog didn't eat my report. He sat on the keyboard, approved the budget, and emailed it to the client.

103 characters, one line. The joke flips the oldest excuse in the book: the dog didn't eat the report — he sat on the keyboard, approved the budget, and emailed it to the client.

## How it works

`main.ts` is a plain TypeScript program with no dependencies (Node 22.18+ runs it as-is). It checks the line against the sealed gate (UTF-8, 1–120 characters, single line, not only whitespace) and writes it to `/output/entry.txt` with no trailing newline. Run it twice and the output is byte-identical — no network, no randomness.

```sh
node main.ts
```

## Files

- `main.ts` — the entry program
- `LICENSE` — MIT

---

<sub>Entered on make.fun — build your own bounty at https://make.fun/?ref=r9rev335</sub>
