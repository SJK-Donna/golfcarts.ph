// The lifted look for the build panel's cart photo (2026-12-03, the user's choice: "detach the fender and wheel, then
// attach the lift"). The lifted chassis photo (image/Products/builds/lifted/chassis-source.jpg: GC lift, off-road tires,
// shot from the same side and nearly the same angle as the build photos) is placed under each build photo's camera, its
// near wheels on the photo's near wheels; the cart above the wheels is then shown raised over it (app.js LIFT_SPOTS).
// Output, in image/Products/builds/lifted/:
//   <camera>-chassis.png   the chassis's wheels, fenders and lift kit, at the build photos' size (1600 x 1200), greyed to
//                          the carts' black trim; its body parts above the wheels are left out (the cart's own cover them)
//   <camera>-chassis-street.png   the same, its far rear tire a street tire (under a whole 12" wheel on a street tire)
//   <photo>-cut.png        which of the build photo is kept over it (opaque): the cart, without its wheels, the backdrop
//                          or what is below the body
//   <camera>-guard.png,    the lift add-ons (2026-12-03, the user's choice: shown or not with their ticks), cut from the
//   <camera>-step.png      lifted render with them fitted (accessories-source.jpg) and placed on the cart's body, at the
//                          photo's size; drawn over the raised cart
//
//   node scripts/build-lift.mjs          writes them
//   node scripts/build-lift.mjs <dir>    also writes each lifted photo (unpainted) into <dir>, to check
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'image/Products/builds/lifted');
const W = 1600, H = 1200;

