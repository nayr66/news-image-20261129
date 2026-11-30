import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// news-image-20261129: the entry image is drawn ahead of time and held in
// this repository; the program's one job is to place it at the output path.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const image = readFileSync(new URL("./entry.png", import.meta.url));
writeFileSync(`${outDir}/entry.png`, image);
