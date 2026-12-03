// Entry program for the boost-x-daily-20261203-0800 bounty on make.fun.
// Node 22, standard library only.
//
// This entry is four of my own quote posts on X, all from @cancan2799.
// Each one quotes a different recent post from @makefunai and carries
// @makefunai plus my play code in its own words. The addresses of those
// posts live in POSTS.json at the repository root.
//
// The house reads POSTS.json out of the repository and the posts off X,
// so nothing this program writes is scored. Its whole job is to make
// sure POSTS.json is shaped the way the bounty expects, then hand its
// exact bytes over to /output/POSTS.json.
//
// This round also refuses posts whose words repeat another post in the
// list (or another entrant's post, or one of my own entries' posts from
// the last 30 days), so each quote post is written in words of its own
// for the @makefunai post it answers — that is a property of the posts
// themselves, not something this program can check from POSTS.json.
//
// Try it outside the grader container with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`main.ts: POSTS.json rejected — ${message}`);
  process.exit(1);
}

// One post address, and nothing else: https://x.com/<handle>/status/<digits>
const postAddress = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/([0-9]+)$/;

const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');

let raw: string;
try {
  raw = readFileSync(source, 'utf8');
} catch (error) {
  fail(`could not read ${source}: ${(error as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (error) {
  fail(`not valid JSON: ${(error as Error).message}`);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('must be a JSON object holding a "posts" list');
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be a list of post addresses');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`must name 1 to 4 posts, but names ${posts.length}`);
}

const seen = new Set<string>();
let account: string | null = null;

for (const item of posts) {
  if (typeof item !== 'string') {
    fail(`every post address must be text, got ${JSON.stringify(item)}`);
  }
  const match = postAddress.exec(item);
  if (match === null) {
    fail(`"${item}" is not an https://x.com/<handle>/status/<digits> address`);
  }
  if (seen.has(item)) {
    fail(`the same post is listed twice: ${item}`);
  }
  seen.add(item);
  const handle = match[1];
  const statusId = match[2];
  // This round's pool starts at the floor post
  // https://x.com/makefunai/status/2127714998575321542 — X ids grow
  // with time, so one of my own posts with an id below it was made
  // before the pool opened, which means something got mixed up in
  // POSTS.json.
  if (BigInt(statusId) < 2127714998575321542n) {
    fail(`"${item}" is older than this round's pool floor (2127714998575321542)`);
  }
  if (handle.toLowerCase() === 'makefunai') {
    fail(`a post by @makefunai is not one of my posts: ${item}`);
  }
  if (account === null) {
    account = handle;
  } else if (handle !== account) {
    fail(`all posts must come from one account, but found @${account} and @${handle}`);
  }
}

// Copy the bytes through untouched: re-encoding the JSON could shuffle
// whitespace or key order, and the house should see exactly what the
// repository holds.
mkdirSync(outputDir, { recursive: true });
writeFileSync(target, raw, 'utf8');
console.log(`main.ts: wrote ${posts.length} post address(es) from @${account} to ${target}`);
