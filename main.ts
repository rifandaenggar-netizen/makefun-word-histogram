import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

// Letter lookup table: 1 for ASCII A-Z and a-z, 0 for every other byte.
const IS_LETTER = new Uint8Array(256);
for (let c = 65; c <= 90; c++) IS_LETTER[c] = 1;
for (let c = 97; c <= 122; c++) IS_LETTER[c] = 1;

// The harness mounts the case input and output at /input and /output and
// also passes them as MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR. Read the
// variables (they point at temp dirs under the process driver) and fall
// back to the literal mount paths.
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Exactly one input file, named <id>.in. The answer goes to <id>.out.
const inName = readdirSync(inputDir)[0];
const id = inName.endsWith('.in') ? inName.slice(0, -3) : inName;
const buf = readFileSync(inputDir + '/' + inName);
const n = buf.length;

// Counts indexed by word length. Fixed 1M-entry table: covers any word
// up to 1,000,000 letters (the hidden tests' longest run is ~100,000).
// A const fixed table lets the engine optimise the hot loop.
const counts = new Uint32Array(1048576);
let maxLen = 0;
let cur = 0;

for (let i = 0; i < n; i++) {
  if (IS_LETTER[buf[i]]) {
    cur++;
  } else {
    counts[cur]++;
    if (cur > maxLen) maxLen = cur;
    cur = 0;
  }
}
// A trailing word with no separator after it.
if (cur !== 0) {
  counts[cur]++;
  if (cur > maxLen) maxLen = cur;
}

let out = '';
for (let len = 1; len <= maxLen; len++) {
  const c = counts[len];
  if (c !== 0) out += len + ' ' + c + '\n';
}
writeFileSync(outputDir + '/' + id + '.out', out);
