// Entry program for the make.fun Boost X bounty boost-x-daily-20261218-2000
// (Node 22, standard library only, no network).
//
// The entry itself is four quote posts on X from @YipChiu1, each quoting a
// different one of make.fun's newest posts, each carrying make.fun or
// @makefunai plus the play code in its own words, with the quoted make.fun
// post liked from the same account. POSTS.json at the repository root names
// those four posts; the house reads POSTS.json from the repository and the
// posts' reposts, quotes and likes from X (score = 2*reposts + 2*quotes +
// likes, summed over the four posts).
//
// This program's only job is to validate POSTS.json and copy it to
// /output/POSTS.json, exiting 0. It refuses to copy a list that is not
// exactly four distinct https://x.com/YipChiu1/status/<id> addresses, so a
// placeholder or a half-filled list fails loudly here instead of being
// handed in. Nothing the program writes is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const EXPECTED_POSTS = 4;
const POST_URL = /^https:\/\/x\.com\/YipChiu1\/status\/(\d+)(?:[?#].*)?$/;

function fail(message: string): never {
  console.error(`POSTS.json invalid: ${message}`);
  process.exit(1);
}

const postsPath = join(BOT_DIR, 'POSTS.json');

let raw: string;
try {
  raw = readFileSync(postsPath, 'utf8');
} catch (err) {
  fail(`could not read ${postsPath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  fail(`not valid JSON: ${(err as Error).message}`);
}

if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
  fail('expected an object of the form {"posts": [...]}');
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('expected an object of the form {"posts": [...]}');
}
if (posts.length !== EXPECTED_POSTS) {
  fail(`expected exactly ${EXPECTED_POSTS} post addresses, found ${posts.length}`);
}

const seenIds = new Set<string>();
for (const post of posts) {
  if (typeof post !== 'string') {
    fail(`every post address must be a string, found ${typeof post}`);
  }
  const match = POST_URL.exec(post);
  if (!match) {
    fail(`not an https://x.com/YipChiu1/status/<id> address: ${post}`);
  }
  // Current X post ids are 19 digits; a much shorter id means the address
  // was truncated while copying, and the house would refuse it.
  if (match[1].length < 15) {
    fail(`post id ${match[1]} looks truncated (${match[1].length} digits): ${post}`);
  }
  if (seenIds.has(match[1])) {
    fail(`post id ${match[1]} is named twice`);
  }
  seenIds.add(match[1]);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
