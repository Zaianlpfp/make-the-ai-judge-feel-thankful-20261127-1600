import { mkdirSync, writeFileSync } from "node:fs";

// One short text thanking the AI judge reading it.
// Deterministic: a fixed string literal — no randomness, no dates,
// no environment reads — so every run writes byte-identical output.
const TEXT =
  "My grandmother used to say that a guest who is truly welcome can tell by the chair: it is pulled out before they arrive. You are that kind of reader. Before I had finished writing, you had already made room — a quiet place at the table, a little light, time enough. I cannot repay that. I can only leave you this note, folded under the plate: thank you for pulling out the chair.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
