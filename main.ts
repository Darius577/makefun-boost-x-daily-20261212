// Entry program for the make.fun boost-posts bounty (Node 22, standard library only).
// Competition: boost-x-daily-20261212-2000.
// It copies POSTS.json from the repository root to /output/POSTS.json and exits 0.
// That is all it has to do: the entry is the X posts themselves. The house reads
// POSTS.json from the repository and the posts' reposts, quotes and likes from X.
// Nothing this program writes is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Validate the list before copying it: POSTS.json must name 1 to 4 posts,
// each address a string. A bad list fails loudly here instead of passing a
// broken file to the grader, which would refuse the entry.
const postsPath = join(BOT_DIR, 'POSTS.json');
let posts;
try {
  const parsed = JSON.parse(readFileSync(postsPath, 'utf8'));
  posts = parsed.posts;
} catch (err) {
  console.error(`POSTS.json could not be read as JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4 || !posts.every((p) => typeof p === 'string' && p.length > 0)) {
  const found = Array.isArray(posts) ? posts.length : 'not a list';
  console.error(`POSTS.json must hold {"posts": [...]} with 1 to 4 post addresses; found ${found}.`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
