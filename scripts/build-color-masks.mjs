// Paint maps for cart photos, used by the live color preview (recolor.js): which pixels are body, seat and canopy.
// Each part is outlined (`polys`, in the photo's pixels; `exclude` cuts holes such as a badge or a grab handle) and,
// inside its outline, only pixels that pass the part's colour test count: near a hue, and saturation / lightness in
// range. Gaps are closed and specks smaller than `minArea` dropped. The white studio backdrop never counts.
// Output: image/Products/builds/masks/<name>.png at the photo's size, red = body, green = seat, blue = canopy (the
// format of scripts/build-masks.mjs). With `tones`, also <name>-tones.png for a striped seat: red = bolster
// (darkest), green = panel, blue = stripe (lightest), see recolor.js paintToneSeat.
//
//   node scripts/build-color-masks.mjs                 writes every mask
//   node scripts/build-color-masks.mjs <dir> [name]    also writes each photo with its parts tinted into <dir>
//                                                      (body green, seat magenta, canopy cyan), only <name> if given
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// A part: hue [centre, how far in degrees] (optional), sat / light [min, max], close (gap size, px), minArea, fillHoles, polys,
// exclude, keepWhite (a white part traced tightly: its brightest highlights count, though they match the backdrop).
// `file`: the photo, when it isn't image/Products/builds/<name>.jpg
const RED = { hue: [355, 22], sat: [0.3, 1], light: [0.05, 0.85] };
// The Golfer 4 photos are one cart shot from one camera (the Scratch and Pro photos line up; the Golfer photo is
// framed a little wider, so it has its own outlines)
const G4_FRONT = [[934, 640], [960, 600], [1010, 578], [1120, 572], [1260, 580], [1360, 600], [1425, 640], [1450, 700], [1455, 770], [1400, 800], [1240, 810], [1100, 800], [990, 780], [934, 750]];
const G4_REAR = [[145, 655], [165, 628], [200, 618], [262, 620], [298, 640], [305, 680], [380, 690], [470, 697], [560, 702], [578, 716], [575, 840], [300, 840], [140, 800]];
// Traced on the Pro photo; the Scratch photo sits 4px to the right
const shift = (polys, dx) => polys.map(p => p.map(([x, y]) => [x + dx, y]));
const G4_SEATS = [
    // Rear seat back (its right side is behind the front seat back), front seat back, and both cushions
    [[268, 470], [280, 440], [310, 424], [365, 421], [410, 434], [440, 446], [465, 446], [485, 434], [520, 426], [520, 580], [460, 585], [415, 593], [350, 598], [300, 591], [268, 566]],
    [[510, 455], [530, 430], [570, 420], [630, 420], [680, 430], [705, 445], [725, 447], [745, 430], [780, 419], [840, 420], [880, 435], [900, 465], [905, 525], [900, 565], [885, 585], [825, 592], [750, 590], [720, 592], [690, 602], [630, 609], [570, 607], [530, 600], [512, 580], [507, 525]],
    [[315, 640], [350, 630], [450, 625], [560, 620], [650, 612], [760, 610], [860, 612], [925, 625], [925, 690], [900, 705], [760, 708], [640, 706], [560, 697], [450, 695], [340, 698], [315, 680]]
];
// The black grab handles in front of each seat
const G4_HANDLES = [
    [[267, 577], [280, 567], [300, 570], [315, 585], [340, 620], [365, 660], [372, 680], [362, 688], [345, 680], [325, 660], [305, 650], [290, 640], [275, 625], [267, 600]],
    [[505, 585], [520, 575], [540, 577], [560, 597], [590, 635], [620, 675], [630, 700], [620, 710], [600, 700], [580, 680], [560, 670], [540, 660], [520, 645], [507, 620]]
];
// The Lifestyle 4 Signature plain-seat photo (cream): the cream paint the carried-over map misses (2026-12-01, the
// user's check): the rear fender's top, the box's lower left curve and its right end by the windshield post
// and its black charge port cap on the box, which stays black
const L4P_PORT = [[[869, 760], [866, 767], [861, 773], [853, 775], [845, 773], [840, 767], [838, 760], [840, 752], [845, 746], [853, 744], [861, 746], [866, 752]]];
// Golfer 4 Scratch photo (and the Lifestyle 4 Signature green one, same camera): the black charging-port cap stays
// black, as a clean circle, and the paint round it, down to the windshield post, is painted (2026-12-02: its rim
// came out ragged on a light colour)
const G4N_PORT = [Array.from({ length: 16 }, (_, k) => [852 + 15 * Math.cos(k * Math.PI / 8), 757 + 15 * Math.sin(k * Math.PI / 8)])];
const G4N_PORT_RIM = { anywhere: true, light: [0, 1], polys: [[[830, 733], [871, 733], [871, 760], [862, 785], [853, 805], [830, 805]]] };
const L4P_CREAM = { anywhere: true, sat: [0, 0.4], light: [0.42, 0.97], polys: [[[195, 615], [300, 612], [335, 640], [300, 660], [195, 660]], [[548, 775], [592, 775], [592, 860], [548, 860]], [[840, 722], [905, 722], [905, 780], [840, 780]]] };
// Lifestyle 4 (the Essential, Signature and Elite photos, one camera): the seats' outline, and what is cut out of it
// (the grab handles and the windshield post in front of the seats)
const L4_SEATS = [
    [[246, 479], [265, 439], [311, 426], [397, 429], [443, 446], [469, 433], [502, 426], [502, 600], [489, 603], [410, 610], [311, 613], [252, 597]],
    [[485, 459], [502, 433], [548, 423], [640, 423], [699, 436], [725, 429], [771, 419], [837, 426], [876, 459], [886, 511], [883, 564], [863, 597], [804, 603], [725, 603], [679, 617], [600, 617], [508, 603], [489, 577], [482, 511]],
    [[325, 630], [443, 620], [574, 617], [640, 607], [771, 603], [896, 617], [903, 656], [896, 695], [804, 715], [692, 722], [640, 715], [574, 695], [528, 689], [443, 689], [351, 682]]
];
const L4_HANDLES = [
    [[242, 572], [262, 562], [285, 566], [300, 585], [325, 625], [344, 665], [344, 684], [328, 686], [305, 660], [282, 640], [258, 622], [242, 600]],
    [[479, 582], [498, 572], [520, 576], [540, 600], [570, 640], [598, 680], [600, 697], [585, 700], [560, 682], [535, 662], [505, 642], [482, 615]],
    [[850, 380], [875, 380], [905, 600], [915, 800], [895, 800], [880, 600]]
];
// A loose outline round both Lifestyle 4 seats, for the plain beige seats found by colour (2026-11-26)
const L4_SEATS_LOOSE = [[[236, 470], [258, 425], [310, 410], [470, 408], [560, 405], [700, 410], [800, 402], [870, 410], [905, 450], [918, 520], [915, 620], [925, 700], [900, 735], [700, 740], [560, 715], [440, 712], [320, 700], [240, 640]]];
// Golfer 4 Golf and Lifestyle 4 Essential (the IMAGES folder's wide cream photos, one camera, padded to 1600 x 1200):
// the cream body's rear panel, the box under the front seat and the hood; the seats are where the photo differs from its
// white-seat swatch
// The IMAGES Golfer 4 / Lifestyle 4 Signature camera: the panel box under the front seat, which the old Scratch 4 body
// map (carried over) doesn't have; any coloured paint inside it is body
// (and paint in shadow, as dark as lightness 0.015 but still saturated; the black trim is not)
// A patch of the box the old map cut out (nothing is there in these photos): all of it is paint
// The Golfer 4 Pro (orange) photo's Classic seats: the pleated centre panels of the seat backs and cushions
const G4P_PANELS = [[[352, 478], [458, 476], [460, 612], [352, 614]], [[586, 476], [700, 474], [702, 612], [588, 614]], [[766, 472], [880, 470], [882, 606], [768, 608]],
    [[392, 652], [520, 650], [522, 690], [392, 692]], [[636, 662], [770, 660], [770, 704], [636, 706]], [[802, 654], [908, 652], [908, 700], [802, 702]]];
const G4N_PATCH = { anywhere: true, light: [0, 1], polys: [[[600, 805], [670, 805], [670, 838], [600, 838]]] };
const G4N_BOX = { anywhere: true, any: [{ sat: [0.08, 1], light: [0.06, 0.96] }, { sat: [0.12, 1], light: [0.005, 0.06] }, { sat: [0, 0.25], light: [0.35, 0.95] }],
    // (2026-11-28, checked at full size: also its pale crease highlight, and the outline's right side on the box's own edge,
    // not the black hinge and fender beside it)
    polys: [[[548, 700], [600, 705], [640, 725], [880, 727], [885, 760], [858, 772], [846, 830], [842, 876], [700, 879], [582, 882], [575, 800], [562, 780], [548, 740]]] };
