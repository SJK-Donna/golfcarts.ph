// The 12" wheels on street tires, cut from their photos' white backdrop for the build panel's cart photo (app.js
// buildPanelWheels, a `whole` wheel; 2026-12-09, the user's report: cut by brightness, a chrome rim's highlights were
// taken for backdrop and showed white). The backdrop is the white, and the light grey floor shadow under the tire,
// reached from the photo's edges (the tire is far darker), so a bright part inside the wheel stays; the wheel's outermost pixel (blended with the white) goes, and the next is half see-through.
//
//   node scripts/cut-wheels.mjs     image/Options/wheel-12-<rim>-215.jpg -> image/Options/cut/wheel-12-<rim>-215.png
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const src = 'image/Options', out = path.join(src, 'cut');
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(src).filter(f => /^wheel-12-.+-215\.jpg$/.test(f))) {
    const { data, info } = await sharp(path.join(src, f)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const { width: w, height: h } = info, n = w * h;
    const white = i => Math.min(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]) > 130; // (and the floor shadow, light grey)
    // the backdrop: light, joined to the edge
    const bg = new Uint8Array(n), stack = [];
    for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
    for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
    while (stack.length) {
        const i = stack.pop();
        if (bg[i] || !white(i)) continue;
        bg[i] = 1;
        const x = i % w;
        if (x > 0) stack.push(i - 1);
        if (x < w - 1) stack.push(i + 1);
        if (i >= w) stack.push(i - w);
        if (i < n - w) stack.push(i + w);
    }
    // how far each pixel is from the backdrop (1, 2, or more)
    const near = r => { const o = new Uint8Array(n); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (bg[i]) continue;
        for (let dy = -r; dy <= r && !o[i]; dy++) for (let dx = -r; dx <= r; dx++) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < w && yy < h && bg[yy * w + xx]) { o[i] = 1; break; } } } return o; };
    const n1 = near(1), n2 = near(2);
    const rgba = Buffer.alloc(n * 4);
    for (let i = 0; i < n; i++) {
        for (let c = 0; c < 3; c++) rgba[i * 4 + c] = data[i * 3 + c];
        rgba[i * 4 + 3] = bg[i] || n1[i] ? 0 : n2[i] ? 128 : 255;
    }
    await sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).png().toFile(path.join(out, f.replace(/\.jpg$/, '.png')));
    console.log(f);
}
