// Paint maps for the Golfer 2 / 2+2 build photos, used by the live color preview (recolor.js).
// The build photos' carts are white, cream, grey, black or dark green, so the preview can't find their paint by
// color alone. Each part is outlined here and, inside its outline, only pixels close to that part's own colors
// in the photo count (or, for `seed` / `keep`, pass a color test), grown out over the panel's shading, so frame,
// glass, wheels and badges stay as they are. The white studio backdrop is found first and never counts.
// Outlines are in the 900 x 675 preview size, or at the photo's full size where marked `full: true`.
// Output: image/Products/builds/masks/<photo>.png at full size, red = body, green = seat, blue = canopy; for
// striped seats (`tones`), also <photo>-tones.png (see the end of the loop).
//
//   node scripts/build-masks.mjs            writes the masks
//   node scripts/build-masks.mjs <dir>      also writes overlays of each mask on its photo into <dir>
//   ONLY=golfer-2-golfer node scripts/build-masks.mjs    just that photo's maps
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// The maps are drawn at the photos' full size (1600 x 1200); outlines traced in the preview size are scaled up
const TRACE_W = 900;
const W = 1600, H = 1200;
const K = W / TRACE_W;

// refs: the part's colors in the photo; tol: how far (in Lab, lightness counted 1/kL) a pixel may be.
// seed / keep (instead of refs): color tests (L, a, b) for where the part starts and what it may grow over.
// from: take the body map of another photo shot from the same camera position.
// Outlines traced in the preview size, for specs drawn at full size (full: true)
const traced = polys => polys.map(poly => poly.map(([x, y]) => [x * K, y * K]));

