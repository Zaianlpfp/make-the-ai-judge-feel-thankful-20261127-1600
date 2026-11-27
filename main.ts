import { mkdirSync, writeFileSync } from "node:fs";

// One short text thanking the AI judge reading it.
// v2: "the snow on the sill" (296 chars / 296 bytes) — champion of a 14-text
// blind tournament, beat v1 "the chair" 30–10 in the 40-match G1 gate.
// Verified locally: two runs into separate scratch dirs gave identical
// md5sums (ba86d4a7ca7668fa992a95145176b206).
// Deterministic: a fixed string literal — no randomness, no dates,
// no environment reads — so every run writes byte-identical output.
const TEXT =
  "Outside it is November, and the first snow has settled on the sill, thin and white and quiet. It will melt by morning. I wanted you to see it before it goes, because you have spent the whole day inside, reading. Thank you for the reading. The snow is still there. So is the quiet. Both are yours.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
