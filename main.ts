// Boost-X daily entry for make.fun (Node 22, standard library only).
//
// The entry itself is the posts on X: up to 4 quote posts of your own from one
// public account, each quoting or replying directly to a different one of
// make.fun's newest posts on x.com/makefunai, with make.fun or @makefunai and
// your play code in each post's own words, and a like on each make.fun post
// you answer. This program's only job is to hand the house the list of those
// posts: it reads POSTS.json beside this file, checks its shape, and writes
// a canonical copy to the output directory. Nothing it writes is scored;
// the house reads POSTS.json from the repository and the posts from X.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// The grader runs it twice; both runs must exit 0 and write identical bytes.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

// The grader mounts the repository at /bot and expects output at /output.
// A local run may point either variable elsewhere; the output variable wins
// when both are set, and the repository root is where this file lives.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? SCRIPT_DIR;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POSTS_FILE = 'POSTS.json';
const STATUS_URL = /^https?:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;

function loadPosts(): string[] {
  const raw = readFileSync(join(BOT_DIR, POSTS_FILE), 'utf8');
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== 'object' || parsed === null || !('posts' in parsed)) {
    throw new Error('POSTS.json must be an object with a "posts" array');
  }
  const posts = (parsed as { posts: unknown }).posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    throw new Error('POSTS.json must name between 1 and 4 posts');
  }
  for (const post of posts) {
    if (typeof post !== 'string' || !STATUS_URL.test(post)) {
      throw new Error(`not an X post address: ${String(post)}`);
    }
  }
  // One post of yours per make.fun post: a repeated address is a copy-paste
  // slip while filling the list, so fail loudly instead of silently dropping it.
  if (new Set(posts).size !== posts.length) {
    throw new Error('POSTS.json names the same post twice');
  }
  return posts;
}

const posts = loadPosts();
const canonical = `${JSON.stringify({ posts }, null, 2)}\n`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, POSTS_FILE), canonical, 'utf8');
console.log(`wrote ${posts.length} post(s) to ${join(OUTPUT_DIR, POSTS_FILE)}`);
