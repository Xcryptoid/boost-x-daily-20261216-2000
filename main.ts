// Round-one carrier for a Boost entry on make.fun.
//
// The real entry is the set of quote posts listed in POSTS.json;
// this little program is only the delivery van. When the grader
// runs it, it copies that list from the bot folder into the
// output folder, byte for byte, and gets out of the way.
// Nothing written here is scored, so the job stays deliberately
// boring: same input, same output, every run.
//
// Why copy the file instead of parsing and re-writing the JSON?
// A parse-and-print round trip could reorder keys or change
// spacing, and two grader runs must produce identical bytes.
// Copying the raw file sidesteps that whole class of drift:
// whatever list round 2 puts in POSTS.json is exactly what
// lands in the output folder, placeholders or real URLs alike.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Outside the grader these two variables let a local run point
// at any folders; inside it they fall back to the fixed mounts.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const destinationPath = join(outputDir, "POSTS.json");

try {
  // The output folder may not exist on a fresh run, so make it
  // first; recursive creation is harmless when it already does.
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, destinationPath);
} catch (error) {
  // A failed copy must fail the run loudly rather than exit 0
  // with nothing delivered, so report and set a nonzero code.
  const reason = error instanceof Error ? error.message : String(error);
  console.error(`Could not copy POSTS.json from ${sourcePath} to ${destinationPath}: ${reason}`);
  process.exitCode = 1;
}
