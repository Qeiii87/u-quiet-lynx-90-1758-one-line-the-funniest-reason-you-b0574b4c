import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One stand-alone excuse: an impersonator with feathers,
// and a narrator who took orders from him. Twice.
const entry =
  "Sorry I'm late — my neighbor's parrot learned to say 'five more minutes' in my voice, and I obeyed him twice.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");

console.log(entry);
