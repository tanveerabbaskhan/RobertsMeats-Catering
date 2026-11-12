// Generates a minimal 32x32 favicon.ico from scratch (pure Node, no deps)
// Writes a 1-frame ICO with a 32x32 BMP containing the Roberts "R" logo
// Run: node scripts/gen-favicon.mjs

import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, '../public/favicon.ico');

// 32x32 BGRA pixel buffer — red (#981e2a) background, cream "R" stroke
const W = 32, H = 32;
const pixels = new Uint8Array(W * H * 4);

const red = [0x2a, 0x1e, 0x98, 0xff];   // BGRA for #981e2a
const cream = [0xd4, 0xe9, 0xf7, 0xff]; // BGRA for #f7e9d4

// Fill all with red
for (let i = 0; i < W * H; i++) {
  pixels.set(red, i * 4);
}

// Simple pixel "R" glyph at ~8x14px centered
const rPixels = [
  [8,8],[9,8],[10,8],[11,8],[12,8],
  [8,9],[13,9],
  [8,10],[13,10],
  [8,11],[13,11],
  [8,12],[12,12],
  [8,13],[9,13],[10,13],[11,13],
  [8,14],[12,14],
  [8,15],[13,15],
  [8,16],[14,16],
  [8,17],[15,17],
  [8,18],[16,18],
];
for (const [x, y] of rPixels) {
  if (x < W && y < H) pixels.set(cream, (y * W + x) * 4);
}

// BMP header for 32x32 BGRA
const bmpSize = 40 + W * H * 4;
const bmp = Buffer.alloc(bmpSize);
bmp.writeUInt32LE(40, 0);           // header size
bmp.writeInt32LE(W, 4);            // width
bmp.writeInt32LE(-H, 8);           // negative height = top-down
bmp.writeUInt16LE(1, 12);          // color planes
bmp.writeUInt16LE(32, 14);         // bits per pixel
bmp.writeUInt32LE(0, 16);          // no compression
bmp.writeUInt32LE(W * H * 4, 20);  // image size
Buffer.from(pixels).copy(bmp, 40);

// ICO container: 1 image entry
const icoHeader = Buffer.alloc(6);
icoHeader.writeUInt16LE(0, 0);  // reserved
icoHeader.writeUInt16LE(1, 2);  // type: ICO
icoHeader.writeUInt16LE(1, 4);  // 1 image

const dirEntry = Buffer.alloc(16);
dirEntry.writeUInt8(32, 0);         // width
dirEntry.writeUInt8(32, 1);         // height
dirEntry.writeUInt8(0, 2);          // color count
dirEntry.writeUInt8(0, 3);          // reserved
dirEntry.writeUInt16LE(1, 4);       // color planes
dirEntry.writeUInt16LE(32, 6);      // bits per pixel
dirEntry.writeUInt32LE(bmpSize, 8); // image data size
dirEntry.writeUInt32LE(22, 12);     // offset to image data (6+16)

const ico = Buffer.concat([icoHeader, dirEntry, bmp]);
writeFileSync(outPath, ico);
console.log(`favicon.ico written (${ico.length} bytes) → ${outPath}`);