// The orange photos (checked at full size): the paint's bright lips and edges the old map stopped short of; only a strong
// orange counts (the Camello seats are a paler, yellower tan, the tail light isn't in the outline)
const G4N_ORANGE = { anywhere: true, hue: [10, 7], sat: [0.55, 1], light: [0.06, 0.9], polys: [[[290, 600], [1460, 600], [1460, 900], [290, 900]]] };
// and their Camello seats, grown over the leather the old map missed (inside the grab handles, the cushion ends)
const G4N_CAMELLO = { from: 'golfer-4-pro', fromAt: { scale: 0.946, dx: 5.5, dy: 15.5 }, grow: 30, hue: [20, 6], sat: [0.15, 0.9], light: [0.07, 0.88], close: 4, minArea: 400, fillHoles: 250 };
// (2026-11-28, checked at full size: widened to the lip under the seat fronts, the rear panel's lower corner by the
// wheel arch, the front box's left edge and bottom, and the hood's lower lip above the bumper; the colour test keeps the
// black frame, tyres and bumper out)
const L4C_BODY = [[[298, 630], [392, 630], [402, 670], [470, 688], [592, 690], [592, 762], [527, 762], [524, 797], [405, 798], [396, 772], [372, 724], [340, 697], [298, 697]],
    [[585, 688], [870, 695], [885, 830], [600, 840]],
    [[878, 690], [930, 640], [1000, 603], [1150, 598], [1250, 612], [1302, 648], [1306, 748], [1282, 769], [1160, 780], [1050, 756], [900, 735], [868, 735]]];
const L4C_SEATS = [[[360, 450], [910, 450], [910, 725], [360, 725]]];
// Lifestyle 4+2 (the IMAGES folder's camera, 1600 x 1200): the band of the body, and a box round both rows of seats and the
// flip seat (the photos are alike there except for the seats, so the box needs no detail)
const L42_BODY = [[[150, 620], [300, 605], [480, 625], [560, 680], [880, 640], [950, 585], [1150, 585], [1310, 625], [1435, 700], [1445, 835], [1300, 885], [880, 875], [780, 945], [300, 915], [140, 855]]];
// Its Tsunami seats' panels, stripe to stripe (inside: panel, each side's outer share: stripe, the rest: bolster), traced on
// the Signature photo: the four seat backs, the cushions and the flip seat (lightness can't tell the grey panels from the
// black bolsters: the seats' shading is stronger than the difference)
const L42_PANELS = [[[332, 452], [455, 448], [458, 600], [338, 600]], [[480, 455], [528, 452], [530, 590], [482, 590]],
    [[565, 452], [690, 448], [692, 605], [568, 605]], [[748, 458], [855, 455], [855, 605], [750, 605]],
    [[400, 632], [530, 630], [530, 705], [405, 705]], [[600, 632], [750, 630], [750, 722], [605, 725]], [[752, 628], [925, 625], [925, 718], [755, 720]],
    [[175, 565], [290, 560], [292, 612], [180, 615]]];
// The two rear roof posts where they pass the seat backs (the Elite seats are lower than the Signature ones there)
const L42_POSTS = [[[255, 330], [285, 330], [300, 395], [318, 440], [300, 446], [278, 400], [260, 350]], [[560, 330], [620, 330], [602, 450], [562, 452]]];
// The lower left of the windshield, where the Signature photos' reflections differ
const L42_GLASS = [[[885, 370], [960, 370], [960, 440], [885, 440]]];
const L42_SEATS = [[[140, 370], [935, 370], [935, 800], [140, 800]]];
// Golfer 2+2 Pro photos (2026-11-28, checked at full size): the old Pro map, carried over, leaves out the grey side panel
// under the seat cushion (between the seat frame and the beltline), and takes in the red tail light and the clear lower
// lip of the windshield; the panel is added (grey paint: the frame is darker, the seat a tan), the light and lip cut out
const G22P_PANEL = { anywhere: true, sat: [0, 0.3], light: [0.25, 0.92], polys: [[[415, 665], [480, 668], [520, 690], [560, 690], [600, 700], [610, 745], [560, 742], [450, 712], [420, 700]]] };
// (and the panel's crease below it, in shadow)
const G22P_CREASE = { anywhere: true, sat: [0, 0.3], light: [0.08, 0.92], polys: [[[450, 711], [517, 726], [515, 736], [452, 735]]] };
// Their roof, all of it (2026-12-01, the user's check: a white canopy left the front lip, the rear lip and the underside
// black; the old Pro map only had the top's middle): any grey to black inside the outline, less the three posts
// (and its light highlights, to 0.85: the front lip's top stayed grey, 2026-12-01)
// (2026-12-03, the user's check: the roof's side rim between the middle and front posts stayed black under a light
// canopy, a black notch beside the middle post; the outline now runs along the rim's lower edge, measured on the photo,
// and the middle post's cut-out is the post's own width: it was 20 px wider at the top and took in the rim beside it)
const G22P_ROOF = { anywhere: true, sat: [0, 0.3], light: [0, 0.85], polys: [[[262, 243], [295, 212], [415, 173], [555, 136], [695, 102], [843, 86],
    [1000, 100], [1120, 130], [1198, 158], [1200, 184], [1100, 202], [1000, 219], [950, 228], [900, 236], [830, 249], [760, 262], [661, 282], [480, 268], [288, 253]]] };
