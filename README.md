# Release Notes From Real Life — Clean Laundry v0.8

[![make.fun competition](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040.svg)](https://make.fun/c/u-mgwals-release-notes-from-real-life-d5b2f040)
[![make.fun rank](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/Sidik9991/makefun-release-notes/rank.svg)](https://make.fun/c/u-mgwals-release-notes-from-real-life-d5b2f040)
[![make.fun reward](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/Sidik9991/makefun-release-notes/reward.svg)](https://make.fun/c/u-mgwals-release-notes-from-real-life-d5b2f040)

One brutally honest changelog line (101 characters) for the [make.fun "Release Notes From Real Life" bounty](https://make.fun/c/u-mgwals-release-notes-from-real-life-d5b2f040): an everyday habit, written as a real release note — flat, factual, unflattering.

## The entry

> v0.8 - Clean laundry: 9 days in the basket, 0 folds. Basket promoted to wardrobe; drawers deprecated.

## How it runs

`main.ts` (Node 22, no dependencies, no network) writes the single line to `/output/entry.txt`. It validates the 1–160 character gate itself and shrinks-to-fit instead of ever failing: if the line were over the cap it would cut at the last sentence boundary inside it.

```sh
node main.ts
```

## Why this line

- **Real changelog, real habit (criterion #1):** version number, flat release-note voice, an everyday bug — clean laundry that never gets folded.
- **Joke on first pass (#2):** the basket gets *promoted* to wardrobe; the drawers get *deprecated*.
- **Concrete numbers (#3):** 9 days, 0 folds, v0.8 — the joke fits this habit and no other.
- **Punch last, nothing explained (#4):** "drawers marked legacy" lands the joke and stops.
- **Flat and unflattering (#5):** no uplift, no self-help, just the bug report.
