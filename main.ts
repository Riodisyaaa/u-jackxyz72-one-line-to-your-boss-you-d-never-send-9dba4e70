import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sir, that 'optional' 4pm sync where you took attendance, asked where the absentees were, and assigned them homework wasn't optional — it was a trap with a calendar invite.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

// Clear the contents of /output only; never delete /output itself.
for (const entry of readdirSync(outputDir)) {
  rmSync(join(outputDir, entry), { recursive: true, force: true });
}

// Gate: UTF-8 text, 1-200 characters, not only whitespace, one line.
const chars = [...line].length;
if (chars < 1 || chars > 200 || line.trim().length === 0 || line.includes("\n")) {
  throw new Error(`entry.txt gate failed: ${chars} characters`);
}

writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
