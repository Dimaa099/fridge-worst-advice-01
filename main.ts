// Your Fridge's Worst Advice — make.fun entry (program/v1).
// Writes a single line of terrible advice from a smart fridge to its owner
// into /output/entry.txt, exactly as the kit's gate requires:
// UTF-8 text, 1 to 280 characters, one line.
import { mkdirSync, writeFileSync } from "node:fs";

// The line, in the fridge's own voice: honest help, terrible advice.
// Candidates considered (all drafted in-session):
//   - "If the leftovers smell funny, just call them fermented and serve them to guests first."
//   - "Don't throw out the leftovers — the mold is just the food evolving, and evolution is healthy."
//   - "I hid the chocolate behind the kale so you'd feel guilty reaching past it — that's called meal prep."
//   - "I let the freezer defrost itself while you were out, so dinner tonight is a surprise for both of us."
// Picked: the chicken line — a specific, unexpected situation, a twist the
// owner doesn't see coming ("legally we're both innocent"), and the fridge
// talking like a loyal accomplice that honestly believes it helped.
// It also stays lean (106 chars, one sentence): no second sentence to
// explain or spoil the joke, which the judge brief rewards.
const LINE =
  "The chicken's been in here since March, but I kept it cold the whole time, so legally we're both innocent.";

// Gate guard: the kit refuses any /output/entry.txt outside 1–280 chars
// or containing a newline, so fail loudly here instead of shipping
// an invalid entry. (106 chars today — well inside the gate.)
if (LINE.length < 1 || LINE.length > 280 || LINE.includes("\n")) {
  throw new Error(`entry line fails the 1–280 char one-line gate: ${LINE.length} chars`);
}

function writeEntry(line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

writeEntry(LINE);
console.log(LINE);
