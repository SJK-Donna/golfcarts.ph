// ==========================================
// CART COLOR PREVIEW ENGINE
// Repaints a cart photo in the browser so the color picker can preview any body, seat and canopy color.
// Body panels are found automatically as the dominant saturated hue of the photo; seats and canopy use
// per-photo rules below. Each region keeps its original light and shadow (we shift lightness around the
// region's average instead of flattening it), so the result still looks like a glossy photo.
// ==========================================

// Per-product preview setup. `base` should be a photo whose body is a strongly colored paint (red, blue,
// green) so it separates cleanly from seats, canopy, tires and glass. `seat` / `canopy` are optional:
//   hue: [from, to] degrees, sat: [min, max], light: [min, max], box: [top, bottom] as fractions of the cart's height,
//   x: [left, right] (optional) as fractions of the photo's width. A region can also be a list of rules (any match).
// `bodyBox` (optional, default [0.18, 1]): the band of the cart's height where body paint can be. It keeps the
// roof out of the body, since a canopy with trim near the paint color would otherwise repaint with the body.
// `bodyMinSat` (optional, default 0.28): the least saturation a mid-tone pixel needs to count as body. Lower it
// only on photos whose seats are white or grey, to pick up the paint's pale reflections.
// Tempo 2-seaters share the red Base+ photo: its beige seats and canopy separate cleanly from the paint,
// so all three regions follow the picker (the dark green / black photos can't be repainted reliably).
// `seatStripes: true` marks photos showing a single bench seat, where patterned seats (Tsunami) can be
// drawn as stripes; photos with front and rear seats get the seat's solid signature colour instead.
const TEMPO_TWO_SEAT_PREVIEW = {
    base: 'image/Products/Base +.png',
    seatStripes: true,
    // Backrest from the seat top to 0.45 of the cart's height (its bottom edge is at 0.443), cushion below it
    seatZones: [0.252, 0.45, 0.7],
    // Seat: from the top of the backrests (y 0.252) down; between the hood badge (x 0.37) and the rear curtain (x 0.785)
    seat: { hue: [25, 55], sat: [0.12, 0.8], light: [0.3, 0.95], box: [0.252, 0.7], x: [0.37, 0.785] },
    // Canopy: the roof, plus the rear side curtain that hangs down beside the seat backs
    canopy: [
        { hue: [25, 55], sat: [0.08, 0.8], light: [0.3, 0.97], box: [0, 0.25] },
        { hue: [25, 55], sat: [0.08, 0.8], light: [0.3, 0.97], box: [0.25, 0.33], x: [0.79, 1] }
    ]
};

const COLOR_PREVIEW = {
    'golfer-tempo-2-2': {
        base: 'image/Products/Tempo 2+2 - Golf - Red.png',
        // Seats only right of the windshield post (x 0.45), so the gold hood badge keeps its color. The pale
        // stitched panels are low in saturation (from 0.08); the second rule takes the dark brown piping.
        seat: [
            { hue: [18, 65], sat: [0.08, 1], light: [0.12, 0.97], box: [0.25, 0.75], x: [0.45, 0.9] },
            { hue: [18, 45], sat: [0.4, 1], light: [0.02, 0.12], box: [0.25, 0.75], x: [0.45, 0.9] }
        ],
        // The seat area is boxed in above, so only colors very close to the red paint (within 12°) are kept
        // off the seat; the default 24° also kept the brown piping (hue 20-29) off it
        bodyHueGap: 12,
        // The photographed seat is two-tone (pale panels, caramel bolsters); less of its light / dark carries
        // over, so a one-color seat reads as one color
        seatContrast: 0.45,
        // Stripes run across each part of the seat on its own: front backrest, front cushion, and the
        // rear-facing seat's back and cushion (x = fraction of the photo's width, y = of the cart's height)
        seatStripes: true,
        seatBoxes: [
            { x: [0.46, 0.755], y: [0.3, 0.531] },
            { x: [0.46, 0.75], y: [0.531, 0.65] },
            { x: [0.755, 0.84], y: [0.3, 0.495] },
            { x: [0.75, 0.9], y: [0.495, 0.6] }
        ],
        canopy: { hue: [0, 360], sat: [0, 0.35], light: [0, 0.55], box: [0, 0.17] }
    },
    'golfer-tempo-2': TEMPO_TWO_SEAT_PREVIEW,
    // A paint map of the red body and the white front and rear-facing seats (scripts/build-color-masks.mjs). Shaded
    // like paint (2026-11-16): the map takes in the dark red inside the rear body, and painted flat it came out as
    // blocks of the new colour with black holes; shaded, those stay the body's shadows. Red measures as dark as a black
    // cart's paint, but its light and shade are the panel's, not reflections, so it isn't softened as a dark photo is
    'lifestyle-tempo-2-2': { base: 'image/Products/Tempo 2+2 - Family - Sangria Red.png', mask: 'image/Products/builds/masks/lifestyle-2-2-sangria.png', shade: true, brightPaint: true,
        // (2026-11-26: plain white seats; only a patterned choice like Tsunami is painted by tone. whiteSeat: the seat is
        // white, so its light pixels are seat, not studio backdrop; the photo is a cut-out, so there is no backdrop)
        seatTones: 'image/Products/builds/masks/lifestyle-2-2-sangria-tones.png', whiteSeat: true,
        // The rear side panel, the rocker below the well under the seat, and the cowl's shaded right flank
        // (the kick panel under the seat front follows the photo's shading, so it fades into the well; 2026-11-26)
        lit: [[[704, 584], [720, 560], [800, 530], [858, 524], [872, 560], [862, 640], [832, 700], [760, 722], [704, 718]],
            [[480, 565], [545, 540], [556, 600], [546, 652], [488, 652]]] },
    // Lifestyle 2+2 Essential (2026-11-28): its own photo, the cream cart with beige seats and the black roof (paint map by
    // scripts/build-color-masks.mjs); parts left in the photo's own colours (`look`) stay as photographed. Signature and
    // Elite keep the Sangria photo above
    'lifestyle-tempo-2-2:essential': { base: 'image/Products/builds/lifestyle-2-2-essential.jpg', mask: 'image/Products/builds/masks/lifestyle-2-2-essential.png', shade: true,
        look: { body: 'Cashmere', seat: 'Beige', canopy: '80" GC Canopy' } },
    // Paint maps (scripts/build-color-masks.mjs) of body, seats and roof, shaded like paint. The Transporter photo has
    // no roof, so its canopy choice can't be shown; the Villagers' seats aren't offered in other colours
    // Its seats and grab handles are the same black, so pixels of the seat's colour beside a seat are handle, not seat:
    // they aren't recoloured with it (`seatStrays: false`, 2026-11-16; they streaked the handles under a light seat)
    // (seatTones, 2026-11-26: its seats are plain black, so only a patterned choice like Tsunami is painted by tone)
    'lifestyle-tempo-4-2': { base: 'image/Products/4 plus2 Lifted.png', mask: 'image/Products/builds/masks/lifestyle-4-2.png', shade: true, seatStrays: false, seatFormGain: 1.3,
        seatTones: 'image/Products/builds/masks/lifestyle-4-2-tones.png' },
    'villager-6': { base: 'image/Products/Villager 6.png', mask: 'image/Products/builds/masks/villager-6.png', shade: true },
    'villager-8': { base: 'image/Products/Villager 8.png', mask: 'image/Products/builds/masks/villager-8.png', shade: true },
    'transporter-400': { base: 'image/Products/Transporter 4.png', mask: 'image/Products/builds/masks/transporter-4.png', shade: true },
    'carryall-300': { base: 'image/Products/CA300.png', mask: 'image/Products/builds/masks/carryall-300.png', shade: true },
    'carryall-500': { base: 'image/Products/CA500.png', mask: 'image/Products/builds/masks/carryall-500.png', shade: true }
};

