import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gift tag signed by the smoke alarm, which has been collecting Dad's socks all year.
const line =
  "To: Dad, from the smoke alarm: your 14 missing socks are in the ceiling now.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Write the tag exactly as judged, byte for byte, with no trailing newline.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
