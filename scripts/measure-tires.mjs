// Each build photo's own tires, measured (2026-12-26, the user's ask: the photo's old tire showed past a new wheel,
// layered). For each photo in WHEEL_SPOTS (app.js): its near front, near rear and far front tire, as the dark pixels
// around each that aren't the cart's (its cut-out, scripts/build-lift.mjs), within an oval about the tire; printed as
// [left, top, right, bottom] for WHEEL_TIRE_BOXES in app.js, which sizes a whole new wheel to cover the old tire.
// Run: node scripts/measure-tires.mjs
import fs from 'node:fs';
import sharp from 'sharp';

const W = 1600, H = 1200;
const src = fs.readFileSync('app.js', 'utf8');
const block = src.slice(src.indexOf('const WHEEL_SPOTS = {'), src.indexOf('// Lifted, on the build panel'));
const SPOTS = new Function(`${block}; return WHEEL_SPOTS;`)();
const out = {};
for (const [photo, spot] of Object.entries(SPOTS)) {
    const file = ['jpg', 'png'].map(e => `image/Products/builds/${photo}.${e}`).find(f => fs.existsSync(f));
    if (!file) continue;
    const rgb = await sharp(file).resize(W, H).removeAlpha().raw().toBuffer();
    const cutFile = `image/Products/builds/lifted/${photo}-cut.png`;
    const cut = fs.existsSync(cutFile) ? await sharp(cutFile).resize(W, H).ensureAlpha().extractChannel(3).raw().toBuffer() : null;
    const lum = i => 0.299 * rgb[i * 3] + 0.587 * rgb[i * 3 + 1] + 0.114 * rgb[i * 3 + 2];
    // A box about each tire (its tread shows to the right of its rim), and its rim's lip (light, taken whole)
    const boxes = spot.wheels.map(([cx, cy, rx, ry], n) => {
        const hh = ry / spot.fill, left = Math.max(rx + hh * 0.18, n ? (spot.rearTire || 0) : 0);
        return { box: [cx - left - 6, cy - hh - 8, cx + hh * 1.4 + 6, cy + hh + 12], rim: [cx, cy, rx * 1.06, ry * 1.06] };
    });
    if (spot.farFront) {
        const [cx, cy, rx, ry] = spot.farFront, [bx, , , , ty, bottom] = spot.farHid;
        boxes.push({ box: [Math.min(bx, cx - rx * 1.4) - 20, ty - 6, cx + rx * 3.9, bottom + 14], rim: [cx, cy, rx * 1.06, ry * 1.06] });
    }
    out[photo] = boxes.map(({ box: [x0, y0, x1, y1], rim: [rcx, rcy, rrx, rry] }) => {
        let l = W, t = H, r = 0, b = 0;
        for (let y = Math.max(0, Math.floor(y0)); y < Math.min(H, Math.ceil(y1)); y++) for (let x = Math.max(0, Math.floor(x0)); x < Math.min(W, Math.ceil(x1)); x++) {
            const i = y * W + x;
            if (cut && cut[i] > 96) continue;
            const inRim = ((x - rcx) / rrx) ** 2 + ((y - rcy) / rry) ** 2 <= 1;
            const ex = (x - (x0 + x1) / 2) / ((x1 - x0) / 2), ey = (y - (y0 + y1) / 2) / ((y1 - y0) / 2);
            if (!inRim && (ex * ex + ey * ey > 1.08 || lum(i) >= 110)) continue;
            l = Math.min(l, x); t = Math.min(t, y); r = Math.max(r, x); b = Math.max(b, y);
        }
        return [l, t, r, b];
    });
}
console.log(Object.entries(out).map(([k, v]) => `    '${k}': ${JSON.stringify(v).replace(/,/g, ', ')}`).join(',\n'));
