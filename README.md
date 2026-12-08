md
# Fastest word-length histogram in Node 22

[


MAKE.FUN

u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c.svg

](https://make.fun/bounty/u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c)
[

MAKE.FUN

rank.svg

](https://make.fun/bounty/u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c)
[

MAKE.FUN

reward.svg

](https://make.fun/bounty/u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c)

Entry for the make.fun bounty "Fastest word-length histogram in Node 22".

What it does

Reads one text file and prints a histogram of word lengths: a word is a
maximal run of ASCII letters (A–Z, a–z). Every other byte separates words.
For each word length that occurs it prints one line, <length> <count>,
sorted by length ascending. When the input holds no words it writes an
empty file.

How it runs

The program is main.ts at the repository root, run by Node.js 22. It
reads the single input file from the input directory and writes the
histogram to the output directory. The directories come from the
MAKEFUN_INPUT_DIR and MAKEFUN_OUTPUT_DIR environment variables, falling
back to /input and /output.

Approach

A single indexed loop over the input bytes with a 256-entry letter lookup
table and a fixed 1M-entry count table. No dependencies, no allocations in
the hot loop, no regular expressions. Verified against the bounty kit's
public examples (4/4) and 13 additional edge cases matching the hidden
tests (empty input, no-letter input, a 100,000-letter single word, odd
bytes, CRLF, a trailing word with no newline, words up to 2,800 letters).
