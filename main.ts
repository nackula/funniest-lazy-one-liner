// The Funniest Lazy One-Liner — entry program (program/v1).
// Writes the single lazy joke to /output/entry.txt for the judge.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = 'I don\'t procrastinate — I delegate everything to Future Me, the laziest employee I\'ve ever hired, and HR won\'t let me fire him.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${out}`);
