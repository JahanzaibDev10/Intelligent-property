import fs from "fs";
import zlib from "zlib";

const size = 180; // apple-touch-icon
const icoSize = 32;

function drawIcon(pixels, s) {
  const bg = [26, 46, 40];
  const gold = [201, 162, 75];
  const cream = [245, 241, 232];
  const scale = s / 32;

  for (let y = 0; y < s; y++) {
    for (let x = 0; x < s; x++) {
      let r = bg[0],
        g = bg[1],
        b = bg[2],
        a = 255;
      const cx = s / 2;
      const cy = s / 2;
      const radius = s / 2 - 1;
      const dist = Math.hypot(x - cx + 0.5, y - cy + 0.5);
      if (dist > radius) a = 0;

      const nx = x / scale;
      const ny = y / scale;

      // gold border ring
      if (dist > radius - 1.5 * scale && dist <= radius) {
        r = gold[0];
        g = gold[1];
        b = gold[2];
        a = 115;
      }

      // roof line
      const roofBase = 7;
      const roofY = roofBase + (Math.abs(nx - 16) / 10) * 5;
      if (ny >= roofY && ny < roofY + 2.5 && nx >= 6 && nx <= 25) {
        r = gold[0];
        g = gold[1];
        b = gold[2];
        a = 255;
      }

      // house body outline
      if (ny >= 14 && ny <= 25 && nx >= 8.5 && nx <= 22.5) {
        const onEdge =
          ny < 15 || ny > 24 || nx < 9.5 || nx > 21.5;
        if (onEdge) {
          r = cream[0];
          g = cream[1];
          b = cream[2];
          a = 255;
        }
      }

      pixels.push(a, r, g, b);
    }
  }
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const chunk = Buffer.concat([Buffer.from(type), data]);
  let crc = 0xffffffff;
  const c = Buffer.concat([Buffer.from(type), data]);
  for (let i = 0; i < c.length; i++) {
    crc ^= c[i];
    for (let j = 0; j < 8; j++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE((crc ^ 0xffffffff) >>> 0);
  return Buffer.concat([len, chunk, crcBuf]);
}

function toPng(s) {
  const pixels = [];
  drawIcon(pixels, s);
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(s, 0);
  ihdr.writeUInt32BE(s, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const raw = Buffer.alloc((s * 4 + 1) * s);
  for (let y = 0; y < s; y++) {
    raw[y * (s * 4 + 1)] = 0;
    for (let x = 0; x < s; x++) {
      const i = (y * s + x) * 4;
      const o = y * (s * 4 + 1) + 1 + x * 4;
      raw[o] = pixels[i];
      raw[o + 1] = pixels[i + 1];
      raw[o + 2] = pixels[i + 2];
      raw[o + 3] = pixels[i + 3];
    }
  }
  const idat = zlib.deflateSync(raw);
  return Buffer.concat([
    sig,
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", idat),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);
}

function toIco(png) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  const entry = Buffer.alloc(16);
  entry[0] = icoSize;
  entry[1] = icoSize;
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(png.length, 8);
  entry.writeUInt32LE(22, 12);
  return Buffer.concat([header, entry, png]);
}

const applePng = toPng(size);
const icoPng = toPng(icoSize);
fs.writeFileSync("public/apple-touch-icon.png", applePng);
fs.writeFileSync("public/favicon.ico", toIco(icoPng));
console.log("Generated public/apple-touch-icon.png and public/favicon.ico");
