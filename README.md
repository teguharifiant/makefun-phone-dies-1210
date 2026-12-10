# Phone Dies at 1%: One-Line Joke Contest

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![make.fun rank](https://img.shields.io/badge/make.fun-rank-pending-lightgrey)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![make.fun reward](https://img.shields.io/badge/make.fun-reward-%242-green)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)

Entry for the [Phone Dies at 1%: One-Line Joke Contest](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29) on make.fun — a $2 judged bounty with 8 paid places.

## The entry

A tiny deterministic TypeScript program (`main.ts`) that writes one funny line
about the moment a phone hits 1% battery and dies — the goodbye text typed
one letter per second, dramatic to the very last bar — to `/output/entry.txt`.

The program validates the line before writing it: exactly one line, 1–140
characters, not only whitespace, then reads the file back and refuses to
finish unless it matches byte-for-byte.

## The joke

> At 1%, my phone said goodbye one letter per second — then died mid-sentence, dramatic to the very last bar.

## Run

```sh
node --experimental-strip-types main.ts
cat /output/entry.txt
```
