import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line pitch: sells ice to a penguin by confronting the premise head-on.
// The penguin already lives on ice, so the sale is the one thing ambient ice
// cannot do: a single cube sized for a glass, with a tiny umbrella.
const ENTRY =
  "Sir, you already own an ocean of it, but none of it fits in a glass. This cube does: Antarctica's only drink-sized ice, with a tiny umbrella, because even you deserve a holiday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
