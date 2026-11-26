// main.ts — news-image-20261126 entry program (v2: IEND trailer check).
//
// Copies the finished poster (entry.png, shipped beside this file) into
// MAKEFUN_OUTPUT_DIR (default /output). Node 22, standard library only.
// No network, no clock, no randomness: both graded runs write the same
// bytes. It never creates directories — the grader provides a writable
// output directory — and it refuses to ship a file whose PNG signature
// or IEND trailer does not check out, so a truncated poster fails loudly
// instead of silently producing a broken image.
import { copyFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// PNG signature: 89 50 4E 47 0D 0A 1A 0A.
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

// IEND trailer: the last 12 bytes of a whole PNG — length 0, "IEND",
// and the fixed CRC AE 42 60 82.
const IEND_TRAILER = Buffer.from([
  0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
]);

function checkPngWhole(bytes: Buffer, label: string): void {
  if (
    bytes.length < PNG_SIGNATURE.length ||
    !bytes.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)
  ) {
    throw new Error(`${label} is not a PNG (bad signature)`);
  }
  if (
    bytes.length < IEND_TRAILER.length ||
    !bytes.subarray(bytes.length - IEND_TRAILER.length).equals(IEND_TRAILER)
  ) {
    throw new Error(`${label} is truncated (missing IEND trailer)`);
  }
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = join(here, "entry.png");
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const dest = join(outDir, "entry.png");

  const bytes = readFileSync(source);
  checkPngWhole(bytes, "entry.png");

  copyFileSync(source, dest);

  // Check the copy back: same length, same signature and trailer.
  const copied = readFileSync(dest);
  if (copied.length !== bytes.length) {
    throw new Error(
      `copy length mismatch: wrote ${bytes.length}, read ${copied.length}`,
    );
  }
  checkPngWhole(copied, "copied entry.png");
  // Full byte comparison: the copy must be identical to the source.
  if (!copied.equals(bytes)) {
    throw new Error("copy differs from source");
  }
}

main();
