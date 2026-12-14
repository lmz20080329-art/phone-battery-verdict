import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'm at 3%, the charger is in your bag by the door, and you're watching a video about discipline.";

const words = line.trim().split(/\s+/).filter(Boolean).length;
const singleLine = !/[\r\n]/.test(line);
if (!singleLine || line.length < 1 || line.length > 200 || words < 1 || words > 25) {
  throw new Error(`Invalid entry: ${words} words, ${line.length} characters, singleLine=${singleLine}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`${words} words, ${line.length} characters`);
console.log(line);
