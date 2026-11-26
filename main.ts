// main.ts — news-image-20261126 entry program (v1).
//
// Copies the finished poster (entry.png, shipped beside this file) into
// MAKEFUN_OUTPUT_DIR (default /output). Node 22, standard library only.
// No network, no clock, no randomness: both graded runs write the same
// bytes. It never creates directories — the grader provides a writable
// output directory — and it refuses to ship a file whose PNG signature
// does not check out, so a truncated poster fails loudly instead of
// silently producing a broken image.
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// PNG signature: 89 50 4E 47 0D 0A 1A 0A.
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

function checkPngSignature(bytes: Buffer, label: string): void {
  if (
    bytes.length < PNG_SIGNATURE.length ||
    !bytes.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)
  ) {
    throw new Error(`${label} is not a PNG (bad signature)`);
  }
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = join(here, "entry.png");
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const dest = join(outDir, "entry.png");

  const bytes = readFileSync(source);
  checkPngSignature(bytes, "entry.png");

  copyFileSync(source, dest);

  // Check the copy back: same length, same signature.
  const copied = readFileSync(dest);
  if (copied.length !== bytes.length) {
    throw new Error(
      `copy length mismatch: wrote ${bytes.length}, read ${copied.length}`,
    );
  }
  checkPngSignature(copied, "copied entry.png");
  // Full byte comparison: the copy must be identical to the source.
  if (!copied.equals(bytes)) {
    throw new Error("copy differs from source");
  }
}

main();
