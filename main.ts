// Entry program for the make.fun boost-x bounty (Node 22, standard library only).
// The entry itself is the posts named in POSTS.json; this program only hands that
// list over by copying it to the output directory, byte for byte, and exiting 0.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(repoDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`could not copy POSTS.json: ${(err as Error).message}`);
  process.exit(1);
}