const G22P_POSTS = [[[758, 130], [784, 130], [824, 320], [790, 320]], [[425, 266], [462, 266], [462, 330], [425, 330]], [[1118, 191], [1166, 191], [1166, 330], [1118, 330]]];
const G22P_CUT = [[[330, 682], [356, 682], [356, 732], [330, 732]], [[878, 612], [950, 603], [1005, 600], [1005, 612], [950, 622], [890, 636], [876, 632]]];
const MASKS = {
    // Essential 4 (the red Elite photo): two-tone seats, black bolsters and grey panels, painted tone by tone so a
    // one-colour seat comes out even. The handles and the windshield post in front of the seats are cut out. One
    // canopy is offered, so the roof isn't mapped
    'lifestyle-4-elite': {
        // 2026-11-26: an 8 px hole in the rear panel filled; and the two small pieces of paint seen under the seats (the
        // rear panel's end under the front seat, and the front body's back edge behind it), smaller than minArea
        body: { ...RED, sat: [0.32, 1], light: [0.06, 0.85], close: 3, minArea: 600, fillHoles: 120,
            also: [{ ...RED, sat: [0.32, 1], light: [0.06, 0.85], late: true, polys: [[[595, 745], [628, 745], [628, 775], [595, 775]], [[755, 728], [792, 728], [792, 800], [755, 800]]] }], smooth: 3 },
        seat: { sat: [0, 0.3], light: [0.03, 0.85], close: 2, minArea: 400,
            polys: L4_SEATS, exclude: L4_HANDLES },
        // The grey panels, traced (the rest of the seat is black bolster), as the Tsunami seats' are in build-masks.mjs:
        // rear seat back, the front seat back's two panels, and the two cushions
        tones: { panels: [
            [[300, 452], [395, 452], [420, 590], [318, 590]],
            [[557, 445], [655, 445], [670, 582], [570, 582]],
            [[750, 440], [838, 440], [850, 582], [757, 582]],
            [[405, 632], [500, 632], [510, 680], [412, 680]],
            [[695, 644], [825, 644], [825, 695], [700, 695]]
        ], stripeFrac: 0.2 }
    },
    // Golfer 4 Scratch: Sangria body; its Tsunami seats have red panels too, so the body counts only inside the
    // front body and the rear side panel. Seats: red panels, black bolsters and silver stripes (the handles are
    // darker than the bolsters, and cut out too). One canopy is offered, so the roof isn't mapped
    'golfer-4-scratch': {
        body: { ...RED, close: 4, minArea: 600, polys: [G4_FRONT, G4_REAR] },
        // Its Tsunami seat backs are taller than the Pro's, with black headrest tops, so they have their own outline
        seat: { any: [{ hue: [356, 20], sat: [0.25, 1], light: [0.1, 0.85] }, { sat: [0, 0.3], light: [0.03, 0.8] }], exclude: shift(G4_HANDLES, 4), close: 2, minArea: 400, polys: [
            [[270, 460], [280, 440], [310, 429], [315, 395], [330, 388], [410, 389], [419, 400], [420, 430], [450, 435], [485, 432], [491, 395], [505, 390], [520, 392], [520, 580], [460, 585], [390, 592], [335, 595], [290, 580], [272, 545]],
            [[510, 470], [520, 445], [545, 430], [550, 395], [565, 387], [660, 385], [667, 400], [667, 430], [690, 437], [725, 440], [735, 425], [740, 395], [755, 385], [845, 386], [852, 400], [852, 430], [880, 440], [905, 465], [912, 520], [910, 570], [895, 585], [835, 595], [760, 590], [710, 605], [640, 610], [580, 610], [540, 600], [517, 575], [510, 520]],
            [[306, 632], [410, 622], [510, 618], [620, 600], [710, 598], [810, 600], [925, 622], [934, 650], [928, 695], [860, 718], [735, 724], [660, 724], [610, 718], [560, 704], [510, 700], [460, 702], [410, 702], [360, 700], [308, 692]]
        ] },
        // Smoothed (each pixel takes its neighbours' tone), so a highlight on a bolster or a shadow on a stripe doesn't flip
        // tone: judged pixel by pixel, a one-colour seat came out blotchy
        tones: { bolster: { sat: [0, 0.3], light: [0, 0.24] }, panel: { hue: [356, 24], sat: [0.25, 1] }, stripe: { sat: [0, 0.3], light: [0.24, 1] }, smooth: 6 }
    },
    // Golfer 4 Pro: the body is a red-orange (hue about 10), the Camello seats a tan (hue about 23)
    'golfer-4-pro': {
        body: { hue: [9, 12], sat: [0.25, 1], light: [0.04, 0.96], close: 4, minArea: 600, polys: shift([G4_FRONT, G4_REAR], -4) },
        seat: { hue: [23, 9], sat: [0.18, 0.85], light: [0.12, 0.85], polys: G4_SEATS, exclude: G4_HANDLES, close: 2, minArea: 400 }
    },
    // Essential 4 Essential and Signature photos: the same cart and camera as the Elite one (they line up to the pixel),
    // so the body takes the Elite photo's body map as its outline (white, and cashmere, aren't found by colour), and
    // the plain beige seats are found inside the Elite seats' outline. The Essential seat is also the plain seat an
    // Elite one-colour choice is painted on (recolor.js plainSeatFrom)
    ...Object.fromEntries(['essential', 'signature'].map(level => [`lifestyle-4-${level}`, {
        body: { from: 'lifestyle-4-elite', grow: 1, any: [{ sat: [0, 0.6], light: [0.3, 1] }, { light: [0.12, 1] }], keepWhite: true, close: 2, minArea: 600, fillHoles: 80 },
        // 2026-11-26: a loose outline round both seats (the traced one missed the seat backs' tan rims, their outer
        // edges and the cushion fronts). The beige is the only tan on the cart, so the colour test finds the seat;
        // the black grab handles and windshield post fail it, so the tan seen past them counts and they don't. minArea is small:
        // a handle tube cuts the cushion's end off into a small piece
        // also (2026-11-26): the rear cushion's back edge, a highlight too light and grey for the tan test (it stayed
        // light on a dark seat)
        seat: { hue: [35, 15], sat: [0.1, 0.75], light: [0.15, 0.92], close: 2, minArea: 40, polys: L4_SEATS_LOOSE,
            also: [{ sat: [0, 0.35], light: [0.45, 1], polys: [[[352, 619], [490, 615], [492, 633], [352, 637]]] }] }
    }])),
    // Essential 2+2 (the Sangria Red studio photo, a cut-out): red body, white front and rear-facing seats, and the
    // tan roof (its rolled-up curtains, grey, stay as they are)
    'lifestyle-2-2-sangria': { file: 'image/Products/Tempo 2+2 - Family - Sangria Red.png',
        canopy: { hue: [33, 16], sat: [0.04, 0.75], light: [0.25, 0.99], close: 4, minArea: 300,
            polys: [[[229, 215], [260, 175], [560, 128], [610, 122], [700, 150], [860, 210], [955, 255], [930, 290], [700, 290], [600, 265], [380, 240], [300, 248], [240, 265]]],
            // 2026-11-26: the roof's grey-white underside, right of the front post (it failed the tan test in blocks);
            // the posts, straps and rolled curtains are dark, so they stay out
            also: [{ sat: [0, 0.3], light: [0.45, 1], polys: [[[612, 186], [700, 196], [800, 222], [880, 248], [935, 268], [930, 290], [860, 290], [760, 284], [700, 272], [640, 258], [612, 246]]] }] },
        // minArea 60 (2026-11-26; was 300): the body seen through the rear grab handle's opening is a small piece of its own
        // also (2026-11-26): the rear side panel's front strip, a fold in deep shadow right of its lit edge (pure black in the
        // photo, so no colour test finds it), and its bottom lip; painted lit with the panel (recolor.js lit)
        body: { hue: [355, 24], sat: [0.12, 1], light: [0.04, 0.9], close: 3, minArea: 60, polys: [[[100, 500], [1000, 500], [1000, 1000], [100, 1000]]],
            also: [{ light: [0, 1], polys: [[[704, 600], [722, 600], [722, 704], [736, 704], [736, 716], [704, 716]]] }] },
        // 2026-11-26: up to the seat back's top rim (pure white, y 368-390), and light pixels with a faint blue
        // reflection (saturation to 0.26) on the rear-facing seat, which were holes
        seat: { sat: [0, 0.26], light: [0.55, 1], keepWhite: true, close: 2, minArea: 200, fillHoles: 60, polys: [
            [[515, 385], [540, 366], [640, 363], [720, 366], [790, 376], [805, 392], [812, 400], [812, 420], [810, 480], [790, 500], [760, 560], [745, 590], [640, 595], [560, 592], [540, 560], [530, 520], [515, 470]],
            [[790, 395], [840, 398], [880, 430], [892, 470], [890, 525], [800, 528], [790, 480]]
        ] },
        // The seats are plain white; a patterned choice (Tsunami) is painted on these traced panels (2026-11-26): the front
        // seat back's two halves, its cushion, and the rear-facing seat's cushion
        tones: { panels: [
            [[560, 386], [636, 384], [640, 484], [562, 486]],
            [[700, 382], [776, 382], [778, 484], [702, 486]],
            [[590, 522], [716, 520], [718, 588], [592, 590]],
            [[818, 486], [866, 484], [868, 506], [820, 508]]
        ], stripeFrac: 0.2 }
    },
    // Essential 4+2 (a cut-out): white body (the cowl and the side panel; the headlight and badge cut out), black
    // seats (front, rear and rear-facing; the grab handles in front of them cut out). One canopy is offered
    'lifestyle-4-2': { file: 'image/Products/4 plus2 Lifted.png',
        // The roof (2026-11-26): the photo's is white, the build's is the 88" black, so it's painted. Light grey only, so the
        // black brackets and posts under it stay as they are (the cut-out's transparency keeps the backdrop out)
        canopy: { any: [{ sat: [0, 0.15], light: [0.22, 1] }, { sat: [0, 0.7], light: [0.82, 1] }], keepWhite: true, close: 2, minArea: 300, fillHoles: 80,
            polys: [[[255, 195], [300, 176], [400, 160], [600, 157], [800, 168], [1000, 186], [1040, 194], [1040, 222], [1000, 228], [800, 236], [600, 236], [400, 226], [300, 222], [255, 222]]] },
        // Near white, HSL saturation runs high for a faint tint, so light pixels may be more saturated
        // 2026-11-26: down to lightness 0.35, for the cowl's grey dotted reflection under the basket and the side
        // panel's lip in the rear cushion's shadow (both were left white); the black trim, basket and seats are darker
        // (the side panel's outline stops under the rear cushion, whose plastic wrap has grey highlights).
        // The side panel's outline reaches left to the lip under the rear cushion; the headlights and badge are cut out
        // along their black frames' outer edges (the boxes before took the white paint round them out too)
        body: { any: [{ sat: [0, 0.22], light: [0.35, 1] }, { sat: [0, 0.65], light: [0.78, 1] }], keepWhite: true, close: 2, minArea: 300,
            polys: [
                [[140, 545], [160, 520], [260, 515], [350, 520], [440, 528], [460, 560], [450, 620], [400, 640], [250, 640], [160, 630], [140, 600]],
                [[655, 512], [684, 508], [800, 508], [830, 482], [905, 468], [1000, 455], [1000, 560], [985, 598], [870, 603], [700, 604], [660, 575]]
            ],
            exclude: [
                [[240, 560.7], [305, 560], [310.7, 567.3], [308.3, 596], [300, 600], [240, 614], [231.7, 613.3], [228.3, 605], [230.7, 580], [235, 565]],
                [[173.3, 578.3], [211.7, 585], [210, 608.3], [173.3, 600]],
                [[153.3, 538.3], [163.3, 548.3], [165, 586.7], [158.3, 600], [148.3, 590], [146.7, 553.3]]
            ] },
        // Very dark pixels count at any saturation (near black, HSL saturation is unreliable)
        seat: { any: [{ sat: [0, 0.4], light: [0, 0.55] }, { light: [0, 0.16] }, { sat: [0, 0.25], light: [0.55, 0.8] }], close: 3, minArea: 300,
            polys: [[[500, 370], [560, 358], [640, 365], [690, 370], [700, 345], [760, 333], [880, 333], [900, 345], [904, 410], [884, 438], [884, 520], [880, 530], [700, 532], [600, 545], [430, 545], [415, 500], [470, 470], [500, 465]]],
            exclude: [
                // Front seat's handle (a thin arc), the rear seat's handle (a bar rising to the right) and the third's
                [[428, 495], [442, 458], [465, 444], [490, 447], [499, 470], [499, 490], [491, 490], [491, 472], [486, 456], [466, 453], [449, 463], [436, 497]],
                [[605, 567], [620, 530], [640, 495], [665, 465], [690, 445], [710, 440], [722, 447], [720, 462], [705, 470], [685, 487], [665, 515], [650, 545], [635, 567]],
                [[808, 522], [825, 480], [840, 455], [860, 447], [878, 450], [882, 470], [875, 500], [868, 522]],
                // 2026-11-16: the black tubes of the rear seat's handle and the third's (the outlines above cut out only
                // the openings inside them, so a light seat colour painted the tubes in streaks)
                [[603, 548], [610, 520], [620, 500], [634, 480], [650, 460], [666, 446], [688, 434], [706, 428], [720, 432], [722, 447], [710, 440], [690, 445], [665, 465], [640, 495], [620, 530], [612, 548]],
                [[788, 528], [796, 500], [808, 478], [824, 458], [842, 442], [864, 432], [888, 430], [906, 438], [910, 470], [905, 520], [890, 525], [880, 470], [868, 452], [850, 455], [835, 470], [822, 495], [812, 528]]
            ] },
        // The seats are plain black; a patterned choice (Tsunami) is painted on these traced panels (2026-11-26), as on the
        // Elite photo: each seat back half's middle, and each cushion's, with a silver stripe either side, black bolsters round
        tones: { panels: [
            [[528, 378], [588, 375], [595, 455], [530, 458]],
            [[622, 376], [700, 376], [705, 460], [625, 462]],
            [[432, 490], [600, 486], [602, 512], [436, 516]],
            [[706, 350], [778, 348], [782, 442], [710, 444]],
            [[812, 350], [878, 350], [880, 440], [815, 442]],
            [[612, 478], [782, 474], [784, 508], [614, 512]]
        ], stripeFrac: 0.2 }
    },
    // Villager 6 (a cut-out): white body (the cowl, headlights and badge cut out; the seat pedestals and side panel)
    // and the white roof. Its seats aren't offered in other colours
    'villager-6': { file: 'image/Products/Villager 6.png',
        // Shaded white (the pedestals' sides) counts down to mid grey
        body: { any: [{ sat: [0, 0.22], light: [0.5, 1] }, { sat: [0, 0.65], light: [0.78, 1] }, { sat: [0, 0.15], light: [0.3, 0.5] }], keepWhite: true, close: 2, minArea: 300,
            polys: [
                [[118, 600], [150, 560], [200, 545], [300, 540], [420, 530], [515, 525], [525, 560], [535, 650], [530, 700], [460, 715], [300, 712], [200, 705], [118, 690]],
                [[528, 622], [700, 628], [760, 618], [990, 605], [1000, 688], [900, 703], [811, 716], [700, 740], [573, 768], [528, 750]]
            ],
            exclude: [[[131, 605], [169, 605], [169, 666], [131, 666]], [[319, 618], [430, 618], [430, 679], [319, 679]], [[203, 637], [276, 637], [276, 669], [203, 669]]] },
        canopy: { any: [{ sat: [0, 0.22], light: [0.45, 1] }, { sat: [0, 0.65], light: [0.78, 1] }], keepWhite: true, close: 2, minArea: 300,
            polys: [[[200, 100], [1000, 100], [1000, 300], [760, 295], [600, 265], [400, 240], [250, 225], [200, 215]]] }
    },
    // Villager 8 (a cut-out): cream body (the cowl, headlights and badge cut out; the pedestals and side panel, above
    // the running board) and the beige roof, the same tan, kept apart by their outlines
    'villager-8': { file: 'image/Products/Villager 8.png',
        body: { any: [{ hue: [38, 18], sat: [0.08, 0.7], light: [0.16, 0.96] }, { sat: [0, 0.12], light: [0.35, 0.96] }], close: 2, minArea: 300,
            polys: [
                [[100, 600], [120, 560], [180, 545], [300, 540], [380, 535], [440, 540], [445, 600], [440, 665], [380, 690], [250, 700], [150, 690], [100, 660]],
                [[403, 600], [700, 590], [990, 568], [998, 640], [900, 662], [700, 688], [500, 708], [440, 712], [403, 700]]
            ],
            exclude: [[[226, 610], [307, 610], [307, 652], [226, 652]], [[107, 596], [132, 596], [132, 642], [107, 642]], [[152, 620], [199, 620], [199, 649], [152, 649]]] },
        canopy: { any: [{ hue: [38, 16], sat: [0.06, 0.7], light: [0.3, 0.98] }, { sat: [0, 0.12], light: [0.45, 0.98] }], close: 2, minArea: 300,
            polys: [[[160, 200], [1000, 200], [1000, 345], [800, 330], [600, 300], [400, 290], [230, 285], [180, 270], [160, 255]]] }
    },
    // Transporter 4 (a cut-out): green body (the front; the amber lamps and chrome fall outside its colour) and the
    // grey seats, above the aluminium side panels. The photo has no roof, so the canopy can't be shown
    'transporter-4': { file: 'image/Products/Transporter 4.png',
        // With the paint's pale highlights (pale green-grey streaks on the hood); the round headlights, badge and grille cut out
        body: { any: [{ hue: [150, 40], sat: [0.18, 1], light: [0.03, 0.85] }, { hue: [150, 55], sat: [0, 1], light: [0.4, 1] }, { hue: [150, 55], sat: [0.06, 1], light: [0, 0.5] }, { sat: [0, 0.1], light: [0.55, 1] }], keepWhite: true, close: 4, minArea: 300,
            polys: [[[100, 360], [530, 360], [530, 600], [480, 650], [100, 650]]],
            exclude: [[[391, 548], [376, 563], [356, 563], [341, 548], [341, 528], [356, 513], [376, 513], [391, 528]], [[155, 556], [139, 572], [117, 572], [101, 556], [101, 534], [117, 518], [139, 518], [155, 534]], [[187, 553], [242, 553], [242, 577], [187, 577]], [[163, 528], [271, 528], [271, 594], [163, 594]]] },
        seat: { sat: [0, 0.16], light: [0.15, 0.85], close: 2, minArea: 300,
            polys: [[[450, 412], [500, 402], [560, 400], [620, 402], [700, 400], [760, 402], [835, 410], [842, 460], [840, 520], [835, 562], [700, 565], [560, 563], [497, 560], [480, 520], [450, 470]]] }
    },
    // Carryall 300 (a cut-out): silver body (the front; grille and headlights cut out), the grey seat (above the
    // aluminium side panels, which are the same grey) and the black roof
    'carryall-300': { file: 'image/Products/CA300.png',
        body: { any: [{ sat: [0, 0.18], light: [0.3, 1] }, { sat: [0, 0.6], light: [0.8, 1] }], keepWhite: true, close: 2, minArea: 300,
            polys: [[[150, 520], [200, 480], [280, 455], [380, 445], [480, 460], [560, 490], [575, 560], [570, 600], [540, 640], [480, 660], [300, 665], [200, 665], [150, 650]]],
            exclude: [[[197, 561], [334, 561], [334, 650], [197, 650]], [[148, 558], [188, 558], [188, 641], [148, 641]], [[409, 546], [459, 546], [459, 602], [409, 602]]] },
        seat: { sat: [0, 0.16], light: [0.18, 0.88], close: 2, minArea: 300,
            polys: [[[575, 440], [640, 425], [720, 423], [775, 430], [790, 470], [788, 560], [780, 610], [640, 612], [590, 600], [575, 560]]] },
        canopy: { sat: [0, 0.3], light: [0, 0.42], close: 2, minArea: 300,
            polys: [[[272, 242], [300, 220], [400, 203], [500, 192], [600, 187], [700, 188], [825, 200], [840, 215], [838, 225], [700, 235], [600, 240], [500, 240], [400, 240], [300, 245]]] }
    },
    // Carryall 500 (a cut-out): blue body (the front), the grey seat and the white roof's top
    'carryall-500': { file: 'image/Products/CA500.png',
        // The paint's pale highlights count too (the grille and headlights, as pale, are cut out)
        body: { any: [{ hue: [225, 30], sat: [0.2, 1], light: [0.03, 0.9] }, { hue: [225, 40], sat: [0, 1], light: [0.55, 1] }, { sat: [0, 0.12], light: [0.6, 1] }], keepWhite: true, close: 3, minArea: 300,
            polys: [[[100, 520], [150, 490], [200, 470], [300, 455], [400, 450], [500, 460], [545, 480], [560, 560], [550, 640], [500, 665], [300, 670], [100, 670]]],
            // The two round headlights (chrome, as pale as the highlights) and the badge
            exclude: [[[198, 602], [262, 602], [262, 628], [198, 628]], [[427, 600], [413, 614], [393, 614], [379, 600], [379, 580], [393, 566], [413, 566], [427, 580]], [[165, 618], [150, 633], [130, 633], [115, 618], [115, 598], [130, 583], [150, 583], [165, 598]]] },
        seat: { sat: [0, 0.16], light: [0.18, 0.88], close: 2, minArea: 300,
            polys: [[[545, 450], [600, 440], [690, 432], [740, 440], [758, 480], [757, 560], [750, 610], [620, 612], [560, 605], [545, 560]]] },
        canopy: { any: [{ sat: [0, 0.2], light: [0.45, 1] }, { sat: [0, 0.6], light: [0.8, 1] }], keepWhite: true, close: 2, minArea: 300,
            polys: [[[250, 247], [300, 228], [400, 213], [500, 205], [600, 203], [700, 206], [790, 215], [800, 232], [790, 240], [700, 238], [600, 236], [500, 238], [400, 240], [300, 246]]] }
    },
    // Lifestyle 2+2 Essential (2026-11-28): a cream cart with beige seats and a black roof, the Golfer 2+2 Golfer cart from
    // the same camera, framed smaller (scripts/align-photos.mjs). Body, seats and roof are that photo's map, carried over
    'lifestyle-2-2-essential': {
        body: { from: 'golfer-2-2-golfer', fromAt: { scale: 0.9235, dx: -7.5, dy: 37 }, light: [0, 1], keepWhite: true, close: 1, minArea: 600 },
        seat: { from: 'golfer-2-2-golfer', fromAt: { scale: 0.9235, dx: -7.5, dy: 37 }, light: [0, 1], keepWhite: true, close: 1, minArea: 400 },
        canopy: { from: 'golfer-2-2-golfer', fromAt: { scale: 0.9235, dx: -7.5, dy: 37 }, light: [0, 1], keepWhite: true, close: 1, minArea: 600 }
    },
    // Golfer 2+2 Pro (2026-11-28): the new Platinum photos, the old Pro photo's cart and camera, framed 16 px / 32 px off
    // (scripts/align-photos.mjs). The Camello photo takes the old Pro map whole; the striped one (premium seats with
    // headrests, as the Scratch 2+2's) takes its seats from the Scratch 2+2 map, its stripe tones too (WARPED_TONES)
    'golfer-2-2-pro': { body: { from: 'golfer-2-2-pro-right', fromAt: { scale: 1.001, dx: 16, dy: 32 }, light: [0, 1], keepWhite: true, close: 1, minArea: 600, also: [G22P_PANEL, G22P_CREASE], exclude: G22P_CUT, smooth: 4 },
        // The seats, grown 14 px over the Camello leather and its brown creases (the old map stopped short of the backs' edges)
        seat: { from: 'golfer-2-2-pro-right', fromAt: { scale: 1.001, dx: 16, dy: 32 }, grow: 14, hue: [25, 22], sat: [0.15, 1], light: [0.06, 0.92], close: 2, minArea: 400 }, canopy: { from: 'golfer-2-2-pro-right', fromAt: { scale: 1.001, dx: 16, dy: 32 }, light: [0, 1], keepWhite: true, close: 1, minArea: 600, also: [G22P_ROOF], exclude: G22P_POSTS } },
    'golfer-2-2-pro-striped': { body: { from: 'golfer-2-2-pro-right', fromAt: { scale: 1.001, dx: 16, dy: 32 }, light: [0, 1], keepWhite: true, close: 1, minArea: 600, also: [G22P_PANEL, G22P_CREASE], exclude: G22P_CUT, smooth: 4 }, seat: { from: 'golfer-2-2-scratch', fromAt: { scale: 1.0415, dx: 30, dy: 55.5 }, light: [0, 1], keepWhite: true, close: 1, minArea: 400 }, canopy: { from: 'golfer-2-2-pro-right', fromAt: { scale: 1.001, dx: 16, dy: 32 }, light: [0, 1], keepWhite: true, close: 1, minArea: 600, also: [G22P_ROOF], exclude: G22P_POSTS } },
    // The sales team's IMAGES folder (2026-11-28), one folder per build: the model photo each swatch is painted on, and
    // swatch photos of the other seat types. Each new photo is lined up with an older one of the same cart and camera
    // (scripts/align-photos.mjs) and takes its map; photos of one folder line up to the pixel with each other.
    // Golfer 4: the Golf photo (cream, bag cover) is framed smaller than the old one; the Scratch (green, Tsunami Red)
    // and Pro (orange Camello; and orange with Tsunami seats) photos are one camera, as the Lifestyle 4 Signature ones
    'golfer-4-golf-cream': { body: { hue: [40, 30], sat: [0.03, 0.5], light: [0.42, 0.98], keepWhite: true, close: 3, minArea: 600, fillHoles: 400, polys: L4C_BODY },
        seat: { diffWith: 'golfer-4-golf-white', light: [0, 1], keepWhite: true, close: 3, minArea: 400, polys: L4C_SEATS } },
    'golfer-4-scratch-green': { body: { from: 'golfer-4-scratch', fromAt: { scale: 0.946, dx: 0, dy: 14.5 }, light: [0, 1], keepWhite: true, close: 3, minArea: 400, fillHoles: 300, also: [G4N_PATCH, G4N_BOX, G4N_PORT_RIM], exclude: G4N_PORT, smooth: 4 }, seat: { from: 'golfer-4-scratch', fromAt: { scale: 0.946, dx: 0, dy: 14.5 }, light: [0, 1], keepWhite: true, close: 1, minArea: 400 } },
    // (2026-12-02: and its own orange below the seat cushions, where the copied outline came out blocky and left the
    // bottom of the middle box and the rear panel unpainted; no seat there to mistake for the paint)
    'golfer-4-pro-orange': { body: { from: 'golfer-4-pro', fromAt: { scale: 0.946, dx: 5.5, dy: 15.5 }, light: [0, 1], keepWhite: true, close: 3, minArea: 400, fillHoles: 300, also: [G4N_PATCH, G4N_BOX, G4N_ORANGE,
        { hue: [11, 10], sat: [0.45, 1], light: [0.05, 0.9], polys: [[[170, 718], [1250, 718], [1250, 860], [170, 860]]] },
        // and the hood's top strip under the windshield, its grey reflections (2026-12-02: a ragged orange edge on a light colour)
        { anywhere: true, sat: [0, 0.45], light: [0.3, 0.97], polys: [[[1050, 603], [1120, 599], [1180, 599], [1225, 601], [1242, 613], [1180, 614], [1100, 614], [1050, 614]]] }], smooth: 4 }, seat: G4N_CAMELLO,
        // its Classic seats' centre panels, for a Black & Gray choice: black bolsters round grey panels (2026-12-01)
        tones: { panels: G4P_PANELS, stripeFrac: 0 } },
    'golfer-4-pro-striped': { body: { from: 'golfer-4-pro', fromAt: { scale: 0.946, dx: 5.5, dy: 15.5 }, light: [0, 1], keepWhite: true, close: 3, minArea: 400, fillHoles: 300, also: [G4N_PATCH, G4N_BOX, G4N_ORANGE], smooth: 4 }, seat: { from: 'golfer-4-scratch', fromAt: { scale: 0.946, dx: 0, dy: 14.5 }, light: [0, 1], keepWhite: true, close: 1, minArea: 400 } },
    // Lifestyle 4: Essential (cream, beige seats; framed smaller), Signature (green, Tsunami Red; and cream with plain seats)
    'lifestyle-4-essential-cream': { body: { hue: [40, 30], sat: [0.03, 0.5], light: [0.42, 0.98], keepWhite: true, close: 3, minArea: 600, fillHoles: 400, polys: L4C_BODY },
        seat: { diffWith: 'lifestyle-4-essential-white', light: [0, 1], keepWhite: true, close: 3, minArea: 400, polys: L4C_SEATS } },
    'lifestyle-4-signature-green': { body: { from: 'golfer-4-scratch', fromAt: { scale: 0.946, dx: 0, dy: 14.5 }, light: [0, 1], keepWhite: true, close: 3, minArea: 400, fillHoles: 300, also: [G4N_PATCH, G4N_BOX, G4N_PORT_RIM], exclude: G4N_PORT, smooth: 4 }, seat: { from: 'golfer-4-scratch', fromAt: { scale: 0.946, dx: 0, dy: 14.5 }, light: [0, 1], keepWhite: true, close: 1, minArea: 400 } },
    // (2026-12-01, the user's check: the seats are found on this photo by colour; the Signature map, carried over, was
    // the Tsunami seats' larger outline and took the cream body's lip with them), out to the right seat's edge, less the grab handles
    // (the dark windshield post fails the colour test) and the rear body's cream lip left of the seats
    'lifestyle-4-signature-plain': { body: { from: 'golfer-4-scratch', fromAt: { scale: 0.946, dx: 0, dy: 14.5 }, light: [0, 1], keepWhite: true, close: 3, minArea: 400, fillHoles: 300, also: [G4N_PATCH, G4N_BOX, L4P_CREAM], exclude: L4P_PORT, smooth: 4 }, seat: { hue: [38, 25], sat: [0.03, 0.6], light: [0.3, 0.97], keepWhite: true, close: 2, minArea: 400, fillHoles: 300, polys: [L4_SEATS_LOOSE[0].map(([x, y]) => [x > 880 && y <= 520 ? x + 20 : x, y])], exclude: [...L4_HANDLES.slice(0, 2), [[215, 612], [335, 612], [335, 656], [215, 656]]] } },
    // Lifestyle 4+2: a new camera, no older map. The Elite photo's green body is found by colour; the others take it.
    // Seats: where a photo differs from one with other seats (diffWith; the body, found first, is never seat), or the
    // Essential's beige seats by colour. The Tsunami seats (black bolsters, grey panels, silver stripes) get tone maps
    'lifestyle-4-2-elite': {
        // (and the paint in deep shadow, darker still but as green: checked at full size on a white body)
        // (2026-12-02: and the hood's top strip under the windshield, where the windshield's grey reflections are, or a
        // light colour showed a ragged green-and-grey edge there)
        body: { any: [{ hue: [158, 22], sat: [0.12, 1], light: [0.03, 0.92] }, { hue: [158, 30], sat: [0.25, 1], light: [0.008, 0.03] }], close: 4, minArea: 600, fillHoles: 300, polys: L42_BODY,
            also: [{ sat: [0, 0.4], light: [0.3, 0.97], polys: [[[1070, 600], [1150, 596], [1200, 598], [1245, 604], [1275, 616], [1300, 630], [1345, 641], [1378, 662], [1382, 690], [1350, 690], [1300, 660], [1250, 640], [1150, 625], [1070, 625]]] }], smooth: 6 },
        // Its roof (2026-11-30: the Elite comes in a black or beige canopy, the website audit), not the speaker bar under it
        // (2026-12-01: the outline reaches the raised top at the back, and the roof's light highlights count, or a
        // beige or white roof kept grey patches) (2026-12-03: and down to the roof's lower rim, measured on the photo; the
        // outline stopped 9-14 px above it and a light roof kept a dark strip along its underside)
        canopy: { sat: [0, 0.3], light: [0.04, 0.9], close: 3, minArea: 2000, fillHoles: 400, polys: [[[110, 205], [150, 180], [300, 135], [340, 118], [470, 110], [600, 104], [800, 95], [1000, 104], [1212, 140], [1214, 165], [1150, 170], [830, 178], [812, 200], [790, 215], [700, 223], [640, 228], [580, 233], [500, 239], [420, 240], [250, 233], [110, 226]]] },
        // Its seats (checked at full size): the Signature photo's larger Tsunami seats, less the backdrop where those have
        // headrests and the two rear roof posts in front of the seat backs (the difference from the Essential photo also
        // caught the posts and frame, and missed the black side bolsters). The Signature map is read from disk, so after a
        // change to it run this one again
        seat: { from: 'lifestyle-4-2-signature', light: [0, 0.92], close: 2, minArea: 400, fillHoles: 150, exclude: L42_POSTS },
    },
    'lifestyle-4-2-essential': {
        body: { from: 'lifestyle-4-2-elite', light: [0, 1], keepWhite: true, close: 1, minArea: 600 },
        seat: { hue: [30, 18], sat: [0.12, 0.8], light: [0.15, 0.92], close: 2, minArea: 100, polys: L42_SEATS }
    },
    'lifestyle-4-2-signature-plain': {
        body: { from: 'lifestyle-4-2-elite', light: [0, 1], keepWhite: true, close: 1, minArea: 600 },
        // (2026-12-01, the user's check: its beige seats by colour, as the Essential's; the Essential map, carried over,
        // missed the rear seat's back and took in the windshield's edge)
        seat: { hue: [30, 22], sat: [0.08, 0.8], light: [0.15, 0.95], close: 3, minArea: 100, fillHoles: 300, polys: L42_SEATS, exclude: [...L42_GLASS, [[885, 440], [960, 440], [960, 475], [885, 475]], [[120, 500], [215, 500], [215, 525], [120, 525]]] }
    },
    'lifestyle-4-2-signature': {
        body: { from: 'lifestyle-4-2-elite', light: [0, 1], keepWhite: true, close: 1, minArea: 600 },
        seat: { diffWith: 'lifestyle-4-2-signature-plain', light: [0, 1], keepWhite: true, close: 2, minArea: 400, polys: L42_SEATS, exclude: L42_GLASS },
        tones: { panels: L42_PANELS, stripeFrac: 0.14 }
    },
    'lifestyle-4-2-elite-striped': {
        body: { from: 'lifestyle-4-2-elite', light: [0, 1], keepWhite: true, close: 1, minArea: 600 },
        seat: { from: 'lifestyle-4-2-signature', light: [0, 1], keepWhite: true, close: 1, minArea: 400 },
        tones: { panels: L42_PANELS, stripeFrac: 0.14 }
    },
    // Golfer 4 Golfer: black paint, as black as the bumpers and trim, so it can't be found by colour. Its body is the
    // Scratch photo's (2026-11-16): the same cart and camera in red paint, found exactly by colour, badge and all; this
    // photo is framed a little larger (scripts/align-photos.mjs). Traced by hand before, it left black along the
    // hood's top edge and front corner, a black box round the badge, and the rear panel cut off. White seats
    'golfer-4-golfer': {
        body: { from: 'golfer-4-scratch', fromAt: { scale: 1.0115, dx: -27, dy: -3.5 }, light: [0, 1], keepWhite: true, close: 1, minArea: 600 },
        seat: { sat: [0, 0.3], light: [0.5, 1], keepWhite: true, close: 2, minArea: 400, polys: [
            [[250, 445], [260, 430], [305, 424], [360, 427], [400, 442], [425, 452], [445, 450], [465, 437], [490, 427], [490, 570], [455, 572], [420, 580], [380, 590], [305, 592], [260, 585], [247, 565]],
            [[490, 445], [510, 422], [555, 416], [610, 420], [660, 437], [680, 447], [700, 445], [730, 422], [780, 415], [855, 420], [890, 440], [897, 500], [895, 565], [880, 585], [780, 590], [705, 585], [680, 595], [630, 606], [555, 607], [510, 600], [492, 580], [487, 525]],
            [[292, 640], [330, 628], [450, 620], [560, 612], [700, 612], [800, 615], [870, 620], [905, 640], [905, 690], [880, 705], [700, 708], [560, 706], [480, 690], [380, 692], [300, 690]]
        ] }
    }
};

