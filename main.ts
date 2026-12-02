// Apakah semua air sama? — one-line answer, Indonesian.
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// No input files, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tidak — molekul yang sama pernah jadi hujan, keringat, dan air mata; bedanya cuma nasib, bukan rumus.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
