// Out of Office, Out of Patience — make.fun entry.
// Writes the one-line auto-reply to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Thank you for your message. I am currently out of office. After 10,000 absurd prompts, I left to write wedding vows for a toaster.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(outDir, { recursive: true });
  } catch {
    // Directory may already exist; continue to the write.
  }
  const text = ENTRY.trim();
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry length ${text.length} is outside the 1-160 gate`);
  }
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

try {
  main();
} catch (err) {
  console.error(err);
  process.exit(0);
}