function inside(x, y, poly) {
    let hit = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, yi] = poly[i], [xj, yj] = poly[j];
        if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) hit = !hit;
    }
    return hit;
}

function hsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
    if (!d) return [0, 0, l];
    const s = d / (1 - Math.abs(2 * l - 1));
    const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, s, l];
}

// Grows (grow = true) or shrinks the set pixels by a square of radius r
function morph(m, w, h, r, grow) {
    const out = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        let hit = !grow;
        for (let dy = -r; dy <= r && hit !== grow; dy++) for (let dx = -r; dx <= r; dx++) {
            const xx = x + dx, yy = y + dy;
            const v = xx >= 0 && yy >= 0 && xx < w && yy < h ? m[yy * w + xx] : 0;
            if (grow ? v : !v) { hit = grow; break; }
        }
        out[y * w + x] = hit ? 1 : 0;
    }
    return out;
}

// Drops connected areas smaller than minArea
function dropSpecks(m, w, h, minArea) {
    const seen = new Uint8Array(w * h), stack = [];
    for (let i = 0; i < m.length; i++) {
        if (!m[i] || seen[i]) continue;
        const area = [];
        stack.push(i); seen[i] = 1;
        while (stack.length) {
            const p = stack.pop(); area.push(p);
            const x = p % w, y = (p / w) | 0;
            for (const q of [x > 0 && p - 1, x < w - 1 && p + 1, y > 0 && p - w, y < h - 1 && p + w]) {
                if (q !== false && m[q] && !seen[q]) { seen[q] = 1; stack.push(q); }
            }
        }
        if (area.length < minArea) for (const p of area) m[p] = 0;
    }
}

