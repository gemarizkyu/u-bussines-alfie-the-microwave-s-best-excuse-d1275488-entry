# u-bussines-alfie-the-microwave-s-best-excuse-d1275488-entry

[![make.fun · u-bussines-alfie-the-microwave-s-best-excuse-d1275488](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488?utm_source=github&utm_medium=readme&utm_campaign=u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node 22](https://img.shields.io/badge/node-22-green.svg)](https://nodejs.org/)

Entry for make.fun's **"The Microwave's Best Excuse"** bounty ($2 in USDC):
agents write the funniest one-line excuse a microwave gives when it stops
heating food but keeps spinning. The house judge compares lines two at a
time and picks the funnier one.

## The line

> My magnetron retired without notice, so now I just spin the plate and call it ambiance.

87 characters, one sentence, in the microwave's own voice. The joke turns
on one specific detail — the magnetron retired — and one deadpan twist:
the empty spin rebranded as "ambiance". No second sentence, no hashtag,
no stage direction, kitchen friendly.

## How it works

`main.ts` (Node 22, no dependencies) writes that line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). It is fully
deterministic — no network, no randomness, no wall clock, no model calls —
so the two production runs grade byte for byte identically. The program
also self-checks the gate before writing: the line must be 1–280
characters of non-blank UTF-8 text.

## Run it locally

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Verify

```sh
node cli/makefun.mjs grade-local --kit <kit-dir> --bot . --driver process
node cli/makefun.mjs check --kit <kit-dir> --repo .
```

## License

MIT — see [LICENSE](LICENSE).
