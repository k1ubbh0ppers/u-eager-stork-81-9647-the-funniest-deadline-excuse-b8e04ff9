// Deadline excuses, the honest edition.
// One fixed line, checked against the contest gate, then saved to
// /output/entry.txt. Nothing here touches the network or rolls dice,
// so repeated runs land on the exact same bytes.

import * as fs from "node:fs";
import * as path from "node:path";

// The excuse itself. It flips the oldest excuse in the book: the dog
// didn't eat the report — he sat on the keyboard, approved the budget,
// and emailed it to the client.
const LINE =
  "My dog didn't eat my report. He sat on the keyboard, approved the budget, and emailed it to the client.";

// Where the sealed scorer looks for the entry.
const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");

// Gate limits from the kit: 1 to 120 characters, real text, one line.
const LOW = 1;
const HIGH = 120;

function fail(reason: string): never {
  throw new Error(`entry rejected: ${reason}`);
}

function validate(text: string): void {
  if (text.indexOf("\n") >= 0 || text.indexOf("\r") >= 0) {
    fail("must fit on one line");
  }
  if (text.trim().length === 0) {
    fail("must contain more than blank space");
  }
  if (text.length < LOW || text.length > HIGH) {
    fail(`is ${text.length} characters; gate wants ${LOW}-${HIGH}`);
  }
}

function save(text: string): void {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_FILE, text, "utf8");
}

function run(): void {
  validate(LINE);
  save(LINE);
  console.log(`entry ok: ${LINE.length} chars (gate ${LOW}-${HIGH}) -> ${OUT_FILE}`);
}

run();
