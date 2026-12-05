import fs from "node:fs";
import path from "node:path";

const LINE = "My Wi-Fi dies the second anything matters — interview, boss fight, 'I love you' — then reconnects the moment I give up, just to gloat.";

// The gate allows 1 to 180 characters; refuse to emit an invalid entry.
if ([...LINE].length < 1 || [...LINE].length > 180) {
  console.error(`entry is ${[...LINE].length} characters, must be 1-180`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  fs.mkdirSync(outDir, { recursive: true });
} catch {
  // The grader owns /output already; only its files are ours to write.
}
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
