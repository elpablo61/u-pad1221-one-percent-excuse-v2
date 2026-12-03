import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One percent — and you're still on full brightness, so I'm dying dramatically, in HD.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Guard: refuse to write a blank entry rather than shipping an empty file.
if (LINE.trim().length === 0) throw new Error("entry line must not be empty");
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
