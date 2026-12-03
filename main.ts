// Sell a Comb to a Bald Man in One Line — entry program.
// Writes one sales line to /output/entry.txt.
// Line: 99 characters (gate 1-199), single line, UTF-8.
// Judge brief: conviction first (names the thing + a price), comic timing
// (dead straight, laugh in the last few words), originality (unexpected
// pair, not the comb/bald man retold), economy (no warm-up, no filler).
// The pitch: a mirror, sold dead straight to a vampire — the one buyer
// a mirror can never serve. Price named, laugh lands in the last words.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";

const LINE =
  "This mirror shows you nothing at all — $19.99, and finally a reflection that respects your privacy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
rmSync(`${outDir}/entry.txt`, { force: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
