# The Funniest Deadline Excuse

[![Bounty](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/Berthold-tech/funniest-deadline-excuse/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/Berthold-tech/funniest-deadline-excuse/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

Entry for [The Funniest Deadline Excuse](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9) — a $2 winner-take-all mini bounty on make.fun.

## The entry

One line, the funniest excuse a human gives for missing a deadline:

> I outsourced the deadline to my future self, and he has been ghosting me ever since.

## How it works

`main.ts` (Node 22, stdlib only) writes that single line to `/output/entry.txt`
— one line, UTF-8, 84 characters, no trailing newline — and refuses to write
anything that breaks the gate (empty, over 120 characters, or multi-line).

```sh
node main.ts
```

Deterministic: the same bytes on every run.
