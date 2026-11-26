// Texts From Your Future Self — make.fun entry (program/v1).
// Writes one funny text message from the writer's future self to entry.txt,
// sent back through time with one urgent errand: erase the wedding video.
// Gate: /output/entry.txt must be UTF-8 text, 1-200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "hey it's you from 2039. you finally learn to dance. only at weddings, only after song three, and the video is exactly why i'm texting you. delete it before i do.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote ${TEXT.length} chars to ${join(outDir, "entry.txt")}`);
