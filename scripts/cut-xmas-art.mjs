// Usage: node scripts/cut-xmas-art.mjs <scene.jpg> <hat.jpg> (2026-12-04, the homepage stage's Christmas dressing)
// The user's Gemini pictures, cut into see-through pieces in image/Christmas/: the Santa hat (traced, since the picture
// has it lying on gifts), the two gift piles and three corner sprays (on the plain backdrop, cut automatically).
// The hat is cut to its outline, and inside it only the backdrop's own colour goes (its white fur is nearly as light
// as the backdrop); the stage multiplies the cart and its hat onto its own backdrop, so what's left of it disappears.
// For the rest, the backdrop is the crop's border colour. Pixels like it, or a little darker and colourless (the soft shadows), that
// connect to the crop's border are the backdrop: they keep only how much darker they are (a see-through shadow), and
// snow dots and glints lighter than it go. Everything they don't reach (the art, its white fur and highlights) stays
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [scene, hatSrc] = process.argv.slice(2);
const out = path.join(root, 'image/Christmas');
fs.mkdirSync(out, { recursive: true });

// [file, name, left, top, width, height, outline (in the crop's pixels) or none]
const PIECES = [
    [scene, 'gifts-left', 861, 676, 763, 431],
    [scene, 'gifts-right', 1832, 615, 530, 394],
    [scene, 'corner-top-right', 2760, 0, 408, 310],
    [scene, 'corner-bottom-left', 0, 890, 170, 454],
    [scene, 'corner-bottom-right', 2790, 1020, 378, 324],
    [hatSrc, 'santa-hat', 1650, 340, 700, 620, [
        [62, 196], [90, 150], [150, 128], [182, 108], [230, 74], [300, 44], [380, 28], [452, 33], [522, 58], [562, 108],
        [586, 168], [594, 250], [592, 330], [588, 384], [586, 414], [598, 426], [624, 444], [640, 480], [636, 522],
        [617, 548], [575, 558], [533, 548], [503, 522], [494, 492], [470, 460], [420, 440], [350, 402], [290, 368],
        [230, 335], [170, 292], [120, 258], [80, 235], [62, 216]]]
];

const inside = (poly, x, y) => {
    let hit = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, yi] = poly[i], [xj, yj] = poly[j];
        if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) hit = !hit;
    }
    return hit;
};

for (const [file, name, left, top, width, height, poly] of PIECES) {
    const { data, info } = await sharp(file).extract({ left, top, width, height }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const W = info.width, H = info.height, N = W * H;
    // the backdrop: the border's median colour
    const border = [];
    for (let x = 0; x < W; x += 3) border.push(x, (H - 1) * W + x);
    for (let y = 0; y < H; y += 3) border.push(y * W, y * W + W - 1);
    const bg = [0, 1, 2].map(c => border.map(i => data[i * 3 + c]).sort((a, b) => a - b)[border.length >> 1]);
    const keep = new Uint8Array(N);
    for (let i = 0; i < N; i++) keep[i] = !poly || inside(poly, i % W, Math.floor(i / W)) ? 1 : 0;
    // how much darker than the backdrop (0 = backdrop or lighter, 1 = black)
    const shade = i => 1 - Math.min(...[0, 1, 2].map(c => Math.min(1, data[i * 3 + c] / bg[c])));
    const near = i => [0, 1, 2].every(c => Math.abs(data[i * 3 + c] - bg[c]) <= 7);
    const grey = i => Math.max(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]) - Math.min(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]) <= 22;
    // (inside the hat's outline, only the backdrop's own colour: the fur's shading is grey too)
    const open = i => keep[i] && (poly ? near(i) : near(i) || (grey(i) && shade(i) < 0.3) || data.slice(i * 3, i * 3 + 3).every((v, c) => v >= bg[c] - 2) && grey(i));
    const back = new Uint8Array(N), stack = [];
    for (let i = 0; i < N; i++) { const x = i % W, y = Math.floor(i / W); if (keep[i] && (x === 0 || y === 0 || x === W - 1 || y === H - 1 || (poly && !keep[i - 1]) || (poly && !keep[i + 1]) || (poly && !keep[i - W]) || (poly && !keep[i + W]))) stack.push(i); }
    while (stack.length) {
        const i = stack.pop();
        if (back[i] || !open(i)) continue;
        back[i] = 1;
        const x = i % W;
        if (x > 0) stack.push(i - 1);
        if (x < W - 1) stack.push(i + 1);
        if (i >= W) stack.push(i - W);
        if (i < N - W) stack.push(i + W);
    }
    const rgba = Buffer.alloc(N * 4);
    for (let i = 0; i < N; i++) {
        let a = 1;
        if (!keep[i]) a = 0;
        else if (back[i]) a = shade(i) < 0.02 ? 0 : shade(i);
        for (let c = 0; c < 3; c++) rgba[i * 4 + c] = a ? Math.max(0, Math.min(255, Math.round(back[i] ? (data[i * 3 + c] - (1 - a) * bg[c]) / a : data[i * 3 + c]))) : 0;
        rgba[i * 4 + 3] = Math.round(a * 255);
    }
    // an outline's edge softened by a pixel
    const img = sharp(rgba, { raw: { width: W, height: H, channels: 4 } });
    // (the hat mirrored: on the cart its pom-pom hangs off the back of the canopy, as the user's mockup has it)
    await (poly ? sharp(await img.png().toBuffer()).flop().composite([{ input: await sharp(await sharp(keep.map(v => v * 255), { raw: { width: W, height: H, channels: 1 } }).blur(1).png().toBuffer()).toBuffer(), blend: 'dest-in' }]).flop() : img)
        .png({ compressionLevel: 9 }).toFile(path.join(out, `${name}.png`));
    console.log(name, W, H, 'backdrop', bg.join(','));
}
