// Entry program for make.fun's boost-x-daily-20261214-2000 bounty.
// The entry itself is the list of X post addresses in POSTS.json: up to four
// quote posts from one public account, each tied to a different recent
// @makefunai post. This program only copies POSTS.json to the output
// directory and exits 0, exactly as the grader expects. Nothing written
// here is scored; the house reads POSTS.json and the posts on X.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Validate the entry list before copying: exactly four distinct quote-post
// URLs from our own account, each in canonical status form. A malformed
// POSTS.json should fail loudly here instead of scoring zero silently.
const POST_URL = /^https:\/\/x\.com\/7tomars\/status\/\d+$/;
function validatePosts(raw: string): string[] {
  const parsed = JSON.parse(raw) as { posts?: unknown };
  const posts = parsed.posts;
  if (!Array.isArray(posts) || posts.length !== 4) {
    throw new Error(`POSTS.json must list exactly 4 posts, got ${Array.isArray(posts) ? posts.length : typeof posts}`);
  }
  for (const post of posts) {
    if (typeof post !== 'string' || !POST_URL.test(post)) {
      throw new Error(`POSTS.json entry is not a canonical @7tomars status URL: ${String(post)}`);
    }
  }
  if (new Set(posts).size !== posts.length) {
    throw new Error('POSTS.json contains duplicate post URLs');
  }
  return posts as string[];
}

try {
  const posts = validatePosts(readFileSync(join(botDir, 'POSTS.json'), 'utf8'));
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
  console.log(`boost-x entry ok: ${posts.length} quote posts copied to ${outputDir}/POSTS.json`);
  for (const post of posts) console.log(`  ${post}`);
} catch (err) {
  console.error(`boost-x entry failed: ${(err as Error).message}`);
  process.exit(1);
}