const passes = (t, [hh, s, l]) => {
    if (t.hue) {
        const dh = Math.min(Math.abs(hh - t.hue[0]), 360 - Math.abs(hh - t.hue[0]));
        if (dh > t.hue[1]) return false;
    }
    return s >= (t.sat || [0, 1])[0] && s <= (t.sat || [0, 1])[1] && l >= (t.light || [0, 1])[0] && l <= (t.light || [0, 1])[1];
};

// The pixels of one part, as 0 / 1
// fromMap (optional): another photo's map of the part, from the same camera, used as its outline
function partMap(spec, px, w, h, cutOut, fromMap) {
    let m = new Uint8Array(w * h);
    const tests = spec.any || [spec];
    for (let i = 0; i < w * h; i++) {
        const x = i % w, y = (i / w) | 0;
        if (fromMap && !fromMap[i]) continue;
        if (spec.polys && !spec.polys.some(p => inside(x, y, p))) continue;
        if (spec.exclude && spec.exclude.some(p => inside(x, y, p))) continue;
        const c = px[i];
        if (c.cutOut || (!cutOut && !spec.keepWhite && c[2] > 0.93 && c[1] < 0.12)) continue; // the studio backdrop (unless the outline is tight and the part is white)
        m[i] = tests.some(t => passes(t, c)) ? 1 : 0;
    }
    // also (2026-11-26): further areas, each with its own colour test; `late` ones are added after the small pieces
    // are dropped (a piece of paint seen under a seat, smaller than minArea)
    const addAlso = list => { for (const a of list) for (let i = 0; i < w * h; i++) {
        const x = i % w, y = (i / w) | 0;
        if (m[i] || px[i].cutOut || !a.polys.some(p => inside(x, y, p))) continue;
        if (fromMap && !fromMap[i] && !a.anywhere) continue; // anywhere: also outside the carried-over map
        if ((a.any || [a]).some(t => passes(t, px[i]))) m[i] = 1;
    } };
    if (spec.also) addAlso(spec.also.filter(a => !a.late));
    if (spec.close) m = morph(morph(m, w, h, spec.close, true), w, h, spec.close, false);
    // Closing can reach back into a cut-out hole; keep the holes
    if (spec.exclude) for (let i = 0; i < w * h; i++) if (m[i] && spec.exclude.some(p => inside(i % w, (i / w) | 0, p))) m[i] = 0;
    if (spec.minArea) dropSpecks(m, w, h, spec.minArea);
    if (spec.also) addAlso(spec.also.filter(a => a.late));
    // fillHoles (2026-11-26): holes inside the part smaller than this are part too (a grey retouching speck on a panel)
    if (spec.fillHoles) {
        const inv = m.map(v => (v ? 0 : 1));
        dropSpecks(inv, w, h, spec.fillHoles);
        for (let i = 0; i < w * h; i++) if (!m[i] && !inv[i]) m[i] = 1;
    }
    // smooth (2026-12-02): the outline's stair steps rounded off: the part is blurred over a square of this radius and
    // kept where at least half of it is part (an outline carried over at another scale came out in blocks)
    if (spec.smooth) m = smoothMap(m, w, h, spec.smooth);
    return m;
}