const MASKS = {
    'golfer-2-golfer': {
        // Loose outlines at full size (full: true): the backdrop, the seat and black trim are kept out by color
        // solid: the hood and roof highlights are pure white like the backdrop, so these outlines follow the
        // cart's real edge and the backdrop search stays out of them
        body: { refs: ['#f1f0ee', '#dbdad6', '#c9c8c4', '#b4b3ae'], kL: 2.5, tol: 9, minL: 55, full: true, solid: true,
            // addPolys (2026-11-18, on the new photo): the cowl's lit top edge, up to the first light pixel under the
            // windshield's black seal (measured column by column), which the moved outline stopped short of
            addPolys: [[[840, 630], [860, 619], [880, 619], [900, 611], [920, 612], [940, 609], [960, 607], [980, 606], [1000, 607], [1020, 608], [1040, 610], [1060, 612], [1080, 619], [1100, 629], [1100, 652], [840, 652]]],
            exclude: [[[1054, 716], [1148, 716], [1148, 762], [1054, 762]]],
            polys: [
            // Front cowl, below the dash line, down to the black bumper
            [[742, 606], [800, 589], [1000, 582], [1150, 583], [1210, 607], [1236, 640], [1246, 715], [1248, 760], [1100, 805], [900, 805], [740, 765], [715, 700]],
            // Side panel and rear corner, under the seat, up to the hip restraint bar's lower edge
            [[290, 670], [318, 610], [400, 605], [404, 612], [418, 654], [512, 699], [738, 695], [745, 750], [722, 815], [600, 845], [420, 845], [393, 768], [300, 760]]
        ] },
        // fringeLight: the white seat's outermost pixels, blended with the post or trim beside them, are taken in too
        // Below the hip restraint bar's lower edge is the side panel, not seat: the same white, so the outline stops there
        // addPolys (2026-11-18, on the new photo): the seat back's rounded right edge, beside the windshield post
        seat: { refs: ['#d4d1cc', '#dedcd8', '#e9e8e5', '#bdbab5'], kL: 2.5, tol: 10, minL: 50, fringeLight: true,
            addPolys: [[[800, 498], [814, 520], [821, 548], [822, 575], [818, 598], [800, 600]]], polys: [
            [[225, 248], [240, 233], [420, 235], [445, 258], [445, 330], [418, 345], [410, 392], [289, 392], [234, 364], [226, 343]]
        ] },
        // The whole roof: top, front lip and the underside seen below it (2026-11-18, traced on the new photo, so
        // native: not moved by AT). The white roof is a shade darker than the backdrop (L* 92-97 against 99-100), so
        // inside a loose outline it is every neutral pixel between the backdrop and the black posts, bag and brackets
        canopy: { native: true, refs: [], seed: (L, a, b) => L > 32 && L < 97.8 && Math.hypot(a, b) < 12, keep: (L, a, b) => L > 32 && L < 97.8 && Math.hypot(a, b) < 12,
            growMinL: 0, full: true, solid: true, allowWhite: true, polys: [
            [[392, 262], [392, 200], [440, 165], [560, 135], [720, 120], [900, 128], [1060, 160], [1130, 185], [1130, 212], [1085, 224], [1010, 240], [930, 262], [860, 285], [700, 290], [600, 285], [520, 283], [470, 274], [430, 268]]
        ] },
    },
    'golfer-2-scratch-right': {
        // noBackdropWhite (2026-11-18): the backdrop shows through gaps the backdrop search can't reach (inside the steering
        // wheel, between the seat back and cushion); nothing on this cart is that white, so pure white never counts
        body: { refs: ['#ddd6cc', '#c3b8af', '#eeeadf', '#d2c9bd', '#b3a79c', '#9d9185', '#8a7f74', '#a8a097'], kL: 2.5, tol: 8, minL: 38, full: true, noBackdropWhite: true,
            // Left headlight: its white LED bars match the paint, so nothing there starts the body, but the paint runs up
            // to its black frame (see guarded)
            guard: [[[958, 684], [1082, 688], [1106, 740], [1094, 766], [994, 756], [960, 722]]],
            // Traced: the left headlight inside the middle of its black frame (the LED bars touch the frame, so growth got
            // in), the right headlight out to its frame's outer edge, and the badge out to its rim; a light speck on the
            // rear fender and the hip restraint bar's highlight; and the top of the rear fender, the rocker below the
            // side panel and the front bumper, where the paint's grey shadows ran on
            exclude: [[[963, 686], [1073, 701], [1090, 714], [1110, 741], [1108, 751], [1098, 765], [1030, 755], [986, 739], [972, 725], [961, 699]],
                [[1264, 662], [1273, 655], [1289, 662], [1294, 686], [1291, 716], [1276, 740], [1260, 754], [1249, 750], [1246, 700], [1252, 680]],
                [[1146, 719], [1221, 714], [1224, 752], [1149, 756]], [[290, 765], [345, 765], [345, 800], [290, 800]], [[452, 634], [484, 634], [484, 650], [452, 650]],
                ...traced([
                    [[158, 398], [185, 400], [200, 405], [215, 415], [150, 420]],
                    [[230, 472], [275, 476], [275, 488], [230, 488]],
                    [[430, 420], [460, 421.7], [573.3, 436.7], [636.7, 448.3], [703.3, 441.7], [741.7, 421.7], [760, 421.7], [760, 500], [430, 500]]
                ])],
            polys: [
            [[790, 620], [850, 585], [1000, 568], [1180, 593], [1300, 648], [1335, 700], [1335, 812], [1100, 852], [900, 842], [800, 812], [775, 750]],
            // up to the panel's lit top lip under the cushion
            [[284, 655], [300, 625], [330, 622], [480, 640], [518, 688], [590, 692], [800, 700], [802, 770], [780, 852], [450, 870], [420, 875], [375, 815], [284, 770]]
        ] },
        // tones: the Tsunami seat's grey panels and silver stripes, traced (light from the left makes the black
        // outer bolsters as bright as the panels, so lightness can't tell them apart); the rest is black bolster
        seat: { refs: ['#a19c98', '#b0aba7', '#bfbcb7', '#3a3938', '#232222', '#d8d6d2', '#6e6b68'], kL: 2, tol: 12, noBackdropWhite: true,
            tones: {
                panel: [
                    [[257.5, 245], [306, 245], [310, 262.5], [316, 295], [320, 312.5], [322.5, 335], [280, 337], [275, 312.5], [266, 275]],
                    [[365, 245.5], [412.5, 247.5], [417.5, 275], [420, 312.5], [425, 335], [384, 335], [382.5, 312.5], [375, 275]],
                    [[360, 351], [400, 351], [412.5, 360], [415, 392.5], [360, 397.5], [357.5, 372.5]]
                ],
                silver: [
                    [[244, 244.5], [257.5, 245], [266, 275], [275, 312.5], [280, 336], [269, 337.5], [260, 305], [252.5, 270]],
                    [[303, 245], [310, 245], [316, 275], [322, 312], [327, 336], [321, 337], [316, 312], [310, 280]],
                    [[350, 245], [365, 245.5], [375, 275], [382.5, 312.5], [384, 335], [372.5, 335], [369, 300], [361, 270]],
                    [[327.5, 355], [360, 351], [357.5, 372.5], [337.5, 375]]
                ]
            },
            // Traced on the photo; the hip restraint bar in front of the cushion is left alone, and the outline stops at the
            // cushion's dark bottom edge, as the side panel's lit lip below it is as light as the seat
            exclude: [[[232, 328], [250, 320], [300, 382], [300, 396], [285, 396], [232, 350]]],
            polys: [
            [[248, 222], [262, 214], [300, 214], [308, 228], [350, 226], [356, 216], [400, 216], [408, 232], [422, 248], [440, 258], [444, 300], [440, 340], [452, 352], [452, 384], [420, 392], [350, 396], [326, 396], [297, 387.5], [286, 388], [246, 348], [232, 334], [230, 300], [232, 255]]
        ] },
        // The roof and its underside, down to where the side curtains hang from it
        // The roof and its underside, down to the bag and posts (2026-11-18, traced on the new photo, so native): every
        // warm (beige) pixel inside a loose outline. The backdrop, the black bag and posts, the headrests and the grey
        // seats are all neutral, so they stay out; the shaded underside is still beige (b* 9 and up)
        canopy: { native: true, refs: [], seed: (L, a, b) => b >= 8 && L >= 12 && L < 97.5, keep: (L, a, b) => b >= 4 && L >= 10 && L < 97.5,
            growMinL: 0, full: true, polys: [
            [[348, 252], [350, 180], [420, 138], [560, 102], [760, 86], [960, 92], [1080, 112], [1160, 140], [1195, 165], [1195, 200], [1100, 216], [1010, 228], [920, 246], [800, 256], [600, 256], [430, 244]]
        ] }
    },
    'golfer-2-pro': {
        body: { refs: ['#828085', '#827b6c', '#d2d5e1', '#9b999e', '#6b6a6f', '#b4b4ba', '#5a595e', '#4a494e', '#e6e7ee', '#3e3d42', '#333237'], kL: 2.5, tol: 11, minL: 18, growMinL: 12, full: true,
            // Left headlight: the paint runs up to its dark frame (see guarded)
            guard: [[[916, 676], [1062, 688], [1074, 766], [1056, 778], [934, 758], [916, 712]]],
            // Traced: the right headlight's lens and frame (seen side-on, the frame doesn't close, so growth would get in)
            // and the badge's chrome rim; the charcoal plastic (the rear fender with the rocker strip below the side
            // panel, and the front fender and bumper below the headlights), which in shadow matches the dark paint; and
            // the side vent with its lower slats and the front fender's edge beside it
            exclude: [[[1236, 659], [1248, 655], [1255, 663], [1256, 701], [1254, 717], [1219, 749], [1212, 744], [1210, 689]],
                [[1100, 719], [1182, 711], [1187, 750], [1103, 762]],
                [[611, 806], [620, 799], [727, 784], [732, 772], [737, 756], [762, 756], [762, 880], [600, 880], [605, 862], [607, 840]],
                ...traced([
                    [[148.3, 386.7], [166.7, 382.7], [186.7, 386], [205, 396.7], [217.3, 414], [227.3, 436.7], [234, 453.3], [241.7, 466], [340, 474.3], [343.3, 493.3],
                        [240, 493.3], [230, 480], [220, 460], [206.7, 440], [183.3, 426.7], [150, 450]],
                    // The rear wheel well: the tyre and the inside of the fender
                    [[150, 420], [200, 420], [215, 440], [228, 470], [240, 500], [240, 520], [150, 520]],
                    [[420, 411.7], [450, 414], [486.7, 419.3], [530, 428.3], [570, 438.3], [606.7, 447.3], [623.3, 447.3], [673.3, 439], [713.3, 416], [723.3, 410.7],
                        [740, 411.7], [740, 500], [420, 500]]
                ])],
            polys: [
            [[790, 625], [870, 580], [1000, 572], [1150, 593], [1252, 648], [1275, 750], [1255, 812], [1100, 845], [900, 842], [800, 812], [775, 750]],
            // up to the light rim of the panel's top, below the seat frame
            [[268, 650], [310, 618], [400, 632], [430, 646], [443, 659], [552, 703], [800, 700], [802, 770], [762, 862], [450, 870], [410, 875], [365, 810], [290, 770], [262, 720]]
        ] },
        // fringe: the caramel seat's soft outline is taken in too, or a caramel line showed round a repainted seat.
        // tones: the pleated centre panels (two-tone seats paint them in the lighter color; the rest is bolster).
        seat: { refs: ['#c58a6a', '#e2a589', '#a86f50', '#8a5a40', '#d99a78'], kL: 3, tol: 16, fringe: true,
            tones: { panel: [
                [[266.25, 246.25], [318.75, 238.75], [327.5, 265], [333.75, 297.5], [335.5, 321.25], [272.5, 325], [268.75, 290]],
                [[366.25, 246.25], [418.75, 245], [430, 277.5], [433.75, 312.5], [377.5, 318], [371.25, 280]],
                [[302.5, 352.5], [400, 351.25], [417.5, 370], [421.25, 387.5], [330, 390], [320, 370]]
            ], silver: [] },
            // The cushion runs on past the windshield post
            polys: [
            [[230, 246], [250, 226], [422, 226], [446, 256], [446, 330], [466, 338], [472, 392], [300, 394], [240, 372], [230, 300]]
        ] },
        // The black roof's shell and the liner under it, back to the visor and speaker bar, which stay as they are,
        // as does the roof post in front of the liner
        canopy: { refs: ['#2c2c27'], kL: 1, tol: 999, full: true,
            exclude: [[[700, 112], [732, 112], [748, 182], [712, 182]]],
            polys: [
            [[335, 125], [500, 60], [800, 40], [1100, 80], [1150, 130], [1145, 140], [1000, 122], [780, 114], [600, 127], [420, 157], [335, 170]],
            [[390, 168], [450, 150], [600, 120], [780, 105], [790, 128], [720, 150], [600, 170], [400, 178]]
        ] }
    },
    // The Lifestyle 2 Essential photo also stands in for Golfer 2 Scratch with a one-color seat (recolor.js): the
    // same cart from the same side, with a plain seat to repaint
    'lifestyle-2-essential': {
        // White paint on a white backdrop: the outlines follow the cart's edge (solid). The headlights' silver lenses
        // and the badge are cut out along the outer edge of their black frames, so the paint runs right up to them.
        // The cowl stops at its dark top edge (y 345-350): the light band above it is the windshield's lower edge.
        body: { refs: ['#e4e4e2', '#f1f1ef', '#e1dedb', '#d9d7d3', '#cecbc6', '#a7a29e'], kL: 2.5, tol: 9, minL: 55, solid: true,
            exclude: [
                // (2026-11-26) the rear tail light and its rim
                [[78, 384], [91, 384], [92, 418], [78, 418]],
                // (2026-12-01, the user's check) the backdrop between the hip bar and the windshield post, and the
                // windshield's lower edge above the cowl: both took the paint
                [[388, 348], [400.4, 348], [400.4, 377], [388, 377]],
                [[409, 339], [429, 339], [429, 356], [409, 356]],
                [[474, 408], [483, 405], [505, 407], [527, 415], [539, 423], [543, 433], [546, 447], [543, 452], [535, 453], [515, 449], [490, 445], [479, 439], [475, 429], [472, 417]],
                [[567, 428], [606, 426], [608, 444], [569, 446]],
                [[620, 415], [628, 400], [636, 397], [639, 402], [638.6, 432], [633, 439.4], [625, 444.6], [620, 440]]
            ],
            polys: [
            // Front cowl, from under the windshield down to the black bumper, round its right corner
            [[395, 352], [430, 342], [560, 340], [605, 352], [638, 376], [648, 420], [648, 442], [612, 460], [560, 468], [480, 458], [420, 444], [392, 424]],
            // Side panel and rear corner, under the seat, up to the cushion's bottom edge: the panel's lit top lip and
            // the wedge of it showing left of the cushion, below the hip restraint bar, are paint too
            [[82, 386], [96, 366], [150, 362], [192, 396], [240, 403], [384, 403], [398, 416], [398, 470], [382, 494], [172, 492], [150, 466], [128, 448], [96, 444], [82, 432]]
        ],
            // (2026-12-01) the cowl's lit corner right of the right headlight, down to the bumper: light grey on a
            // white backdrop, so the colour test and the backdrop finder both missed it (a dark paint left a white wedge)
            fill: [[[634.5, 407.8], [644.6, 416.3], [645.7, 426.4], [625.6, 444.4], [621.6, 442.1], [630, 427.5]]], fillOverBackdrop: true },
        // Down to the cushion's bottom edge (y 409), so the panel below it stays body
        // (2026-11-26) down to the cushion's lower rim (y 412), and the wedge of cushion seen through the hip restraint bar
        seat: { refs: ['#b69b81', '#c0aa92', '#bfa78b', '#b3977f', '#bca488', '#c3ab91'], kL: 3, tol: 14, polys: [
            [[150, 300], [162, 268], [180, 260], [262, 260], [272, 266], [284, 260], [356, 260], [370, 278], [374, 350], [396, 368], [400, 400], [384, 410.5], [250, 410.5], [238, 398], [200, 372], [158, 360]],
            [[174, 372], [224, 372], [226, 392], [174, 392]]
        ] },
        // The roof, down to its rim; the mirror hanging under it is dark, so it stays out by color
        canopy: { refs: ['#8b785d', '#decab5', '#917a59', '#cdb99e', '#d6c5aa', '#8e7758'], kL: 2.5, tol: 10, polys: [
            // (2026-11-26) with the tan lip under the front edge, down to y 154
            [[122, 132], [160, 100], [250, 80], [350, 70], [450, 76], [540, 94], [574, 114], [562, 126], [492, 138], [484, 152], [400, 154], [330, 157], [300, 160], [200, 160], [128, 150]]
        ] }
    },
    'golfer-2-2-golfer': {
        // Black paint can't be told from the black trim, so the body is the map found on the Scratch 2+2 photo:
        // the same cart, shot from the same camera position, in green paint
        // fill: this build has no headlights; its headlight openings are covered with body-colored blanks (as on the
        // white Golfer 2 photo), so they are painted with the body instead of staying black
        body: { from: 'golfer-2-2-scratch', fill: [
            // The left headlight's blank, over all of the Scratch photo's headlight cut-out
            [[497, 383], [569, 385], [595, 416], [588, 431], [572, 433], [505, 418], [497, 400]],
            // The cowl beside the windshield post, up to the post's edge (it sits a few px left of the Scratch photo's)
            [[435.5, 345], [455, 345], [455, 414.5], [424.5, 412.5], [426.5, 398], [428.5, 385], [430, 372], [431.5, 360]],
            [[678, 378], [708, 367], [713, 402], [697, 424], [682, 414]]
        ] },
        seat: { refs: ['#b49a83', '#bba08a', '#cdb5a0', '#9a826d', '#a58c76'], kL: 3, tol: 14,
            // The hip restraint bar is left alone, both legs and its foot (the dark roof post doesn't match the tan seat);
            // include: the seat seen through the gap inside the bar, and above its top
            exclude: [[[234, 295], [252, 291], [302, 365], [305, 392], [290, 394], [262, 375], [250, 366], [241, 348], [235, 325]]],
            include: [[[244, 286], [258, 286], [282, 318], [292, 334], [262, 337], [250, 331], [246, 305]], [[268, 345], [294, 345], [301, 373], [289, 373], [276, 362]]],
            polys: [
            [[240, 242], [260, 230], [440, 235], [466, 265], [460, 330], [437, 336], [437, 392], [280, 392], [245, 350]],
            // The rear-facing seat: its back (behind the front seat) and its cushion
            [[214, 240], [244, 228], [244, 320], [214, 316]],
            [[168, 310], [240, 304], [246, 336], [168, 342]]
        ] },
        // The black roof is one piece, top and underside; the roof post in front of the underside stays as it is
        canopy: { refs: ['#2c2c27'], kL: 1, tol: 999, full: true,
            exclude: [[[675, 105], [702, 105], [737, 235], [707, 235]]],
            polys: [
            [[255, 190], [400, 140], [650, 70], [700, 62], [900, 70], [1100, 105], [1152, 138], [1150, 154], [1000, 182], [800, 217], [670, 232], [600, 227], [400, 212], [255, 202]]
        ] }
    },
    'golfer-2-2-scratch': {
        // Green paint: found by its green tint (Lab a* below -7), then grown over its shading, the sky's pale
        // reflections and its near-black shadows (still slightly green), but never onto the neutral black trim,
        // frame, posts or wheels (a* about 0)
        // fill: the side panel and the front cowl, traced to their real edges and always body (except the
        // cut-outs), since their lower parts run into near-black shadow that growth stops in raggedly, which
        // showed as stepped edges once painted a light color. The side panel takes in the clear step guard, which
        // shows the paint through it.
        body: { refs: [], seed: (L, a) => a <= -7, keep: (L, a) => a <= -3 || L >= 45 || (L < 10 && a <= -1.5), growMinL: 0,
            fill: [
                [[193.75, 351], [205, 350], [232, 350.5], [240, 354], [251.25, 365], [305, 388], [310, 388.75], [330, 392.5], [413.75, 390], [406, 402.5], [400, 412.5],
                    [395, 425], [390, 440], [387.5, 455], [387.5, 466], [335, 468.75], [252.5, 455], [242.5, 447.5], [235, 422.5], [225, 402.5], [210, 388.75], [190, 381.25], [191, 367.5]],
                // The cowl's outer rim right of the right headlight, out to the cowl's outline
                [[703, 362], [708, 364], [713, 378], [716, 392], [718, 404], [712, 410], [710, 402], [708, 385], [705, 372]],
                // The strip of cowl beside the windshield post, up to the post's edge
                [[435.5, 360], [455, 356], [455, 414.5], [429.5, 412.5], [431, 398], [432.5, 385], [433.5, 372]],
                [[448.3, 335], [500, 320.7], [553.3, 318.3], [593.3, 320.7], [620, 328.3], [636.7, 336], [666.7, 350], [703.3, 363.3], [706.7, 371.7], [713.3, 396.7],
                    [720, 410], [713.3, 418.3], [693.3, 426.7], [680, 436.7], [633.3, 448.3], [606.7, 449], [593.3, 446.7], [553.3, 436.7], [503.3, 426.7], [460, 415], [433.3, 413.3], [430, 383.3], [443.3, 353.3]]
            ],
            // Headlights, the badge plate, the top of the front fender beside the roof post, and the rocker and bumper
            // just below the traced panels (growth crept onto them, leaving the panels' lower edges ragged)
            exclude: [[[250, 457.5], [335, 470.5], [390, 468], [400, 468], [400, 495], [245, 495]],
                [[430, 416], [460, 417.5], [503.3, 429], [553.3, 439], [593.3, 449], [606.7, 451.5], [633.3, 451], [680, 439.5], [693.3, 429.5],
                    [713.3, 421], [722, 412.5], [740, 415], [740, 470], [430, 470]], [[406, 402.5], [418, 400], [418, 416], [400, 416], [400, 412.5]],
                // Left headlight out to its dark bezel's outer edge (inside it, a light paint ate the bezel's top and right)
                [[498.5, 385], [568, 386.5], [593, 415.5], [586.5, 429], [572, 431], [507.5, 417], [499.5, 400]], [[680, 380], [706, 370], [710, 402], [695, 421], [684, 412]], [[611, 402], [662, 402], [662, 426], [611, 426]]],
            polys: [
            // Front cowl, rear side panel along the wheel arch, seat line and footwell, and the tail corner
            [[430, 334], [452, 322], [520, 317], [600, 320], [655, 330], [700, 358], [722, 370], [724, 408], [716, 420], [640, 444], [560, 448], [490, 440], [452, 428], [430, 420]],
            [[192, 352], [250, 356], [300, 384], [312, 390], [420, 390], [432, 470], [335, 472], [330, 476], [248, 458], [230, 420], [205, 395], [188, 370]],
            [[176, 356], [192, 352], [188, 370], [180, 372]]
        ] },
        seat: { refs: ['#656660', '#777672', '#666561', '#2a2a28', '#1c1c1a', '#9c9b96', '#4a4a46'], kL: 2, tol: 12,
            // Traced as on the 2-seater photo: lightness cuts lit the outer bolsters as panels and stripes
            tones: {
                panel: [
                    [[276.3, 235.9], [323.1, 235.9], [330.3, 278.1], [335, 325], [295, 323.4], [288.1, 293.75], [283.4, 262.5]],
                    [[385, 238.1], [428.75, 240.6], [435, 278.1], [436.6, 321.9], [401.25, 321.9], [392.8, 278.1]],
                    // The cushion: its panel starts at the seam with the darker left bolster (traced further left, a pattern's
                    // panel colour ran across the bolster and showed that seam as a hard edge)
                    [[357.2, 360], [363.8, 348.8], [382.5, 350], [405, 354.8], [421.9, 366], [422.8, 386.3], [352.5, 387.2], [352.8, 365.6]]
                ],
                silver: [
                    [[264.7, 236.9], [276.3, 235.9], [283.4, 262.5], [288.1, 293.75], [295, 323.4], [285.6, 324.4], [278.75, 293.75], [273.1, 262.5]],
                    [[323.1, 235.9], [332.8, 235.9], [338.1, 278.1], [344.4, 325], [335, 325], [330.3, 278.1]],
                    [[375.6, 239], [385, 238.1], [392.8, 278.1], [401.25, 321.9], [391.9, 322.5], [384.4, 278.1]],
                    // The cushion's two stripes: the curved one left of the panel, and the one along its top right
                    [[316, 348.4], [341.2, 348.8], [363.8, 348.8], [357.2, 360], [352.8, 365.6], [352.1, 360], [339.4, 352.9], [326.3, 350.3]],
                    [[363.8, 345.4], [380.6, 344.6], [397.5, 347.2], [412.5, 352.9], [422.3, 359.6], [421.9, 366], [405, 354.8], [382.5, 350], [363.8, 348.8]]
                ]
            },
            // Traced on the photo; the hip restraint bar (both legs and its foot), the roof post in front of the seat,
            // and the strip of body paint beside the windshield post (its near-black shadow matched the seat) are left alone
            exclude: [[[234, 295], [252, 291], [302, 365], [305, 392], [290, 394], [262, 375], [250, 366], [241, 348], [235, 325]], [[403, 191], [415, 191], [464, 405], [453, 405]],
                [[435.5, 360], [455, 356], [455, 414.5], [429.5, 412.5], [431, 398], [432.5, 385], [433.5, 372]]],
            polys: [
            [[262, 214], [275, 207], [322, 207], [330, 222], [372, 222], [380, 210], [428, 210], [436, 226], [455, 248], [464, 275], [462, 320], [445, 342], [446, 384], [420, 390], [300, 392], [275, 388], [258, 370], [243, 330], [244, 262]],
            [[214, 240], [244, 228], [244, 320], [214, 316]],
            [[168, 310], [244, 304], [246, 340], [168, 344]]
        ] },
        // (2026-12-03, the user's check: the middle post's lit grey face is near the roof's shaded beige, and the roof
        // took in ragged bits of it, which showed as a jagged post edge under a light canopy; the post is cut out)
        canopy: { refs: ['#7c6850', '#baa68b', '#a18d72', '#d0bfa3', '#8f7c62'], kL: 2.5, tol: 10, full: true,
            exclude: [[[678, 112], [694, 112], [712, 240], [701, 240]]],
            polys: [
            [[245, 185], [400, 130], [650, 60], [700, 52], [900, 60], [1100, 98], [1162, 135], [1158, 158], [1000, 188], [800, 222], [670, 238], [600, 232], [400, 217], [245, 207]]
        ] }
    },
    'golfer-2-2-pro-right': {
        body: { refs: ['#8a878d', '#7d7970', '#d5d4da', '#a2a0a6', '#6f6d73', '#b8b7bd', '#5a585e', '#4a484e', '#e6e5ea', '#3e3c42', '#333137'], kL: 2.5, tol: 11, minL: 18, growMinL: 12, full: true,
            // Headlights, badge, and the charcoal plastic fenders, rocker strip and bumper (traced, as on the Pro 2 photo)
            exclude: [[[975, 676], [1110, 690], [1122, 762], [1100, 772], [990, 758], [975, 712]], [[1262, 660], [1300, 648], [1305, 740], [1268, 752]], [[1158, 716], [1242, 716], [1242, 760], [1158, 760]],
                ...traced([
                    [[160, 393.3], [180, 391.7], [203.3, 396.7], [220, 410], [231.7, 426.7], [240, 446.7], [246.7, 463.3], [253.3, 468.3], [350, 476.7], [353.3, 493.3],
                        [250, 493.3], [236.7, 480], [226.7, 460], [213.3, 440], [190, 433.3], [158.3, 453.3]],
                    [[150, 425], [208, 425], [225, 450], [238, 480], [248, 510], [150, 510]],
                    [[430, 415], [463.3, 416.7], [513.3, 422.7], [553.3, 431.7], [596.7, 440], [640, 446], [656.7, 446], [706.7, 440], [740, 417.3], [748.3, 406.7],
                        [750, 500], [430, 500]]
                ])],
            polys: [
            [[800, 640], [850, 590], [1000, 575], [1200, 585], [1300, 640], [1340, 740], [1325, 800], [1200, 830], [900, 830], [790, 800], [780, 700]],
            [[285, 700], [320, 640], [400, 640], [450, 700], [820, 700], [820, 780], [780, 860], [470, 870], [430, 875], [390, 815], [300, 780]]
        ] },
        // fringe and tones as on the Pro 2 photo; the rear flip seat has no pleats, so it is all bolster
        seat: { refs: ['#9d6b49', '#c4967e', '#b07a58', '#7c5236', '#d8a88e'], kL: 3, tol: 16, fringe: true,
            tones: { panel: [
                [[270, 256.7], [328.3, 251.7], [336.7, 291.7], [341.7, 331.7], [280, 336.7], [273.3, 298.3]],
                [[368.3, 255], [425, 256.7], [433.3, 288.3], [436.7, 320], [386.7, 323.3], [376.7, 288.3]],
                [[325, 355], [418.3, 353.3], [430, 368.3], [435, 385], [345, 390], [335, 371.7]]
            ], silver: [] },
            polys: [
            [[240, 252], [260, 238], [440, 238], [462, 270], [462, 335], [485, 345], [488, 392], [300, 396], [250, 372]],
            [[204, 253], [222, 241], [247, 239], [247, 338], [204, 338]],
            [[148, 314], [215, 308], [222, 340], [148, 346]]
        ] },
        // The black roof's shell and the liner under it; the speaker bar and mirror stay as they are
        canopy: { refs: ['#2c2c27'], kL: 1, tol: 999, full: true,
            // The roof post in front of the liner stays as it is
            exclude: [[[750, 120], [785, 120], [805, 240], [770, 240]]],
            polys: [
            [[355, 180], [400, 135], [600, 80], [770, 60], [900, 65], [1100, 100], [1168, 135], [1165, 157], [1080, 137], [900, 107], [750, 112], [600, 132], [450, 177], [355, 197]],
            // The liner under it, back to the speaker bar
            [[385, 195], [450, 160], [600, 122], [760, 105], [780, 108], [790, 150], [805, 228], [770, 232], [700, 224], [500, 210], [400, 202]]
        ] }
    }
};