// Per camera: the chassis's scale [x, y] and where its photo's top left goes (`at`), each of its near tires (centres
// 626,630 front, 178,554 rear, in its photo) in the photo's arch once raised; a camera more front-on than the chassis
// photo (a shorter wheelbase on screen) takes it narrower. Then the cut under the body (keep y < cut(x)), the photo's
// tires taken out [cx, cy, rx, ry, how far up into the arch, and for a tire that shows past the body, the bottom edge of
// the body over it, traced: the cut stays below it], and the lift (px)
const CAMERAS = {
    'golfer-2-2-pro': {
        photos: ['golfer-2-2-pro', 'golfer-2-2-pro-striped', 'golfer-2-2-pro-golfer', 'golfer-2-2-pro-golfer-striped'],
        scale: [1.22, 1.22], at: [161, 196], lift: 70,
        guard: [[1000, 742], [1258, 780]], step: [[485, 883], [825, 890]],
        cut: x => x < 300 ? 830 : x < 480 ? 930 : x < 830 ? 885 : x < 1090 ? 930 : x < 1250 ? 988 : x < 1262 ? 980 : x < 1272 ? 972 : x < 1282 ? 960 : 930, // the front apron whole, to its rounded corner
        holes: [[952, 1008, 136, 162, 1], [395, 892, 84, 106, 1], [1330, 945, 104, 144, 1, [[1287, 985], [1288, 867], [1315, 835], [1345, 807]]]]
    },
    'golfer-2-2': {
        photos: ['golfer-2-2-scratch'], // (the Golf build isn't offered a lift)
        scale: [1.027, 1.15], at: [182, 210], far: [88, -17], lift: 45,
        // (the guard re-placed 2026-12-09: the headlight's lower outer corner and the badge's right end, measured on the photo)
        guard: [[900, 708], [1176, 737], 0.95], step: [[445, 868], [740, 875]],
        cut: x => x < 300 ? 760 : x < 440 ? 900 : x < 740 ? 870 : x < 960 ? 900 : x < 1000 ? 915 : x < 1203 ? 950 : 900, // the front apron whole
        // The far front hole stays below the apron's right edge and the bumper's lower edge (re-traced 2026-12-03)
        holes: [[850, 972, 120, 146, 1], [378, 862, 74, 120, 1], [1252, 925, 120, 148, 1, [[1132, 950], [1192, 950], [1200, 944], [1203, 930], [1203, 840], [1210, 834], [1220, 825], [1245, 810], [1260, 797], [1270, 790], [1292, 762]]]]
    },
    // The roll-out (2026-12-03): the Golfer 2 is on the same frame as the 2+2, so its cameras take the 2+2 fits scaled
    // by their tire spacing
    'golfer-2-pro': {
        photos: ['golfer-2-pro'],
        scale: [1.15, 1.15], at: [139, 205], lift: 66,
        guard: [[882, 721], [1151, 767], 0.85], step: [[450, 880], [765, 888]],
        cut: x => x < 280 ? 830 : x < 450 ? 930 : x < 760 ? 945 : x < 1000 ? 930 : x < 1205 ? 950 : 930,
        holes: [[885, 970, 130, 150, 1], [353, 865, 98, 118, 1], [1235, 905, 115, 130, 1, [[1132, 945], [1195, 945], [1202, 938], [1205, 925], [1205, 840], [1215, 832], [1240, 805], [1262, 778], [1275, 760]]]]
    },
    'golfer-2-scratch': {
        photos: ['golfer-2-scratch-right'],
        scale: [1.24, 1.2], at: [155, 226], lift: 71,
        guard: [[945, 763], [1235, 812], 0.85], step: [[468, 925], [828, 935]],
        cut: x => x < 290 ? 860 : x < 470 ? 985 : x < 800 ? 990 : x < 1070 ? 985 : x < 1298 ? 995 : 985,
        holes: [[959, 1025, 140, 155, 1], [372, 925, 100, 118, 1], [1322, 962, 118, 130, 1, [[1220, 995], [1288, 995], [1295, 988], [1298, 975], [1298, 885], [1310, 872], [1320, 855], [1345, 830], [1365, 812], [1378, 790]]]]
    },
    // Lifestyle 2: its photo is used for the Signature and Elite (recolor.js)
    'lifestyle-2': {
        photos: ['lifestyle-2-essential'],
        scale: [1.18, 1.15], at: [16, 238], lift: 66,
        guard: [[780, 756], [1049, 802], 0.85], step: [[310, 890], [670, 900]],
        cut: x => x < 135 ? 820 : x < 310 ? 960 : x < 400 ? 935 : x < 670 ? 965 : x < 1000 ? 960 : x < 1103 ? 985 : 960,
        holes: [[791, 1003, 130, 150, 1], [220, 900, 92, 110, 1], [1117, 939, 112, 122, 1, [[1010, 985], [1093, 985], [1100, 978], [1103, 965], [1103, 870], [1112, 862], [1130, 845], [1150, 825], [1162, 800]]]]
    },
    // The 4-seaters: the chassis stretched to their wheelbase; the side step drawn out to it, no thicker (its ky)
    'golfer-4-scratch': {
        photos: ['golfer-4-scratch', 'golfer-4-pro-aligned'],
        scale: [1.24, 1.2], at: [228, 179], stretch: [177, -12], lift: 71,
        guard: [[1025, 725], [1315, 774], 0.85], step: [[318, 835], [900, 905], 0.61],
        cut: x => x < 145 ? 800 : x < 310 ? 940 : x < 850 ? 895 + (x - 300) * 0.127 : x < 1240 ? 960 : x < 1380 ? 978 : 960,
        holes: [[1032, 978, 142, 158, 1], [225, 864, 95, 118, 1], [1400, 928, 125, 135, 1, [[1290, 975], [1370, 975], [1377, 968], [1380, 955], [1380, 850], [1392, 838], [1410, 822], [1432, 805], [1452, 785]]]]
    },
    // The sales team's 4-seater photos (recolor.js IMAGES; Golfer 4 Scratch and Pro, Lifestyle 4 Signature): one camera,
    // the cart a little smaller than in the older photos
    'images-4': {
        photos: ['golfer-4-scratch-green', 'golfer-4-pro-orange', 'golfer-4-pro-striped', 'lifestyle-4-signature-green', 'lifestyle-4-signature-plain'],
        scale: [1.173, 1.135], at: [258, 220], stretch: [178, -14], lift: 67,
        guard: [[1012, 734], [1287, 780], 0.85], step: [[340, 832], [893, 902], 0.64],
        cut: x => x < 180 ? 790 : x < 335 ? 930 : x < 850 ? 890 + (x - 330) * 0.13 : x < 1205 ? 955 : x < 1360 ? 960 : 950,
        holes: [[1018, 975, 135, 148, 1], [254, 866, 88, 110, 1], [1365, 926, 120, 130, 1, [[1270, 958], [1350, 958], [1357, 950], [1360, 938], [1360, 848], [1372, 838], [1390, 822], [1405, 805], [1418, 785]]]]
    }
};

