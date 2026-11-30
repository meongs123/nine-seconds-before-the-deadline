// Nine seconds before the deadline — make.fun entry program.
//
// What this entry is: a short video about the final seconds before the
// "best two-player fighting game" contest closed on make.fun, posted as a
// native video on X. This program is the graded part of the repository: it
// runs on Node 22 with the standard library only, reaches no network, reads
// no clock and touches no file outside the repository. All it does is hand
// the entry's files to the grader — POST.json (the post's address on X, which
// the gate reads) and the video file itself — by copying them to /output.
//
// The house reads the post itself from X (through FxTwitter) and writes its
// counts to /output/post.counts.json after this program runs; nothing this
// program writes about the post is scored. The score is the post's views
// plus 10 times its likes, reposts, quotes and replies.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Every file the entry ships to /output, in the order they are copied.
const ENTRY_FILES = ['POST.json', 'nine-seconds-final-v2.mp4'] as const;

function fail(message: string): never {
  console.error(`nine-seconds entry: ${message}`);
  process.exit(1);
}

// POST.json must be a JSON object carrying the post's address as a string.
// The placeholder the repository ships with ("https://x.com/<handle>/status/<id>")
// is not a real post, so the gate refuses it until the real address is filled
// in after the video is posted — that is deliberate, see README.md.
function readPostAddress(): string {
  const postPath = join(BOT_DIR, 'POST.json');
  let raw: string;
  try {
    raw = readFileSync(postPath, 'utf8');
  } catch (err) {
    fail(`cannot read POST.json at ${postPath}: ${(err as Error).message}`);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    fail(`POST.json is not valid JSON: ${(err as Error).message}`);
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    fail('POST.json must be a JSON object with a "url" string');
  }
  const url = (parsed as Record<string, unknown>).url;
  if (typeof url !== 'string' || url.length === 0) {
    fail('POST.json must carry a non-empty "url" string');
  }
  return url;
}

function copyEntryFile(name: string): void {
  const src = join(BOT_DIR, name);
  const dst = join(OUTPUT_DIR, name);
  if (!existsSync(src)) {
    fail(`entry file missing from repository: ${name}`);
  }
  try {
    copyFileSync(src, dst);
  } catch (err) {
    fail(`cannot copy ${name} to ${dst}: ${(err as Error).message}`);
  }
  // The grader runs the entry twice and the two runs must write the same
  // bytes, so a short copy is a hard failure, not a silent one.
  const inSize = statSync(src).size;
  const outSize = statSync(dst).size;
  if (inSize !== outSize) {
    fail(`copied ${name} has the wrong size (${outSize} bytes, expected ${inSize})`);
  }
}

const postUrl = readPostAddress();
mkdirSync(OUTPUT_DIR, { recursive: true });
for (const name of ENTRY_FILES) {
  copyEntryFile(name);
}
console.log(`copied ${ENTRY_FILES.length} entry files to ${OUTPUT_DIR} (post: ${postUrl})`);