// The Golfer 2 / 2+2 build photos, one per build level ("<slug>:<level>"). Their paint is white, cream, grey,
// black or dark green, so instead of color rules each has a paint map (scripts/build-masks.mjs): red = body,
// green = seat, blue = canopy. These are painted with `shade` (see shadeRegion): the photo's own light and
// reflections over the chosen color, which holds up when a white cart turns black or a black one turns white.
// Parts left at the photo's own color are not repainted (see app.js updateDetailPreview).
// The Scratch and Pro photos' seats also have a tone map (`seatTones`): which parts are bolster, panel and stripe
// (see paintToneSeat). The Scratch seats are photographed striped (Tsunami, `stripedSeat`), so every choice is
// painted tone by tone. The Pro seats are one color (Camello), so one-color choices are shaded like paint and only
// a two-tone choice (Black and Gray) is painted by tone: its lighter color on the pleated panels.
const STRIPED_SEATS = ['golfer-2-scratch-right', 'golfer-2-2-scratch'];
const SEAT_TONES = [...STRIPED_SEATS, 'golfer-2-pro', 'golfer-2-2-pro-right'];
[
    ['golfer-tempo-2:golf', 'golfer-2-golfer'], ['golfer-tempo-2:scratch', 'golfer-2-scratch-right'], ['golfer-tempo-2:pro', 'golfer-2-pro'],
    ['golfer-tempo-2-2:golf', 'golfer-2-2-golfer'], ['golfer-tempo-2-2:scratch', 'golfer-2-2-scratch'], ['golfer-tempo-2-2:pro', 'golfer-2-2-pro']
].forEach(([key, photo]) => {
    COLOR_PREVIEW[key] = {
        base: `image/Products/builds/${photo}.jpg`, mask: `image/Products/builds/masks/${photo}.png`, shade: true,
        seatTones: SEAT_TONES.includes(photo) ? `image/Products/builds/masks/${photo}-tones.png` : null, stripedSeat: STRIPED_SEATS.includes(photo)
    };
});
// A one-color seat on the Scratch 2+2 is a real standard seat, repainted (`plainSeatFrom`), instead of the Tsunami seat
// with its stripes smoothed away. Since 2026-12-09 (the user's photos) the Scratch 2+2 photo is the green cart with the
// Club Car LED headlights, and its plain seat the same cart with beige seats, from the same camera (its seat outline is
// the Golfer 2+2 photo's, which lines up with it)
COLOR_PREVIEW['golfer-tempo-2-2:scratch-plain'] = {
    base: 'image/Products/builds/golfer-2-2-scratch-plain.jpg', mask: 'image/Products/builds/masks/golfer-2-2-golfer.png', shade: true
};
COLOR_PREVIEW['golfer-tempo-2-2:scratch'].plainSeatFrom = 'golfer-tempo-2-2:scratch-plain';
// Golfer 2+2 Pro (2026-11-28): the new Platinum photo with Camello seats; a patterned seat (Tsunami, Black & Gray) is
// painted on the same cart's photo with striped premium seats (`patternSeatFrom`), tone by tone, so it shows its stripes
COLOR_PREVIEW['golfer-tempo-2-2:pro-striped'] = {
    base: 'image/Products/builds/golfer-2-2-pro-striped.jpg', mask: 'image/Products/builds/masks/golfer-2-2-pro-striped.png', shade: true,
    seatTones: 'image/Products/builds/masks/golfer-2-2-pro-striped-tones.png', stripedSeat: true
};
COLOR_PREVIEW['golfer-tempo-2-2:pro'].patternSeatFrom = 'golfer-tempo-2-2:pro-striped';
// (and its Classic seat's two tones, for Black & Gray, 2026-12-01)
COLOR_PREVIEW['golfer-tempo-2-2:pro'].seatTones = 'image/Products/builds/masks/golfer-2-2-pro-tones.png';
// Lifestyle 2+2 Elite (2026-11-28): the same two Platinum photos as the Pro (the sales team's Elite photos are those)
COLOR_PREVIEW['lifestyle-tempo-2-2:elite'] = COLOR_PREVIEW['golfer-tempo-2-2:pro'];
// The Golfer 2+2 Pro takes its own folder's photos (2026-12-01, the IMAGES/2+2 Pro folder): the same cart and camera to the
// pixel, without the side mirrors the Elite's have; the same outlines
COLOR_PREVIEW['golfer-tempo-2-2:pro-golfer-striped'] = { ...COLOR_PREVIEW['golfer-tempo-2-2:pro-striped'],
    base: 'image/Products/builds/golfer-2-2-pro-golfer-striped.jpg', mask: 'image/Products/builds/masks/golfer-2-2-pro-golfer-striped.png',
    seatTones: 'image/Products/builds/masks/golfer-2-2-pro-golfer-striped-tones.png' };
COLOR_PREVIEW['golfer-tempo-2-2:pro'] = { ...COLOR_PREVIEW['lifestyle-tempo-2-2:elite'],
    base: 'image/Products/builds/golfer-2-2-pro-golfer.jpg', mask: 'image/Products/builds/masks/golfer-2-2-pro-golfer.png',
    seatTones: 'image/Products/builds/masks/golfer-2-2-pro-golfer-tones.png', patternSeatFrom: 'golfer-tempo-2-2:pro-golfer-striped' };
// Lifestyle 2+2 Signature (2026-11-28, the sales team's IMAGES/2+2 Signature folder): its model is the Scratch 2+2 cart with
// striped seats, its plain-seat swatch the Golfer 2+2 cart, both from the same cameras as the Scratch 2+2 photos, so
// it is previewed exactly as Scratch 2+2
COLOR_PREVIEW['lifestyle-tempo-2-2:signature'] = { ...COLOR_PREVIEW['golfer-tempo-2-2:scratch'] };
// The 2+2 photos shot on dark paint (Golfer black, Scratch and Signature green, Essential): White and Cashmere came out
// flat, a cut-out without the hood's and side panel's shape (2026-12-04, the user's report). The body carries more of
// the photo's broad light and fine detail over to a light colour (`formGain`, as the black seats; 1.5 went blotchy)
['golfer-tempo-2-2:golf', 'golfer-tempo-2-2:scratch', 'lifestyle-tempo-2-2:signature', 'lifestyle-tempo-2-2:essential']
    .forEach(key => { COLOR_PREVIEW[key].bodyFormGain = 1.1; });
// The Scratch 2+2's new photo (2026-12-09) has a glossy hood full of sky: matched to the body's typical light, all that
// was brighter clipped to flat white (the user: White and Cashmere "awful"). A light colour is matched to the body's
// lit side instead (`bodyFormTop`, as a roof is), so the hood and side panel keep their shape
['golfer-tempo-2-2:scratch', 'lifestyle-tempo-2-2:signature'].forEach(key => { COLOR_PREVIEW[key].bodyFormTop = 0.45; });
// The Golfer 2 photos are shot from different angles, so the Scratch photo has no plain seat to borrow. A one-color
// seat shows instead on the Lifestyle 2 Essential photo (`plainSeatPhoto`): the same cart from the same side, with a
// plain seat. `look` is that photo's own colors (Essential's in app.js), which are left as photographed.
COLOR_PREVIEW['golfer-tempo-2:scratch-plain'] = {
    base: 'image/Products/builds/lifestyle-2-essential.jpg', mask: 'image/Products/builds/masks/lifestyle-2-essential.png', shade: true,
    look: { body: 'White', seat: 'Beige', canopy: '2 Pass Canopy Beige' }
};
COLOR_PREVIEW['golfer-tempo-2:scratch'].plainSeatPhoto = 'golfer-tempo-2:scratch-plain';
// And the other way (2026-11-28): the Pro photo's seats are plain Camello, with no headrests, and no Golfer 2 photo from
// its camera has Tsunami seats, so a patterned seat on the Pro shows on the Scratch photo (`patternSeatPhoto`), its real
// Tsunami seats repainted. `look`: that photo's own colours
COLOR_PREVIEW['golfer-tempo-2:pro-pattern'] = { ...COLOR_PREVIEW['golfer-tempo-2:scratch'], plainSeatPhoto: undefined,
    look: { body: 'Cashmere', seat: 'Tsunami Silver Grey & Black', canopy: '2 Pass Canopy Beige' } };
COLOR_PREVIEW['golfer-tempo-2:pro'].patternSeatPhoto = 'golfer-tempo-2:pro-pattern';
// Lifestyle 2 (2026-11-16): every build is previewed on the Essential photo, with its paint map, shaded like paint,
// instead of the red Base+ cut-out picked by colour (whose patterned seats were flat stripes across the seat, the
// steering wheel and the windshield post, on a background the depth effect showed black). The Signature and Elite
// photos have no paint maps; they are the same cart, so their colours show on it. A patterned seat is painted
// tone by tone with the Scratch seat's stripe map carried over to this seat (scripts/build-color-masks.mjs
// WARPED_TONES); a one-colour seat is shaded like paint
['essential', 'signature', 'elite'].forEach(level => {
    COLOR_PREVIEW[`lifestyle-tempo-2:${level}`] = {
        base: 'image/Products/builds/lifestyle-2-essential.jpg', mask: 'image/Products/builds/masks/lifestyle-2-essential.png', shade: true,
        seatTones: 'image/Products/builds/masks/lifestyle-2-essential-tones.png', look: { body: 'White', seat: 'Beige', canopy: '2 Pass Canopy Beige' }
    };
});
COLOR_PREVIEW['lifestyle-tempo-2'] = COLOR_PREVIEW['lifestyle-tempo-2:essential'];
// Lifestyle 2 Signature and Elite too (2026-12-01, the user's check): no Lifestyle 2-seater photo has Tsunami seats, so a
// Tsunami seat shows on this one (the Golfer 2 Scratch cart: its bag cover and cooler come with it) rather than as
// stripes painted on the standard seat
['signature', 'elite'].forEach(level => { COLOR_PREVIEW[`lifestyle-tempo-2:${level}`].patternSeatPhoto = 'golfer-tempo-2:pro-pattern'; });
// Lifestyle 4: one photo per build, as on Golfer 2+2 (one cart, one camera; paint maps by
// scripts/build-color-masks.mjs). The Elite photo's seats are two-tone (black bolsters, grey panels, traced in its
// tone map), like the Scratch 2+2 photo's Tsunami seats: a patterned choice is painted on them tone by tone, and a
// one-color choice on the Essential photo's real plain seat (`plainSeatFrom`). The Essential and Signature photos'
// seats are plain beige; a patterned choice there (Signature offers Tsunami) is painted on the Elite seat
// (`patternSeatFrom`), so it shows its bolsters and panels
['essential', 'signature', 'elite'].forEach(level => {
    COLOR_PREVIEW[`lifestyle-tempo-4:${level}`] = {
        base: `image/Products/builds/lifestyle-4-${level}.jpg`, mask: `image/Products/builds/masks/lifestyle-4-${level}.png`, shade: true
    };
});
Object.assign(COLOR_PREVIEW['lifestyle-tempo-4:elite'], {
    seatTones: 'image/Products/builds/masks/lifestyle-4-elite-tones.png', stripedSeat: true, plainSeatFrom: 'lifestyle-tempo-4:essential'
});
COLOR_PREVIEW['lifestyle-tempo-4:essential'].patternSeatFrom = 'lifestyle-tempo-4:elite';
COLOR_PREVIEW['lifestyle-tempo-4:signature'].patternSeatFrom = 'lifestyle-tempo-4:elite';