// The Golfer 4 Pro photo: the Scratch photo's camera, 6 px left and 1 up (build-color-masks.mjs ALIGNED)
const shiftCamera = (cam, dx, dy, photos) => ({
    ...cam, photos, at: [cam.at[0] + dx, cam.at[1] + dy],
    guard: [[cam.guard[0][0] + dx, cam.guard[0][1] + dy], [cam.guard[1][0] + dx, cam.guard[1][1] + dy], cam.guard[2]],
    step: [[cam.step[0][0] + dx, cam.step[0][1] + dy], [cam.step[1][0] + dx, cam.step[1][1] + dy], cam.step[2]],
    cut: x => cam.cut(x - dx) + dy,
    holes: cam.holes.map(([cx, cy, rx, ry, up, body]) => [cx + dx, cy + dy, rx, ry, up, body && body.map(([x, y]) => [x + dx, y + dy])])
});
CAMERAS['golfer-4-pro'] = shiftCamera(CAMERAS['golfer-4-scratch'], -6, -1, ['golfer-4-pro']);
// The Lifestyle 4+2 photos (2026-12-03): the sales team's 4-seater camera, the same frame; their rear seat's footrest whole
CAMERAS['lifestyle-4-2'] = { ...shiftCamera(CAMERAS['images-4'], 0, 0, ['lifestyle-4-2-signature', 'lifestyle-4-2-signature-plain', 'lifestyle-4-2-elite', 'lifestyle-4-2-elite-striped']) };
CAMERAS['lifestyle-4-2'].cut = x => x < 180 ? 815 : CAMERAS['images-4'].cut(x);
// The Lifestyle 4 photos (Essential, Signature, Elite: one camera): the Golfer 4 cart and camera, 25 px further left
CAMERAS['lifestyle-4'] = shiftCamera(CAMERAS['golfer-4-scratch'], -25, 0, ['lifestyle-4-essential', 'lifestyle-4-signature', 'lifestyle-4-elite']);

// A traced edge's y at x (flat past its ends)
const lineAt = (pts, x) => {
    if (x <= pts[0][0]) return pts[0][1];
    for (let k = 1; k < pts.length; k++) if (x <= pts[k][0]) {
        const [x0, y0] = pts[k - 1], [x1, y1] = pts[k];
        return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
    }
    return pts[pts.length - 1][1];
};

