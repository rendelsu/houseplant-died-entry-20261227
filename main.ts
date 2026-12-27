import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });

const sentence =
  "While you were on holiday, your neighbor faithfully watered the sticky note that said \"water me twice,\" complimented my posture, and left me to die on encouragement.";

writeFileSync(join(outputDir, "entry.txt"), sentence, "utf8");