// The Golfer 4 build photos: paint maps of body and seats (scripts/build-color-masks.mjs), shaded like the Golfer 2
// ones. The Scratch seats are Tsunami striped, with a tone map. Golfer 4 offers one canopy, so the roof isn't mapped
[['golf', 'golfer-4-golfer'], ['scratch', 'golfer-4-scratch'], ['pro', 'golfer-4-pro']].forEach(([level, photo]) => {
    COLOR_PREVIEW[`golfer-tempo-4:${level}`] = {
        base: `image/Products/builds/${photo}.jpg`, mask: `image/Products/builds/masks/${photo}.png`, shade: true,
        seatTones: level === 'scratch' ? `image/Products/builds/masks/${photo}-tones.png` : null, stripedSeat: level === 'scratch'
    };
});
// As on Scratch 2+2: a one-color seat on the Scratch Golfer 4 (photographed with Tsunami seats) is painted on a real
// plain seat, the Pro photo's smooth Camello one, instead of the stripes smoothed away. The Pro photo is the same cart
// and camera, 6 px off, so a lined-up copy is used (scripts/build-color-masks.mjs ALIGNED)
COLOR_PREVIEW['golfer-tempo-4:pro-plain'] = {
    base: 'image/Products/builds/golfer-4-pro-aligned.jpg', mask: 'image/Products/builds/masks/golfer-4-pro-aligned.png', shade: true
};
COLOR_PREVIEW['golfer-tempo-4:scratch'].plainSeatFrom = 'golfer-tempo-4:pro-plain';

// The sales team's IMAGES folder (2026-11-28): per build, the model photo every swatch is painted on, and swatch photos
// of the other seat types (paint maps by scripts/build-color-masks.mjs). A Tsunami-seat model paints a one-colour seat
// on its folder's plain-seat photo (`plainSeatFrom`); a plain-seat model paints a patterned seat on its folder's
// Tsunami photo (`patternSeatFrom`). `look`: the swatches the photo already shows, left as photographed
const imagesPhoto = (name, look, extra) => ({
    base: `image/Products/builds/${name}.jpg`, mask: `image/Products/builds/masks/${name}.png`, shade: true, look, ...extra
});
const imagesStriped = (name, look, extra) => imagesPhoto(name, look, { seatTones: `image/Products/builds/masks/${name}-tones.png`, stripedSeat: true, ...extra });
// Lifestyle 4 Elite has no new photo: it keeps its own, and its plain seat stays the old Essential photo's (same camera)
COLOR_PREVIEW['lifestyle-tempo-4:elite-plain'] = COLOR_PREVIEW['lifestyle-tempo-4:essential'];
// (2026-12-01, the seat designs: a one-colour seat on its own Classic seat, not the Essential's standard one; a Tsunami seat
// on the Lifestyle 4 Signature photo, which has real Tsunami seats)
delete COLOR_PREVIEW['lifestyle-tempo-4:elite'].plainSeatFrom;
COLOR_PREVIEW['lifestyle-tempo-4:elite'].patternSeatPhoto = 'lifestyle-tempo-4:signature';
Object.assign(COLOR_PREVIEW, {
    'golfer-tempo-4:golf': imagesPhoto('golfer-4-golf-cream', { body: 'Cashmere', seat: 'Beige' }),
    'golfer-tempo-4:scratch': imagesStriped('golfer-4-scratch-green', { body: 'Green', seat: 'Tsunami Red' }, { plainSeatFrom: 'golfer-tempo-4:pro' }),
    // (its orange paint isn't one of the swatches: any body colour is painted)
    'golfer-tempo-4:pro': imagesPhoto('golfer-4-pro-orange', { seat: 'Camello' }, { patternSeatFrom: 'golfer-tempo-4:pro-striped', seatTones: 'image/Products/builds/masks/golfer-4-pro-orange-tones.png' }),
    'golfer-tempo-4:pro-striped': imagesStriped('golfer-4-pro-striped', {}),
    'lifestyle-tempo-4:essential': imagesPhoto('lifestyle-4-essential-cream', { body: 'Cashmere', seat: 'Beige' }),
    'lifestyle-tempo-4:signature': imagesStriped('lifestyle-4-signature-green', { body: 'Green', seat: 'Tsunami Silver Red & Black' }, { plainSeatFrom: 'lifestyle-tempo-4:signature-plain' }),
    'lifestyle-tempo-4:signature-plain': imagesPhoto('lifestyle-4-signature-plain', {}),
    'lifestyle-tempo-4-2:essential': imagesPhoto('lifestyle-4-2-essential', { body: 'White', seat: 'Beige' }),
    'lifestyle-tempo-4-2:signature': imagesStriped('lifestyle-4-2-signature', { body: 'Cashmere', seat: 'Tsunami Gray' }, { plainSeatFrom: 'lifestyle-tempo-4-2:signature-plain' }),
    'lifestyle-tempo-4-2:signature-plain': imagesPhoto('lifestyle-4-2-signature-plain', {}),
    // (its seats are two-tone: a one-colour choice is painted on the Essential photo's plain seat, same camera)
    'lifestyle-tempo-4-2:elite': imagesPhoto('lifestyle-4-2-elite', { body: 'Green', seat: 'Black & Gray', canopy: '88" Canopy Black' }, { patternSeatFrom: 'lifestyle-tempo-4-2:elite-striped' }),
    'lifestyle-tempo-4-2:elite-striped': imagesStriped('lifestyle-4-2-elite-striped', {})
});

const recolorCache = {};
// The largest side a photo is repainted at: the build photos' full 1600 px
const RECOLOR_MAX = 1600;
// A distance set in 900 px terms, at this photo's size
const px900 = (base, d) => Math.max(1, Math.round(d * (base.k || 1)));

// A paint map at the size the photo is worked at. Scaling it down softens its edges, so each pixel's
// value (0-255) says how much of it belongs to the part.
function loadRecolorMask(src, w, h) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d', { willReadFrequently: true });
            ctx.drawImage(img, 0, 0, w, h);
            resolve(ctx.getImageData(0, 0, w, h).data);
        };
        img.onerror = reject;
        img.src = src;
    });
}

// One channel of a paint map as each pixel's share of paint (0 to 1), with the map's hard edge softened to follow
// the photo. The maps are traced as solid shapes, but a photo's edge is a pixel or two of blend between the part
// and its neighbour; painted to the traced line, that blend showed as stair-steps and as a rim of the old colour.
// So within two pixels of the map's edge a pixel's share is read from its colour: where it sits between the part's
// colour just inside and the neighbour's colour just outside. The map still bounds how far that can move the edge
// (fully within one pixel, half at two), and the more alike the two colours are, the more the map stands.
function matteWeights(base, mask, channel) {
    const { w, h } = base, px = base.imageData.data, n = w * h;
    // The edge bands and the window the two colours are read from, in 900 px terms (1, 2 and 4 px)
    const e1 = px900(base, 1), e2 = px900(base, 2), e4 = px900(base, 4);
    const m = new Float32Array(n), own = new Uint8Array(n);
    for (let i = 0; i < n; i++) { m[i] = mask[i * 4 + channel] / 255; own[i] = m[i] > 0.5 ? 1 : 0; }
    // How close each pixel is to the map's edge: 1 or 2 pixels (0 = further), and which side it is clearly on. A
    // pixel is that close when the square around it holds both sides; the squares' highs and lows are found row by
    // row, then column by column (per pixel, at full size, this took seconds)
    const mixed = r => {
        const hi = new Uint8Array(n), lo = new Uint8Array(n), hi2 = new Uint8Array(n), lo2 = new Uint8Array(n);
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
            let a = 0, b = 1;
            for (let d = Math.max(0, x - r); d <= Math.min(w - 1, x + r); d++) { const v = own[y * w + d]; if (v > a) a = v; if (v < b) b = v; }
            hi[y * w + x] = a; lo[y * w + x] = b;
        }
        for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) {
            let a = 0, b = 1;
            for (let d = Math.max(0, y - r); d <= Math.min(h - 1, y + r); d++) { if (hi[d * w + x] > a) a = 1; if (lo[d * w + x] < b) b = 0; }
            hi2[y * w + x] = a; lo2[y * w + x] = b;
        }
        return i => hi2[i] !== lo2[i];
    };
    const at1 = mixed(e1), at2 = mixed(e2);
    const near = new Uint8Array(n), side = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
        near[i] = at1(i) ? 1 : at2(i) ? 2 : 0;
        side[i] = near[i] ? 2 : own[i] ? 1 : 0; // 2 = at the edge, else clearly in (1) or out (0)
    }
    const out = m.slice();
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = y * w + x;
        if (!near[i]) continue;
        // The part's colour and the neighbour's, from the pixels clear of the edge around this one
        const fg = [0, 0, 0], bg = [0, 0, 0];
        let nf = 0, nb = 0;
        for (let dy = -e4; dy <= e4; dy++) for (let dx = -e4; dx <= e4; dx++) {
            const xx = x + dx, yy = y + dy;
            if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
            const j = yy * w + xx;
            if (side[j] === 1) { fg[0] += px[j * 4]; fg[1] += px[j * 4 + 1]; fg[2] += px[j * 4 + 2]; nf++; }
            else if (side[j] === 0) { bg[0] += px[j * 4]; bg[1] += px[j * 4 + 1]; bg[2] += px[j * 4 + 2]; nb++; }
        }
        if (!nf || !nb) continue;
        let dot = 0, len = 0;
        for (let c = 0; c < 3; c++) {
            const d = fg[c] / nf - bg[c] / nb;
            dot += (px[i * 4 + c] - bg[c] / nb) * d;
            len += d * d;
        }
        // The more alike the two colours, the less the reading can be trusted (black paint beside dark glass read
        // as specks): it counts in full only from a clear difference, and not at all below a faint one
        const sure = Math.max(0, Math.min(1, (Math.sqrt(len) - 70) / 70));
        if (!sure) continue;
        const share = Math.max(0, Math.min(1, dot / len));
        const reach = near[i] === 1 ? 1 : 0.5;
        out[i] = m[i] + (share - m[i]) * reach * sure;
    }
    return out;
}

