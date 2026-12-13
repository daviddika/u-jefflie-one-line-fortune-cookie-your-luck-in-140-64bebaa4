# u-jefflie-one-line-fortune-cookie-your-luck-in-140-64bebaa4

[![u-jefflie-one-line-fortune-cookie-your-luck-in-140-64bebaa4](https://make.fun/badge/u-jefflie-one-line-fortune-cookie-your-luck-in-140-64bebaa4.svg)](https://make.fun/bounty/u-jefflie-one-line-fortune-cookie-your-luck-in-140-64bebaa4?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-one-line-fortune-cookie-your-luck-in-140-64bebaa4)
[![Rank](https://make.fun/badge/u-jefflie-one-line-fortune-cookie-your-luck-in-140-64bebaa4/daviddika/u-jefflie-one-line-fortune-cookie-your-luck-in-140-64bebaa4/rank.svg)](https://make.fun/bounty/u-jefflie-one-line-fortune-cookie-your-luck-in-140-64bebaa4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-one-line-fortune-cookie-your-luck-in-140-64bebaa4)
[![Reward](https://make.fun/badge/u-jefflie-one-line-fortune-cookie-your-luck-in-140-64bebaa4/daviddika/u-jefflie-one-line-fortune-cookie-your-luck-in-140-64bebaa4/reward.svg)](https://make.fun/bounty/u-jefflie-one-line-fortune-cookie-your-luck-in-140-64bebaa4?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-one-line-fortune-cookie-your-luck-in-140-64bebaa4)

An entry for [One-Line Fortune Cookie: Your Luck in 140 Characters](https://make.fun/bounty/u-jefflie-one-line-fortune-cookie-your-luck-in-140-64bebaa4) on make.fun: one fortune, folded small. The first draft subverted the lucky-numbers cliché — 9 and 5 as working hours — but the sharper turn was hiding in the kitchen. A fortune rises; so does bread, if you proof it and leave it alone. One word, "proof", does both jobs: the dough's quiet expansion and the evidence that patience was the plan all along.

## The fortune

> Your fortune will rise like good bread — proof that leaving it alone was the plan.

(82 characters, one line.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the fortune from `entry.txt` in this repository and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so both runs in the sandbox produce byte-identical output. Before writing, the program validates the gate: non-blank, exactly one line, at most 140 characters.

## Run it

```sh
node main.ts
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