// The chassis photo's near tires (front, rear), just inside their outline
const TIRES = [[625, 655, 118, 128], [165, 567, 66, 116]];
const inEllipse =(x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;

// (with a rim render, `rim`: only its near wheels, to lay over the chassis layer)
// (`streetRear`: the chassis under a whole 12" wheel on a street tire, 2026-12-10, the user's report: the far rear tire under
// the cart stayed knobby: its far rear tire from a street-tire render of the same scene, the black-rimmed one)
const FAR_REAR = [470, 600, 52, 46];
async function chassisLayer(cam, rim, streetRear) {
    const { data, info } = await sharp(path.join(dir, rim ? `rims/${rim}.jpg` : 'chassis-source.jpg')).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    if (streetRear) {
        const other = await sharp(path.join(dir, 'rims/gridlock-gloss-225.jpg')).ensureAlpha().raw().toBuffer();
        for (let i = 0; i < data.length; i += 4) { const p = i / 4; if (inEllipse(p % info.width, (p / info.width) | 0, ...FAR_REAR)) other.copy(data, i, i, i + 4); }
    }
    // (a street-tire render also brings its far front tire, over the chassis's off-road one: kept where either photo has tire)
    const street = /-(morpheus|225)$/.test(rim || '') && (await sharp(path.join(dir, 'chassis-source.jpg')).ensureAlpha().raw().toBuffer());
    const backdrop = (d, i) => {
        const mn = Math.min(d[i], d[i + 1], d[i + 2]), mx = Math.max(d[i], d[i + 1], d[i + 2]);
        return mn > 238 ? 0 : mn > 190 && mx - mn < 12 ? Math.round((238 - mn) / 48 * 255) : 255;
    };
    for (let i = 0; i < data.length; i += 4) {
        const p = i / 4, x = p % info.width, y = (p / info.width) | 0;
        // the studio backdrop and its floor shadow go (soft-edged), but never the near tires' chrome rims
        let a = backdrop(data, i);
        // (only the rims are kept whole: the tires' ellipses reach past the tire, and kept the backdrop there opaque, a
        // light patch with a hard edge by the tire's foot; 2026-12-10, the user's report: the wheels looked edited)
        if (TIRES.some(t => inEllipse(x, y, ...t))) { if (CHASSIS_RIMS.some(([cx, cy, rx, ry]) => inEllipse(x, y, cx, cy, rx * 1.1, ry * 1.1))) a = 255; }
        else if (street && inEllipse(x, y, 965, 600, 120, 135) && y > 477) a = Math.max(a, backdrop(street, i));
        else if (rim) a = 0;
        // the chassis's own body (front cowl, seat base) goes; its far front tire, behind the cowl, stays
        if (y < (x > 780 ? 560 : x < 300 ? 400 : 440) && !(inEllipse(x, y, 965, 600, 120, 135) && y > 477)) a = 0; // (but not its own bumper above the tire, which showed as a wedge under the cart's bumper)
        data[i + 3] = a;
    }
    // A longer cart (the 4-seaters, 2026-12-03): the rear wheel is moved back by stretch [dx, dy] (chassis photo px) and
    // the frame between the wheels (x 260 to 480) drawn out to meet it, so there's no seam. And the far front wheel (2026-12-03,
    // the user's check: it sat in under the bumper, sunk): moved by far [dx, dy], the axle (x 760 to 840) drawn out to it.
    // The near front wheel stays where at puts it
    let src = { data, info }, ex = 0, padTop = 0;
    if (cam.stretch || cam.far) {
        const [rx, ry] = cam.stretch || [0, 0], [fx, fy] = cam.far || [0, 0];
        ex = rx; padTop = Math.max(0, -ry, -fy);
        // the source's knots and where they go (x), and how far down each part moves
        const kx = [0, 260, 480, 760, 840, info.width], ox = [0, 260, 480 + rx, 760 + rx, 840 + rx + fx, info.width + rx + fx];
        const kd = [ry, ry, 0, 0, fy, fy];
        const w2 = ox[5], h2 = info.height + padTop + Math.max(0, ry, fy), out = Buffer.alloc(w2 * h2 * 4);
        for (let x2 = 0; x2 < w2; x2++) {
            let k = 1; while (k < 5 && x2 > ox[k]) k++;
            const t = (x2 - ox[k - 1]) / (ox[k] - ox[k - 1]);
            const x0 = Math.min(info.width - 1, Math.round(kx[k - 1] + t * (kx[k] - kx[k - 1])));
            const off = Math.round(kd[k - 1] + t * (kd[k] - kd[k - 1])) + padTop;
            for (let y = 0; y < info.height; y++) {
                const y2 = y + off;
                if (y2 < 0 || y2 >= h2) continue;
                data.copy(out, (y2 * w2 + x2) * 4, (y * info.width + x0) * 4, (y * info.width + x0) * 4 + 4);
            }
        }
        src = { data: out, info: { width: w2, height: h2, channels: 4 } };
    }
    const w = Math.round(src.info.width * cam.scale[0]), h = Math.round(src.info.height * cam.scale[1]);
    const scaled = await sharp(src.data, { raw: src.info }).modulate({ saturation: 0.15, brightness: 0.85 }).resize(w, h, { fit: 'fill' }).png().toBuffer();
    // (cropped to the photo's frame)
    const left = Math.round(cam.at[0] - ex * cam.scale[0]), top = Math.round(cam.at[1] - padTop * cam.scale[1]);
    const x0 = Math.max(0, -left), y0 = Math.max(0, -top), x1 = Math.min(w, W - left), y1 = Math.min(h, H - top);
    const piece = await sharp(scaled).extract({ left: x0, top: y0, width: x1 - x0, height: y1 - y0 }).toBuffer();
    // Behind it, the wheel wells' shade: where an arch, raised, shows neither the cart nor a new tire (the old tire taken
    // out, wider or higher than the new one), it shows the dark inside of the well, not the backdrop
    // (not for a tire showing past the body: its arch is open to the backdrop, as on a lifted cart)
    const well = ([cx, cy, rx, ry, , body], k) => body ? '' : `<clipPath id="c${k}"><rect x="${cx - rx - 20}" y="0" width="${2 * rx + 40}" height="${cy - cam.lift}"/></clipPath>
        <g filter="url(#s)"><g clip-path="url(#c${k})"><ellipse cx="${cx}" cy="${cy - cam.lift}" rx="${rx * 0.98}" ry="${ry * 0.98}" fill="#1d1d1c"/></g></g>`;
    const wells = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
        <filter id="s"><feGaussianBlur stdDeviation="10"/></filter>${rim ? '' : cam.holes.map(well).join('')}</svg>`);
    return sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
        .composite([{ input: wells }, { input: piece, left: left + x0, top: top + y0 }]).png();
}

async function cutLayer(photo, cam) {
    const { data, info } = await sharp(path.join(root, `image/Products/builds/${photo}.jpg`)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const out = Buffer.alloc(W * H * 4), bg = new Uint8Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        const mn = Math.min(data[i], data[i + 1], data[i + 2]), mx = Math.max(data[i], data[i + 1], data[i + 2]);
        let a = mn > 242 ? 0 : 255;
        // low down, the backdrop's grey floor shadow goes too, with a soft edge
        if (y > 700 && mx - mn < 14) a = mn > 228 ? 0 : mn > 205 ? Math.round((228 - mn) / 23 * 255) : 255;
        bg[y * W + x] = a;
    }
    // Only the backdrop goes: light pixels joined to the photo's edge (a headlight's chrome or a white body stays)
    const reached = new Uint8Array(W * H), queue = new Int32Array(W * H);
    let head = 0, tail = 0;
    const visit = q => { if (!reached[q] && bg[q] < 255) { reached[q] = 1; queue[tail++] = q; } };
    for (let x = 0; x < W; x++) { visit(x); visit((H - 1) * W + x); }
    for (let y = 0; y < H; y++) { visit(y * W); visit(y * W + W - 1); }
    while (head < tail) {
        const q = queue[head++], x = q % W;
        if (x > 0) visit(q - 1); if (x < W - 1) visit(q + 1); if (q >= W) visit(q - W); if (q < W * (H - 1)) visit(q + W);
    }
    // ...and the backdrop that the old wheels shut off from the edge (2026-12-10, the user's report: a white sliver by the
    // rear wheel and a white line under the rocker, over the chassis): light pixels, and the floor's grey in the shade
    // under the body, joined to what is cut away under it, low down only (below the rocker's dark edge, so a white body stays)
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (y > cam.cut(x) && !reached[y * W + x]) { reached[y * W + x] = 1; queue[tail++] = y * W + x; }
    const floor = r => { const mn = Math.min(data[r * 4], data[r * 4 + 1], data[r * 4 + 2]), mx = Math.max(data[r * 4], data[r * 4 + 1], data[r * 4 + 2]); return mn > 120 && mx - mn < 14; };
    while (head < tail) {
        const q = queue[head++], x = q % W;
        const low = r => r >= W * 820 && (bg[r] < 255 || floor(r) || Math.floor(r / W) > cam.cut(r % W));
        for (const r of [x > 0 && q - 1, x < W - 1 && q + 1, q >= W && q - W, q < W * (H - 1) && q + W]) if (r !== false && !reached[r] && low(r)) { reached[r] = 1; queue[tail++] = r; }
    }
    // The body's edges over the chassis fade out over F px (2026-12-10, the user's report: the rocker's seams and the
    // fender's edge looked edited): the cut, its steps smoothed (the mean over +-12 px), and each tire's hole
    const F = 10, cutS = [];
    for (let x = 0; x < W; x++) { let s = 0; for (let k = -12; k <= 12; k++) s += cam.cut(Math.min(W - 1, Math.max(0, x + k))); cutS.push(Math.min(cam.cut(x), s / 25)); }
    const ramp = v => Math.min(1, Math.max(0, v / F));
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        // (low down, all of it: the floor shadow's soft edge under the body showed as a grey band over the chassis)
        let a = reached[y * W + x] ? (y > 820 ? 0 : bg[y * W + x]) : 255;
        a *= ramp(cutS[x] - y);
        for (const [cx, cy, rx, ry, up, body] of cam.holes) {
            if (body && y <= lineAt(body, x)) continue;
            const d = Math.sqrt(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2);
            if (d < 1 + F / Math.min(rx, ry)) a *= Math.max(ramp((d - 1) * Math.min(rx, ry)), ramp(cy - ry * up - y));
        }
        a = Math.round(a);
        out[i] = out[i + 1] = out[i + 2] = 255; out[i + 3] = a;
    }
    return sharp(out, { raw: { width: W, height: H, channels: 4 } }).png();
}

// The lift add-ons in the render (accessories-source.jpg, 2400 x 1792): the brush guard's tubes (centre lines and radius)
// and the side step's outline, traced; and two points of the body each is placed by, there and in each camera's photo
// (`guard`: the left headlight's outer tip and the badge's right end; `step`: the rocker's bottom edge at its rear and
// front ends). The front and the side are placed apart: a camera more front-on shows the front wider and the side shorter
const ACCESSORIES = {
    guard: {
        at: [[1377, 1005], [1728, 1028]],
        // Re-traced 2026-12-03 from the render's dark runs, row by row and column by column
        tubes: [
            [12, [[1395, 914], [1430, 919], [1460, 924], [1500, 932], [1540, 940], [1570, 945], [1620, 950], [1700, 951], [1745, 950]]], // the top bar
            [12, [[1395, 914], [1375, 922], [1364, 940], [1363, 970], [1369, 990], [1376, 1010], [1385, 1030], [1398, 1050], [1420, 1062], [1500, 1078], [1620, 1095]]], // the left wing
            [12, [[1480, 1080], [1550, 1115], [1620, 1150]]],
            [12, [[1805, 930], [1830, 914], [1850, 913], [1864, 930], [1876, 960], [1882, 990], [1883, 1015], [1878, 1045], [1866, 1062], [1852, 1080], [1850, 1130]]], // the right wing
            [12, [[1650, 1085], [1745, 1082], [1840, 1085]]],
            [12, [[1650, 1160], [1745, 1158], [1840, 1160]]],
            [12, [[1650, 1285], [1745, 1283], [1830, 1285]]]
        ],
        // The two hoops, each seen nearly edge-on: a shaded leg and a lit leg side by side, one band ~55px wide
        bands: [
            [[1568, 918], [1580, 904], [1592, 902], [1604, 907], [1614, 915], [1620, 928], [1632, 948], [1640, 968], [1648, 990], [1650, 1000], [1653, 1020], [1657, 1040], [1661, 1060], [1666, 1085], [1672, 1150], [1675, 1300], [1660, 1320], [1625, 1320], [1610, 1300], [1612, 1150], [1611, 1085], [1610, 1060], [1607, 1040], [1603, 1020], [1600, 1000], [1598, 990], [1592, 970], [1581, 958], [1572, 945], [1566, 930]],
            [[1743, 920], [1748, 910], [1755, 905], [1765, 903], [1775, 906], [1790, 915], [1798, 920], [1804, 940], [1812, 960], [1816, 970], [1822, 990], [1825, 1000], [1829, 1020], [1837, 1040], [1838, 1060], [1845, 1085], [1847, 1150], [1845, 1285], [1830, 1300], [1805, 1300], [1795, 1285], [1792, 1150], [1788, 1085], [1785, 1060], [1782, 1040], [1780, 1020], [1776, 1000], [1774, 990], [1770, 970], [1762, 960], [1750, 948], [1745, 935]],
            // (2026-12-09, the user's check against the render) the winch plate between the hoops, its fairlead and the hitch under it
            [[1668, 1172], [1795, 1172], [1795, 1288], [1668, 1288]]
        ]
    },
    step: {
        at: [[700, 1252], [1120, 1272]],
        outline: [[665, 1265], [1140, 1288], [1145, 1315], [1110, 1320], [1060, 1330], [1025, 1370], [980, 1405], [910, 1420], [740, 1385], [695, 1345], [670, 1300]]
    }
};

async function accessoryLayer(kind, dst) {
    const acc = ACCESSORIES[kind];
    const { data, info } = await sharp(path.join(dir, 'accessories-source.jpg')).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const shape = acc.tubes
        ? acc.tubes.map(([r, pts]) => `<polyline points="${pts.join(' ')}" fill="none" stroke="#fff" stroke-width="${2 * r + 2}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')
            + (acc.bands || []).map(pts => `<polygon points="${pts.join(' ')}" fill="#fff"/>`).join('')
        : `<polygon points="${acc.outline.join(' ')}" fill="#fff"/>`;
    const { data: m } = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${info.width}" height="${info.height}"><filter id="f"><feGaussianBlur stdDeviation="0.8"/></filter><g filter="url(#f)">${shape}</g></svg>`))
        .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    // a band (but its outermost pixel) is all tube, kept whatever its colour (the tube picks up the red paint's glow)
    const { data: core } = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${info.width}" height="${info.height}">${(acc.bands || []).map(pts => `<polygon points="${pts.join(' ')}" fill="#fff" stroke="#000" stroke-width="2"/>`).join('')}</svg>`))
        .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    // inside the outline, only the part itself: not the red paint, the headlight or the backdrop behind it
    for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i + 1], b = data[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b);
        const behind = (mx > 60 && (mx - mn) / mx > 0.35) || mn > 200 || r - Math.max(g, b) > 12;
        data[i + 3] = behind && !(core[i] > 128 && core[i + 3] > 128) ? 0 : m[i + 3];
    }
    // placed by its two points: a turn, a scale and a shift (as complex numbers, z = a w + b), read back per pixel
    // (and, for a camera more front-on than the render, a squash in height `ky`, about the first point)
    const [[s1x, s1y], [s2x, s2y]] = acc.at, [[d1x, d1y], [d2x, d2y], ky = 1] = dst;
    const sx = s2x - s1x, sy = s2y - s1y, dx = d2x - d1x, dy = d2y - d1y, n = sx * sx + sy * sy;
    const ar = (dx * sx + dy * sy) / n, ai = (dy * sx - dx * sy) / n; // a = d / s
    const im = ar * ar + ai * ai, out = Buffer.alloc(W * H * 4);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const zx = x - d1x, zy = (y - d1y) / ky; // w = s1 + (z - d1) / a
        const u = s1x + (zx * ar + zy * ai) / im, v = s1y + (zy * ar - zx * ai) / im;
        const u0 = Math.floor(u), v0 = Math.floor(v);
        if (u0 < 0 || v0 < 0 || u0 + 1 >= info.width || v0 + 1 >= info.height) continue;
        const fu = u - u0, fv = v - v0, o = (y * W + x) * 4;
        for (let c = 0; c < 4; c++) {
            const at = (uu, vv) => data[(vv * info.width + uu) * 4 + c];
            out[o + c] = Math.round((at(u0, v0) * (1 - fu) + at(u0 + 1, v0) * fu) * (1 - fv) + (at(u0, v0 + 1) * (1 - fu) + at(u0 + 1, v0 + 1) * fu) * fv);
        }
    }
    return sharp(out, { raw: { width: W, height: H, channels: 4 } }).png();
}

