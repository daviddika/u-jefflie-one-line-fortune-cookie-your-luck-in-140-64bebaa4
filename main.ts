// daviddika/u-jefflie-one-line-fortune-cookie-your-luck-in-140-64bebaa4
//
// A fortune cookie is a small room with one sentence in it. This
// program is only the hand that cracks it open: the fortune itself
// lives in entry.txt beside this file, and I carry it, unchanged,
// to wherever the grader is listening — /output, or the directory
// named by $MAKEFUN_OUTPUT_DIR when that variable is set.
//
// Before handing it over I check the house rules for this bounty:
// the text must be non-blank, a single line, and between 1 and 140
// characters. Node.js 22 standard library only, no network, no
// clock, nothing random, so both runs in the sandbox deliver the
// same fortune, byte for byte — proof, in both senses, that
// leaving a good thing alone can be the whole plan.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 140;
const here = dirname(fileURLToPath(import.meta.url));
const fortune = readFileSync(join(here, "entry.txt"), "utf8").trim();

function refuse(reason: string): never {
  console.error(`the cookie refuses to crack: ${reason}`);
  process.exit(1);
}

if (!fortune) refuse("the fortune never made it into the cookie");
if (fortune.includes("\n") || fortune.includes("\r")) {
  refuse("a one-line fortune arrived wearing several lines");
}
if ([...fortune].length > LIMIT) {
  refuse(`${[...fortune].length} characters, over the ${LIMIT} limit`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), fortune, "utf8");
console.log(
  `cracked open ${[...fortune].length} characters of fortune at ${destination}`,
);
