import QR from "./vendor/qr.cjs";
import { deflateSync } from "node:zlib";

function matrix(url) {
  if (!/^https:\/\/[a-z0-9-]+\.here\.now\/$/.test(url)) throw Error("Expected a verified here.now URL");
  const q = QR(0, "Q");
  q.addData(url, "Byte");
  q.make();
  return q;
}
export function qr(url) {
  return matrix(url).createSvgTag({ cellSize: 10, margin: 40 });
}

const u32 = (x) => {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(x >>> 0);
  return b;
};
function chunk(name, payload) {
  const data = Buffer.concat([Buffer.from(name), payload]);
  let crc = 0xffffffff;
  for (const b of data) {
    crc ^= b;
    for (let k = 0; k < 8; k++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return Buffer.concat([u32(payload.length), data, u32(~crc)]);
}
// Integer scale, monochrome modules and a four-module quiet zone for camera scanning.
export function qrPNG(url) {
  const q = matrix(url),
    count = q.getModuleCount(),
    scale = 16,
    side = (count + 8) * scale;
  const rows = Buffer.alloc(side * (side + 1), 255);
  for (let y = 0; y < side; y++) rows[y * (side + 1)] = 0;
  for (let i = 0; i < count; i++)
    for (let j = 0; j < count; j++)
      if (q.isDark(i, j)) {
        for (let y = 0; y < scale; y++) {
          const start = ((i + 4) * scale + y) * (side + 1) + 1 + (j + 4) * scale;
          rows.fill(0, start, start + scale);
        }
      }
  return Buffer.concat([
    Buffer.from("89504e470d0a1a0a", "hex"),
    chunk("IHDR", Buffer.concat([u32(side), u32(side), Buffer.from([8, 0, 0, 0, 0])])),
    chunk("IDAT", deflateSync(rows, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}
