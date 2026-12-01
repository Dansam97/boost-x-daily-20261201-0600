// Boost entry for make.fun bounty boost-x-daily-20261201-0600 (Node 22, standard library only).
//
// It reads POSTS.json from the repository root, checks that it holds a list of
// 1 to 4 X post addresses, and copies it byte for byte to the output directory.
// The entry is the posts themselves: up to 4 of your own posts on X, each one
// a quote of, or a direct reply to, a different one of make.fun's newest posts
// on x.com/makefunai, with make.fun or @makefunai and your play code in each
// one's own words. The house reads POSTS.json from the repository and the
// posts' reposts, quotes and likes from X, so nothing this program writes is
// scored. It must exit 0 on both of the grader's runs, writing the same bytes.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One of your posts' addresses as X shows it: x.com or twitter.com, with an
// optional www. or mobile. prefix, and either /status/<id> or /i/web/status/<id>.
// A query string or fragment after the id is read past.
const POST_URL = /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([^/\s?#]+)\/(?:i\/web\/)?status\/(\d+)(?:[?#].*)?$/;

function fail(message) {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const sourcePath = join(BOT_DIR, 'POSTS.json');
let raw;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  fail(`could not read ${sourcePath}: ${err.message}`);
}

let data;
try {
  data = JSON.parse(raw.toString('utf8'));
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${err.message}`);
}

if (data === null || typeof data !== 'object' || Array.isArray(data)) {
  fail('POSTS.json must be an object of the form {"posts": [...]}');
}
if (!Array.isArray(data.posts)) {
  fail('POSTS.json must hold a "posts" list, e.g. {"posts": ["https://x.com/<handle>/status/<id>"]}');
}
if (data.posts.length < 1 || data.posts.length > 4) {
  fail(`POSTS.json must name 1 to 4 posts, found ${data.posts.length}`);
}
for (const address of data.posts) {
  if (typeof address !== 'string' || !POST_URL.test(address)) {
    fail(`not a post address of the form https://x.com/<handle>/status/<id>: ${String(address)}`);
  }
}

// Stricter checks the shape alone does not catch: a status id is digits only
// with no leading zero (except the id 0 itself), the handle must be a real
// account name (never X's internal /i/ path), and the same post named twice
// in any form of its address still counts as one post, so it is refused here
// rather than handed in twice.
const seenIds = new Set();
for (const address of data.posts) {
  const match = address.match(POST_URL);
  const handle = match[1];
  const id = match[2];
  if (handle.toLowerCase() === 'i') {
    fail(`not a real account handle in post address: ${address}`);
  }
  if (!/^(0|[1-9][0-9]*)$/.test(id)) {
    fail(`status id must be digits with no leading zero: ${address}`);
  }
  if (seenIds.has(id)) {
    fail(`post named twice (same status id ${id} in another form): ${address}`);
  }
  seenIds.add(id);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw);
} catch (err) {
  fail(`could not write POSTS.json to ${OUTPUT_DIR}: ${err.message}`);
}
