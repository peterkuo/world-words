// Generates minimalist archival paper-card PNG icons for World Words (zero external dependencies).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), input, u32(crc32(input))]);
}

function blend(bg, fg, alpha) {
  const a = Math.max(0, Math.min(1, alpha));
  return [
    Math.round(bg[0] * (1 - a) + fg[0] * a),
    Math.round(bg[1] * (1 - a) + fg[1] * a),
    Math.round(bg[2] * (1 - a) + fg[2] * a)
  ];
}

function sdRoundedBox(px, py, bx, by, r) {
  const qx = Math.abs(px) - bx + r;
  const qy = Math.abs(py) - by + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

function sdSegment(px, py, ax, ay, bx, by) {
  const pax = px - ax, pay = py - ay;
  const bax = bx - ax, bay = by - ay;
  const h = Math.max(0, Math.min(1, (pax * bax + pay * bay) / (bax * bax + bay * bay)));
  return Math.hypot(pax - bax * h, pay - bay * h);
}

const bgPaper = [0x3b, 0x52, 0x44]; // calm moss-slate cover
const cardCream = [0xf8, 0xf4, 0xec]; // warm cotton card
const ink = [0x26, 0x21, 0x1c];
const warmGold = [0xc2, 0x9b, 0x5c]; // soft light glint

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const raw = Buffer.alloc((n * 3 + 1) * n);
  const aa = 1.6 / n;
  for (let y = 0; y < n; y++) {
    const rowOffset = y * (n * 3 + 1);
    raw[rowOffset] = 0;
    for (let x = 0; x < n; x++) {
      const u = (x + 0.5) / n - 0.5;
      const v = (y + 0.5) / n - 0.5;
      let col = bgPaper;

      // Subtle rotated back card for layered paper depth
      const cos = Math.cos(-0.11), sin = Math.sin(-0.11);
      const bu = u * cos - v * sin + 0.015;
      const bv = u * sin + v * cos + 0.01;
      const dBack = sdRoundedBox(bu, bv, 0.255, 0.315, 0.04);
      if (dBack < aa) col = blend(col, [0xe6, 0xdf, 0xd1], 0.45 * (0.5 - dBack / aa + 0.5));

      // Front paper card
      const dCard = sdRoundedBox(u, v, 0.255, 0.315, 0.04);
      col = blend(col, cardCream, 0.5 - dCard / (aa * 1.2));

      // Inner warm serif-like spark (four-ray subtle glint representing light through leaves)
      const gcx = 0, gcy = -0.055;
      const gx = u - gcx, gy = v - gcy;
      const dRayV = sdSegment(gx, gy, 0, -0.095, 0, 0.095) - 0.012;
      const dRayH = sdSegment(gx, gy, -0.085, 0, 0.085, 0) - 0.012;
      const dDot = Math.hypot(gx, gy) - 0.036;
      const dGlint = Math.min(dRayV, dRayH, dDot);
      if (dGlint < aa) col = blend(col, warmGold, 0.5 - dGlint / aa);

      // Minimalist hairline word rules near bottom of the card
      const dLine1 = sdSegment(u, v, -0.13, 0.135, 0.13, 0.135) - 0.012;
      const dLine2 = sdSegment(u, v, -0.08, 0.195, 0.08, 0.195) - 0.009;
      if (dLine1 < aa) col = blend(col, ink, 0.85 * (0.5 - dLine1 / aa));
      if (dLine2 < aa) col = blend(col, ink, 0.48 * (0.5 - dLine2 / aa));

      const px = rowOffset + 1 + x * 3;
      raw[px] = col[0];
      raw[px + 1] = col[1];
      raw[px + 2] = col[2];
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync(`icons/app-${n}.png`, png);
}
console.log('Generated icons/app-180.png, app-192.png, app-512.png');
