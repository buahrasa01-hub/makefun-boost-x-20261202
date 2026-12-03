// Entry for a make.fun boost-posts bounty (Node 22, standard library only).
// Copies POSTS.json from the repository root to /output/POSTS.json and exits 0.
// The entry itself is the four X posts listed in POSTS.json, each quoting a
// different post by @makefunai. Outside the grader's container,
// MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const posts = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8')).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must list 1 to 4 post addresses, got ${posts?.length}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