// A region from one channel of a paint map (0 body, 1 seat, 2 canopy), in the shape collectRegion returns,
// plus each pixel's weight and the region's typical (median) linear brightness
function maskRegion(base, mask, channel) {
    const idx = [];
    const weight = [];
    const xs = [];
    const share = matteWeights(base, mask, channel);
    for (let i = 0; i < base.w * base.h; i++) {
        if (share[i] > 0.03) {
            idx.push(i);
            weight.push(share[i]);
            xs.push(i % base.w);
        }
    }
    if (!idx.length) return null;
    const [minX, maxX] = percentileSpan(xs, base.w);
    const ls = idx.map(i => base.light[i]).sort((p, q) => p - q);
    const px = base.imageData.data;
    const ys = idx.filter((_, k) => weight[k] > 0.5).map(i => linearLuma(px[i * 4], px[i * 4 + 1], px[i * 4 + 2])).sort((p, q) => p - q);
    return { idx, weight, meanL: ls[Math.floor(ls.length / 2)], midL: ls[Math.floor(ls.length / 2)], refY: ys[Math.floor(ys.length / 2)] || 0.5, topY: ys[Math.floor(ys.length * 0.8)] || 0.5, minX, maxX };
}

const toLinear = c => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const toSrgb = c => 255 * (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);

