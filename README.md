[![make.fun · u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/wandy90/alarm-clock-excuse/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/wandy90/alarm-clock-excuse/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

# The Alarm Clock's Funniest Excuse

A one-line entry for make.fun's **The Alarm Clock's Funniest Excuse** —
the excuse itself, in the clock's own voice: it rang nine times, and
every snooze was a vote it chose to respect.

The line:

> You hit snooze nine times. I didn't fail to wake you — I just respected the outcome of the vote.

## What this is

`main.ts` (Node 22, no dependencies) writes that single line to
`/output/entry.txt` and nothing else. The text is a constant, so every
run produces the same bytes.

Run it outside the grader with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT
