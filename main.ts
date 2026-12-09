// Best Excuse Wins — make.fun entry (Node 22, standard library only).
// The program writes one short line to /output/entry.txt: the funniest
// excuse for missing a deadline, in a single sentence.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse, assembled from its three beats so the joke lands in order:
// the blame shifts itself, the culprit is named, then the timing twists.
const BEATS = [
  'The deadline moved itself',
  'my calendar synced to my smart fridge',
  'which scheduled a software update for the exact hour the report was due',
];

function buildExcuse(beats: string[]): string {
  const [shift, culprit, timing] = beats;
  return `${shift}: ${culprit}, ${timing}.`;
}

function checkGate(text: string): void {
  // Competition gate: 1-140 characters, not only whitespace.
  if (text.length < 1 || text.length > 140 || text.trim().length === 0) {
    throw new Error(`Excuse must be 1-140 characters, got ${text.length}.`);
  }
}

const excuse = buildExcuse(BEATS);
checkGate(excuse);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, excuse, 'utf8');
console.log(`Wrote ${excuse.length}-character excuse to ${target}`);
console.log(`Gate: ${excuse.length} chars, single sentence, within the 1-140 limit.`);
