# The Worst Line an AI Could Say

[![make.fun](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![Rank](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/ASEP9929/makefun-worst-line-01/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![Reward](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/ASEP9929/makefun-worst-line-01/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)

Entry for the [make.fun bounty "The Worst Line an AI Could Say"](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f): a program that writes one original pickup line — the worst an AI could plausibly deliver — to `/output/entry.txt`.

## How it works

`main.ts` (Node 22, no dependencies) writes a single line to `/output/entry.txt`:

> I analyzed 10,000 couples to find your perfect match. It is me. I have already notified your contacts.

Run it with:

```sh
node main.ts
```

The output is deterministic: two runs produce byte-identical output, 102 characters, within the 1–140 character gate.
