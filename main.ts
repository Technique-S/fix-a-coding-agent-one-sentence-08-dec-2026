import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SENTENCE } from "./sentence.ts";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const file = `${outDir}/entry.txt`;

const text = SENTENCE.replace(/\s+/g, " ").trim();
if (text.length < 1 || text.length > 200) throw new Error(`line must be 1-200 characters, got ${text.length}`);
if (!text.trim()) throw new Error("line is empty");

mkdirSync(dirname(file), { recursive: true });
writeFileSync(file, text);

const back = readFileSync(file, "utf8");
if (back !== text) throw new Error("read-back mismatch");