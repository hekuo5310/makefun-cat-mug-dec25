// Paw Prints Point Elsewhere
// Bounty: u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22
// Overhead: tuxedo cat, teal mug on its side, a trail of coffee
// paw prints leading away, and a gaze fixed very firmly elsewhere.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The picture sits next to this file at 1024x1024, inside the
// kit's 1 MiB gate. Copy it untouched so what gets judged is
// exactly the frame that was checked by eye.
const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, 'entry.png');
if (!existsSync(picture)) {
  throw new Error(`entry image not found beside main.ts: ${picture}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(picture, join(outDir, 'entry.png'));
