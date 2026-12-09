import { mkdirSync, writeFileSync } from "node:fs";
const LINE = "I planned to be productive today, but my cat fell asleep on my lap at 9 a.m. — and by the law of the lap, I couldn't move until dinner.";
const OUT_DIR = "/output";
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, LINE, "utf8");
