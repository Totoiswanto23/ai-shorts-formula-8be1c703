import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "HOOK 0-2s: alarm 06:00, wallet; 'AI farmed overnight-how much?' CAP: word-by-word, bold white, yellow $, low 3rd. BEATS: 3-12 02:00/03:30/05:00, 13-20 rehook:fail, 21-26 balance, 27-30 'Tomorrow: repeat?' TOOLS: ChatGPT/ElevenLabs/CapCut, 9:16 30fps. NEXT: same locks, new Q/day";

const MAX_CHARS = 280;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`ENTRY must be 1-${MAX_CHARS} chars, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be only whitespace");
}
if (ENTRY.endsWith("\n")) {
  throw new Error("ENTRY must not end with a trailing newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error(`Verification failed: ${outPath} does not match ENTRY`);
}

console.log(`Wrote ${outPath} (${ENTRY.length} characters)`);
