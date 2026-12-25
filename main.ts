// Boost X entry: hand the list of X posts to the house by copying
// POSTS.json into the output directory the runner provides.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outputDir, { recursive: true });
const source = join(botDir, "POSTS.json");
const target = join(outputDir, "POSTS.json");
copyFileSync(source, target);
console.log(`copied ${source} -> ${target}`);
