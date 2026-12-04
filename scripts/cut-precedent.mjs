// Usage: node scripts/cut-precedent.mjs <render.jpg> <out.png> (2026-12-04, the Certified Pre-Owned cards)
// The Precedent renders without their off-white backdrop: the backdrop's light taken out of every pixel (each pixel
// read as the cart over the backdrop), so the cart, its glass and its soft shadow keep their look on the page's own
// off-white, with no box around them. Anything lighter than the backdrop (the floor's glow) goes fully see-through
import sharp from 'sharp';
const [src, out] = process.argv.slice(2);
const { data, info } = await sharp(src).resize({ width: 1600 }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height, N = W * H;
// the backdrop: the corners' average
const corner = i => [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]];
const corners = [0, W - 1, (H - 1) * W, N - 1].map(corner);
const bg = [0, 1, 2].map(c => corners.reduce((s, p) => s + p[c], 0) / 4);
const rgba = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) {
    const p = [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]];
    // how much of the backdrop shows through: the channel that lets least through decides
    let a = 1 - Math.min(...p.map((v, c) => Math.min(1, v / bg[c])));
    if (a < 0.015) a = 0;
    for (let c = 0; c < 3; c++) rgba[i * 4 + c] = a ? Math.max(0, Math.min(255, Math.round((p[c] - (1 - a) * bg[c]) / a))) : 0;
    rgba[i * 4 + 3] = Math.round(a * 255);
}
await sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).png({ compressionLevel: 9 }).toFile(out);
console.log(out, W, H, 'backdrop', bg.map(Math.round).join(','));