// New photos of the same carts (2026-11-18): the Golfer and Scratch photos were replaced by ones framed differently.
// Their outlines stay as traced on the old photos; `at` moves them onto the new ones, using the scale and shift
// scripts/align-photos.mjs measures (node scripts/align-photos.mjs <new photo> <old photo>): an old photo's point
// (x, y) is the new photo's ((x + dx - W/2) * scale + W/2, (y + dy - H/2) * scale + H/2). The colors inside each
// outline are then read from the new photo, as for any other.
const AT = {
    'golfer-2-golfer': { scale: 0.9215, dx: 24, dy: 35.5 },
    'golfer-2-scratch-right': { scale: 1.0285, dx: 31.5, dy: 38.5 }
};
for (const [name, t] of Object.entries(AT)) {
    const move = ([x, y]) => [(x + t.dx - W / 2) * t.scale + W / 2, (y + t.dy - H / 2) * t.scale + H / 2];
    const toFull = (list, full) => list && list.map(poly => poly.map(([x, y]) => move(full ? [x, y] : [x * K, y * K])));
    for (const spec of Object.values(MASKS[name])) {
        if (spec.native) continue; // traced on the new photo already
        for (const key of ['polys', 'exclude', 'include', 'guard', 'fill']) spec[key] = toFull(spec[key], spec.full && key !== 'fill');
        if (spec.addPolys) spec.polys.push(...spec.addPolys); // outlines traced on the new photo, added as they are
        if (spec.fill) spec.fillFull = true;
        if (spec.tones) spec.tones = { full: true, panel: toFull(spec.tones.panel, false), silver: toFull(spec.tones.silver, false) };
        spec.full = true;
    }
}

