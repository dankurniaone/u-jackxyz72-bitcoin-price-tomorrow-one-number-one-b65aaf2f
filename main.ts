// Bitcoin Price Tomorrow — One Number, One Reason.
// Writes the entry text to /output/entry.txt (or MAKEFUN_OUTPUT_DIR).
// Node 22, standard library only. Deterministic: one fixed text.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'Bitcoin closes 7 December at $46,100. The $41,034 wick flushed $3.7B of leverage on 5 December, and a cleaned-out book bounces hardest: the close reclaims $45,275 and runs the stops above it.';

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, 'entry.txt');
  writeFileSync(path, ENTRY, 'utf8');
  console.log('wrote ' + path + ' (' + ENTRY.length + ' chars)');
}

main();
