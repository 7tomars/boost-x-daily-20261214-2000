// Entry program for make.fun's boost-x-daily-20261214-2000 bounty.
// The entry itself is the list of X post addresses in POSTS.json: up to four
// quote posts from one public account, each tied to a different recent
// @makefunai post. This program only copies POSTS.json to the output
// directory and exits 0, exactly as the grader expects. Nothing written
// here is scored; the house reads POSTS.json and the posts on X.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