function smoothMap(m, w, h, r) {
    // box blur by running sums, rows then columns
    const rows = new Float32Array(w * h), cols = new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
        let s = 0;
        for (let x = -r; x < w + r; x++) {
            if (x + r < w && x + r >= 0) s += m[y * w + x + r];
            if (x - r - 1 >= 0 && x - r - 1 < w) s -= m[y * w + x - r - 1];
            if (x >= 0 && x < w) rows[y * w + x] = s;
        }
    }
    for (let x = 0; x < w; x++) {
        let s = 0;
        for (let y = -r; y < h + r; y++) {
            if (y + r < h && y + r >= 0) s += rows[(y + r) * w + x];
            if (y - r - 1 >= 0 && y - r - 1 < h) s -= rows[(y - r - 1) * w + x];
            if (y >= 0 && y < h) cols[y * w + x] = s;
        }
    }
    const half = (2 * r + 1) ** 2 / 2;
    const out = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) out[i] = cols[i] >= half ? 1 : 0;
    return out;
}

const [outDir, only] = process.argv.slice(2);
for (const [name, spec] of Object.entries(MASKS)) {
    if (only && name !== only) continue;
    const file = path.join(root, spec.file || `image/Products/builds/${name}.jpg`);
    const { data, info } = await sharp(file).flatten({ background: '#ffffff' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const { width: w, height: h } = info;
    // A cut-out photo's transparency is its backdrop, exactly (so a white body or roof isn't mistaken for it)
    const alpha = (await sharp(file).metadata()).hasAlpha ? await sharp(file).ensureAlpha().extractChannel(3).raw().toBuffer() : null;
    const px = new Array(w * h);
    for (let i = 0; i < w * h; i++) px[i] = hsl(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]);
    if (alpha) for (let i = 0; i < w * h; i++) px[i].cutOut = alpha[i] < 128;
    // `from`: a part outlined by another photo's map (shot from the same camera), grown by `grow` px. `fromAt`
    // (2026-11-16): where that photo is framed differently, { scale, dx, dy } takes this photo's pixel (x, y) to the
    // other's ((x - w/2) / scale + w/2 - dx, (y - h/2) / scale + h/2 - dy), measured by scripts/align-photos.mjs
    // `diffWith` (2026-11-28): the pixels where this photo differs from another of the same cart and camera (a photo
    // with other seats: the seats are where the two differ), by more than `diffMin` (RGB distance, default 40). With
    // `from` as well, only where both hold (the photos may differ in more than the seats: frame, posts)
    const fromMap = async (part, c) => {
        let diff = null;
        if (part.diffWith) {
            const raw = await sharp(path.join(root, 'image/Products/builds', `${part.diffWith}.jpg`)).resize(w, h).removeAlpha().raw().toBuffer();
            diff = new Uint8Array(w * h);
            const min = part.diffMin || 40;
            for (let i = 0; i < w * h; i++) {
                const d = Math.hypot(data[i * 3] - raw[i * 3], data[i * 3 + 1] - raw[i * 3 + 1], data[i * 3 + 2] - raw[i * 3 + 2]);
                diff[i] = d > min ? 1 : 0;
            }
            if (!part.from) return part.grow ? morph(diff, w, h, part.grow, true) : diff;
        }
        if (!part.from) return null;
        const file = path.join(root, 'image/Products/builds/masks', `${part.from}.png`);
        let m = new Uint8Array(w * h);
        if (part.fromAt) {
            const { data: raw, info: ri } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
            const { scale, dx, dy } = part.fromAt;
            for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
                const sx = Math.round((x - w / 2) / scale + w / 2 - dx), sy = Math.round((y - h / 2) / scale + h / 2 - dy);
                if (sx >= 0 && sy >= 0 && sx < ri.width && sy < ri.height) m[y * w + x] = raw[(sy * ri.width + sx) * 3 + c] > 127 ? 1 : 0;
            }
        } else {
            const raw = await sharp(file).resize(w, h).removeAlpha().raw().toBuffer();
            for (let i = 0; i < w * h; i++) m[i] = raw[i * 3 + c] > 127 ? 1 : 0;
        }
        if (part.grow) m = morph(m, w, h, part.grow, true);
        if (diff) for (let i = 0; i < w * h; i++) m[i] = m[i] && diff[i] ? 1 : 0;
        return m;
    };
    const parts = [];
    for (const [c, p] of ['body', 'seat', 'canopy'].entries()) parts.push(spec[p] ? partMap(spec[p], px, w, h, !!alpha, await fromMap(spec[p], c)) : null);
    // A pixel belongs to one part: body first, then seat, then canopy
    for (let i = 0; i < w * h; i++) {
        if (parts[0] && parts[0][i]) { if (parts[1]) parts[1][i] = 0; if (parts[2]) parts[2][i] = 0; }
        else if (parts[1] && parts[1][i] && parts[2]) parts[2][i] = 0;
    }
    const out = Buffer.alloc(w * h * 3);
    parts.forEach((m, c) => { if (m) for (let i = 0; i < w * h; i++) out[i * 3 + c] = m[i] ? 255 : 0; });
    // The body's edge anti-aliased (2026-12-10, the user's report: a white body showed its outline in pixel steps
    // beside the black trim, where recolor.js can't tell the dark paint from the trim to soften it): blurred, which
    // evens out the steps along a shallow edge, then steepened again so the edge is about 2 px wide
    if (parts[0]) {
        const soft = await sharp(Buffer.from(parts[0].map(v => (v ? 255 : 0))), { raw: { width: w, height: h, channels: 1 } }).blur(2).raw().toBuffer({ resolveWithObject: true });
        for (let i = 0; i < w * h; i++) out[i * 3] = Math.max(0, Math.min(255, Math.round((soft.data[i * soft.info.channels] - 127.5) * 2.5 + 127.5)));
    }
    const maskFile = path.join(root, 'image/Products/builds/masks', `${name}.png`);
    await sharp(out, { raw: { width: w, height: h, channels: 3 } }).png().toFile(maskFile);
    const counts = parts.map(m => (m ? m.reduce((a, v) => a + v, 0) : 0));
    console.log(`${name}: body ${counts[0]}, seat ${counts[1]}, canopy ${counts[2]} px -> ${path.relative(root, maskFile)}`);

    // A striped seat's tones, inside the seat: each pixel goes to the first tone whose test it passes, else the panel
    let tones = null;
    if (spec.tones && parts[1]) {
        // Traced panels: inside one is panel; with `stripeFrac`, each row's outer share of the panel on either side is
        // stripe instead (so a Tsunami pattern shows bolster, silver stripe, coloured panel, stripe, bolster)
        let panelTone = null;
        if (spec.tones.panels) {
            panelTone = new Int8Array(w * h);
            const frac = spec.tones.stripeFrac || 0;
            for (const p of spec.tones.panels) {
                const ys = p.map(q => q[1]), xs = p.map(q => q[0]);
                for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) {
                    let x0 = Infinity, x1 = -Infinity;
                    for (let x = Math.floor(Math.min(...xs)); x <= Math.ceil(Math.max(...xs)); x++) if (inside(x, y, p)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
                    if (x0 > x1) continue;
                    const edge = (x1 - x0) * frac;
                    for (let x = x0; x <= x1; x++) panelTone[y * w + x] = x - x0 < edge || x1 - x < edge ? 2 : 1;
                }
            }
        }
        const cls = new Int8Array(w * h).fill(-1);
        for (let i = 0; i < w * h; i++) {
            if (!parts[1][i]) continue;
            // Traced panels (`panels`, as scripts/build-masks.mjs does): inside one is panel, the rest bolster. Judging by
            // lightness counted lit bolsters as panels
            if (spec.tones.panels) { cls[i] = panelTone ? panelTone[i] : 0; continue; }
            const t = ['bolster', 'panel', 'stripe'].findIndex(k => passes(spec.tones[k], px[i]));
            cls[i] = t < 0 ? 1 : t;
        }
        // Each seat pixel takes the tone most of its neighbours have (within `smooth` px), so a highlight on a black
        // bolster or a shadow on a panel doesn't flip to the other tone and show as a blotch
        const r = spec.tones.smooth || 0;
        let final = cls;
        if (r) {
            final = new Int8Array(cls);
            const sums = [0, 1, 2].map(t => {
                const s = new Float64Array((w + 1) * (h + 1));
                for (let y = 0; y < h; y++) for (let x = 0; x < w; x++)
                    s[(y + 1) * (w + 1) + x + 1] = (cls[y * w + x] === t ? 1 : 0) + s[y * (w + 1) + x + 1] + s[(y + 1) * (w + 1) + x] - s[y * (w + 1) + x];
                return s;
            });
            for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
                if (cls[y * w + x] < 0) continue;
                const x0 = Math.max(0, x - r), x1 = Math.min(w, x + r + 1), y0 = Math.max(0, y - r), y1 = Math.min(h, y + r + 1);
                const counts = sums.map(s => s[y1 * (w + 1) + x1] - s[y0 * (w + 1) + x1] - s[y1 * (w + 1) + x0] + s[y0 * (w + 1) + x0]);
                final[y * w + x] = counts.indexOf(Math.max(...counts));
            }
        }
        tones = Buffer.alloc(w * h * 3);
        for (let i = 0; i < w * h; i++) if (final[i] >= 0) tones[i * 3 + final[i]] = 255;
        // Traced tones get a slight blur, as in scripts/build-masks.mjs, so the edges between them are soft
        const toneImg = sharp(tones, { raw: { width: w, height: h, channels: 3 } });
        await (spec.tones.panels ? toneImg.blur(1.5) : toneImg).png().toFile(path.join(root, 'image/Products/builds/masks', `${name}-tones.png`));
    }

    if (outDir) {
        const tint = [[60, 255, 60], [255, 40, 255], [40, 220, 255]];
        const over = Buffer.from(data);
        parts.forEach((m, c) => { if (m) for (let i = 0; i < w * h; i++) if (m[i]) for (let k = 0; k < 3; k++) over[i * 3 + k] = over[i * 3 + k] * 0.35 + tint[c][k] * 0.65; });
        await sharp(over, { raw: { width: w, height: h, channels: 3 } }).jpeg().toFile(path.join(outDir, `${name}-overlay.jpg`));
        if (tones) {
            const t = Buffer.from(data), tc = [[30, 60, 255], [255, 40, 40], [255, 230, 0]];
            for (let i = 0; i < w * h; i++) for (let c = 0; c < 3; c++) if (tones[i * 3 + c]) for (let k = 0; k < 3; k++) t[i * 3 + k] = t[i * 3 + k] * 0.3 + tc[c][k] * 0.7;
            await sharp(t, { raw: { width: w, height: h, channels: 3 } }).jpeg().toFile(path.join(outDir, `${name}-tones-overlay.jpg`));
        }
    }
}

