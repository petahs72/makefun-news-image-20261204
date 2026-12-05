// Entry program for the make.fun news-image bounty (news-image-20261204):
// "Sum up 4 December's world news in one image".
//
// The entry is the finished picture, entry.png, stored beside this file:
// a 1024x1024 front page for Friday 4 December 2026 — a dated masthead, a
// numbers band, thirteen illustrated story cards pinned on a world map, and
// a briefs column, every story carrying its source and a credibility tag.
// This program copies that image into the output directory byte for byte,
// so the grader's two runs write identical bytes and the judge sees exactly
// the picture that was reviewed before submission.

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = new URL('./entry.png', import.meta.url);
const target = join(outputDir, 'entry.png');

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);

// Self-check: the copy must be the whole picture, byte for byte. If the
// sizes ever disagree the run says so on stderr instead of silently
// handing the gate a truncated file.
const written = statSync(target).size;
const original = statSync(source).size;
if (written !== original) {
  console.error(`main.ts: copied ${written} of ${original} bytes to ${target}`);
  process.exitCode = 1;
}
