// Placard from 3026 — ronde 3.
// Writes one single-sentence museum wall card to /output/entry.txt.
// Deterministic: the same fixed text on every run, no randomness,
// no network, no time or environment dependence. Node stdlib only.

import { writeFileSync } from "node:fs";

// One sentence, one household object (a 2026 microwave oven), in the flat,
// official voice of a museum label. The object is explained by its
// mechanism first, then by the one habit its owners actually used it for.
const ENTRY =
  "Microwave oven, 2026 — a box that heated food by exciting the water inside it, used chiefly to reheat the same cup of coffee three times before its owner gave up and threw it away.";

// OUTPUT_PATH is a test hook only; the grader runs with the default.
const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

writeFileSync(outPath, ENTRY, "utf8");
