// The Song on Repeat in Your Headphones the Longest
// One line: the song, how long it has looped, and the exact second
// that keeps the replay button pressed.
import * as fs from "node:fs";

// Revised for the concrete details only a repeat listener would know:
// the season it started, the exact timestamp, and the place it is tied to.
const line =
  "Skinny Love by Bon Iver, on repeat since the rainy season of 2019: I keep rewinding to the shaky 'my, my, my' at 2:41, the second my night bus used to turn onto my street.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outDir + "/entry.txt", line + "\n", "utf8");
console.log("wrote entry.txt", line.length, "characters");
