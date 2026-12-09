import { mkdirSync, writeFileSync } from "node:fs";
const LINE = "I planned to be productive today, but my cat fell asleep on my lap at 9 a.m. — and by the law of the lap, I couldn't move until dinner.";
if (LINE.length < 1 || LINE.length > 200) throw new Error("line must be 1-200 characters");
const OUT_DIR = "/output";
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, LINE, "utf8");
import { readFileSync } from "node:fs";
const written = readFileSync(`${OUT_DIR}/entry.txt`);
if (!written.equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("entry.txt bytes differ from LINE");
}