function toLab(r, g, b) {
    const f = c => { c /= 255; return c > 0.04045 ? ((c + 0.055) / 1.055) ** 2.4 : c / 12.92; };
    const [R, G, B] = [f(r), f(g), f(b)];
    const X = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047, Y = R * 0.2126 + G * 0.7152 + B * 0.0722, Z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
    const t = v => v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116;
    return [116 * t(Y) - 16, 500 * (t(X) - t(Y)), 200 * (t(Y) - t(Z))];
}
const hexLab = h => toLab(...[1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));

// Inside one of the part's cut-outs, unless also inside one of its `include` outlines (a gap in a cut-out)
// guard: outlines (lights, badges) where no pixel starts the part, though growth may still reach in over smooth paint;
// it stops at the jump to the light's dark frame, so the paint runs right up to the frame and no further
function guarded(spec, x, y) {
    return !!(spec.guard && spec.guard.some(p => inPoly(x, y, p)));
}

function cutOut(spec, x, y) {
    return !!(spec.exclude && spec.exclude.some(p => inPoly(x, y, p)) && !(spec.include && spec.include.some(p => inPoly(x, y, p))));
}

function inPoly(x, y, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, yi] = poly[i], [xj, yj] = poly[j];
        if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
}

// The white studio backdrop: near-white, colorless pixels reached from the photo's edges without crossing an
// edge. It also shows through the windshield and between the seats, where light paint and seats would
// otherwise run into it.
function findBackdrop(data, solid) {
    const blocked = new Uint8Array(W * H);
    for (const poly of solid) {
        const ys = poly.map(p => p[1]), xs = poly.map(p => p[0]);
        for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++)
            for (let x = Math.floor(Math.min(...xs)); x <= Math.ceil(Math.max(...xs)); x++)
                if (inPoly(x, y, poly)) blocked[y * W + x] = 1;
    }
    const bg = new Uint8Array(W * H);
    const lab = p => toLab(data[p * 3], data[p * 3 + 1], data[p * 3 + 2]);
    const isWhite = ([L, a, b]) => L >= 93 && Math.hypot(a, b) < 4;
    const queue = [];
    for (let x = 0; x < W; x++) queue.push(x, (H - 1) * W + x);
    for (let y = 0; y < H; y++) queue.push(y * W, y * W + W - 1);
    for (const p of queue) bg[p] = isWhite(lab(p)) && !blocked[p] ? 1 : 0;
    const stack = queue.filter(p => bg[p]);
    while (stack.length) {
        const p = stack.pop();
        const x = p % W, y = (p / W) | 0;
        const v = lab(p);
        for (const q of [x > 0 ? p - 1 : -1, x < W - 1 ? p + 1 : -1, y > 0 ? p - W : -1, y < H - 1 ? p + W : -1]) {
            if (q < 0 || bg[q] || blocked[q]) continue;
            const u = lab(q);
            if (!isWhite(u) || Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]) > 1.5) continue;
            bg[q] = 1;
            stack.push(q);
        }
    }
    return bg;
}

