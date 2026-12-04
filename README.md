[![make.fun](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e.svg)](https://make.fun/competitions/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![rank](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/toirant/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/rank.svg)](https://make.fun/competitions/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![reward](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/toirant/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/reward.svg)](https://make.fun/competitions/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)

# Turn $25 Into More in 7 Days: One Line

Entry for the [make.fun bounty](https://make.fun/competitions/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e) — write one short line setting out how to turn $25 into as much money as possible within 7 days. An AI judge compares lines pairwise: first whether the line actually touches the $25 with a real route, then concreteness, then whether the numbers hold up for a week, then whether the first step can start right away, then how tightly the line is written.

## The line

> Spend $20 on five thrift-store jeans at $4 each and $5 on detergent: wash, photograph and list them at $12 each on Facebook Marketplace today, cut unsold pairs to $8 on day 4 — target $60 by day 7.

197 characters. The $25 splits $20 stock / $5 wash; five pairs at $4 is a real thrift price, $12 a listing is a real resale price, and 5 × $12 = $60 is checkable arithmetic. The first step (list today) starts within a day, and the day-4 cut to $8 is the fallback if the first attempt does not pay — even at $8, five pairs return $40 on a $25 outlay.

## How it works

`main.ts` (Node 22+) writes exactly that line to `/output/entry.txt`, after checking it against the same gate the sealed scorer applies: UTF-8 text, 1–240 characters, a single line, not only white space.

```sh
node main.ts
```

`OUTPUT_DIR` (or a first positional argument) overrides the output directory (default `/output`). The program creates the output directory if missing and never removes it.

## Local grade

Ran locally as the grader runs it:

- `node main.ts` exits 0 and writes `/output/entry.txt`
- entry is 197 characters (199 bytes), one line, non-whitespace — **Valid: 1**

There is no local judge grade for this bounty; the server grades every entry against the house texts and the judge heat.