function linearLuma(r, g, b) {
    return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

// Paints a region of a build photo with a color, the way light falls on it: each pixel's brightness against
// the part's typical brightness shades the color (shadows darken it), and whatever is brighter than typical
// (gloss, sky reflections) is added on top as light. Works in linear light, so a white panel painted black
// reads as glossy black paint, not grey, and a black panel painted white keeps its reflections.
// On a dark photo (black or deep green paint) the light is almost all sharp reflections, which would turn a
// light color into chrome; there a light color takes its shading from the panel's broad light instead
// (`form`, the brightness averaged over the part), with only a trace of the reflections.
// `target` is an [h, s, l] color, or a list of them blended across the region (multi-tone paints).
// `top` (roofs): the color is matched on the part's lit side (its 80th-percentile brightness) instead of its
// typical pixel. A roof is half shadowed underside, so matching the typical pixel lifted the whole top surface
// above the swatch: a beige roof came out cream, a white one blown out and a black one light grey.
function shadeRegion(out, base, region, target, gradient, top) {
    const px = base.imageData.data;
    const toRgb = hsl => hslToRgb(...hsl).map(toLinear);
    const solid = toRgb(target);
    const stops = gradient && gradient.map(toRgb);
    // (a mid-grey photo, the Platinum Grey Pro builds at about 0.19, a little too: 2026-12-02, a White Pro kept the
    // photo's dark reflection on its rear panel as a grey band)
    const dark = Math.max(Math.max(0, Math.min(1, (0.12 - region.refY) / 0.06)), 0.45 * Math.max(0, Math.min(1, (0.26 - region.refY) / 0.1)));
    const refY = top ? Math.max(region.refY, region.topY) : region.refY;
    const form = dark || region.brightPaint ? regionForm(base, region) : null;
    // A black roof photographs as dark slate, not black: its matte top catches the sky (the real black roofs in the
    // build photos measure L* 37-65). So on a roof a near-black color is lifted toward a cool dark grey.
    const sky = top ? Math.max(0, Math.min(1, (0.1 - (0.2126 * solid[0] + 0.7152 * solid[1] + 0.0722 * solid[2])) / 0.08)) : 0;
    region.idx.forEach((i, k) => {
        let t = solid;
        if (sky) t = t.map((v, c) => v + ([0.085, 0.09, 0.105][c] - v) * sky);
        if (stops && stops.length >= 6) {
            // Six stops or more is the holographic 3D Paint (2026-12-02): the hue turns with the light on the panel and
            // along the cart, on a mid-tone metallic base, so the rainbow sits in the reflections, not in one sweep
            const Y0 = linearLuma(px[i * 4], px[i * 4 + 1], px[i * 4 + 2]);
            // (the light's share capped, so a dark photo's grain doesn't speckle it; a third of the silver base kept)
            const lit = Math.max(-1.2, Math.min(1.2, Math.log((Y0 + 0.02) / (refY + 0.02))));
            const hue = (((i % base.w) / base.w) * 200 + lit * 110 + 200) % 360;
            const holo = toRgb([(hue + 360) % 360, 0.5, 0.5]), silver = toRgb([215, 0.05, 0.55]);
            t = holo.map((v, c) => v * 0.65 + silver[c] * 0.35);
        } else if (stops) {
            const pos = Math.min(stops.length - 1.001, ((i % base.w) / base.w) * (stops.length - 1));
            const a = stops[Math.floor(pos)], b = stops[Math.floor(pos) + 1], f = pos - Math.floor(pos);
            t = a.map((v, c) => v + (b[c] - v) * f);
        }
        const tY = 0.2126 * t[0] + 0.7152 * t[1] + 0.0722 * t[2];
        let Y = linearLuma(px[i * 4], px[i * 4 + 1], px[i * 4 + 2]);
        // `brightPaint` (a photo's config, 2026-11-16): a strong red measures as dark as black paint, but its deep
        // shadows are real shade (the well inside the Sangria 2+2's rear body), which the broad light below lifted to a
        // flat mid tone. Its sparkle and grain, under a light colour, read as dirt, so it is read smoothed a little
        // (with a trace of the fine detail). Where the broad light (12 px) is under half the part's typical, a shadowed
        // hollow, not a narrow dark reflection, the photo's own shading takes over from it (fully under a quarter)
        let deep = 1;
        if (region.brightPaint) {
            Y = form.soft[k] + (Y - form.soft[k]) * 0.15;
            deep = region.lit && region.lit[k] ? 1 : Math.max(0, Math.min(1, (form.blur[k] / form.ref - 0.25) / 0.25));
        }
        const shade = Math.min(1, Y / refY);
        // Reflections show more strongly on dark paint
        const gloss = Math.max(0, Y - refY) * (0.6 + 0.4 * (1 - tY));
        let rgb = t.map(v => v * shade + gloss);
        // The lighter the color, the more it follows the panel's broad light on a dark photo
        const light = dark * deep * Math.max(0, Math.min(1, (tY - 0.05) / 0.5));
        if (light) {
            const B = form.blur[k];
            // Fine detail is weak: on near-black paint it is mostly JPEG noise, which showed as blocks on a white cart
            // Deep shadow is floored at 75% of the color's lightness: faces in near-black shadow on a dark photo (the
            // roof's side ends) otherwise turned a light roof charcoal, which read as unpainted. Roofs only (2026-11-16): on a
            // body the floor flattened deep shadow (inside the Sangria 2+2's rear body) into blocks of the new colour
            // `formGain` (a matte part, such as black vinyl seats: its light and shade are its shape, not reflections) carries
            // more of both over, so a black seat painted white isn't a flat cut-out
            const gain = region.formGain || (top ? 0.7 : 0.55), fine = region.formGain ? 0.3 : 0.1;
            const lum = Math.max(top ? Math.cbrt(tY) * 0.75 : 0, Math.min(1, Math.cbrt(tY) + (Math.cbrt(B) - (top ? Math.cbrt(form.top) : Math.cbrt(form.ref) + (Math.cbrt(form.top) - Math.cbrt(form.ref)) * (region.formTop || 0))) * gain + (Math.cbrt(Y) - Math.cbrt(B)) * fine)) ** 3;
            const shine = Math.max(0, Y - Math.max(B, refY) * 1.5) * 0.35;
            rgb = rgb.map((v, c) => v + (t[c] * lum / Math.max(tY, 1e-4) + shine - v) * light);
        }
        const w = region.weight[k];
        for (let c = 0; c < 3; c++) {
            const painted = toSrgb(Math.min(1, rgb[c]));
            out[i * 4 + c] = px[i * 4 + c] + (painted - px[i * 4 + c]) * w;
        }
    });
}

// A one-color seat taken from another photo of the same cart from the same camera (`donor`, its preview key):
// everywhere either photo has seat, the donor photo's pixels go in (its seat and what is behind it), apart from
// this photo's body and roof; then the donor's seat is repainted the way its own preview paints it.
// With `bands` (a patterned choice), the donor seat is painted tone by tone instead (it needs a tone map)
async function paintDonorSeat(out, regions, donor, target, bands) {
    const dcfg = COLOR_PREVIEW[donor];
    const dbase = await loadRecolorBase(dcfg.base);
    const dseat = (await loadMaskRegions(donor, dcfg, dbase)).seat;
    const dpx = dbase.imageData.data;
    const n = dbase.w * dbase.h;
    const share = new Float32Array(n), keep = new Float32Array(n);
    // This photo's seat is replaced whole, with a 2 px margin, so no outline of it (the Tsunami headrests) shows
    const w = dbase.w, e = px900(dbase, 2);
    regions.seat.idx.forEach(i => {
        const x = i % w;
        for (let dy = -e; dy <= e; dy++) for (let dx = -e; dx <= e; dx++) {
            const j = i + dy * w + dx;
            if (x + dx >= 0 && x + dx < w && j >= 0 && j < n) share[j] = Math.max(share[j], 1 - Math.max(Math.abs(dx), Math.abs(dy)) / (e + 1));
        }
    });
    dseat.idx.forEach((i, k) => { share[i] = Math.max(share[i], dseat.weight[k]); });
    [regions.body, regions.canopy].forEach(r => r && r.idx.forEach((i, k) => { keep[i] = Math.max(keep[i], r.weight[k]); }));
    for (let i = 0; i < n; i++) {
        const m = share[i] * (1 - keep[i]);
        if (m <= 0) continue;
        for (let c = 0; c < 3; c++) out[i * 4 + c] += (dpx[i * 4 + c] - out[i * 4 + c]) * m;
    }
    if (bands) paintToneSeat(out, dbase, dseat, target, bands, dcfg.seatShadowDepth);
    else shadeRegion(out, dbase, dseat, target, null);
    blendRegionEdges(out, dbase, dseat, true);
}

// A part's outline in the photo is a blend of the part and what's behind it, and shading that blend as if it
// were all part left the old color in it (a grey line round a white roof that was black, a caramel hairline round
// a repainted seat). So each soft-edged pixel takes the color change of the nearest pixel fully inside the part,
// as much as it is part: the background's share stays as photographed.
// `strays` (seats): pixels just outside the part that are still the seat's own color (a sliver beside a roof post or
// the hip restraint bar, between the front and rear seats) are recolored with it the same way.
function blendRegionEdges(out, base, region, strays, reach = 10) {
    const { w, h } = base;
    const px = base.imageData.data;
    if (strays && !region.strayFrom) region.strayFrom = seatStrays(base, region, px900(base, reach));
    // A stray takes its seat pixel's new color at its own brightness (adding the change instead turned dark
    // strays blue on a white seat)
    if (strays) region.strayFrom.forEach((j, i) => {
        const r = Math.min(1.5, linearLuma(px[i * 4], px[i * 4 + 1], px[i * 4 + 2]) / Math.max(1e-4, linearLuma(px[j * 4], px[j * 4 + 1], px[j * 4 + 2])));
        for (let c = 0; c < 3; c++) out[i * 4 + c] = toSrgb(Math.min(1, toLinear(out[j * 4 + c]) * r));
    });
    if (!region.edgeFrom) {
        const inside = new Uint8Array(w * h);
        region.idx.forEach((i, k) => { if (region.weight[k] >= 0.95) inside[i] = 1; });
        region.edgeFrom = new Map();
        const e = px900(base, 3);
        region.idx.forEach((i, k) => {
            if (region.weight[k] >= 0.95) return;
            const x = i % w, y = Math.floor(i / w);
            let best = -1, bestD = Infinity;
            for (let dy = -e; dy <= e; dy++) for (let dx = -e; dx <= e; dx++) {
                const xx = x + dx, yy = y + dy, d = dx * dx + dy * dy;
                if (xx < 0 || yy < 0 || xx >= w || yy >= h || d >= bestD || !inside[yy * w + xx]) continue;
                best = yy * w + xx; bestD = d;
            }
            if (best >= 0) region.edgeFrom.set(i, best);
        });
    }
    region.idx.forEach((i, k) => {
        const j = region.edgeFrom.get(i);
        if (j === undefined) return;
        const m = region.weight[k];
        for (let c = 0; c < 3; c++) out[i * 4 + c] = px[i * 4 + c] + (out[j * 4 + c] - px[j * 4 + c]) * m;
    });
}

// Pixels within `reach` px outside a part that are its own color (for seats 10 px, so the seat seen through the hip
// restraint bar counts too; roofs 3 px, the rim only, so a rain curtain of the same color below stays as it is) (close to the seat's typical color in the photo, and
// colored, so the black frame and grey trim never count), each with the nearest pixel fully inside the seat
function seatStrays(base, region, reach) {
    const { w, h } = base;
    const px = base.imageData.data;
    const inside = new Uint8Array(w * h), inRegion = new Uint8Array(w * h);
    const hs = [];
    region.idx.forEach((i, k) => { inRegion[i] = 1; if (region.weight[k] >= 0.95) { inside[i] = 1; hs.push(i); } });
    const mid = hs.map(i => rgbToHsl(px[i * 4], px[i * 4 + 1], px[i * 4 + 2])).sort((p, q) => p[2] - q[2])[hs.length >> 1];
    const strays = new Map();
    if (!mid || mid[1] < 0.2) return strays;
    region.idx.forEach(i => {
        if (!inside[i]) return;
        const x = i % w, y = Math.floor(i / w);
        // Only the seat's border looks outward: a pixel deeper in has a border pixel nearer every outside pixel
        // (at full size, searching from every seat pixel took seconds)
        if (x > 0 && y > 0 && x < w - 1 && y < h - 1 && inside[i - 1] && inside[i + 1] && inside[i - w] && inside[i + w]) return;
        for (let dy = -reach; dy <= reach; dy++) for (let dx = -reach; dx <= reach; dx++) {
            const xx = x + dx, yy = y + dy, j = yy * w + xx;
            if (xx < 0 || yy < 0 || xx >= w || yy >= h || inRegion[j] || strays.has(j)) continue;
            const [hh, ss, ll] = rgbToHsl(px[j * 4], px[j * 4 + 1], px[j * 4 + 2]);
            if (ss >= 0.12 && ll > 0.05 && ll < 0.9 && hueDistance(hh, mid[0]) <= 22) strays.set(j, i);
        }
    });
    return strays;
}

// A region's broad light: each pixel's linear brightness averaged over the part within 12 px (pixels outside
// the part don't count, so black trim doesn't darken the panel's edges), and the typical (median) value of it.
// Box sums come from summed-area tables, so this is one pass however wide the box is.
function regionForm(base, region) {
    if (region.form) return region.form;
    const { w, h } = base;
    const px = base.imageData.data;
    const W1 = w + 1;
    const SY = new Float64Array(W1 * (h + 1)), SW = new Float64Array(W1 * (h + 1));
    const weight = new Float32Array(w * h);
    region.idx.forEach((i, k) => { weight[i] = region.weight[k]; });
    for (let y = 0; y < h; y++) {
        let ry = 0, rw = 0;
        for (let x = 0; x < w; x++) {
            const i = y * w + x;
            const m = weight[i];
            if (m) { ry += m * linearLuma(px[i * 4], px[i * 4 + 1], px[i * 4 + 2]); rw += m; }
            SY[(y + 1) * W1 + x + 1] = SY[y * W1 + x + 1] + ry;
            SW[(y + 1) * W1 + x + 1] = SW[y * W1 + x + 1] + rw;
        }
    }
    const blurAt = r => region.idx.map(i => {
        const x = i % w, y = Math.floor(i / w);
        const x0 = Math.max(0, x - r), x1 = Math.min(w, x + r + 1), y0 = Math.max(0, y - r), y1 = Math.min(h, y + r + 1);
        const box = A => A[y1 * W1 + x1] - A[y0 * W1 + x1] - A[y1 * W1 + x0] + A[y0 * W1 + x0];
        return box(SY) / Math.max(1e-6, box(SW));
    });
    // 20 px (2026-11-16; was 12): on black paint the broad light is mostly reflected trees and sky, and at 12 px their
    // shapes showed through a light colour as blotches
    const blur = blurAt(px900(base, 20));
    const sorted = blur.filter((_, k) => region.weight[k] > 0.5).sort((p, q) => p - q);
    // `soft`: the brightness smoothed only a little (2 px), for paint whose own grain shouldn't carry over (brightPaint)
    region.form = { blur, soft: region.brightPaint ? blurAt(px900(base, 2)) : null, ref: sorted[Math.floor(sorted.length / 2)] || region.refY, top: sorted[Math.floor(sorted.length * 0.8)] || region.refY };
    return region.form;
}


function loadRecolorBase(src) {
    if (recolorCache[src]) return recolorCache[src];
    recolorCache[src] = new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
            // Worked at the photo's own size (2026-11-16; was 900 px): repainted smaller, the preview's edges were stepped
            // and soft under the magnifier. Distances in pixels below are set for 900 px and scaled by `k`
            const scale = Math.min(1, RECOLOR_MAX / Math.max(img.width, img.height));
            const w = Math.round(img.width * scale);
            const h = Math.round(img.height * scale);
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d', { willReadFrequently: true });
            ctx.drawImage(img, 0, 0, w, h);
            const data = ctx.getImageData(0, 0, w, h);
            const base = analyzeRecolorBase(data, w, h);
            base.k = Math.max(w, h) / 900;
            // A photo with no transparency goes out as a JPEG: at full size a PNG took too long to make
            base.opaque = true;
            for (let i = 3; i < data.data.length; i += 4) if (data.data[i] < 255) { base.opaque = false; break; }
            resolve(base);
        };
        img.onerror = reject;
        img.src = src;
    });
    return recolorCache[src];
}

