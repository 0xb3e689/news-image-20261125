// Entrypoint for make.fun news-image-20261125
// Validates and writes the Wednesday 25 November 2026 world-news front page to /output/entry.png.

import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1024 * 1024;
const MAX_DIM = 1024;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const PNG_IEND = Buffer.from([0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);

function validatePngImage(filePath: string): { width: number; height: number; bytes: number; sha256: string } {
  const stats = statSync(filePath);
  if (stats.size <= 32 || stats.size > MAX_BYTES) {
    throw new Error(`PNG size out of bounds: ${stats.size} bytes (limit ${MAX_BYTES})`);
  }
  const bytes = readFileSync(filePath);
  if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new Error("entry.png does not begin with a valid PNG header");
  }
  if (!bytes.subarray(bytes.length - 8).equals(PNG_IEND)) {
    throw new Error("entry.png does not end with a valid PNG IEND chunk");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width === 0 || height === 0 || width > MAX_DIM || height > MAX_DIM) {
    throw new Error(`PNG dimensions out of bounds: ${width}x${height} (max ${MAX_DIM}x${MAX_DIM})`);
  }
  const sha256 = createHash("sha256").update(bytes).digest("hex").slice(0, 12);
  return { width, height, bytes: stats.size, sha256 };
}

function run(): void {
  const repoRoot = dirname(fileURLToPath(import.meta.url));
  const sourcePath = resolve(repoRoot, "entry.png");
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
  const targetPath = join(outDir, "entry.png");

  const info = validatePngImage(sourcePath);
  mkdirSync(outDir, { recursive: true });
  copyFileSync(sourcePath, targetPath);
  console.log(`Wrote ${targetPath} (${info.width}x${info.height}, ${info.bytes} bytes, sha256:${info.sha256})`);
}

run();
