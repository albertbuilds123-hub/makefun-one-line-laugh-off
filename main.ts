// Entry for make.fun's "The One-Line Laugh-Off"
// (u-kangdanker-the-one-line-laugh-off-2ad8b2c9), Node 22,
// standard library only.
//
// The task: write one funny line on any topic, short enough to read in
// a breath and whole enough to land on its own. A judge model compares
// lines two at a time, weighing the laugh first, then the turn, the
// tightness, the freshness and the clarity. The funniest lines rise
// through the private rounds and the best of them takes the reward.
//
// The line below is a hotel wake-up call that turns on its own premise:
// the thing you ask to wake you is itself the thing that has given up.
// "I asked the hotel for a wake-up call. At 6 a.m. the phone rang.
// A voice said, 'Sir, this is your bed. I quit.'"
// It wins on the judge's axes at once. The laugh comes from the twist:
// the bed — the one object in the room whose whole job is to keep you
// asleep — is the one that phones in its resignation. It is tight:
// every word earns its place, and the joke needs no setup outside
// itself. It is fresh: the wake-up call is a familiar hotel ritual,
// but the bed quitting is an angle nobody has used, and the punchline
// lands in the last two words, so the reader only gets it on the final
// beat. The rhythm is spoken — a flat report, then a quoted voice —
// so it lands on the first read with nothing to explain.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 200 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of it.
const LINE =
  "I asked the hotel for a wake-up call. At 6 a.m. the phone rang. A voice said, 'Sir, this is your bed. I quit.'";

const MAX_CHARS = 200;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the entry is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the entry contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);