function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    if (max === min) return [0, 0, l];
    const d = max - min;
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    let h;
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    return [h * 60, s, l];
}

function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360 / 360;
    if (s === 0) {
        const v = Math.round(l * 255);
        return [v, v, v];
    }
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    const f = t => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1 / 6) return p + (q - p) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
        return p;
    };
    return [Math.round(f(h + 1 / 3) * 255), Math.round(f(h) * 255), Math.round(f(h - 1 / 3) * 255)];
}

function hexToHsl(hex) {
    const m = hex.replace('#', '');
    return rgbToHsl(parseInt(m.slice(0, 2), 16), parseInt(m.slice(2, 4), 16), parseInt(m.slice(4, 6), 16));
}

function hueDistance(a, b) {
    const d = Math.abs(a - b) % 360;
    return d > 180 ? 360 - d : d;
}

function hueInRange(h, [from, to]) {
    return from <= to ? h >= from && h <= to : h >= from || h <= to;
}

// Precomputes HSL per pixel, the cart's bounding box, and the dominant body hue
function analyzeRecolorBase(imageData, w, h) {
    const px = imageData.data;
    const n = w * h;
    const hue = new Float32Array(n);
    const sat = new Float32Array(n);
    const light = new Float32Array(n);
    let top = h, bottom = 0;
    const hist = new Float32Array(36);

    for (let i = 0; i < n; i++) {
        const a = px[i * 4 + 3];
        const [hh, ss, ll] = rgbToHsl(px[i * 4], px[i * 4 + 1], px[i * 4 + 2]);
        hue[i] = hh; sat[i] = ss; light[i] = ll;
        if (a > 20) {
            const y = Math.floor(i / w);
            if (y < top) top = y;
            if (y > bottom) bottom = y;
            if (ss > 0.35 && ll > 0.12 && ll < 0.85) hist[Math.floor(hh / 10) % 36] += ss;
        }
    }

    // Dominant saturated hue = the body paint (smoothed over neighbouring 10° bins)
    let best = 0, bestScore = -1;
    for (let b = 0; b < 36; b++) {
        const score = hist[(b + 35) % 36] + hist[b] + hist[(b + 1) % 36];
        if (score > bestScore) { bestScore = score; best = b; }
    }

    return { imageData, w, h, hue, sat, light, top, bottom, bodyHue: best * 10 + 5 };
}

// Builds a mask for one region and returns its pixel indexes, typical (median) lightness and horizontal extent
function collectRegion(base, test) {
    const idx = [];
    let sumL = 0;
    const xs = [];
    const alpha = base.imageData.data;
    const height = Math.max(1, base.bottom - base.top);
    for (let i = 0; i < base.w * base.h; i++) {
        if (alpha[i * 4 + 3] < 20) continue;
        const x = i % base.w;
        const yFrac = (Math.floor(i / base.w) - base.top) / height;
        if (test(base.hue[i], base.sat[i], base.light[i], yFrac, x / base.w)) {
            idx.push(i);
            sumL += base.light[i];
            xs.push(x);
        }
    }
    const [minX, maxX] = percentileSpan(xs, base.w);
    // The median, not the mean: glossy highlights skew the mean upward, which made repaints come out darker
    // than the swatch on most of the panel
    const ls = idx.map(i => base.light[i]).sort((p, q) => p - q);
    const midL = ls.length ? ls[Math.floor(ls.length / 2)] : 0.5;
    return { idx, meanL: idx.length ? sumL / idx.length : 0.5, midL, minX, maxX };
}

// Horizontal span from the 3rd to 97th percentile, so a few stray matching pixels elsewhere on the cart
// (e.g. on the dashboard) don't stretch the measured width
function percentileSpan(xs, fallbackW) {
    if (!xs.length) return [0, fallbackW];
    xs.sort((p, q) => p - q);
    return [xs[Math.floor(xs.length * 0.03)], xs[Math.floor(xs.length * 0.97)]];
}

// Splits a seat region into horizontal zones (e.g. backrest and cushion) at the given fractions of the
// cart's height, each with its own fixed width, so stripes run straight down each part of the seat
function seatZones(base, region, cuts) {
    const height = Math.max(1, base.bottom - base.top);
    const zones = [];
    for (let k = 0; k < cuts.length - 1; k++) {
        const y0 = base.top + cuts[k] * height, y1 = base.top + cuts[k + 1] * height;
        const xs = region.idx.filter(i => { const y = Math.floor(i / base.w); return y >= y0 && y < y1; }).map(i => i % base.w);
        const [minX, maxX] = percentileSpan(xs, base.w);
        zones.push({ y0, y1, minX, maxX });
    }
    return zones;
}

// Seat parts given as boxes ({ x: [from, to] of the photo's width, y: [from, to] of the cart's height}), for
// photos with more than one seat; each box gets the measured width of the seat pixels inside it
function seatBoxZones(base, region, boxes) {
    const height = Math.max(1, base.bottom - base.top);
    return boxes.map(b => {
        const y0 = base.top + b.y[0] * height, y1 = base.top + b.y[1] * height;
        const x0 = b.x[0] * base.w, x1 = b.x[1] * base.w;
        const xs = region.idx.filter(i => {
            const x = i % base.w, y = Math.floor(i / base.w);
            return y >= y0 && y < y1 && x >= x0 && x < x1;
        }).map(i => i % base.w);
        const [minX, maxX] = percentileSpan(xs, base.w);
        return { y0, y1, x0, x1, minX, maxX };
    });
}

// A region rule, or a list of rules where any one matching is enough
function regionRule(rule) {
    if (Array.isArray(rule)) {
        const tests = rule.map(regionRule);
        return (hh, ss, ll, y, x) => tests.some(t => t(hh, ss, ll, y, x));
    }
    return (hh, ss, ll, y, x) =>
        hueInRange(hh, rule.hue) && ss >= rule.sat[0] && ss <= rule.sat[1] &&
        ll >= rule.light[0] && ll <= rule.light[1] && y >= rule.box[0] && y <= rule.box[1] &&
        (!rule.x || (x >= rule.x[0] && x <= rule.x[1]));
}

// Paints one region toward a target color, keeping the photo's shading.
// `bands` (optional) paints hard vertical stripes across the region instead, for patterned seats such as
// the Tsunami: [{ hsl, to }] where `to` is where the stripe ends, as a fraction of the region's width.
function paintRegion(out, base, region, target, xGradient, bands, contrast = 0.85) {
    for (const i of region.idx) {
        let th = target[0], ts = target[1], tl = target[2];
        if (bands) {
            // Stripes run across the seat zone (backrest or cushion) this pixel belongs to
            const y = Math.floor(i / base.w), x = i % base.w;
            const zone = region.zones
                ? region.zones.find(z => y >= z.y0 && y < z.y1 && (z.x0 === undefined || (x >= z.x0 && x < z.x1)))
                : region;
            // Seat pixels outside every seat-part box (small trim pieces) take the seat's signature color
            if (zone) {
                const xf = (x - zone.minX) / Math.max(1, zone.maxX - zone.minX);
                // Edge pixels just past the measured width take the outer stripe; far-off specks are left alone
                if (xf < -0.15 || xf > 1.15) continue;
                const band = bands.find(b => Math.max(0, xf) <= b.to) || bands[bands.length - 1];
                [th, ts, tl] = band.hsl;
            }
        } else if (xGradient) {
            // Multi-tone paints (chameleon, 3D) shift color across the body
            const x = (i % base.w) / base.w;
            const stops = xGradient;
            const pos = Math.min(stops.length - 1.001, x * (stops.length - 1));
            const a = stops[Math.floor(pos)], b = stops[Math.floor(pos) + 1], t = pos - Math.floor(pos);
            // Blend in RGB: blending hues would pass through unrelated colors between a near-neutral stop and a
            // colored one (black to red went through purple, silver to beige through pink)
            const ra = hslToRgb(a[0], a[1], a[2]), rb = hslToRgb(b[0], b[1], b[2]);
            [th, ts, tl] = rgbToHsl(...ra.map((v, k) => v + (rb[k] - v) * t));
        }
        const l = Math.max(0.02, Math.min(0.98, tl + (base.light[i] - region.midL) * contrast));
        // Keep the swatch's colorfulness (chroma) through the shading. A fixed HSL saturation would grey out
        // every pixel lighter or darker than the swatch, so the panel read duller than the chosen color.
        const chroma = ts * (1 - Math.abs(2 * tl - 1));
        const s = Math.min(1, chroma / Math.max(0.001, 1 - Math.abs(2 * l - 1)));
        const [r, g, b] = hslToRgb(th, s, l);
        out[i * 4] = r; out[i * 4 + 1] = g; out[i * 4 + 2] = b;
    }
}

