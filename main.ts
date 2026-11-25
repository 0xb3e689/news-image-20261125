// Standalone Node 22 entrypoint for make.fun competition news-image-20261125.
// Verifies every PNG chunk checksum (CRC-32), header dimensions, and byte budget,
// then writes the verified Wednesday 25 November 2026 front page to /output/entry.png.

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const BYTE_LIMIT = 1_048_576;
const PIXEL_LIMIT = 1024;
const PNG_MAGIC_HEX = "89504e470d0a1a0a";

function buildCrcTable(): Uint32Array {
  const table = new Uint32Array(256);
  for (let idx = 0; idx < 256; idx++) {
    let val = idx;
    for (let bit = 0; bit < 8; bit++) {
      val = (val & 1) !== 0 ? 0xedb88320 ^ (val >>> 1) : val >>> 1;
    }
    table[idx] = val >>> 0;
  }
  return table;
}

const CRC_TABLE = buildCrcTable();

function computeCrc32(slice: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < slice.length; i++) {
    crc = CRC_TABLE[(crc ^ slice[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

interface PngInspection {
  width: number;
  height: number;
  chunkCount: number;
  idatBytes: number;
  totalBytes: number;
  digest: string;
}

function inspectPngBuffer(buf: Buffer): PngInspection {
  if (buf.length < 33 || buf.length > BYTE_LIMIT) {
    throw new Error(`Image size ${buf.length} outside allowed range (33..${BYTE_LIMIT})`);
  }
  if (buf.subarray(0, 8).toString("hex") !== PNG_MAGIC_HEX) {
    throw new Error("Input file does not start with an 8-byte PNG signature");
  }

  let offset = 8;
  let width = 0;
  let height = 0;
  let chunkCount = 0;
  let idatBytes = 0;
  let sawIhdr = false;
  let sawIend = false;

  while (offset + 12 <= buf.length) {
    const payloadLen = buf.readUInt32BE(offset);
    const typeTag = buf.subarray(offset + 4, offset + 8).toString("ascii");
    const dataEnd = offset + 8 + payloadLen;
    if (dataEnd + 4 > buf.length) {
      throw new Error(`Truncated PNG chunk ${typeTag} at byte ${offset}`);
    }

    const expectedCrc = buf.readUInt32BE(dataEnd);
    const actualCrc = computeCrc32(buf.subarray(offset + 4, dataEnd));
    if (actualCrc !== expectedCrc) {
      throw new Error(`CRC-32 mismatch in chunk ${typeTag} at byte ${offset}`);
    }

    if (chunkCount === 0) {
      if (typeTag !== "IHDR" || payloadLen !== 13) {
        throw new Error("First PNG chunk must be a 13-byte IHDR");
      }
      width = buf.readUInt32BE(offset + 8);
      height = buf.readUInt32BE(offset + 12);
      const bitDepth = buf[offset + 16];
      const colorType = buf[offset + 17];
      const validDepths = new Set([1, 2, 4, 8, 16]);
      const validColors = new Set([0, 2, 3, 4, 6]);
      if (width < 1 || height < 1 || width > PIXEL_LIMIT || height > PIXEL_LIMIT) {
        throw new Error(`PNG dimensions ${width}x${height} exceed ${PIXEL_LIMIT}x${PIXEL_LIMIT}`);
      }
      if (!validDepths.has(bitDepth) || !validColors.has(colorType)) {
        throw new Error(`Unsupported PNG IHDR format: bitDepth=${bitDepth}, colorType=${colorType}`);
      }
      sawIhdr = true;
    } else if (typeTag === "IDAT") {
      idatBytes += payloadLen;
    } else if (typeTag === "IEND") {
      if (payloadLen !== 0) {
        throw new Error("IEND chunk must have zero payload length");
      }
      sawIend = true;
      offset = dataEnd + 4;
      chunkCount += 1;
      break;
    }

    offset = dataEnd + 4;
    chunkCount += 1;
  }

  if (!sawIhdr || !sawIend || idatBytes === 0 || offset !== buf.length) {
    throw new Error("PNG structure incomplete or has trailing bytes after IEND");
  }

  const digest = crypto.createHash("sha256").update(buf).digest("hex");
  return { width, height, chunkCount, idatBytes, totalBytes: buf.length, digest };
}

function emitVerifiedFrontPage(): void {
  const baseDir = path.dirname(fileURLToPath(import.meta.url));
  const assetFile = path.resolve(baseDir, "entry.png");
  const rawBytes = fs.readFileSync(assetFile);
  const report = inspectPngBuffer(rawBytes);

  const destinationDir = path.resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  const destinationFile = path.join(destinationDir, "entry.png");
  fs.mkdirSync(destinationDir, { recursive: true });
  fs.writeFileSync(destinationFile, rawBytes);

  const writtenDigest = crypto
    .createHash("sha256")
    .update(fs.readFileSync(destinationFile))
    .digest("hex");
  if (writtenDigest !== report.digest) {
    throw new Error("Post-write integrity verification failed");
  }

  console.log(
    `Verified & wrote ${destinationFile} (${report.width}x${report.height}, ${report.totalBytes} B, ${report.chunkCount} chunks, sha256:${report.digest.slice(0, 12)})`
  );
}

emitVerifiedFrontPage();
