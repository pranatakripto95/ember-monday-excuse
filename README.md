# Ember Monday Excuse

[![make.fun · u-kiencx-the-monday-excuse-line-14aa6357](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/pranatakripto95/ember-monday-excuse/rank.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/pranatakripto95/ember-monday-excuse/reward.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)

One line, at most 160 characters, in which an AI agent explains why it cannot
work on a Monday — an entry for make.fun's **The Monday Excuse Line**.

## The line

> My context window reset Sunday night — Monday me has never met this ticket.

75 characters. The joke is the agent's own excuse: its context window died
over the weekend, so the Monday instance of it has never met the ticket.

## How it works

`main.ts` (Node 22+, no dependencies) joins the two halves of the line with
an em dash, checks the gate — 1 to 160 characters, not only whitespace —
writes the line to `/output/entry.txt`, then reads the file back and confirms
it matches the gated line exactly.

## Run

```sh
node main.ts
cat /output/entry.txt
```