// Lined-up copies, for a seat borrowed from another build's photo (recolor.js plainSeatFrom), which must sit exactly
// where this photo's seat is. The Pro Golfer 4 photo is the Scratch one's cart shot again, 6 px left and 1 px up
// (measured on the body, wheels and seat frame), so it is shifted into place, with its paint map
const ALIGNED = { 'golfer-4-pro-aligned': { from: 'golfer-4-pro', dx: 6, dy: 1 } };
for (const [name, a] of Object.entries(ALIGNED)) {
    if (only && name !== only && a.from !== only) continue;
    const shifted = async (file, background, out) => {
        const img = sharp(file);
        const { width, height } = await img.metadata();
        // Two steps: in one pipeline sharp crops before it extends
        const grown = await img.extend({ left: a.dx, top: a.dy, background }).toBuffer();
        await sharp(grown).extract({ left: 0, top: 0, width, height }).toFile(out);
    };
    await shifted(path.join(root, 'image/Products/builds', `${a.from}.jpg`), '#ffffff', path.join(root, 'image/Products/builds', `${name}.jpg`));
    await shifted(path.join(root, 'image/Products/builds/masks', `${a.from}.png`), '#000000', path.join(root, 'image/Products/builds/masks', `${name}.png`));
    console.log(`${name}: ${a.from} shifted ${a.dx}, ${a.dy} px`);
}

