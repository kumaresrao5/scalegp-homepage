// Builds the site icons from public/logo.png: the logo's own "S" in white and
// its red dot on an ink square. Run: node scripts/make-icons.mjs
// Writes src/app/icon.png (512), src/app/apple-icon.png (180), src/app/favicon.ico (16/32/48).
import sharp from "sharp";
import { writeFileSync } from "node:fs";

const LOGO = "public/logo.png";
const INK = "#16223E"; // cobalt ink (DESIGN.md)
const RED = { r: 255, g: 77, b: 58 }; // #FF4D3A

// Glyph boxes in the 2000x364 logo.
const S = { left: 16, top: 0, width: 298, height: 364 };
const DOT = { left: 1900, top: 272, width: 82, height: 82 };

async function glyph(box, size, color) {
  // The logo's alpha is the glyph shape; recolour it.
  const alpha = await sharp(LOGO).extract(box).extractChannel("alpha").resize(size.w, size.h).toBuffer();
  return sharp({ create: { width: size.w, height: size.h, channels: 3, background: color } })
    .joinChannel(alpha)
    .png()
    .toBuffer();
}

async function icon(px, { rounded }) {
  const r = rounded ? Math.round(px * 0.22) : 0;
  const tile = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}"><rect width="${px}" height="${px}" rx="${r}" fill="${INK}"/></svg>`);
  const sh = Math.round(px * 0.64);
  const sw = Math.round((sh * S.width) / S.height);
  const d = Math.round(px * 0.15);
  const gap = Math.round(px * 0.03);
  const total = sw + gap + d;
  const left = Math.round((px - total) / 2);
  const top = Math.round((px - sh) / 2);
  return sharp(tile)
    .composite([
      { input: await glyph(S, { w: sw, h: sh }, "#FFFFFF"), left, top },
      { input: await glyph(DOT, { w: d, h: d }, RED), left: left + sw + gap, top: top + sh - d },
    ])
    .png()
    .toBuffer();
}

// ICO with PNG entries (supported by every current browser).
function ico(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const dir = [];
  for (const { size, buf } of pngs) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += buf.length;
    dir.push(e);
  }
  return Buffer.concat([header, ...dir, ...pngs.map((p) => p.buf)]);
}

writeFileSync("src/app/icon.png", await icon(512, { rounded: true }));
writeFileSync("src/app/apple-icon.png", await icon(180, { rounded: false })); // iOS rounds it
const small = [];
for (const size of [16, 32, 48]) small.push({ size, buf: await icon(size, { rounded: true }) });
writeFileSync("src/app/favicon.ico", ico(small));
console.log("icons written");
