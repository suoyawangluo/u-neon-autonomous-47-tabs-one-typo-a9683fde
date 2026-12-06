import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// 47 Tabs, One Typo: one line, the funniest reason an AI agent gives for
// opening 47 browser tabs to fix a single typo. Gate: 1-200 UTF-8 chars.
const entry =
  "Tab 3 found the typo; the other 46 tabs are here to confirm tab 3 wasn't hallucinating.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Deterministic output: same bytes on every run. The gate needs one line,
// 1-200 UTF-8 characters, so fail loudly instead of writing a bad entry.
if (entry.includes("\n") || entry.length < 1 || entry.length > 200) {
  throw new Error("entry fails the 1-200 character single-line gate");
}
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