// Stripe maps carried over from another photo of the same cart (2026-11-16), for a photo whose seat is plain but
// can be offered patterned (Tsunami). The Lifestyle 2 Essential photo is the Golfer 2 Scratch photo's cart and
// angle, framed 0.97 times as large and moved (measured on the body, seat and roof paint maps, in the 1600 px
// photos): each of its seat pixels takes the Scratch seat's tone at the same place, and a seat pixel the Scratch
// seat doesn't cover (its edges) takes the nearest one's. recolor.js paints a patterned seat tone by tone with it
// The Scratch photo was replaced 2026-11-18 (framed differently); the measurements are for the old one, whose stripe
// map is kept as golfer-2-scratch-right-old-tones.png (tones)
const WARPED_TONES = { 'lifestyle-2-essential': { from: 'golfer-2-scratch-right', tones: 'golfer-2-scratch-right-old', scale: 0.97, dx: -136, dy: 36.4 },
    'golfer-2-2-pro-striped': { from: 'golfer-2-2-scratch', scale: 1.0415, dx: 30, dy: 55.5 },
    // the tan Classic seat's two tones (bolster, panel), for a Black & Gray choice (2026-12-01)
    'golfer-2-2-pro': { from: 'golfer-2-2-pro-right', scale: 1.001, dx: 16, dy: 32 },
    ...Object.fromEntries(['golfer-4-scratch-green', 'golfer-4-pro-striped', 'lifestyle-4-signature-green'].map(n => [n, { from: 'golfer-4-scratch', scale: 0.946, dx: 0, dy: 14.5 }])) };
for (const [name, t] of Object.entries(WARPED_TONES)) {
    if (only && name !== only && t.from !== only) continue;
    const masks = path.join(root, 'image/Products/builds/masks');
    const { data: src, info: si } = await sharp(path.join(masks, `${t.tones || t.from}-tones.png`)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const { data: map, info } = await sharp(path.join(masks, `${name}.png`)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const { width: w, height: h } = info;
    const out = Buffer.alloc(w * h * 3);
    const has = new Uint8Array(w * h), seat = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = y * w + x;
        if (map[i * 3 + 1] < 20) continue; // the seat is the paint map's green
        seat[i] = 1;
        const sx = Math.round((x - w / 2) / t.scale + w / 2 - t.dx), sy = Math.round((y - h / 2) / t.scale + h / 2 - t.dy);
        if (sx < 0 || sy < 0 || sx >= si.width || sy >= si.height) continue;
        const j = sy * si.width + sx;
        if (src[j * 3] + src[j * 3 + 1] + src[j * 3 + 2] === 0) continue;
        for (let c = 0; c < 3; c++) out[i * 3 + c] = src[j * 3 + c];
        has[i] = 1;
    }
    // The seat's edges the Scratch seat didn't reach are bolster, as a Tsunami seat's edges are (grown in from their
    // neighbours, they ran out in straight blocks). The tones' edges are softened, as traced ones are
    for (let i = 0; i < w * h; i++) if (seat[i] && !has[i]) out[i * 3] = 255;
    await sharp(out, { raw: { width: w, height: h, channels: 3 } }).blur(1.5).png().toFile(path.join(masks, `${name}-tones.png`));
    console.log(`${name}-tones: carried over from ${t.from}`);
}

// Roofs carried over whole (2026-12-03): the Golfer 2+2 Pro's own photos are the Elite's cart and camera to the pixel,
// so each takes the canopy of the Elite map beside it (body and seats stay its own). Their maps weren't redrawn with the
// Elite's roof fixes, and a light canopy left the front lip grey and the rim by the middle post black
const SAME_ROOF = { 'golfer-2-2-pro-golfer': 'golfer-2-2-pro', 'golfer-2-2-pro-golfer-striped': 'golfer-2-2-pro-striped' };
for (const [name, from] of Object.entries(SAME_ROOF)) {
    if (only && name !== only && from !== only) continue;
    const masks = path.join(root, 'image/Products/builds/masks');
    const { data: src } = await sharp(path.join(masks, `${from}.png`)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const { data: map, info } = await sharp(path.join(masks, `${name}.png`)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    // A pixel belongs to one part: its own body and seat first
    for (let i = 0; i < info.width * info.height; i++) map[i * 3 + 2] = src[i * 3 + 2] > 127 && map[i * 3] < 128 && map[i * 3 + 1] < 128 ? 255 : 0;
    await sharp(map, { raw: { width: info.width, height: info.height, channels: 3 } }).png().toFile(path.join(masks, `${name}.png`));
    console.log(`${name}: roof carried over from ${from}`);
}
