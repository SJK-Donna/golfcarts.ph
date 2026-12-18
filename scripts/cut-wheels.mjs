// The 12" wheels on street tires, cut from their photos' white backdrop for the build panel's cart photo (app.js
// buildPanelWheels, a `whole` wheel; 2026-12-09, the user's report: cut by brightness, a chrome rim's highlights were
// taken for backdrop and showed white). The backdrop is the white, and the light grey floor shadow under the tire,
// reached from the photo's edges (the tire is far darker), so a bright part inside the wheel stays; the wheel's outermost pixel (blended with the white) goes, and the next is half see-through.
// The Kruizer and Kraken photos (and the 14" Nokken with chrome inserts' one) show two wheels (2026-12-10, the user's
// reports: changing the tire changed nothing): the one on the right, turned as the 215/35 photos' wheel is, is cut out
// by its outline (an ellipse through its top, right edge and the tire's bottom, above its floor shadow), and its
// tire's face [cx, cy, rx, ry], the photo's size and the wheel's outline box [left, top, right, bottom] are printed
// for app.js PAIR_FACES. (The 215/35 wheels' box, the same in each photo, is printed as BOX_215.)
//
// The 12" wheels on the 23x10.5-12 off-road tire (2026-12-17, the user's ask: the tire shown wasn't the tire chosen): one
// wheel each, cut as the 215/35 ones are; shot nearer face-on than those, so each one's wheel is measured from its
// outline: its face [cx, cy, rx, ry] (the tire's height; as wide as the rim's ellipse is, RATIO_23105, a wheel's rim and
// tire face being circles in one plane), the photo's size and the outline box, printed for app.js FACES_23105.
//
//   node scripts/cut-wheels.mjs [text]   image/Options/wheel-<size>-<rim>[-<tire>].jpg -> image/Options/cut/, the same name
//                                        .png (only the names with text in them, when it's given)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const src = 'image/Options', out = path.join(src, 'cut');
fs.mkdirSync(out, { recursive: true });
const faces = {}, boxes215 = {}, faces23105 = {};
// (the rim's width over its height in these photos, measured on their rims' lips: 0.85 to 0.88)
const RATIO_23105 = 0.86;
for (const f of fs.readdirSync(src).filter(f => /^wheel-(12-.+-(215|kruizer|kraken|23105)|14-.+-kraken|14-nokken-chrome)\.jpg$/.test(f) && f.includes(process.argv[2] || ''))) {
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
    if (!/-(215|23105)\.jpg$/.test(f)) {
        // each column's top and bottom; the two wheels meet at the lowest point of the top edge, in the middle
        const top = [], bot = [];
        for (let x = 0; x < w; x++) {
            let t = -1, b = -1;
            for (let y = 0; y < h; y++) if (!bg[y * w + x]) { t = y; break; }
            for (let y = h - 1; y >= 0; y--) if (!bg[y * w + x]) { b = y; break; }
            top.push(t); bot.push(b);
        }
        let L = 0, R = w - 1;
        while (top[L] < 0) L++;
        while (top[R] < 0) R--;
        let split = L, low = -1;
        for (let x = Math.round(L + (R - L) * 0.3); x < L + (R - L) * 0.7; x++) if (top[x] > low) { low = top[x]; split = x; }
        let T = 1e9, cx = 0, B = 0;
        for (let x = split; x <= R; x++) { if (top[x] >= 0 && top[x] < T) T = top[x]; if (bot[x] > B) B = bot[x]; }
        // (the middle of the top: a photo that crops the tire's top has a flat run there)
        const tops = []; for (let x = split; x <= R; x++) if (top[x] >= 0 && top[x] <= T + 1) tops.push(x);
        cx = Math.round((tops[0] + tops[tops.length - 1]) / 2);
        B -= 10; // (the dark floor shadow under the tire)
        const ocy = (T + B) / 2, orx = R - cx, ory = (B - T) / 2;
        for (let i = 0; i < n; i++) { const dx = (i % w - cx) / orx, dy = (Math.floor(i / w) - ocy) / ory; if (dx * dx + dy * dy > 1) bg[i] = 1; }
        const fry = ory, frx = Math.round(fry * 0.58);
        faces[f.replace(/^wheel-|\.jpg$/g, '')] = [R - frx, Math.round(ocy), frx, Math.round(fry), w, h, [cx - orx, T, R, B]];
    }
    else {
        // the tire's darker contact shadow on the floor (grey, lighter than the tire): backdrop too, from the backdrop
        // up to the tire's bottom (2026-12-10: it showed as a grey patch under the cart's wheel)
        let bottom = 0; for (let i = 0; i < n; i++) if (!bg[i]) bottom = Math.floor(i / w);
        const sh = []; for (let i = 0; i < n; i++) if (bg[i]) sh.push(i);
        while (sh.length) {
            const i = sh.pop(), x = i % w;
            for (const j of [x > 0 && i - 1, x < w - 1 && i + 1, i >= w && i - w, i < n - w && i + w]) {
                if (j === false || bg[j] || Math.floor(j / w) < bottom - 30) continue;
                if (Math.min(data[j * 3], data[j * 3 + 1], data[j * 3 + 2]) > 75) { bg[j] = 1; sh.push(j); }
            }
        }
        const box = [w, h, 0, 0];
        for (let i = 0; i < n; i++) if (!bg[i]) { const x = i % w, y = Math.floor(i / w); box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], y); box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], y); }
        if (/-23105\.jpg$/.test(f)) {
            const ry = (box[3] - box[1]) / 2, rx = ry * RATIO_23105;
            faces23105[f.replace(/^wheel-|\.jpg$/g, '')] = [Math.round(box[2] - rx), Math.round((box[1] + box[3]) / 2), Math.round(rx), Math.round(ry), w, h, box];
        }
        else boxes215[f] = box.join(',');
    }
    // how far each pixel is from the backdrop (1, 2, or more)
    const near = r => { const o = new Uint8Array(n); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (bg[i]) continue;
        for (let dy = -r; dy <= r && !o[i]; dy++) for (let dx = -r; dx <= r; dx++) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < w && yy < h && bg[yy * w + xx]) { o[i] = 1; break; } } } return o; };
    const n1 = near(1), n2 = near(2);
    const rgba = Buffer.alloc(n * 4);
    for (let i = 0; i < n; i++) {
        // (greyed to 15% of its colour, as the lift's chassis is: some photos' tires are brownish purple, and showed so
        // beside the cart's black trim; 2026-12-10, the user's report: the wheels looked edited)
        const lum = 0.299 * data[i * 3] + 0.587 * data[i * 3 + 1] + 0.114 * data[i * 3 + 2];
        for (let c = 0; c < 3; c++) rgba[i * 4 + c] = Math.round(lum + (data[i * 3 + c] - lum) * 0.15);
        rgba[i * 4 + 3] = bg[i] || n1[i] ? 0 : n2[i] ? 128 : 255;
    }
    await sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).png().toFile(path.join(out, f.replace(/\.jpg$/, '.png')));
    console.log(f);
}
console.log('PAIR_FACES', JSON.stringify(faces));
console.log('BOX_215', JSON.stringify(boxes215));
console.log('FACES_23105', JSON.stringify(faces23105));
