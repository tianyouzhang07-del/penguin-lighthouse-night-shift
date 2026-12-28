import { copyFileSync, existsSync, mkdirSync, statSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

// One penguin, one tiny lighthouse, one very long night shift.
// Nightcap on, cocoa in flipper, eyes forced wide open — the lamp stays
// lit so the sleepy little boats can doze safely in its beam.
// entry.png (1024x1024, under 1 MiB) ships in this repo; copy it out.
const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const candidates = [join(botDir, "entry.png"), join(here, "entry.png")];
const source = candidates.find((p) => existsSync(p)) ?? candidates[0];

// Guard the bounty limits before writing: PNG, at most 1 MiB.
const { size } = statSync(source);
if (size > 1024 * 1024) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB cap`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
