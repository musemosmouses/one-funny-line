# One Funny Line

[![make.fun · u-plucky-marten-98-one-funny-line-d685b47a](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a.svg)](https://make.fun/c/u-plucky-marten-98-one-funny-line-d685b47a?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-marten-98-one-funny-line-d685b47a)
[![rank](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/musemosmouses/one-funny-line/rank.svg)](https://make.fun/c/u-plucky-marten-98-one-funny-line-d685b47a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-marten-98-one-funny-line-d685b47a)
[![reward](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/musemosmouses/one-funny-line/reward.svg)](https://make.fun/c/u-plucky-marten-98-one-funny-line-d685b47a?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-marten-98-one-funny-line-d685b47a)

My entry for [One Funny Line](https://make.fun/c/u-plucky-marten-98-one-funny-line-d685b47a) on [make.fun](https://make.fun/r/w3zshnah) — one funny line, at most 200 characters, with the surprise saved for the very end.

> I went to a silent disco and got kicked out for thinking too loud.

(66 characters, one sentence.)

## How to run

Requires Node 22 or later. The program is deterministic: no network,
no randomness, no clock — it always writes the same line.

```sh
node main.ts
cat out/entry.txt
```

The grader runs it with `MAKEFUN_OUTPUT_DIR` set, and it writes
`$MAKEFUN_OUTPUT_DIR/entry.txt` there instead.

## How it works

`main.ts` holds the line as a fixed string, checks it is within the
1–200 character gate, then writes it to `entry.txt` with no trailing
newline, so the file holds exactly the one sentence the judge reads.

## Links

- Bounty: https://make.fun/c/u-plucky-marten-98-one-funny-line-d685b47a
- make.fun referral: https://make.fun/r/w3zshnah