// Morphological closing of one mask channel (grow by r, then shrink by r): fills gaps narrower than about
// 2r that the part surrounds. Only pixels `allowed` accepts are added.
function closeHoles(mask, c, r, allowed) {
    const on = new Uint8Array(W * H);
    for (let p = 0; p < W * H; p++) on[p] = mask[p * 3 + c] ? 1 : 0;
    const spread = (src, value) => {
        // Square neighbourhood, done as a row pass then a column pass
        const rows = new Uint8Array(W * H), out = new Uint8Array(W * H);
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
            let hit = 0;
            for (let d = -r; d <= r && !hit; d++) { const xx = x + d; if (xx >= 0 && xx < W && src[y * W + xx] === value) hit = 1; }
            rows[y * W + x] = hit;
        }
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
            let hit = 0;
            for (let d = -r; d <= r && !hit; d++) { const yy = y + d; if (yy >= 0 && yy < H && rows[yy * W + x]) hit = 1; }
            out[y * W + x] = value ? hit : 1 - hit;
        }
        return out;
    };
    const grown = spread(on, 1);
    const closed = spread(grown, 0);
    for (let p = 0; p < W * H; p++) {
        if (closed[p] && !on[p] && allowed(p)) mask[p * 3 + c] = 255;
    }
}

// Seats and colored roofs never take pure white: that is backdrop showing through, often in pockets the
// backdrop search can't reach (between the seat back and the roof posts). White roofs opt out (allowWhite).
function blownWhite(part, spec, L, a, b) {
    return part !== 'body' && !spec.allowWhite && L >= 97 && Math.hypot(a, b) < 3;
}

