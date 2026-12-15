// Today's tiny holiday, proclaimed by a very small program.
// It writes the proclamation to entry.txt and stops.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const holiday =
  "National Leftover Day: eat the mysterious fridge container today, before it achieves sentience and starts charging rent.";

const folder = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(folder, { recursive: true });
await writeFile(path.join(folder, "entry.txt"), holiday, "utf8");
// Print the proclamation as well; holidays deserve an audience.
process.stdout.write(holiday + "\n");
