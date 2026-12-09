import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const LINE = "tiny refactor: just 214 files, nothing major, all tests pass (didn't run them)";

const chars = [...LINE];
if (chars.length < 1 || chars.length > 140) {
  throw new Error("entry line must be 1 to 140 characters");
}
for (const c of chars) {
  const n = c.codePointAt(0) as number;
  if ((n < 32 && n !== 10) || n === 127) {
    throw new Error("entry line contains a control character");
  }
}
if (chars.some((c) => { const n = c.codePointAt(0) as number; return n === 10 || n === 13; })) {
  throw new Error("entry line must not contain a newline");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not have leading or trailing whitespace");
}

const rawOut = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = rawOut !== undefined && rawOut !== "" && isAbsolute(rawOut) ? rawOut : "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");
chmodSync(entryPath, 0o644);