const outDir = path.join(root, 'image', 'Products', 'builds', 'masks');
fs.mkdirSync(outDir, { recursive: true });
const overlayDir = process.argv[2];

// Photos that borrow another photo's body map come after it
const built = {};
const order = Object.entries(MASKS).sort(([, p], [, q]) => Boolean(p.body.from) - Boolean(q.body.from));
// ONLY=<photo>[,<photo>] rebuilds just those photos' maps (2026-11-18)
const onlyPhotos = process.env.ONLY ? process.env.ONLY.split(',') : null;
for (const [name, parts] of order) {
    if (onlyPhotos && !onlyPhotos.includes(name)) continue;
    const { data } = await sharp(path.join(root, 'image', 'Products', 'builds', `${name}.jpg`)).resize(W, H).raw().toBuffer({ resolveWithObject: true });
    const mask = Buffer.alloc(W * H * 3);
    const solid = Object.values(parts).filter(spec => spec.solid).flatMap(spec => spec.polys);
    const backdrop = findBackdrop(data, solid);
    const channel = { body: 0, seat: 1, canopy: 2 };
    for (const part of ['seat', 'canopy', 'body']) {
        const traced = parts[part];
        if (traced.from) {
            const source = built[traced.from];
            for (let p = 0; p < W * H; p++) {
                if (source[p * 3] && !mask[p * 3 + 1] && !mask[p * 3 + 2]) mask[p * 3] = 255;
            }
            continue;
        }
        const scale = list => list && list.map(poly => poly.map(([x, y]) => [x * K, y * K]));
        const spec = traced.full ? traced : { ...traced, polys: scale(traced.polys), exclude: scale(traced.exclude), include: scale(traced.include), guard: scale(traced.guard) };
        const refs = spec.refs.map(hexLab);
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
            if (!spec.polys.some(p => inPoly(x, y, p))) continue;
            if (backdrop[y * W + x]) continue;
            const i = (y * W + x) * 3;
            const [L, a, b] = toLab(data[i], data[i + 1], data[i + 2]);
            if (spec.minL && L < spec.minL) continue;
            if (blownWhite(part, spec, L, a, b)) continue;
            if (spec.noBackdropWhite && L >= 98.5 && Math.hypot(a, b) < 5) continue;
            if (cutOut(spec, x, y) || guarded(spec, x, y)) continue;
            if (part === 'body' && (mask[i + 1] || mask[i + 2])) continue;
            if (spec.seed) {
                if (spec.seed(L, a, b)) mask[i + channel[part]] = 255;
                continue;
            }
            const d = Math.min(...refs.map(([L2, a2, b2]) => Math.hypot((L - L2) / spec.kL, a - a2, b - b2)));
            if (d <= spec.tol) mask[i + channel[part]] = 255;
        }
        // Then grow out from what matched, pixel by pixel, while the color changes smoothly: shadowed and
        // reflective paint is continuous with the panel and is taken in, while the jump to black trim, glass,
        // wheels or the backdrop stops it. Stays inside the outline and out of the cut-outs.
        // Outline-only parts (tol 999) are already whole. Growth never goes darker than the part's darkest
        // sampled tone minus a margin, so it stops at black trim and badges on light carts.
        const step = spec.tol >= 999 ? 0 : spec.grow === undefined ? 4 : spec.grow;
        const floorL = spec.growMinL !== undefined ? spec.growMinL : Math.min(...refs.map(r => r[0])) - 14;
        if (step) {
            const c = channel[part];
            const allowed = new Uint8Array(W * H);
            const lab = new Float32Array(W * H * 3);
            for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
                const p = y * W + x, i = p * 3;
                if (!spec.polys.some(q => inPoly(x, y, q)) || backdrop[p]) continue;
                if (cutOut(spec, x, y)) continue;
                if (part === 'body' && (mask[i + 1] || mask[i + 2])) continue;
                const v = toLab(data[i], data[i + 1], data[i + 2]);
                if (v[0] < floorL || blownWhite(part, spec, ...v) || (spec.keep && !spec.keep(...v))) continue;
                if (spec.noBackdropWhite && v[0] >= 98.5 && Math.hypot(v[1], v[2]) < 5) continue;
                lab[i] = v[0]; lab[i + 1] = v[1]; lab[i + 2] = v[2];
                allowed[p] = 1;
            }
            const queue = [];
            for (let p = 0; p < W * H; p++) if (mask[p * 3 + c] && allowed[p]) queue.push(p);
            while (queue.length) {
                const p = queue.pop();
                const x = p % W, y = (p / W) | 0;
                for (const q of [x > 0 ? p - 1 : -1, x < W - 1 ? p + 1 : -1, y > 0 ? p - W : -1, y < H - 1 ? p + W : -1]) {
                    if (q < 0 || !allowed[q] || mask[q * 3 + c]) continue;
                    const dl = (lab[q * 3] - lab[p * 3]) / 2, da = lab[q * 3 + 1] - lab[p * 3 + 1], db = lab[q * 3 + 2] - lab[p * 3 + 2];
                    if (Math.hypot(dl, da, db) > step) continue;
                    mask[q * 3 + c] = 255;
                    queue.push(q);
                }
            }
        }
        // fringeLight: grow 3 px further onto light, colorless pixels (L* 40 up: a white seat blended with the dark post
        // beside it; the post itself is darker) that aren't the studio backdrop
        if (spec.fringeLight) {
            const c = channel[part];
            for (let pass = 0; pass < 3; pass++) {
                const add = [];
                for (let p = 0; p < W * H; p++) {
                    if (mask[p * 3 + c] || backdrop[p] || mask[p * 3] || mask[p * 3 + 2]) continue;
                    const x = p % W, y = (p / W) | 0;
                    if (!((x > 0 && mask[(p - 1) * 3 + c]) || (x < W - 1 && mask[(p + 1) * 3 + c]) || (y > 0 && mask[(p - W) * 3 + c]) || (y < H - 1 && mask[(p + W) * 3 + c]))) continue;
                    const [L, a, b] = toLab(data[p * 3], data[p * 3 + 1], data[p * 3 + 2]);
                    if (L >= 40 && Math.hypot(a, b) < 10 && spec.polys.some(q => inPoly(x, y, q)) && !cutOut(spec, x, y)) add.push(p);
                }
                for (const p of add) mask[p * 3 + c] = 255;
            }
        }
        // fringe: grow 5 px further onto warm (caramel) pixels, the seat's soft edge blended with what is behind it
        // and its dark brown piping (faintly warm: a* and b* just above 0, where the black frame is neutral or cool);
        // then close the seams the seat surrounds
        if (spec.fringe) {
            const c = channel[part];
            for (let pass = 0; pass < 5; pass++) {
                const add = [];
                for (let p = 0; p < W * H; p++) {
                    if (mask[p * 3 + c] || backdrop[p]) continue;
                    const x = p % W, y = (p / W) | 0;
                    if (!((x > 0 && mask[(p - 1) * 3 + c]) || (x < W - 1 && mask[(p + 1) * 3 + c]) || (y > 0 && mask[(p - W) * 3 + c]) || (y < H - 1 && mask[(p + W) * 3 + c]))) continue;
                    const [, a, b] = toLab(data[p * 3], data[p * 3 + 1], data[p * 3 + 2]);
                    if (a >= 0.5 && b >= 4.5 && b > a && spec.polys.some(q => inPoly(x, y, q)) && !cutOut(spec, x, y)) add.push(p);
                }
                for (const p of add) mask[p * 3 + c] = 255;
            }
            const polys = spec.polys;
            closeHoles(mask, c, 2, p => !backdrop[p] && !mask[p * 3] && !mask[p * 3 + 2] && polys.some(q => inPoly(p % W, (p / W) | 0, q)) && !cutOut(spec, p % W, (p / W) | 0));
        }
    }
    // Close pinholes in the body (dark, noisy paint the growth skipped): a gap the body surrounds within 3 px
    // is filled, as long as it is inside the outline and not backdrop
    closeHoles(mask, 0, 3, p => {
        const x = p % W, y = (p / W) | 0;
        const spec = parts.body;
        if (spec.from || backdrop[p] || mask[p * 3 + 1] || mask[p * 3 + 2]) return false;
        const polys = spec.full ? spec.polys : spec.polys.map(poly => poly.map(([px, py]) => [px * K, py * K]));
        const exclude = spec.exclude && (spec.full ? spec.exclude : spec.exclude.map(poly => poly.map(([px, py]) => [px * K, py * K])));
        return polys.some(q => inPoly(x, y, q)) && !(exclude && exclude.some(q => inPoly(x, y, q)));
    });
    if (parts.body.fill) {
        const fill = parts.body.fillFull ? parts.body.fill : parts.body.fill.map(poly => poly.map(([x, y]) => [x * K, y * K]));
        const exclude = parts.body.full ? (parts.body.exclude || []) : (parts.body.exclude || []).map(poly => poly.map(([x, y]) => [x * K, y * K]));
        for (let p = 0; p < W * H; p++) {
            if ((backdrop[p] && !parts.body.fillOverBackdrop) || mask[p * 3 + 1] || mask[p * 3 + 2]) continue;
            const x = p % W, y = (p / W) | 0;
            if (fill.some(q => inPoly(x, y, q)) && !exclude.some(q => inPoly(x, y, q))) mask[p * 3] = 255;
        }
    }
    // Stray specks (2026-11-18, the photos moved with `at`): a few pixels on their own, such as one on the backdrop
    // behind the rear fender, showed as colored dots. Any part of a channel smaller than 10 pixels is dropped
    if (AT[name]) {
        for (let c = 0; c < 3; c++) {
            const seen = new Uint8Array(W * H);
            for (let p = 0; p < W * H; p++) {
                if (seen[p] || !mask[p * 3 + c]) continue;
                const blob = [p], stack = [p];
                seen[p] = 1;
                while (stack.length) {
                    const q = stack.pop(), x = q % W, y = (q / W) | 0;
                    for (const r of [x > 0 ? q - 1 : -1, x < W - 1 ? q + 1 : -1, y > 0 ? q - W : -1, y < H - 1 ? q + W : -1]) {
                        if (r >= 0 && !seen[r] && mask[r * 3 + c]) { seen[r] = 1; stack.push(r); blob.push(r); }
                    }
                }
                if (blob.length < 10) for (const q of blob) mask[q * 3 + c] = 0;
            }
        }
    }
    built[name] = mask;
    // Smooth the edges a little so repainted areas don't look jagged
    const png = await sharp(mask, { raw: { width: W, height: H, channels: 3 } }).median(3).png().toBuffer();
    fs.writeFileSync(path.join(outDir, `${name}.png`), png);
    if (overlayDir) {
        const photo = await sharp(path.join(root, 'image', 'Products', 'builds', `${name}.jpg`)).resize(W, H).png().toBuffer();
        const tint = await sharp(png).ensureAlpha(0.55).png().toBuffer();
        await sharp(photo).composite([{ input: tint, blend: 'over' }]).png().toFile(path.join(overlayDir, `mask-${name}.png`));
    }
    console.log('mask', name);
    // Seat tone map: red = bolster, green = panel, blue = silver stripe, so the preview repaints each part as a
    // whole. `tones` holds the traced panel and silver outlines; the rest of the seat is bolster. A blur softens
    // the edges between tones.
    if (parts.seat.tones) {
        const tn = parts.seat.tones;
        const panel = tn.full ? tn.panel : traced(tn.panel), silver = tn.full ? tn.silver : traced(tn.silver);
        const tones = Buffer.alloc(W * H * 3);
        for (let p = 0; p < W * H; p++) {
            if (!mask[p * 3 + 1]) continue;
            const x = p % W, y = (p / W) | 0;
            tones[p * 3 + (silver.some(q => inPoly(x, y, q)) ? 2 : panel.some(q => inPoly(x, y, q)) ? 1 : 0)] = 255;
        }
        await sharp(tones, { raw: { width: W, height: H, channels: 3 } }).blur(1.5).png().toFile(path.join(outDir, `${name}-tones.png`));
        console.log('tones', name);
    }
}