// The lifted chassis rendered with other rims (2026-12-03, the user's renders: rims/<rim>.jpg, lined up on chassis-source.jpg's
// frame, whose own rims are the Mercury): each camera gets their near wheels as a layer over its chassis, <camera>-rim-<rim>.png.
// <rim>.jpg are on the off-road Kendas; <rim>-morpheus.jpg and <rim>-225.jpg on the Kenda Morpheus and 225/30-14 street tires
const RIM_RENDERS = (await fs.readdir(path.join(dir, 'rims'))).filter(f => f.endsWith('.jpg')).map(f => f.slice(0, -4));

// The chassis photo's near rims (outer lip [cx, cy, rx, ry]: front, rear; Mercury rims on 23" Kendas) and where each camera
// puts them in its chassis layer, with the tire's colour there: printed for app.js LIFT_RIMS (the chosen rim drawn over them)
const CHASSIS_RIMS = [[587, 665, 61, 87], [147, 588, 34, 65]];
async function rimSpots(cam, chassis) {
    const [sx, sy] = cam.scale, [ax, ay] = cam.at, [rx, ry] = cam.stretch || [0, 0];
    // (the front wheel moves with at; the rear one also by the stretch)
    const wheels = CHASSIS_RIMS.map(([cx, cy, wx, wy], k) => [ax + (cx - (k ? rx : 0)) * sx, ay + (cy + (k ? ry : 0)) * sy, wx * sx, wy * sy].map(v => Math.round(v)));
    const { data } = await sharp(chassis).raw().toBuffer({ resolveWithObject: true });
    const [cx, cy, wx, wy] = wheels[0], sum = [0, 0, 0];
    let n = 0;
    for (let y = cy - wy * 1.4; y < cy + wy * 1.4; y++) for (let x = cx - wx * 1.4; x < cx + wx * 1.4; x++) {
        const d = ((x - cx) / wx) ** 2 + ((y - cy) / wy) ** 2, i = (Math.round(y) * W + Math.round(x)) * 4;
        if (d > 1.15 ** 2 && d < 1.35 ** 2 && data[i + 3] === 255) { for (let c = 0; c < 3; c++) sum[c] += data[i + c]; n++; }
    }
    return { wheels, tire: '#' + sum.map(v => Math.round(v / n).toString(16).padStart(2, '0')).join('') };
}