// Seats photographed striped (the Tsunami seats in the Scratch build photos: black bolsters, grey panels,
// silver stripes). A tone map made with the paint map (scripts/build-masks.mjs) says how much of each pixel is
// bolster, panel or stripe. A patterned choice paints each tone with the pattern's matching color (darkest,
// middle, lightest), so Tsunami Red keeps its black and silver and only the panels turn red. A one-color seat
// paints every tone the same color, so the stripes disappear.
// Each tone is shaded like paint (see shadeRegion): a pixel's linear brightness against its own tone's typical
// brightness shades the color, so folds and shadows carry over but the stripes' light and dark don't.
// Judging tones pixel by pixel from lightness instead turned whole black panels red, and shifting HSL
// lightness turned white and grey seats flat and washed out.
// `shadowDepth` (default 0.8): how much of a one-color seat's shadows carry over (lower on seats photographed with
// deeply shaded black bolsters, the Elite photos, where they showed as grey patches under white)
function paintToneSeat(out, base, region, target, bands, shadowDepth = 0.8, whiteSeat = false) {
    const px = base.imageData.data;
    if (!region.toneY) {
        region.toneY = [0, 1, 2].map(t => {
            const ys = region.idx.filter((_, k) => region.tones[k][t] > 0.8)
                .map(i => linearLuma(px[i * 4], px[i * 4 + 1], px[i * 4 + 2])).sort((p, q) => p - q);
            return ys.length ? ys[Math.floor(ys.length / 2)] : 0.1;
        });
    }
    // The pattern's colors from darkest to lightest; a two-color pattern paints panel and light alike
    let palette = [target, target, target];
    const patterned = bands && bands.length;
    if (patterned) {
        const cols = [...new Set(bands.map(b => b.hex))].map(hexToHsl).sort((p, q) => p[2] - q[2]);
        palette = cols.length >= 3 ? [cols[0], cols[1], cols[cols.length - 1]] : [cols[0], cols[cols.length - 1], cols[cols.length - 1]];
    }
    const colors = palette.map(hsl => {
        const rgb = hslToRgb(...hsl).map(toLinear);
        return { rgb, Y: 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2] };
    });
    region.idx.forEach((i, k) => {
        // Studio white caught at the seat's outline is background, not seat (unless the seat itself is white)
        if (!whiteSeat && base.light[i] > 0.92 && base.sat[i] < 0.12) return;
        const Y = linearLuma(px[i * 4], px[i * 4 + 1], px[i * 4 + 2]);
        let rgb = [0, 0, 0];
        if (!patterned) {
            // One color: each pixel's light against its own tones' typical light, so the stripes cancel out but the
            // seat's shape stays (headrests, bolsters, seams, the gap above the cushion). Averaging the light over the
            // seat instead smoothed those away and left a foggy blob. Shadows carry over almost fully; anything
            // brighter only faintly, since the standard seats are matte vinyl (image/Seats/standard-*.jpg) and a pixel
            // traced to the wrong stripe at a stripe's edge would otherwise light up as a line
            const ref = region.tones[k].reduce((sum, wt, n) => sum + wt * region.toneY[n], 0);
            const r = Math.max(0.2, Math.min(1.6, Y / ref));
            const shade = r < 1 ? r ** shadowDepth : 1 + (r - 1) * 0.1;
            rgb = colors[1].rgb.map(v => v * shade);
        } else region.tones[k].forEach((w, t) => {
            if (!w) return;
            const ref = region.toneY[t];
            const shade = Math.min(1.15, Y / ref);
            // Light beyond the tone's typical brightness is sheen on the vinyl, added on top as light
            const gloss = Math.max(0, Y - ref) * 0.5 * (1 - colors[t].Y);
            colors[t].rgb.forEach((v, c) => { rgb[c] += w * (v * shade + gloss); });
        });
        // Soft mask edges blend into the photo instead of ending in a hard, stepped outline
        const m = region.weight[k];
        for (let c = 0; c < 3; c++) out[i * 4 + c] += (toSrgb(Math.min(1, rgb[c])) - out[i * 4 + c]) * m;
    });
}

