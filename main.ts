import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "In 2027, Bitcoin tops $250,000, gold hits $5,000, and your AI files your performance review — and it is not kind.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
