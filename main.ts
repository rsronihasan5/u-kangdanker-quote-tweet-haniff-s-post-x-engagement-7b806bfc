import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for the make.fun bounty "Quote-Tweet HanifF's Post: X Engagement Race".
// The program's only job: copy POST.json from the repository to /output.
// The house reads the X post itself; nothing written here counts toward the score.
// Runs are byte-identical: a straight file copy, no timestamps, no extra output.

const repoRoot = dirname(fileURLToPath(import.meta.url));
// Output dir: argv[2] if given, else $MAKEFUN_OUTPUT_DIR, else /output
// (the grading container mounts /output, but local harnesses pass it via env/argv).
const outDir = process.argv[2] || process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(repoRoot, "POST.json"), join(outDir, "POST.json"));
