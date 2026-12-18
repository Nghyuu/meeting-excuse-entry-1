import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "I worried about this meeting all morning, so my brain filed it under 'already handled.'";

// Keep the excuse sayable in one breath: one sentence, brief, no clichés.
const words = line.trim().split(/\s+/).length;
if (words > 20 || line.length > 150) {
  throw new Error(`Excuse out of bounds: ${words} words, ${line.length} chars`);
}

mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // Output dir may be owned by the grader; ignore.
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);