// Swatch value -> { hsl } or { gradient: [hsl, ...] } (gradients come from the custom-paint swatches)
function parseSwatch(value) {
    if (!value) return null;
    if (value.startsWith('linear-gradient')) {
        const stops = (value.match(/#[0-9a-fA-F]{6}/g) || []).map(hexToHsl);
        return stops.length ? { hsl: stops[0], gradient: stops } : null;
    }
    return { hsl: hexToHsl(value) };
}

const recolorRegionCache = {};

// A build photo's body, seat and canopy from its paint map (and the seat's tone map), once per photo
async function loadMaskRegions(slug, cfg, base) {
    if (recolorRegionCache[slug]) return recolorRegionCache[slug];
    const mask = await loadRecolorMask(cfg.mask, base.w, base.h);
    const regions = { body: maskRegion(base, mask, 0), seat: maskRegion(base, mask, 1), canopy: maskRegion(base, mask, 2) };
    if (cfg.brightPaint && regions.body) regions.body.brightPaint = true;
    // `lit` (2026-11-26): outlines, in the photo's pixels, of body faces that are in shade but not hollows (the Sangria
    // 2+2's rear side panel measures as dark as the well beside it): there a light colour follows the panel's broad
    // light, smoothed, instead of the photo's own mottled shading
    if (cfg.lit && regions.body) {
        const inPoly = (x, y, poly) => { let hit = false; for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) { const [xa, ya] = poly[a], [xb, yb] = poly[b]; if ((ya > y) !== (yb > y) && x < (xb - xa) * (y - ya) / (yb - ya) + xa) hit = !hit; } return hit; };
        regions.body.lit = Uint8Array.from(regions.body.idx, i => (cfg.lit.some(p => inPoly(i % base.w, Math.floor(i / base.w), p)) ? 1 : 0));
    }
    if (cfg.seatFormGain && regions.seat) regions.seat.formGain = cfg.seatFormGain;
    if (cfg.bodyFormGain && regions.body) regions.body.formGain = cfg.bodyFormGain;
    if (cfg.bodyFormTop && regions.body) regions.body.formTop = cfg.bodyFormTop;
    const seat = regions.seat;
    if (seat && cfg.seatTones) {
        // Each seat pixel's share of bolster, panel and stripe (the map's red, green and blue)
        const tones = await loadRecolorMask(cfg.seatTones, base.w, base.h);
        seat.tones = seat.idx.map(i => {
            const sum = tones[i * 4] + tones[i * 4 + 1] + tones[i * 4 + 2];
            return sum ? [0, 1, 2].map(c => tones[i * 4 + c] / sum) : [0, 1, 0];
        });
    }
    // Stored once complete: a second preview started meanwhile (a quick second click) found the seat without its
    // tone map and failed
    if (!recolorRegionCache[slug]) recolorRegionCache[slug] = regions;
    return recolorRegionCache[slug];
}

// Returns a data URL of the cart repainted with the given body / seat / canopy swatch values.
// `choice.seatBands` (optional) paints the seat as vertical stripes instead of one colour.
// Photos picked by colour (no paint map): the body is the pixels clearly in the paint's hue, so the paint's pale
// edges (soft highlights and shading too faint to count) kept the photo's colour. Under a dark colour they read as
// reflections; under white or grey they showed as green or blue streaks (Transporter, Carryall). The pale pixels
// in the paint's hue within a few pixels of the body take the chosen colour's tint, keeping their lightness, so
// a highlight stays a highlight. Found once per photo (`regions.fringe`).
function tintBodyFringe(out, base, regions, target, cfg) {
    if (!regions.fringe) {
        const w = base.w, h = base.h, reach = px900(base, 4);
        const taken = new Uint8Array(w * h), near = new Uint8Array(w * h);
        [regions.body, regions.seat, regions.canopy].forEach(r => r && r.idx.forEach(i => { taken[i] = 1; }));
        regions.body.idx.forEach(i => {
            const x = i % w, y = (i - x) / w;
            for (let dy = -reach; dy <= reach; dy++) {
                const yy = y + dy;
                if (yy < 0 || yy >= h) continue;
                for (let dx = -reach; dx <= reach; dx++) {
                    const xx = x + dx;
                    if (xx >= 0 && xx < w) near[yy * w + xx] = 1;
                }
            }
        });
        const bodyBox = cfg.bodyBox || [0.18, 1];
        const height = Math.max(1, base.bottom - base.top);
        // Pale ones are tinted below; dark ones (the paint's deep shadow, too dull to count as body) are shadowed
        // paint, and are painted like the body
        const fringe = [], shadow = [];
        for (let i = 0; i < w * h; i++) {
            if (!near[i] || taken[i] || base.imageData.data[i * 4 + 3] < 20) continue;
            const yFrac = (Math.floor(i / w) - base.top) / height;
            if (yFrac < bodyBox[0] || yFrac > bodyBox[1]) continue;
            const l = base.light[i], s = base.sat[i], hueNear = hueDistance(base.hue[i], base.bodyHue) <= 22;
            if (hueNear && s >= 0.04 && l >= 0.15 && l <= 0.99) fringe.push(i);
            else if (hueNear && s >= 0.03 && l >= 0.02 && l < 0.15) shadow.push(i);
        }
        regions.fringe = fringe;
        regions.shadow = { idx: shadow, midL: regions.body.midL, minX: regions.body.minX, maxX: regions.body.maxX };
    }
    const [th, ts] = target;
    regions.fringe.forEach(i => {
        // As colourful as the chosen colour, in proportion to how tinted the pixel was (body pixels start at 0.28)
        const s = ts * Math.min(1, base.sat[i] / 0.28);
        const [r, g, b] = hslToRgb(th, s, base.light[i]);
        out[i * 4] = r; out[i * 4 + 1] = g; out[i * 4 + 2] = b;
    });
}

async function renderCartPreview(slug, choice) {
    const cfg = COLOR_PREVIEW[slug];
    if (!cfg) return null;
    const base = await loadRecolorBase(cfg.base);

    if (cfg.mask) await loadMaskRegions(slug, cfg, base);
    if (!recolorRegionCache[slug]) {
        const bodyHue = base.bodyHue;
        // Body = pixels close to the dominant paint hue. A wider band would swallow tan seats on red carts.
        // Deep shadows on the paint are dull, so dark pixels count as body at lower saturation; neutral blacks
        // (frame, tires, saturation under 0.1) are still left alone.
        const bodyBox = cfg.bodyBox || [0.18, 1];
        const isBody = (hh, ss, ll, y) => y >= bodyBox[0] && y <= bodyBox[1] &&
            hueDistance(hh, bodyHue) <= 22 && ll >= 0.02 && ll <= 0.9 &&
            (ss >= (cfg.bodyMinSat || 0.28) || (ss >= 0.1 && ll < 0.3));
        // Seats / canopy never claim pixels near the paint hue (the paint's brownish shadows otherwise
        // pick up the seat color and show as specks on the panels)
        const notBody = rule => {
            const test = regionRule(rule);
            return (hh, ss, ll, y, x) => test(hh, ss, ll, y, x) && !(ss >= 0.2 && hueDistance(hh, bodyHue) <= (cfg.bodyHueGap || 24));
        };
        const seat = cfg.seat ? collectRegion(base, notBody(cfg.seat)) : null;
        if (seat && cfg.seatZones) seat.zones = seatZones(base, seat, cfg.seatZones);
        if (seat && cfg.seatBoxes) seat.zones = seatBoxZones(base, seat, cfg.seatBoxes);
        recolorRegionCache[slug] = {
            body: collectRegion(base, isBody),
            seat,
            canopy: cfg.canopy ? collectRegion(base, notBody(cfg.canopy)) : null
        };
    }
    const regions = recolorRegionCache[slug];

    const out = new Uint8ClampedArray(base.imageData.data);
    // Canopy and seats first so the body (the most important region) wins any overlap
    const canopy = parseSwatch(choice.canopy);
    const gradient = swatch => swatch.gradient && swatch.gradient.length > 1 ? swatch.gradient : null;
    if (canopy && regions.canopy) {
        if (cfg.shade) shadeRegion(out, base, regions.canopy, canopy.hsl, null, true);
        else paintRegion(out, base, regions.canopy, canopy.hsl, null);
        if (cfg.mask) blendRegionEdges(out, base, regions.canopy, true, 3);
    }
    const seat = parseSwatch(choice.seat);
    const seatBands = choice.seatBands && cfg.seatStripes
        ? choice.seatBands.map(b => ({ hsl: hexToHsl(b.hex), to: b.to }))
        : null;
    if (seat && regions.seat) {
        // Seats photographed striped (Scratch) are painted tone by tone, so a one-color seat loses the photo's
        // stripes; shading them like paint kept the black-and-grey Tsunami stripes under every color
        const patterned = choice.seatBands && choice.seatBands.length;
        // A seat of another design is painted on a photo of that design (2026-12-01, the user's check: "the design is
        // different, not only the colours"): a Tsunami seat (`seatStriped`) on a photo with Tsunami seats; any other on
        // the build's own seat, or its plain one. Black & Gray is a two-tone Classic Premium seat, not a Tsunami one: it
        // stays on the Classic seat, painted tone by tone where the photo has a tone map
        const striped = choice.seatStriped != null ? !!choice.seatStriped : patterned;
        if (cfg.classicSeatFrom && choice.seatClassic) await paintDonorSeat(out, regions, cfg.classicSeatFrom, seat.hsl, patterned ? choice.seatBands : undefined);
        else if (cfg.plainSeatFrom && !striped && !(patterned && cfg.seatTones && !cfg.stripedSeat)) await paintDonorSeat(out, regions, cfg.plainSeatFrom, seat.hsl, patterned ? choice.seatBands : undefined);
        else if (cfg.patternSeatFrom && striped) await paintDonorSeat(out, regions, cfg.patternSeatFrom, seat.hsl, choice.seatBands);
        else if (cfg.seatTones && (cfg.stripedSeat || patterned)) paintToneSeat(out, base, regions.seat, seat.hsl, choice.seatBands, cfg.seatShadowDepth, !!cfg.whiteSeat);
        else if (cfg.shade) shadeRegion(out, base, regions.seat, seat.hsl, null);
        else paintRegion(out, base, regions.seat, seat.hsl, null, seatBands, cfg.seatContrast);
        if (cfg.mask && !(cfg.classicSeatFrom && choice.seatClassic) && !(cfg.plainSeatFrom && !striped) && !(cfg.patternSeatFrom && striped)) blendRegionEdges(out, base, regions.seat, cfg.seatStrays !== false);
    }
    const body = parseSwatch(choice.body);
    if (body && regions.body) {
        // A light colour on a photo of dark paint (the deep green Transporter, the dark blue Carryall): the photo's
        // sharp reflections copied at full strength turned a white or grey body striped, so the lighter the colour,
        // the more the photo's light and dark are softened
        const soften = regions.body.midL < 0.4 ? 0.65 * Math.max(0, Math.min(1, (body.hsl[2] - 0.45) / 0.45)) : 0;
        if (cfg.shade) shadeRegion(out, base, regions.body, body.hsl, gradient(body));
        else paintRegion(out, base, regions.body, body.hsl, gradient(body), null, 0.85 * (1 - soften));
        if (cfg.mask) blendRegionEdges(out, base, regions.body);
        else {
            tintBodyFringe(out, base, regions, body.hsl, cfg);
            if (!cfg.shade) paintRegion(out, base, regions.shadow, body.hsl, gradient(body), null, 0.85 * (1 - soften));
        }
    }

    const canvas = document.createElement('canvas');
    canvas.width = base.w;
    canvas.height = base.h;
    canvas.getContext('2d').putImageData(new ImageData(out, base.w, base.h), 0, 0);
    return base.opaque ? canvas.toDataURL('image/jpeg', 0.94) : canvas.toDataURL('image/png');
}

// A Classic Premium seat (GC Black) on a Scratch or Signature build (2026-12-01, the user's check): its own photo has Tsunami
// seats and its plain one standard seats, so the Classic seat comes from the Pro / Elite photo of the same model: copied in
// where the two photos line up to the pixel (`classicSeatFrom`), else that photo is shown (`classicSeatPhoto`, with its
// own colours as `look`)
Object.assign(COLOR_PREVIEW['golfer-tempo-2:pro'], { look: { body: 'Platinum Grey', seat: 'Classic Premium Seat Camello', canopy: '2 Pass Canopy Black' } });
Object.assign(COLOR_PREVIEW['golfer-tempo-2-2:pro'], { look: { body: 'Platinum Grey', seat: 'Camello', canopy: '2+2 Black' } });
Object.assign(COLOR_PREVIEW['lifestyle-tempo-2-2:elite'], { look: { body: 'Platinum Grey', seat: 'Camello', canopy: '2+2 Black' } });
COLOR_PREVIEW['golfer-tempo-2:scratch'].classicSeatPhoto = 'golfer-tempo-2:pro';
COLOR_PREVIEW['golfer-tempo-2-2:scratch'].classicSeatPhoto = 'golfer-tempo-2-2:pro';
COLOR_PREVIEW['lifestyle-tempo-2-2:signature'].classicSeatPhoto = 'lifestyle-tempo-2-2:elite';
COLOR_PREVIEW['golfer-tempo-4:scratch'].classicSeatFrom = 'golfer-tempo-4:pro';
COLOR_PREVIEW['lifestyle-tempo-4:signature'].classicSeatFrom = 'golfer-tempo-4:pro';
COLOR_PREVIEW['lifestyle-tempo-4-2:signature'].classicSeatFrom = 'lifestyle-tempo-4-2:elite';
// A one-colour seat on the Lifestyle 4 Signature shows on its folder's plain-seat photo whole (2026-12-01, the user's
// check): copied onto the Tsunami photo, whose seats sit higher, it brought the cream body's lip under them along
COLOR_PREVIEW['lifestyle-tempo-4:signature'].plainSeatPhoto = 'lifestyle-tempo-4:signature-plain';
// (and the Lifestyle 4+2 Signature: copied in, its Tsunami headrests stayed dark above the plain seats)
COLOR_PREVIEW['lifestyle-tempo-4-2:signature'].plainSeatPhoto = 'lifestyle-tempo-4-2:signature-plain';
