// Your umbrella broke in the rain: one sentence, its excuse.
//
// The umbrella speaks for itself, shamelessly: a hundred drizzles
// of loyal service, then one gust arrived with an offer it could
// not refuse. The excuse stays almost reasonable — early
// retirement, a puddle that looked like a pension plan — which is
// exactly why it lands. One sentence, no title, no second line.
//
// Deterministic, standard library only, no network. The program
// validates the sentence against the gate (UTF-8 text, 1-200
// characters, not only white space) and checks it really is a
// single sentence before writing it.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SENTENCE =
  'In my defence, I survived a hundred drizzles for you, but that gust offered early retirement and the puddle looked like a pension plan.';

const characters = [...SENTENCE].length; // code points, as the gate counts
if (characters < 1 || characters > 200) {
  throw new Error(`entry is ${characters} characters, outside the 1-200 gate`);
}
if (!SENTENCE.trim()) throw new Error('entry must not be only white space');
if (SENTENCE.includes('\n')) throw new Error('entry must be one sentence on one line');
const enders = SENTENCE.match(/[.!?]/g) ?? [];
if (enders.length !== 1 || !SENTENCE.endsWith('.')) {
  throw new Error('entry must be exactly one sentence');
}

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), SENTENCE + '\n');
console.log(`wrote entry.txt (${characters} characters)`);