const check = process.argv[2];
for (const [name, cam] of Object.entries(CAMERAS)) {
    const chassis = await (await chassisLayer(cam)).toBuffer();
    await sharp(chassis).toFile(path.join(dir, `${name}-chassis.png`));
    await (await chassisLayer(cam, null, true)).toFile(path.join(dir, `${name}-chassis-street.png`));
    for (const rim of RIM_RENDERS) await (await chassisLayer(cam, rim)).toFile(path.join(dir, `${name}-rim-${rim}.png`));
    console.log(`'${name}': ${JSON.stringify(await rimSpots(cam, chassis)).replace(/"(\w+)":/g, '$1: ').replace(/,(?=\S)/g, ', ').replace(/"/g, "'")},`);
    const guard = await (await accessoryLayer('guard', cam.guard)).toBuffer(), step = await (await accessoryLayer('step', cam.step)).toBuffer();
    await sharp(guard).toFile(path.join(dir, `${name}-guard.png`));
    await sharp(step).toFile(path.join(dir, `${name}-step.png`));
    for (const photo of cam.photos) {
        const cut = await (await cutLayer(photo, cam)).toBuffer();
        await sharp(cut).toFile(path.join(dir, `${photo}-cut.png`));
        if (!check) continue;
        const raised = await sharp(path.join(root, `image/Products/builds/${photo}.jpg`)).ensureAlpha()
            .composite([{ input: cut, blend: 'dest-in' }]).png().toBuffer();
        await sharp({ create: { width: W, height: H, channels: 3, background: '#ffffff' } })
            .composite([{ input: chassis }, ...await Promise.all([raised, step, guard].map(async l => ({ input: await sharp(l).extract({ left: 0, top: cam.lift, width: W, height: H - cam.lift }).toBuffer(), left: 0, top: 0 })))])
            .jpeg({ quality: 85 }).toFile(path.join(check, `lifted-${photo}.jpg`));
    }
    console.log(name, cam.photos.join(', '));
}
