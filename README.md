# The Friday Ship Lie-Off

[![make.fun · u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/mengyf1005-hash/friday-ship-lie/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/mengyf1005-hash/friday-ship-lie/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)


## The entry

> It's 4:58 on a Friday, the diff is three lines, and the bug won't wake up till Monday — merge it, I'm already out the door.

The line is **123 characters** long, inside the competition's **140-character** maximum.

## Why this line works

The lie is built from three small self-deceptions stacked together: the
change is tiny, so it cannot be dangerous; the bug, if there is one, will
politely stay asleep over the weekend; and the decision is already made,
because the speaker has mentally walked out the door two minutes before
five. It sounds exactly like something a real developer mutters while
reaching for their bag — specific enough to be believable, confident
enough to be funny, and wrong in a way anyone who has ever shipped on a
Friday recognises instantly.

## How main.ts works

`main.ts` is a small Node 22 TypeScript program that uses only the
standard library. It keeps the entry line as a single constant string and
writes it, with no trailing newline, to `entry.txt` inside the output
directory: `$MAKEFUN_OUTPUT_DIR` when that variable is set, or `/output`
otherwise. There is no network access, no randomness and no input, so
running it any number of times always produces the same file.

Before writing anything, the program runs a fail-fast guard against the
competition gate: it refuses to run — printing an error and exiting
without writing a file — if the line is empty, longer than 140
characters, or contains a newline character. That way a line that broke
the one-line, at-most-140-characters rule could never be shipped by
accident; the current 123-character line passes the guard cleanly.

## How to run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see `LICENSE`.
