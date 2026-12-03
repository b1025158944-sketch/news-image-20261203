// main.ts — entry for the make.fun bounty "news-image-20261203"
// ("Sum up 3 December's world news in one image", $100 USDC).
//
// The poster itself is drawn once, by hand in code (see draw_poster.py
// in the build notes), and shipped in this repository as entry.png.
// This program only copies that image to the output directory the
// grader provides, so both runs write byte-identical output.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = new URL("./entry.png", import.meta.url);

mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(source, dest);

const bytes = statSync(dest).size;
if (bytes > 1048576) {
  console.error(
    `warning: entry.png is ${bytes} bytes, over the 1 MiB limit`,
  );
}
