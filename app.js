// Helper for Dropdown Selection and Navigation
function setCategoryAndNavigate(category) {
    productFilterCategory = category;
    navigateTo('products');
}

// Photos uploaded in the admin (2027-01-02): Supabase storage's free traffic ran out, so the build keeps a WebP copy of
// each one the site uses (image/site-photos/<storage path>.webp) and lists them here. Shown instead of the Supabase
// address; saving an edit puts the Supabase address back (account.js sitePhotosStored)
const SITE_PHOTO_STORE = 'https://xcmkkvzxstzxqefhhgxa.supabase.co/storage/v1/object/public/site-photos/';
const SITE_PHOTOS_MIRRORED = []; // filled in by scripts/build.mjs
const SITE_PHOTO_SET = new Set(SITE_PHOTOS_MIRRORED);
function sitePhotosLocal(text) {
    return SITE_PHOTO_SET.size ? text.split(SITE_PHOTO_STORE).map((part, i) => {
        if (!i) return part;
        const p = part.match(/^[^"'`\\?#\s)&]+/);
        return p && SITE_PHOTO_SET.has(p[0]) ? `image/site-photos/${p[0]}.webp${part.slice(p[0].length)}` : SITE_PHOTO_STORE + part;
    }).join('') : text;
}

// Array containing all 27 Client Logos from directory
const CLIENT_LOGOS = Array.from({ length: 27 }, (_, i) => `image/clientlogo/Logo ${i + 1}.jpg`);

// Complete Product & Accessory Store
const PRODUCTS_DATA = [
    // ==========================================
    // 1. THE GOLFER — Tempo 2 / 2+2 / 4, each with Golf → Scratch → Pro builds ("Versions" document)
    // ==========================================
    {
        id: 'golfer-tempo-2',
        slug: 'golfer-tempo-2',
        name: 'Golfer 2',
        category: 'The Golfer',
        heroProduct: true,
        version: 'golfer',
        layout: '2',
        accessoryTags: ['tempo', 'tempo-2', 'golf'],
        colorFamily: 'tempo',
        canopyKey: 'tempo-2',
        tagline: "The serious golfer's personal cart.",
        description: 'Two forward-facing seats, built around the way you play. Our bestseller, made to be customized with golf accessories, comfort upgrades and premium finishes.',
        priceLabel: 'Inquire for Price',
        seating: '2 Seats (Forward Facing)',
        speed: '24.1 km/h max',
        battery: 'Six (6) 8-volt, single-point watering',
        powertrain: '3.3 HP',
        image: 'image/Products/builds/golfer-2-golfer.jpg',
        gallery: ['image/Products/builds/golfer-2-golfer.jpg', 'image/Products/builds/golfer-2-scratch-right.jpg', 'image/Products/builds/golfer-2-pro.jpg'],
        // The header's thumbnails are the Golfer, Scratch and Pro builds: picking one shows its photo, name and description
        galleryLevels: ['golf', 'scratch', 'pro'],
        // The colors in each build's photo: picking a build starts the color preview in that look
        buildLooks: {
            golf: { body: 'White', seat: 'White', canopy: '2 Pass Canopy White' },
            scratch: { body: 'Cashmere', seat: 'Tsunami Silver Grey & Black', canopy: '2 Pass Canopy Beige' },
            pro: { body: 'Platinum Grey', seat: 'Classic Premium Seat Camello', canopy: '2 Pass Canopy Black' }
        },
        // One photo per build level, shown on the build cards (from the sales team's Drive folder of build photos)
        buildPhotos: { golf: 'image/Products/builds/golfer-2-golfer.jpg', scratch: 'image/Products/builds/golfer-2-scratch-right.jpg', pro: 'image/Products/builds/golfer-2-pro.jpg' },
        features: ['Two Forward-Facing Seats', 'Golf Bag Provision with Rear Bag Cover', 'Shatter-Resistant Foldable Windshield', 'Corrosion-Resistant Aluminum Frame'],
        // Club Car spec sheet, shown in full under Specifications (SPEC_SHEETS)
        specSheet: 'tempo-base'
    },
    {
        id: 'golfer-tempo-2-2',
        slug: 'golfer-tempo-2-2',
        name: 'Golfer 2+2',
        category: 'The Golfer',
        version: 'golfer',
        layout: '2+2',
        accessoryTags: ['tempo', 'tempo-2+2', 'golf'],
        colorFamily: 'tempo',
        canopyKey: 'tempo-2+2',
        tagline: 'Golf and family practicality.',
        description: 'Two forward-facing seats plus two rear-facing seats, for village-based golfers who also drive the family around.',
        priceLabel: 'Inquire for Price',
        seating: '4 Seats (2 Forward + 2 Rear)',
        speed: '24.1 km/h max',
        battery: 'Six (6) 8-volt, single-point watering',
        powertrain: '3.3 HP',
        image: 'image/Products/builds/golfer-2-2-golfer.jpg',
        gallery: ['image/Products/builds/golfer-2-2-golfer.jpg', 'image/Products/builds/golfer-2-2-scratch.jpg', 'image/Products/builds/golfer-2-2-pro-right.jpg'],
        // The header's thumbnails are the Golfer, Scratch and Pro builds: picking one shows its photo, name and description
        galleryLevels: ['golf', 'scratch', 'pro'],
        // The colors in each build's photo: picking a build starts the color preview in that look
        buildLooks: {
            golf: { seat: 'Beige', canopy: '2+2 Canopy Black' },
            scratch: { body: 'Green', seat: 'Tsunami Silver Grey & Black', canopy: '2-Seater Canopy Beige' },
            pro: { body: 'Platinum Grey', seat: 'Classic Premium Seat Camello', canopy: '2+2 Canopy Black' }
        },
        // One photo per build level, shown on the build cards (from the sales team's Drive folder of build photos)
        buildPhotos: { golf: 'image/Products/builds/golfer-2-2-golfer.jpg', scratch: 'image/Products/builds/golfer-2-2-scratch.jpg', pro: 'image/Products/builds/golfer-2-2-pro-right.jpg' },
        colorPhotos: { 'White': 'image/Products/Tempo 2+2 - Golf.png', 'Sangria': 'image/Products/Tempo 2+2 - Golf - Red.png' },
        features: ['Two Forward + Two Rear-Facing Seats', 'Compatible Rear Golf Bag Attachment', 'High-Impact Foldable Windshield', 'Corrosion-Resistant Aluminum Spaceframe'],
        // Club Car spec sheet, shown in full under Specifications (SPEC_SHEETS)
        specSheet: 'tempo-2-2'
    },
    {
        id: 'golfer-tempo-4',
        slug: 'golfer-tempo-4',
        name: 'Golfer 4',
        category: 'The Golfer',
        version: 'golfer',
        layout: '4',
        accessoryTags: ['tempo', 'tempo-4', 'golf'],
        colorFamily: 'tempo',
        canopyKey: 'tempo-4',
        tagline: 'Golf with room for two more.',
        description: 'Four seats in two forward-facing rows, for golf with extra passenger comfort and an all-forward seating layout.',
        priceLabel: 'Inquire for Price',
        seating: '4 Seats (Two Forward Rows)',
        speed: '24.1 km/h max',
        battery: 'Six (6) 8-volt, single-point watering',
        powertrain: '3.3 HP',
        image: 'image/Products/builds/golfer-4-golfer.jpg',
        gallery: ['image/Products/builds/golfer-4-golfer.jpg', 'image/Products/builds/golfer-4-scratch.jpg', 'image/Products/builds/golfer-4-pro.jpg'],
        // The header's thumbnails are the Golfer, Scratch and Pro builds: picking one shows its photo, name and description
        galleryLevels: ['golf', 'scratch', 'pro'],
        // The colors in each build's photo (the Golfer photo's black and the Pro photo's orange aren't offered at those
        // levels, so those builds start on their first body color)
        buildLooks: {
            golf: { seat: 'White', canopy: '88" Canopy Black' },
            scratch: { body: 'Sangria', seat: 'Tsunami Silver Red & Black', canopy: '88" Canopy Black' },
            pro: { seat: 'Classic Premium Seat Camello', canopy: '88" Canopy Black' }
        },
        // One photo per build level, shown on the build cards
        buildPhotos: { golf: 'image/Products/builds/golfer-4-golfer.jpg', scratch: 'image/Products/builds/golfer-4-scratch.jpg', pro: 'image/Products/builds/golfer-4-pro.jpg' },
        features: ['Four Seats in Two Forward-Facing Rows', 'Golf Bag Provision with Rear Bag Cover', 'Extended Roof Canopy', 'Corrosion-Resistant Aluminum Frame'],
        // Club Car spec sheet, shown in full under Specifications (SPEC_SHEETS)
        specSheet: 'club-car-4'
    },

    // ==========================================
    // 2. LIFESTYLE & PRIVATE USE — Tempo 2 / 2+2 / 4 / 4+2, Essential → Signature → Elite builds ("Versions" document)
    // ==========================================
    {
        id: 'lifestyle-tempo-2',
        slug: 'lifestyle-tempo-2',
        name: 'Essential 2',
        category: 'Lifestyle & Private Use',
        version: 'lifestyle',
        layout: '2',
        accessoryTags: ['tempo', 'tempo-2'],
        colorFamily: 'tempo',
        canopyKey: 'tempo-2',
        tagline: 'Compact personal transport.',
        description: 'Two seats for getting around homes, villages, estates and farms, with practical, comfort and premium builds to choose from.',
        priceLabel: 'Inquire for Price',
        seating: '2 Seats (Forward Facing)',
        speed: '24.1 km/h max',
        battery: 'Six (6) 8-volt, single-point watering',
        powertrain: '3.3 HP',
        image: 'image/Products/builds/lifestyle-2-essential.jpg',
        gallery: ['image/Products/builds/lifestyle-2-essential.jpg', 'image/Products/builds/lifestyle-2-signature.jpg', 'image/Products/builds/lifestyle-2-elite.jpg'],
        // The header's thumbnails are the Essential, Signature and Elite builds: picking one shows its photo, name and description
        galleryLevels: ['essential', 'signature', 'elite'],
        // The colors in each build's photo (paints the build doesn't offer are left out, so it starts on its first color)
        buildLooks: {
            essential: { body: 'White', seat: 'Beige', canopy: '2 Pass Canopy Beige' },
            signature: { body: 'Cashmere', seat: 'Beige', canopy: '2 Pass Canopy Beige' },
            elite: { seat: 'Classic Premium Seat Camello', canopy: '2 Pass Canopy Beige' }
        },
        // One photo per build level, shown on the build cards
        buildPhotos: { essential: 'image/Products/builds/lifestyle-2-essential.jpg', signature: 'image/Products/builds/lifestyle-2-signature.jpg', elite: 'image/Products/builds/lifestyle-2-elite.jpg' },
        features: ['Two Forward-Facing Seats', 'Windshield and Mirror Package', 'Defined Lighting Kit', 'Weatherproof Molded Vinyl Seats'],
        // Club Car spec sheet, shown in full under Specifications (SPEC_SHEETS)
        specSheet: 'tempo-base'
    },
    {
        id: 'lifestyle-tempo-2-2',
        slug: 'lifestyle-tempo-2-2',
        name: 'Essential 2+2',
        category: 'Lifestyle & Private Use',
        version: 'lifestyle',
        layout: '2+2',
        accessoryTags: ['tempo', 'tempo-2+2'],
        colorFamily: 'tempo',
        canopyKey: 'tempo-2+2',
        tagline: 'Family transport, made practical.',
        description: 'Two forward-facing seats plus two rear-facing seats, with an optional rear flip seat that turns passenger space into cargo space.',
        priceLabel: 'Inquire for Price',
        seating: '4 Seats (2 Forward + 2 Rear)',
        speed: '24.1 km/h max',
        battery: 'Six (6) 8-volt, single-point watering',
        powertrain: '3.3 HP',
        image: 'image/Products/Tempo 2+2 - Family.png',
        gallery: ['image/Products/Tempo 2+2 - Family.png', 'image/Products/Tempo 2+2 - Family - Sangria Red.png', 'image/Products/Tempo 2+2 - Explorer.png', 'image/Products/Tempo 2+2 - Lifted.png'],
        colorPhotos: { 'Green': 'image/Products/Tempo 2+2 - Family.png', 'Sangria': 'image/Products/Tempo 2+2 - Family - Sangria Red.png' },
        features: ['Two Forward + Two Rear-Facing Seats', 'Optional Rear Flip Seat for Cargo', 'Compatible Seat Belts and Grab Handles', 'Defined Lighting and Mirror Package'],
        // Club Car spec sheet, shown in full under Specifications (SPEC_SHEETS)
        specSheet: 'tempo-2-2'
    },
    {
        id: 'lifestyle-tempo-4',
        slug: 'lifestyle-tempo-4',
        name: 'Essential 4',
        category: 'Lifestyle & Private Use',
        version: 'lifestyle',
        layout: '4',
        accessoryTags: ['tempo', 'tempo-4'],
        colorFamily: 'tempo',
        canopyKey: 'tempo-4',
        tagline: 'Four passengers, all facing forward.',
        description: 'Four seats in two forward-facing rows, for families and guests moving around a village, estate or farm.',
        priceLabel: 'Inquire for Price',
        seating: '4 Seats (Two Forward Rows)',
        speed: '24.1 km/h max',
        battery: 'Six (6) 8-volt, single-point watering',
        powertrain: '3.3 HP',
        image: 'image/Products/builds/lifestyle-4-essential.jpg',
        gallery: ['image/Products/builds/lifestyle-4-essential.jpg', 'image/Products/builds/lifestyle-4-signature.jpg', 'image/Products/builds/lifestyle-4-elite.jpg'],
        // The header's thumbnails are the Essential, Signature and Elite builds: picking one shows its photo, name and description
        galleryLevels: ['essential', 'signature', 'elite'],
        // The colors in each build's photo (paints the build doesn't offer are left out, so it starts on its first color)
        buildLooks: {
            essential: { body: 'White', seat: 'Beige', canopy: '88" Canopy Black' },
            signature: { body: 'Cashmere', seat: 'Beige', canopy: '88" Canopy Black' },
            elite: { seat: 'Classic Premium Seat Black and Gray', canopy: '88" Canopy Black' }
        },
        // One photo per build level, shown on the build cards
        buildPhotos: { essential: 'image/Products/builds/lifestyle-4-essential.jpg', signature: 'image/Products/builds/lifestyle-4-signature.jpg', elite: 'image/Products/builds/lifestyle-4-elite.jpg' },
        features: ['Four Seats in Two Forward-Facing Rows', 'Compatible Seat Belts and Grab Handles', 'Defined Lighting and Mirror Package', 'Extended Roof Canopy'],
        // Club Car spec sheet, shown in full under Specifications (SPEC_SHEETS)
        specSheet: 'club-car-4'
    },
    {
        id: 'lifestyle-tempo-4-2',
        slug: 'lifestyle-tempo-4-2',
        name: 'Essential 4+2',
        category: 'Lifestyle & Private Use',
        version: 'lifestyle',
        layout: '4+2',
        accessoryTags: ['tempo', 'tempo-4+2'],
        colorFamily: 'tempo',
        canopyKey: 'tempo-4+2',
        tagline: 'Room for the whole group.',
        description: 'Four forward-facing seats plus a rear row, with an optional rear flip-seat arrangement for extra passengers or cargo.',
        priceLabel: 'Inquire for Price',
        seating: '6 Seats (4 Forward + 2 Rear)',
        speed: '24.1 km/h max',
        battery: 'Six (6) 8-volt, single-point watering',
        powertrain: '3.3 HP',
        image: 'image/Products/4 plus2 Lifted.png',
        gallery: ['image/Products/4 plus2 Lifted.png'],
        features: ['Four Forward + Two Rear-Facing Seats', 'Optional Rear Flip-Seat Arrangement', 'Compatible Seat Belts and Grab Handles', 'Lifted Package Available'],
        // Club Car spec sheet, shown in full under Specifications (SPEC_SHEETS)
        specSheet: 'club-car-4-2'
    },

    // ==========================================
    // 3. RESORT & HOSPITALITY — Guest Transportation, Utility & Operations, Fit-to-Task (blueprint 05–06)
    // ==========================================
    {
        id: 'villager-6',
        slug: 'villager-6',
        name: 'Villager 6',
        category: 'Resort & Hospitality',
        subgroup: 'Guest Transportation',
        buildSet: 'villager',
        accessoryTags: ['villager', 'villager-6'],
        colorFamily: 'villager',
        canopyKey: 'villager-6',
        tagline: 'Guest transportation.',
        description: 'Six seats for resort transfers and property shuttles, chosen around passenger demand, comfort and presentation.',
        priceLabel: 'Inquire for Price',
        seating: '6 Seats (4 Forward + 2 Rear)',
        range: '90 km per charge',
        speed: '28 km/h max',
        battery: '72V 160Ah High-Capacity Lithium',
        chargingTime: '4.0 Hours',
        powertrain: '6.3 kW Heavy Duty AC Motor',
        image: 'image/Products/Villager 6.png',
        gallery: ['image/Products/Villager 6.png'],
        features: ['Extended Roof Canopy with Rain Gutter Trim', 'Ultra-Soft Memory Foam Marine Cushioning', 'Rear Fold-Down Footrest Deck', 'Heavy Duty Commercial Axle Suspension'],
        specs: { 'Motor Type': '6.3 kW AC Motor', 'Controller': 'Curtis 400A Controller', 'Chassis': 'Galvanized Steel Frame', 'Brakes': 'Hydraulic Disc Brakes + Regenerative' }
    },
    {
        id: 'villager-8',
        slug: 'villager-8',
        name: 'Villager 8',
        category: 'Resort & Hospitality',
        subgroup: 'Guest Transportation',
        buildSet: 'villager',
        accessoryTags: ['villager', 'villager-8'],
        colorFamily: 'villager',
        canopyKey: 'villager-8',
        tagline: 'Higher-capacity guest transportation.',
        description: 'Eight seats for group movement and frequent shuttle runs, in quiet, eco-friendly comfort.',
        priceLabel: 'Inquire for Price',
        seating: '8 Seats (6 Forward + 2 Rear)',
        range: '100 km per charge',
        speed: '28 km/h max',
        battery: '72V 200Ah High-Output Lithium',
        chargingTime: '4.5 Hours',
        powertrain: '7.5 kW Silent AC Motor',
        // (a photo of the real cart first, the render after it: the website audit, 2026-11-30)
        image: 'image/Products/Villager 8 photo.jpg',
        gallery: ['image/Products/Villager 8 photo.jpg', 'image/Products/Villager 8.png'],
        features: ['Full Panoramic Length Overhead Canopy Roof', 'Heavy Load-Bearing Suspension Dampers', 'Individual Row USB Fast Charging Outlets', 'Rear Cargo Convertible Seat Deck'],
        specs: { 'Motor Type': '7.5 kW AC Motor', 'Controller': 'Curtis 450A Controller', 'Chassis': 'Reinforced Steel Frame', 'Brakes': '4-Wheel Hydraulic Disc Brakes' }
    },
    {
        id: 'transporter-400',
        slug: 'transporter-400',
        name: 'Transporter 4',
        category: 'Resort & Hospitality',
        subgroup: 'Guest Transportation',
        accessoryTags: ['utility', 'transporter-4'],
        colorFamily: 'carryall',
        canopyKey: 'transporter-4',
        tagline: 'Guests plus luggage.',
        description: 'Forward-facing passenger seating with rear cargo space for luggage transfers and property logistics.',
        priceLabel: 'Inquire for Price',
        seating: '4 Seats + Cargo Box',
        speed: '27.3 km/h max',
        battery: 'Eight (8) 6-volt Flooded Lead Acid',
        powertrain: '3.7 HP',
        // (with its canopy top fitted, first: the website audit, 2026-11-30)
        image: 'image/Products/Transporter 4 canopy.jpg',
        gallery: ['image/Products/Transporter 4 canopy.jpg', 'image/Products/Transporter 4.png'],
        features: ['Forward-Facing Passenger Seating', 'Rear Cargo Space for Luggage', 'Heavy Duty Tow Hitch Receiver Included', 'Waterproof Heavy Rubberized Cabin Floor'],
        // Club Car spec sheet, shown in full under Specifications (SPEC_SHEETS)
        specSheet: 'transporter-4'
    },
    {
        id: 'minibus-14',
        slug: 'minibus-14',
        name: 'Minibus 14',
        category: 'Resort & Hospitality',
        subgroup: 'Guest Transportation',
        accessoryTags: ['minibus'],
        canopyKey: 'minibus-14',
        tagline: 'Larger-group transport.',
        description: 'A 14-seater for moving larger groups, chosen around your route, gradients, passenger volume and charging plan.',
        priceLabel: 'Inquire for Price',
        seating: '14 Seats',
        range: '110 km per charge',
        speed: '30 km/h max',
        battery: '72V 200Ah Commercial Lithium Pack',
        chargingTime: '4.5 Hours',
        powertrain: '7.5 kW Heavy Duty Motor',
        image: 'image/Products/gc-minibus.jpg',
        gallery: ['image/Products/gc-minibus.jpg'],
        features: ['14 Forward-Facing Captain Seats with Lap Belts', 'Passenger Roof Ventilation System', 'Motorized Retractable Boarding Step', 'Built-in PA Public Address Speaker System'],
        specs: { 'Motor Type': '7.5 kW AC Heavy Torque Motor', 'Controller': 'Curtis 450A Industrial Controller', 'Chassis': 'Reinforced Box Tubular Steel Frame', 'Brakes': 'Dual Circuit Vacuum Servo Brakes' }
    },
    {
        id: 'carryall-300',
        slug: 'carryall-300',
        name: 'Carryall 300',
        category: 'Resort & Hospitality',
        subgroup: 'Utility & Operations',
        accessoryTags: ['utility', 'carryall'],
        colorFamily: 'carryall',
        canopyKey: 'carryall-300',
        tagline: 'Compact utility work.',
        description: 'For compact utility work and light maintenance tasks, with a tight turning radius for narrow paths and service areas.',
        priceLabel: 'Inquire for Price',
        seating: '2 Seats + Cargo Box',
        range: '70 km per charge',
        speed: '25 km/h max',
        battery: '72V Standard Utility Lithium',
        chargingTime: '4.5 Hours',
        powertrain: '5.0 kW AC Motor',
        image: 'image/Products/CA300.png',
        gallery: ['image/Products/CA300.png'],
        features: ['800 lbs Total Carrying Capacity', 'Compact Turning Radius for Narrow Aisles', 'Scuff-Resistant Utility Molded Body Panels'],
        specs: { 'Motor Type': '5.0 kW AC Motor', 'Controller': 'Curtis 350A Controller', 'Chassis': 'Aluminum Box Frame Chassis', 'Brakes': 'Dual Rear Mechanical Brakes' }
    },
    {
        id: 'carryall-500',
        slug: 'carryall-500',
        name: 'Carryall 500',
        category: 'Resort & Hospitality',
        subgroup: 'Utility & Operations',
        accessoryTags: ['utility', 'carryall'],
        colorFamily: 'carryall',
        canopyKey: 'carryall-500',
        tagline: 'Daily property operations.',
        description: 'The base for daily property operations and customized service bodies, from amenities and linen to engineering carts.',
        priceLabel: 'Inquire for Price',
        seating: '2 Seats + Cargo Box',
        range: '75 km per charge',
        speed: '30 km/h max',
        battery: '72V Heavy-Duty Lithium',
        chargingTime: '4.0 Hours',
        powertrain: '6.3 kW Heavy Torque Motor',
        image: 'image/Products/CA500.png',
        gallery: ['image/Products/CA500.png'],
        features: ['Heavy Duty Aluminum Cargo Box', '1,200 lbs Total Payload Carrying Capacity', 'Base for Fit-to-Task Service Bodies', 'All-Terrain Heavy Ply Tires'],
        specs: { 'Motor Type': '6.3 kW Heavy Duty AC Motor', 'Controller': 'Curtis 400A Industrial Controller', 'Chassis': 'Rust-Proof Armor-Plex Aluminum Frame', 'Brakes': '4-Wheel Mechanical Disc Brakes' }
    },
    {
        id: 'cafe-express',
        slug: 'cafe-express',
        name: 'Café Express',
        category: 'Resort & Hospitality',
        subgroup: 'Fit-to-Task',
        tagline: 'Food and beverage service, on the move.',
        description: 'A fully equipped mobile refreshment and catering cart for resorts, golf courses and outdoor venues.',
        priceLabel: 'Inquire for Price',
        seating: '2 Seats + Beverage Counter',
        range: '75 km per charge',
        speed: '25 km/h max',
        battery: '72V Commercial Grade Lithium',
        chargingTime: '4.0 Hours',
        powertrain: '5.0 kW AC Motor',
        image: 'image/Products/Cafe Express.png',
        gallery: ['image/Products/Cafe Express.png'],
        features: ['Insulated Stainless Steel Beverage Compartment', 'Display Shelving with Overhead Illumination', 'Slide-Out Trash and Recycling Receptacles', 'Retractable Awning Canopy Shade Bar'],
        specs: { 'Motor Type': '5.0 kW AC Direct Drive Motor', 'Controller': 'Curtis 350A Commercial Controller', 'Chassis': 'Galvanized Steel Frame', 'Brakes': 'Front Disc & Rear Drum Brakes' }
    },

    // ==========================================
    // 5. ALL ACCESSORIES
    // ==========================================
    {
        id: 'acc-5-panel-mirror',
        slug: 'acc-5-panel-mirror',
        name: '5-Panel Wide Panoramic Rear Mirror',
        category: 'Accessories',
        tagline: 'Full 180-Degree Blindspot Reduction',
        description: 'Ultra-wide 5-panel rear view mirror system maximizing driver visibility and safety.',
        priceLabel: 'Inquire for Price',
        seating: 'Universal Canopy Mount',
        range: 'N/A',
        speed: 'N/A',
        battery: 'N/A',
        chargingTime: 'N/A',
        powertrain: 'Anti-Glare Glass',
        image: 'image/Accessories/5 Panel Rear Mirror.jpg',
        gallery: ['image/Accessories/5 Panel Rear Mirror.jpg', 'image/Accessories/5 Panel Rear Mirror png.png'],
        features: ['5 Individual Anti-Glare Glass Panels', 'Shatter-Proof High Impact Casing', 'Vibration-Free Metal Bracket Kit'],
        specs: { 'Mounting': 'Canopy Frame Mount', 'Field of View': '180 Degrees Panoramic' }
    },
    {
        id: 'acc-bag-cover',
        slug: 'acc-bag-cover',
        name: 'Golf Bag Weather Cover',
        category: 'Accessories',
        tagline: 'Waterproof All-Weather Bag Protection',
        description: 'Heavy-duty water-repellent canvas bag cover designed to protect golf clubs from rain and dirt.',
        priceLabel: 'Inquire for Price',
        seating: 'Rear Bag Holder Fit',
        range: 'N/A',
        speed: 'N/A',
        battery: 'N/A',
        chargingTime: 'N/A',
        powertrain: 'Quick-Zip Closure',
        image: 'image/Accessories/Bag Cover.jpg',
        gallery: ['image/Accessories/Bag Cover.jpg', 'image/Accessories/Golf Cover.jpg'],
        features: ['Waterproof Fabric Construction', 'Easy Quick-Zip Access to Clubs', 'Elasticated Hem for Snug Secure Fit'],
        specs: { 'Material': 'Heavy-Duty Waterproof Nylon', 'Compatibility': 'Universal Bag Racks' }
    },
    {
        id: 'acc-ball-cleaner',
        slug: 'acc-ball-cleaner',
        name: 'Club & Ball Cleaner Washer Unit',
        category: 'Accessories',
        tagline: 'Dual Chamber Cleaning System',
        description: 'Heavy-duty mountable club head and golf ball washer with internal cleaning bristles.',
        priceLabel: 'Inquire for Price',
        seating: 'Fender/Strut Mount',
        range: 'N/A',
        speed: 'N/A',
        battery: 'N/A',
        chargingTime: 'N/A',
        powertrain: 'Drain Plug Base',
        image: 'image/Accessories/Ball Cleaner.jpg',
        gallery: ['image/Accessories/Ball Cleaner.jpg', 'image/Accessories/ball cleaner png.png'],
        features: ['Separate Golf Ball and Club Washer Chambers', 'High-Density Nylon Internal Bristles', 'Easy Drain Plug for Fast Reservoir Rinsing'],
        specs: { 'Capacity': 'Twin Chamber', 'Mounting': 'Universal Fender Bracket' }
    },
    {
        id: 'acc-brush-guard',
        slug: 'acc-brush-guard',
        name: 'Front Steel Brush Guard',
        category: 'Accessories',
        tagline: 'Heavy Duty Front Body Protection',
        description: 'Powder-coated steel front brush guard designed to shield the cowl and body panels from trail debris.',
        priceLabel: 'Inquire for Price',
        seating: 'Front Bumper Mount',
        range: 'N/A',
        speed: 'N/A',
        battery: 'N/A',
        chargingTime: 'N/A',
        powertrain: 'Reinforced Steel',
        image: 'image/Accessories/Brush guard.jpg',
        gallery: ['image/Accessories/Brush guard.jpg'],
        features: ['Tubular Steel Construction', 'Black Powder-Coated Rust Resistant Finish', 'Direct Bolt-On No-Drill Installation'],
        specs: { 'Material': 'Heavy-Gauge Steel', 'Compatibility': 'Tempo & Club Car Chassis' }
    },
    {
        id: 'acc-cooler',
        slug: 'acc-cooler',
        name: 'Side Mount Thermal Cooler',
        category: 'Accessories',
        tagline: 'Insulated Beverage Companion',
        description: 'Thermal insulated beverage cooler unit designed to keep drinks cold throughout 18 holes.',
        priceLabel: 'Inquire for Price',
        seating: 'Side Strut Mount',
        range: 'N/A',
        speed: 'N/A',
        battery: 'N/A',
        chargingTime: 'N/A',
        powertrain: 'Thermal Insulation',
        image: 'image/Accessories/Cooler.jpg',
        gallery: ['image/Accessories/Cooler.jpg', 'image/Accessories/cooler png.png'],
        features: ['Holds up to 12 Standard Cans plus Ice', 'Double-Wall Thermal Insulation', 'Quick-Release Lock Bracket Assembly'],
        specs: { 'Capacity': '12 Quarts', 'Material': 'UV-Stabilized Polyethylene' }
    },
    {
        id: 'acc-dashboard',
        slug: 'acc-dashboard',
        name: 'Custom Carbon Dashboard Console',
        category: 'Accessories',
        tagline: 'Locking Glove Boxes & Beverage Holders',
        description: 'Custom replacement dashboard console with dual locking storage compartments and cup holders.',
        priceLabel: 'Inquire for Price',
        seating: 'Dash Insert',
        range: 'N/A',
        speed: 'N/A',
        battery: 'N/A',
        chargingTime: 'N/A',
        powertrain: 'Carbon Finish',
        image: 'image/Accessories/Dashboard.jpg',
        gallery: ['image/Accessories/Dashboard.jpg', 'image/Accessories/dashboard png.png'],
        features: ['Twin Key-Locking Glove Compartments', 'Carbon Fiber Accent Weave Trim', 'Quad Molded Beverage Holders'],
        specs: { 'Material': 'High-Impact ABS Plastic', 'Finish': 'Carbon Fiber Finish' }
    },
    {
        id: 'acc-deluxe-lights',
        slug: 'acc-deluxe-lights',
        name: 'Deluxe LED Headlight & Taillight Kit',
        category: 'Accessories',
        tagline: 'Street-Legal Turn Signals & Brake Lights',
        description: 'Complete LED lighting package including headlights, tail lights, turn signals, horn, and brake switch.',
        priceLabel: 'Inquire for Price',
        seating: 'Full Wiring Harness',
        range: '12V-48V Compatible',
        speed: 'N/A',
        battery: 'LED Energy Saver',
        chargingTime: 'N/A',
        powertrain: 'Plug and Play',
        image: 'image/Accessories/Deluxe Lights.jpg',
        gallery: ['image/Accessories/Deluxe Lights.jpg'],
        features: ['Energy-Efficient High Output LED Beams', 'Integrated Turn Signal & Emergency Hazard Controls', 'Automotive Horn Switch Included'],
        specs: { 'Voltage': '12V - 48V Voltage Reducer Compatible', 'Rating': 'IP67 Waterproof' }
    },
    {
        id: 'acc-divot-sand-bottle',
        slug: 'acc-divot-sand-bottle',
        name: 'Divot Repair Sand Bottle Assembly',
        category: 'Accessories',
        tagline: 'Fairway Care Sand Dispenser',
        description: 'Ergonomic sand bottle dispenser unit for quick fairway turf divot repair.',
        priceLabel: 'Inquire for Price',
        seating: 'Strut Mount',
        range: 'N/A',
        speed: 'N/A',
        battery: 'N/A',
        chargingTime: 'N/A',
        powertrain: 'Pour Spout',
        image: 'image/Accessories/Divot repair sand bottle.jpg',
        gallery: ['image/Accessories/Divot repair sand bottle.jpg', 'image/Accessories/Divot repair sand bottle png.png'],
        features: ['Ergonomic Handle for Smooth Pouring', 'Durable Weatherproof Bottle Body', 'Quick Snap-In Bracket Holder'],
        specs: { 'Capacity': '1.5 Liters', 'Mounting': 'Canopy Support Strut' }
    },
    {
        id: 'acc-golf-cover',
        slug: 'acc-golf-cover',
        name: 'Full Vehicle All-Weather Enclosure',
        category: 'Accessories',
        tagline: 'Roll-Down Clear Vinyl Rain Curtains',
        description: 'Full-vehicle clear rain enclosure protecting passengers and golf gear during wet weather.',
        priceLabel: 'Inquire for Price',
        seating: '2 or 4 Seater Fit',
        range: 'N/A',
        speed: 'N/A',
        battery: 'N/A',
        chargingTime: 'N/A',
        powertrain: 'Heavy Zipper System',
        image: 'image/Accessories/Golf Cover.jpg',
        gallery: ['image/Accessories/Golf Cover.jpg', 'image/Accessories/Magnetic Cover.jpg'],
        features: ['Heavy-Duty Clear Marine Grade Vinyl Windows', 'Roll-Up Side Doors with Snap Straps', 'Reinforced Zipper Door Closures'],
        specs: { 'Material': 'Commercial Grade Poly Canvas', 'Fit': 'Custom Canopy Fit' }
    },
    {
        id: 'acc-lux-seat-brown',
        slug: 'acc-lux-seat-brown',
        name: 'Lux Diamond Leather Seat (Brown)',
        category: 'Accessories',
        tagline: 'Executive Camello Warm Brown Leather',
        description: 'Hand-stitched luxury seat replacement featuring diamond quilt patterns and high-density foam.',
        priceLabel: 'Inquire for Price',
        seating: 'Front & Rear Bench',
        range: 'N/A',
        speed: 'N/A',
        battery: 'UV Protected',
        chargingTime: 'N/A',
        powertrain: 'Memory Foam',
        image: 'image/Accessories/Lux Seat - Brown.jpg',
        gallery: ['image/Accessories/Lux Seat - Brown.jpg', 'image/Accessories/Lux Seat - White.jpg'],
        features: ['Marine Grade Waterproof Synthetic Leather', 'Custom Diamond Stitching Accent', 'High Density Ergonomic Core Foam'],
        specs: { 'Color': 'Camello Warm Brown', 'Material': 'UV Treated Synthetic Leather' }
    },
    {
        id: 'acc-lux-seat-white',
        slug: 'acc-lux-seat-white',
        name: 'Lux Diamond Leather Seat (White)',
        category: 'Accessories',
        tagline: 'Pristine White Luxury Seating',
        description: 'Premium white diamond-stitched seat cushions providing cool comfort and modern luxury style.',
        priceLabel: 'Inquire for Price',
        seating: 'Front & Rear Bench',
        range: 'N/A',
        speed: 'N/A',
        battery: 'Stain Resistant',
        chargingTime: 'N/A',
        powertrain: 'Memory Foam',
        image: 'image/Accessories/Lux Seat - White.jpg',
        gallery: ['image/Accessories/Lux Seat - White.jpg', 'image/Accessories/Premium Seat - Camello white beige.jpg'],
        features: ['Stain-Resistant Heat Reduction Coating', 'Double Diamond Accent Stitching', 'Ergonomic Thigh Support Contour'],
        specs: { 'Color': 'Pristine Bright White', 'Material': 'Marine Synthetic Leather' }
    },
    {
        id: 'acc-magnetic-cover',
        slug: 'acc-magnetic-cover',
        name: 'Magnetic Fast-Attach Enclosure',
        category: 'Accessories',
        tagline: 'Quick Snap Magnetic Side Curtains',
        description: 'Innovative enclosure curtain system utilizing ultra-strong neodymium magnets for fast installation.',
        priceLabel: 'Inquire for Price',
        seating: 'Universal Fit',
        range: 'N/A',
        speed: 'N/A',
        battery: 'N/A',
        chargingTime: 'N/A',
        powertrain: 'Magnetic Seal',
        image: 'image/Accessories/Magnetic Cover.jpg',
        gallery: ['image/Accessories/Magnetic Cover.jpg', 'image/Accessories/magnetic cover png.png'],
        features: ['Ultra-Fast Magnetic Frame Seal', 'Clear Optical Clear Windows', 'Compact Storage Storage Bag Included'],
        specs: { 'Fastener': 'Neodymium Magnet Strip', 'Material': 'Marine Vinyl' }
    },
    {
        id: 'acc-premium-seat-black',
        slug: 'acc-premium-seat-black',
        name: 'Premium Diamond Seat (Black)',
        category: 'Accessories',
        tagline: 'Classic Stealth Black Cushioning',
        description: 'Sleek black diamond-stitched seats crafted for high durability and aggressive style.',
        priceLabel: 'Inquire for Price',
        seating: 'Front & Rear Bench',
        range: 'N/A',
        speed: 'N/A',
        battery: 'N/A',
        chargingTime: 'N/A',
        powertrain: 'Heavy Duty Foam',
        image: 'image/Accessories/Premium Seat - Black.jpg',
        gallery: ['image/Accessories/Premium Seat - Black.jpg', 'image/Accessories/Premium Seat - Grey.jpg'],
        features: ['All-Black Stealth Aesthetic', 'Water-Repellent Stitch Seams', 'Heavy-Duty Reinforced Base Plate'],
        specs: { 'Color': 'Obsidian Black', 'Material': 'Marine Grade Vinyl' }
    },
    {
        id: 'acc-premium-seat-grey',
        slug: 'acc-premium-seat-grey',
        name: 'Premium Diamond Seat (Grey)',
        category: 'Accessories',
        tagline: 'Modern Slate Grey Cushioning',
        description: 'Modern slate grey replacement seating cushions resistant to sun damage and moisture.',
        priceLabel: 'Inquire for Price',
        seating: 'Front & Rear Bench',
        range: 'N/A',
        speed: 'N/A',
        battery: 'N/A',
        chargingTime: 'N/A',
        powertrain: 'Heavy Duty Foam',
        image: 'image/Accessories/Premium Seat - Grey.jpg',
        gallery: ['image/Accessories/Premium Seat - Grey.jpg'],
        features: ['Cool-Touch Grey Surface Treatment', 'Reinforced Side Bolsters', 'Precision Stitched Seams'],
        specs: { 'Color': 'Slate Grey', 'Material': 'Marine Grade Vinyl' }
    },
    {
        id: 'acc-premium-speaker',
        slug: 'acc-premium-speaker',
        name: 'Premium Soundstream Bluetooth Bar',
        category: 'Accessories',
        tagline: '300W Peak Waterproof Audio Bar',
        description: 'High-output Bluetooth marine soundbar with integrated RGB LED accent lighting.',
        priceLabel: 'Inquire for Price',
        seating: 'Roof Bar Mount',
        range: 'Bluetooth 5.0',
        speed: 'N/A',
        battery: '12V Connection',
        chargingTime: 'N/A',
        powertrain: '300W Amplifier',
        image: 'image/Accessories/premium speaker.jpg',
        gallery: ['image/Accessories/premium speaker.jpg'],
        features: ['IP66 Waterproof Rating', 'Integrated 300W Amplifier', 'Wireless Bluetooth Audio Connection'],
        specs: { 'Power': '300W Peak', 'Rating': 'IP66 Waterproof' }
    },
    {
        id: 'acc-rear-armrest',
        slug: 'acc-rear-armrest',
        name: 'Rear Armrest Console with Cup Holders',
        category: 'Accessories',
        tagline: 'Rear Passenger Comfort Extension',
        description: 'Padded armrest console with integrated dual cup holders designed for rear flip seats.',
        priceLabel: 'Inquire for Price',
        seating: 'Rear Flip Seat Fit',
        range: 'N/A',
        speed: 'N/A',
        battery: 'N/A',
        chargingTime: 'N/A',
        powertrain: 'Bolt-On Mount',
        image: 'image/Accessories/Rear arm rest with cup holder.jpg',
        gallery: ['image/Accessories/Rear arm rest with cup holder.jpg', 'image/Accessories/Rear Flip Seat.jpg'],
        features: ['Dual Stainless Steel Cup Holder Inserts', 'Plush Padded Armrest Cushioning', 'Easy Clamp-On Installation'],
        specs: { 'Material': 'Padded Vinyl + Stainless Steel Inserts', 'Compatibility': 'Universal Rear Flip Seats' }
    },
    {
        id: 'acc-rear-flip-seat',
        slug: 'acc-rear-flip-seat',
        name: 'Convertible Rear Flip Seat Kit',
        category: 'Accessories',
        tagline: 'Transforms Seating into Flatbed Cargo Deck',
        description: 'Multi-functional rear seat kit that folds flat into a heavy-duty cargo utility platform.',
        priceLabel: 'Inquire for Price',
        seating: 'Adds 2 Rear Seats',
        range: 'N/A',
        speed: 'N/A',
        battery: 'N/A',
        chargingTime: 'N/A',
        powertrain: 'Heavy Duty Frame',
        image: 'image/Accessories/Rear Flip Seat.jpg',
        gallery: ['image/Accessories/Rear Flip Seat.jpg'],
        features: ['Heavy-Duty Composite Plastic Flatbed Surface', 'Integrated Safety Grab Bar', 'Powder-Coated Steel Frame Structure'],
        specs: { 'Capacity': '400 lbs Deck Load', 'Material': 'Powder Coated Steel + Composite Deck' }
    },
    {
        id: 'acc-seat-belt',
        slug: 'acc-seat-belt',
        name: 'Retractable Passenger Seat Belt Kit',
        category: 'Accessories',
        tagline: 'DOT Approved Safety Seatbelts',
        description: 'Universal retractable 3-point seatbelt safety kit for front or rear passengers.',
        priceLabel: 'Inquire for Price',
        seating: 'Universal Fit',
        range: 'N/A',
        speed: 'N/A',
        battery: 'N/A',
        chargingTime: 'N/A',
        powertrain: 'Auto Retract',
        image: 'image/Accessories/seat belt.jpg',
        gallery: ['image/Accessories/seat belt.jpg', 'image/Accessories/seatbelt png.png'],
        features: ['Auto-Retracting Belt Reel Mechanism', 'DOT Certified Safety Buckles', 'Universal Mounting Bracket Hardware'],
        specs: { 'Standard': 'DOT Certified', 'Fit': 'Universal Front / Rear' }
    },
    {
        id: 'acc-side-mirror',
        slug: 'acc-side-mirror',
        name: 'LED Turn Signal Side Mirrors',
        category: 'Accessories',
        tagline: 'Integrated Amber LED Signal Lights',
        description: 'Dual side-view mirrors with integrated forward-facing LED turn signal indicators.',
        priceLabel: 'Inquire for Price',
        seating: 'Front Strut Mount',
        range: 'N/A',
        speed: 'N/A',
        battery: '12V LED Light',
        chargingTime: 'N/A',
        powertrain: 'Adjustable Angle',
        image: 'image/Accessories/Side Mirror.jpg',
        gallery: ['image/Accessories/Side Mirror.jpg', 'image/Accessories/Side mirror png.png', 'image/Accessories/rear mirror.jpg'],
        features: ['Built-in Front Amber LED Turn Signals', 'Fully Adjustable Convex Mirror Glass', 'High-Impact Weatherproof Plastic Housing'],
        specs: { 'Voltage': '12V', 'Glass': 'Convex Anti-Glare' }
    },
    {
        id: 'acc-velcro-bag',
        slug: 'acc-velcro-bag',
        name: 'Velcro Quick-Attach Organizer Bag',
        category: 'Accessories',
        tagline: 'Convenient Dash & Frame Storage',
        description: 'Multi-pocket storage bag with industrial velcro straps for keeping personal items secure.',
        priceLabel: 'Inquire for Price',
        seating: 'Dash / Frame Fit',
        range: 'N/A',
        speed: 'N/A',
        battery: 'N/A',
        chargingTime: 'N/A',
        powertrain: 'Velcro Strap',
        image: 'image/Accessories/Velcro Bag png.png',
        gallery: ['image/Accessories/Velcro Bag png.png'],
        features: ['Heavy Duty Zipper Compartments', 'Industrial Strength Fastening Straps', 'Water-Resistant Cordura Fabric'],
        specs: { 'Material': 'Cordura Nylon', 'Mounting': 'Velcro Strap System' }
    }
];

// Category Headers Data Map (one per buying pillar). `photo` is a lifestyle banner shown full-bleed behind the text
// (`photoFocus` keeps the cart in frame); categories without one show the product cut-out. `label` overrides the tab name.
const CATEGORY_BANNERS = {
    'The Golfer': {
        title: 'The Golfer',
        headline: 'Built around the way you play.',
        subheadline: 'Golfer 2, Golfer 2+2 and Golfer 4, each in Golfer, Scratch and Pro builds.',
        image: 'image/Products/Premium.png',
        photo: 'image/Banners/golf.jpg',
        photoFocus: '60% 60%'
    },
    'Lifestyle & Private Use': {
        title: 'Lifestyle & Private Use',
        headline: 'Mobility for homes, villages, estates and farms.',
        subheadline: 'Practical, comfort and premium builds, with optional packages.',
        image: 'image/Products/Tempo 2+2 - Family - Sangria Red.png',
        photo: 'image/Banners/personal.jpg',
        photoFocus: '50% 45%'
    },
    'Resort & Hospitality': {
        title: 'Resort & Hospitality',
        headline: 'Guest transport and daily property operations.',
        subheadline: 'Guest transportation, utility and fit-to-task solutions, matched to passenger flow, luggage and operating conditions.',
        image: 'image/Products/Villager 8.png',
        photo: 'image/Banners/resort.jpg',
        photoFocus: '60% 65%'
    },
    'Accessories': {
        label: 'Parts & Accessories',
        title: 'Parts & Accessories',
        headline: 'Genuine upgrades for your cart.',
        subheadline: 'Golf equipment, wheels and tires, seats, lighting, storage, audio, batteries and other compatible accessories.',
        image: 'image/Accessories/Lux Seat - Brown.jpg'
    }
};

// Display name for a category (e.g. the 'Accessories' key shows as "Parts & Accessories")
function categoryLabel(cat) {
    return (CATEGORY_BANNERS[cat] && CATEGORY_BANNERS[cat].label) || cat;
}

// Build levels for the Villager. The Tempo builds come from the "Versions" document (TEMPO_LINES below).
// `confirmed: false` labels the names and contents "proposed" until sales finalizes them.
const BUILD_SETS = {
    villager: {
        title: 'Choose your package.',
        confirmed: false,
        builds: [
            { id: 'standard', name: 'Standard Guest Transport', tagline: 'Base transport configuration', includes: ['Lighting, mirrors and passenger equipment defined in your quotation'] },
            { id: 'comfort', name: 'Guest Comfort & Weather', tagline: 'Added comfort and protection', includes: ['Rain enclosure', 'Grab handles', 'Compatible seat belts'], note: 'Extra storage or lighting specified separately.' }
        ]
    }
};

// ==========================================
// TEMPO VERSIONS: what each Tempo build includes and which options it offers, from the "Versions"
// document (Google Doc "Versions", read 2026-10-15) and the sales team's answers:
//   - the Golf build has no headlights; the lift kit starts at Scratch / Signature and is optional;
//   - sand bottle, ball washer and cooler: none, 1 or 2 each; the GC floor mat comes with Pro / Elite only;
//   - Tempo 4+2 follows the same matrix (4-seater canopy and enclosure, +2 rear flip seat).
// Each row lists the choices per build level: [Golf / Essential, Scratch / Signature, Pro / Elite];
// an empty list means not offered. The builder before this (every colour, seat and package for every
// build) is saved in docs/configurator-previous.json.
// ==========================================
const TEMPO_LINES = {
    golfer: {
        title: 'Golfer, Scratch <em class="build-script">Golfer</em> or Pro <em class="build-script">Golfer</em>.',
        levels: [
            { id: 'golf', name: 'Golfer', fullName: 'Tempo Golf', tagline: 'Golf essentials', blurb: 'The golf essentials: a bag cover and a dependable lead-acid battery.' },
            // label: the name the site shows ("Scratch Golfer"); name stays the word quotes and bundles match on
            { id: 'scratch', name: 'Scratch', label: 'Scratch Golfer', fullName: 'Tempo Scratch Golf', tagline: 'Golf accessories and comfort', blurb: 'Golf accessories, LED lighting and more colors.',
                about: 'Adds LED lighting, golf accessories, a mirror package and more colors and seats.' },
            { id: 'pro', name: 'Pro', label: 'Pro Golfer', fullName: 'Tempo Pro', tagline: 'The premium personal cart', blurb: 'Premium lights, seats and finishes.',
                about: 'Adds premium lights and seats, 10" Club Car wheels, a speaker with Apple CarPlay and a premium steering wheel.' }
        ]
    },
    lifestyle: {
        title: 'Essential, Signature or Elite.',
        levels: [
            { id: 'essential', name: 'Essential', fullName: 'Essential', tagline: 'Everyday practicality' },
            { id: 'signature', name: 'Signature', fullName: 'Signature', tagline: 'Comfort and style', blurb: 'More colors, a floor mat and Bluetooth speakers.',
                about: 'Adds more colors and seats, a floor mat and GC Bluetooth speakers.' },
            { id: 'elite', name: 'Elite', fullName: 'Elite', tagline: 'The premium personal cart', blurb: 'Premium lights, seats and finishes.',
                about: 'Adds premium lights and seats, 10" Club Car wheels, a speaker with Apple CarPlay and a premium steering wheel.' }
        ]
    }
};

const TEMPO_STD_BODY = ['White', 'Black', 'Cashmere', 'Sangria', 'Sapphire', 'Green', 'Platinum Grey'];
const TEMPO_CUSTOM_BODY = ['3D Paint', 'Chameleon (7 colors) Black Red', 'Chameleon (7 colors) Violet Blue',
    'Chameleon (7 colors) Green Blue', 'Chameleon (3 colors) White'];
const TEMPO_SCRATCH_SEATS = ['White', 'Beige', 'Black', 'Grey', 'Tsunami Silver Red & Black',
    'Tsunami Silver Grey & Black', 'Tsunami Silver Blue & Black', 'GC Black Premium Seat'];
const WHEEL_STEEL = '8" steel rims with wheel cover';
const WHEEL_TRITON = '12" Triton Machined Black, 215/35-12 tires';
const WHEEL_HELA = '12" Hela Bright Chrome, 215/35-12 tires';
const WHEEL_ALLOY = '10" Club Car premium wheels';
// The 2+2 bundles' canopies: the 2+2 canopy in black, or a 2-seater canopy in three colors
const TEMPO_22_CANOPIES = ['2+2 Canopy Black', '2-Seater Canopy White', '2-Seater Canopy Beige', '2-Seater Canopy Black'];

// What every Tempo build offers comes from the Bundles sheet (the admin's Bundles: one cost line per part and
// option, for each product, seat layout and build), so everything the builder offers can be priced, and
// everything priced can be chosen. Names keep the bundle's key words, which is how the admin's "Prepare
// quotation" finds each line (account.js suggestBundleLines). Lifestyle 2 and 4 have no bundle yet; they follow
// Lifestyle 2+2 and 4+2. Change a build here only to follow a change in the bundles.
const TEMPO_MATRIX = {
    // By level: Golfer / Essential, Scratch / Signature, Pro / Elite
    body: [['White', 'Cashmere'], TEMPO_STD_BODY, TEMPO_STD_BODY],
    seat: [['White', 'Beige'], TEMPO_SCRATCH_SEATS, ['Classic Premium Seat Camello', 'Classic Premium Seat Black and Gray']],
    // Canopy by layout (4+2 uses the 4-seater row): the 2-seater in three colors; the 2+2 the 2+2 canopy in black
    // or a 2-seater canopy, and on Pro / Elite the 2+2 canopy in three colors; the 4 and 4+2 one canopy set
    canopy: {
        '2': [['2 Pass Canopy White', '2 Pass Canopy Beige', '2 Pass Canopy Black'], ['2 Pass Canopy White', '2 Pass Canopy Beige', '2 Pass Canopy Black'], ['2 Pass Canopy White', '2 Pass Canopy Beige', '2 Pass Canopy Black']],
        '2+2': [TEMPO_22_CANOPIES, TEMPO_22_CANOPIES, ['2+2 Canopy White', '2+2 Canopy Beige', '2+2 Canopy Black']],
        '4': [['88" Canopy Black'], ['88" Canopy Black'], ['88" Canopy Black']]
    },
    battery: ['Trojan FLA lead-acid', 'Trojan FLA lead-acid', 'Trojan FLA lead-acid'],
    batteryAgm: 'AGM battery',
    batteryLithium: 'Battlite lithium battery',
    wheels: [[WHEEL_STEEL], [WHEEL_STEEL, WHEEL_TRITON, WHEEL_HELA], [WHEEL_ALLOY, WHEEL_TRITON, WHEEL_HELA]],
    wheelsPlain: '8" steel rims', // Golfer 4: the bundle has the rims without the wheel cover
    wheels14: ['14" Nokken with chrome inserts, Kraken tires', '14" Aerion Gloss Black, Kraken tires', '14" Aerion PVD Black, Kraken tires',
        '14" Zeus Gloss Black, Kraken tires', '14" Athena Solid Gloss Black, Kraken tires'],
    // GC lights on Scratch / Signature and on the Lifestyle base builds; the Pro / Elite premium unit comes with
    // the Club Car light kit (no line of its own)
    lightGc: 'GC Tempo LED Headlights & Tail Lights',
    lightPremium: 'Club Car Tempo Deluxe Light Kit',
    mirrors: ['Side mirrors', 'Side mirrors and 5 panel rear mirror'],
    windshield: ['Clear windshield', 'Tinted windshield'],
    // Golfer 2 and 4 golf accessories, on every build: a sand bottle (or two), and on each side a cooler or a ball
    // and club cleaner, never a cleaner on both (golfSides: the visitor's two choices); the bag cover
    sandBottle: ['Sand bottle', 'Two sand bottles (2pcs)'],
    golfSide: ['Ball and club cleaner', 'Caddy Master cooler'],
    golfSides: ['Ball and club cleaner and a cooler', 'Two Caddy Master coolers'],
    bagCover: [['GC Bag Cover, Black'], ['GC Bag Cover, Black', 'GC Bag Cover, Beige', 'GC Bag Cover, White'], ['Magnetic Bag Cover, Black', 'Magnetic Bag Cover, Beige']],
    speaker: 'GC Bluetooth speaker',
    proAddOns: ['Club Car Premium Sound Bar', 'Club Car Overhead Entertainment with Apple CarPlay', 'Select Overhead Storage Console'],
    steering: ['Premium steering wheel', 'Premium steering wheel with scorecard'],
    charger: 'Wireless charging',
    speedCode: 'Speed code adjustment',
    floorMat: 'GC Premium floor mat',
    lift: 'GC Premium lift kit'
};

// ---- Lifestyle 2 and Lifestyle 4: the builder as it was before the builds followed the bundles (they have no
// bundle yet; the user asked to keep them as they were, 2026-11-06). Used only for those two models, see isLegacyTempo
// What a side of the cart can hold (2026-11-26): the included Caddy Master cooler, the Premium Caddie Cooler
// (SJK-1363, an upgrade), a ball washer, or nothing. Every [left, right] pair but two washers and two empty sides,
// two Caddy Master coolers first (the default)
const GOLF_SIDE_NAMES = { cooler: 'Caddy Master cooler', premium: 'Premium Caddie Cooler', washer: 'Ball washer' };
const GOLF_SIDE_PAIRS = (() => {
    const kinds = ['cooler', 'premium', 'washer', null];
    return kinds.flatMap(l => kinds.map(r => [l, r])).filter(([l, r]) => !(l === 'washer' && r === 'washer') && (l || r));
})();
const TEMPO_MIRRORS_LEGACY = ['Side Mirrors', 'Side Mirrors with Turn Signal', '5 Panel Mirror', 'Convex Inner Mirror (short)']; // the long convex mirror taken out (2026-11-27, the user's choice)
const TEMPO_ENCLOSURE_22 = ['2+2 Three-Sided Rain Enclosure (Beige)', '2+2 Three-Sided Rain Enclosure (White)', '2+2 Three-Sided Rain Enclosure (Black)'];
const TEMPO_THREE_SIDED_LEGACY = ['Three-sided rain enclosure, Beige', 'Three-sided rain enclosure, White', 'Three-sided rain enclosure, Black'];
const WHEEL_STEEL_LEGACY = '8" steel rims with cover';
const TEMPO_MATRIX_LEGACY = {
    body: [['White', 'Cashmere'], TEMPO_STD_BODY, [...TEMPO_STD_BODY, ...TEMPO_CUSTOM_BODY]],
    seat: [['White', 'Beige'], TEMPO_SCRATCH_SEATS, ['Classic Premium Seat Camello', 'Classic Premium Seat Black and Gray', 'Elite Bright White Seat']],
    // Canopy by layout; Tempo 4+2 uses the 4-seater row
    canopy: {
        '2': [['2 Pass Canopy White', '2 Pass Canopy Beige'], ['2 Pass Canopy White', '2 Pass Canopy Beige', '2 Pass Canopy Black'], ['2 Pass Canopy White', '2 Pass Canopy Beige', '2 Pass Canopy Black']],
        '2+2': [['80" GC Canopy'], ['80" GC Canopy', '4 Pass Onward Canopy Black', '4 Pass Onward Canopy White', '4 Pass Onward Canopy Beige'], ['4 Pass Onward Canopy Black', '4 Pass Onward Canopy White', '4 Pass Onward Canopy Beige']],
        '4': [['88" Canopy Black'], ['88" Canopy Black'], ['88" Canopy Black']]
    },
    // The document (2026-11-17): Trojan FLA on Golf / Essential and Scratch / Signature, Battlite lithium on Pro /
    // Elite; lithium is an upgrade on the first two
    battery: ['Trojan FLA lead-acid', 'Trojan FLA lead-acid', 'Battlite lithium'],
    batteryUpgrade: 'Battlite lithium battery upgrade',
    // The document has no included floor mat, mirrors or audio: the floor mat is an upgrade on every build, and
    // mirrors and audio are upgrades (below). The speed code is included on Pro / Elite, a paid option below
    floorMat: { golfer: [false, false, false], lifestyle: [false, false, false] },
    // Included mirrors, by name: Lifestyle Essential comes with side mirrors (2026-11-26, the user's choice)
    mirrorPackage: { golfer: [false, 'Side Mirrors', false], lifestyle: ['Side Mirrors', 'Side Mirrors', false] }, // Scratch and Signature too (2026-11-26)
    audio: { golfer: [null, null, null], lifestyle: [null, null, null] },
    speedCodeIncluded: [false, false, true],
    wheels: [[WHEEL_STEEL_LEGACY], [WHEEL_STEEL_LEGACY, WHEEL_TRITON, WHEEL_HELA], [WHEEL_ALLOY, WHEEL_TRITON, WHEEL_HELA]],
    wheelUpgrades: [
        [],
        ['14" Gridlock Machined Black, 225/30-14 tires', '14" Gridlock Gloss Black, 225/30-14 tires', '14" Talon, 225/30-14 tires', '12" Triton Machined Black, 23x10.5-12 tires'],
        ['14" Aerion Gloss Black, 225/30-14 tires', '14" Gridlock Machined Black, 225/30-14 tires', '14" Gridlock Gloss Black, 225/30-14 tires',
            '14" Talon, 225/30-14 tires', '14" Aerion Gloss Black, Kraken 23x10-14 tires', '14" Aerion Black Chrome, Kraken 23x10-14 tires',
            '14" Athena Solid Gloss Black, Kraken 23x10-14 tires', '14" Atlas Gunmetal, Kraken 23x10-14 tires',
            '14" Zeus Gloss Black and Machined, Kraken 23x10-14 tires', '14" Mercury, Kraken 23x10-14 tires',
            '12" Hela Bright Chrome, 23x10.5-12 tires', '12" Triton Machined Black, 23x10.5-12 tires']
    ],
    lighting: {
        // Golfer: no lights; Scratch: GC lights (a kit is included, the visitor picks which); Pro: Club Car premium lights,
        // or no headlight (Versions.docx, 2026-11-26)
        // Golf has none (Versions.docx); Scratch and Pro may drop theirs, but don't start without (2026-11-26)
        golfer: [[],
            ['GC Tempo LED Headlights & Tail Lights', 'GC Tempo LED Headlights', 'GC Apex Tempo LED Headlights & Tail Lights', 'No headlight'], ['Club Car Tempo Deluxe Light Kit', 'No headlight']],
        // Signature: the GC Apex or the GC Tempo LED headlights and tail lights (Versions.docx; GC Tempo LED Headlights and
        // No headlight taken out, 2026-11-26, the user's choice)
        lifestyle: [['GC Tempo LED Headlights & Tail Lights'], ['GC Tempo LED Headlights & Tail Lights', 'GC Apex Tempo LED Headlights & Tail Lights'], ['Club Car Tempo Deluxe Light Kit']] // GC Tempo first (2026-11-27)
    },
    // Golfer 2 and 4 golf accessories, all included: Golf the black GC bag cover only; Scratch a GC bag cover (black,
    // beige, white) or a CC magnetic one (black, beige); Pro a CC magnetic one. From Scratch, a sand bottle (max 2)
    // and a ball washer and Caddy Master cooler on either side, or two coolers; never two ball washers (2026-11-18, the
    // user's rule; golfSideItems says what goes on each side). Golfer 2+2 has a golf bag attachment instead.
    bagCover: [['GC Bag Cover, Black'],
        ['GC Bag Cover, Black', 'GC Bag Cover, Beige', 'GC Bag Cover, White', 'CC Magnetic Bag Cover, Black', 'CC Magnetic Bag Cover, Beige'],
        ['CC Magnetic Bag Cover, Black', 'CC Magnetic Bag Cover, Beige']],
    // Side attachment (2026-11-26, the user's rule): each side takes a cooler (the Caddy Master, included, or the
    // Premium Caddie Cooler SJK-1363), a ball washer, or nothing: a cooler on the left, the right or both, one ball
    // washer at most; sand bottles none, left, right or both. golfSideItems lists every pair [left, right] (the first
    // is the default); golfSides names them
    sandBottles: ['Sand bottle with mounting bracket', 'Two sand bottles with mounting brackets'],
    golfSideItems: GOLF_SIDE_PAIRS,
    golfSides: GOLF_SIDE_PAIRS.map(([l, r]) => [l && `${GOLF_SIDE_NAMES[l]} left`, r && `${GOLF_SIDE_NAMES[r]} right`].filter(Boolean).join(', ')),
    golfExtras: [true, true, true], // Golf too, as accessories (2026-11-27, the user's choice)
    lifestyleCooler: [false, true, true], // an add-on on the Lifestyle builds
    lift: [false, true, true],           // Lifted 3.5" GC lift kit: not on Golf / Essential (2026-11-27, the user's choice)
    // The fender is a lift add-on, no longer part of the kit (2026-12-04, the user's choice): the 3" kit, named without its size
    liftAddOns: ['GC Brush Guard', 'Nerf Bar', 'Tempo Fenders'],
    // +2 layouts: the included rear flip seat, by line and layout (Golfer Pro may take the Club Car premium seat
    // instead), and its colours
    flipSeat: {
        golfer: { '2+2': [['Rear Flip Seat'], ['Rear Flip Seat'], ['Rear Flip Seat', 'Club Car Premium Flip Seat']] },
        lifestyle: {
            '2+2': [['Rear Flip Seat'], ['Rear Flip Seat'], ['Rear Flip Seat', 'Club Car Premium Flip Seat']],
            '4+2': [['Club Car Flip Seat'], ['Club Car Flip Seat'], ['Club Car Premium Flip Seat']]
        }
    },
    genesisColors: [['White', 'Beige'], TEMPO_SCRATCH_SEATS, ['Premium Upholstered Seat Camello', 'Premium Upholstered Seat Black and Gray']],
    onwardColors: ['Classic Premium Seat Back Camello', 'Classic Premium Seat Back Black and Gray'],
    // +2 layouts: included on the Golfer line; an add-on on Lifestyle Elite
    bagAttachment: {
        golfer: [['Golf Bag Attachment Combo'], ['Golf Bag Attachment Combo', 'GC Premium Bag Attachment'], ['GC Premium Bag Attachment']],
        lifestyle: [[], [], ['GC Premium Bag Attachment']]
    },
    // Pro / Elite upgrades: audio, then charging add-ons
    // Pro / Elite only (Versions.docx, 2026-11-26: Scratch / Signature have none)
    // The sound bars are overhead attachments, and the USB ports are gone (2026-11-26)
    audioUpgrades: [[], [], ['Apple CarPlay']],
    electronicsAddOns: [[], [], ['Wireless Charging']],
    // Pro / Elite: one overhead attachment (2026-11-26)
    // Scratch has one too (2026-11-26, the user's choice): the GC sound bar, the storage console or the 5 panel mirror
    overhead: {
        golfer: [[], ['GC Sound Bar 27" RGB', 'Overhead Storage Console', '5 Panel Mirror'], ['Overhead Storage Console', '5 Panel Mirror', 'GC Sound Bar 27" RGB', 'Club Car Premium Sound Bar']],
        lifestyle: [[], ['GC Sound Bar 27" RGB', 'Overhead Storage Console', '5 Panel Mirror'], ['Overhead Storage Console', '5 Panel Mirror', 'GC Sound Bar 27" RGB', 'Club Car Premium Sound Bar']]
    },
    // Included on Pro / Elite, quoted as two items: the wheel and the scorecard holder (2026-11-26)
    steering: [[], [], ['Premium Steering Wheel', 'Scorecard holder']],
    // Mirrors, as upgrades on Scratch / Signature and Pro / Elite
    mirrors: { golfer: [[], TEMPO_MIRRORS_LEGACY, TEMPO_MIRRORS_LEGACY], lifestyle: [[], TEMPO_MIRRORS_LEGACY, TEMPO_MIRRORS_LEGACY] },
    storage: [[], ['Overhead Storage Console', 'Under Seat Storage Tray'], ['Under Seat Storage Tray']],
    enclosureTwoSeat: [[], TEMPO_THREE_SIDED_LEGACY, ['Two-sided rain enclosure, Black (Club Car)', ...TEMPO_THREE_SIDED_LEGACY]],
    enclosureFourSeat: [[], ['Custom enclosure'], ['Custom enclosure']],
    cooling: [[], ['Zero Breeze Mark 3'], ['Zero Breeze Mark 3']] // only with an enclosure
};

// A lighting choice in a build's list: its one kit (or no headlight), or how many kits there are to choose from
const lightKitsText = options => {
    const kits = options.filter(o => !/^no headlight/i.test(o));
    if (/^no headlight/i.test(options[0])) return `No headlights (${kits.length} LED kits to add)`;
    const none = kits.length < options.length ? ', or no headlight' : '';
    return kits.length === 1 ? shownName(kits[0]) + none : `GC LED lights (${kits.length} kits to choose from${none})`;
};

function tempoLevelIncludesLegacy(line, i, layout = '2') {
    const m = TEMPO_MATRIX_LEGACY;
    const groups = getTempoOptionGroupsLegacy({ version: line, layout }, i);
    const find = id => groups.find(g => g.id === id && (g.type === 'fixed' || g.included));
    const text = id => { const g = find(id); return g ? (g.type === 'fixed' ? g.value : g.options.join(' or ')) : null; };
    const lights = find('lighting');
    const wheels = m.wheels[i];
    const golf = find('bagAttachment') ? 'Golf bag attachment'
        : find('ballWasher') ? 'Bag cover, sand bottle (max 2), ball washers and Caddy Master coolers'
        : find('bagCover') ? 'GC bag cover, black' : null;
    return [
        shownName(`${m.battery[i]} battery`),
        wheels.length > 1 ? `${wheels[0]}, or ${wheels.length - 1} other wheel choices` : wheels[0],
        !lights ? 'No headlights' : lights.type === 'fixed' ? lights.value : lightKitsText(lights.options),
        `${tempoBodyNames({ version: line, layout }, i).length} body colors, ${m.seat[i].length} seat colors`,
        golf,
        text('flipSeat'),
        text('mirrors'),
        text('floorMat'),
        text('electronics'),
        find('steering') && 'Premium steering wheel'
    ].filter(Boolean);
}

// The line under each build card: its upgrades (the card's checkbox switches them on), or its options
// (none since 2026-11-26, the user's choice: the upgrades are chosen in Equipment and upgrades)
function tempoLevelNoteLegacy(line, i) {
    return '';
}


function getTempoOptionGroupsLegacy(product, i) {
    const m = TEMPO_MATRIX_LEGACY;
    const line = product.version;
    const layout = tempoLayoutRow(product);
    const plusTwo = /\+2$/.test(product.layout);
    // Golfer 2+2 swaps the golf accessories for a bag attachment and the flip seat
    const golfPlusTwo = line === 'golfer' && plusTwo;
    const groups = [];
    const add = g => groups.push(g);
    const include = (id, title, value) => add({ id, section: 'Included', title, type: 'fixed', value });

    // Included. Ids match the quote accessories they make redundant (see getBuildDetails)
    include('battery', 'Battery', m.battery[i]);
    if (m.mirrorPackage[line][i]) include('sideMirrors', 'Side mirrors', typeof m.mirrorPackage[line][i] === 'string' ? m.mirrorPackage[line][i] : 'Mirror package');
    if (m.floorMat[line][i]) include('floorMat', 'Floor mat', 'GC floor mat');
    if (m.audio[line][i]) include('electronics', 'Audio', m.audio[line][i]);
    if (m.speedCodeIncluded[i]) include('speedCode', 'Speed code', 'Included, no fee');
    // Every build comes with the Clear Hinged Windshield (the Bundles' SJK-1506), in the Included list (2026-11-27, the
    // user's choice); a windshield upgrade takes its place
    include('hingedWindshield', 'Windshield', 'Clear Hinged Windshield');
    // Lighting: one kit is included as it is; where there are several, one is included and the visitor picks it;
    // a build without lights has no lighting row
    const kits = m.lighting[line][i];
    if (kits.length > 1) add({ id: 'lighting', section: 'Wheels and lighting', title: 'Lighting', type: 'single', options: kits, included: true });
    else if (kits.length) include('lighting', 'Lighting', kits[0]);
    // Wheels: the document's "Rims & Tires" are the standard choices; its "Rims Upgrade" (14", and the 12" with
    // 23x10.5 tires) are locked until the visitor turns the upgrade on (`wheelUpgrade`)
    const standardWheels = m.wheels[i], upgradeWheels = m.wheelUpgrades[i];
    add({ id: 'wheels', section: 'Wheels and lighting', title: 'Wheels', type: 'single',
        options: [...standardWheels, ...upgradeWheels], upgradeFrom: upgradeWheels.length ? standardWheels.length : undefined });

    // Golf accessories (included) and the rear flip seat (included on +2 models)
    if (line === 'golfer') {
        if (golfPlusTwo) {
            const bags = m.bagAttachment.golfer[i];
            if (bags.length > 1) add({ id: 'bagAttachment', section: 'Accessories', title: 'Golf bag attachment', type: 'single', options: bags, included: true });
            else include('bagAttachment', 'Golf bag attachment', bags[0]);
        } else {
            const bags = m.bagCover[i];
            if (bags.length > 1) add({ id: 'bagCover', section: 'Accessories', title: 'Bag cover', type: 'single', options: bags, included: true });
            else include('bagCover', 'Bag cover', bags[0]);
            if (m.golfExtras[i]) {
                // On Golf (2026-11-27) they're accessories: nothing on either side to start
                add({ id: 'sandBottle', section: 'Accessories', title: 'Sand bottle', type: 'single', options: m.sandBottles, included: i > 0, startEmpty: i === 0,
                    // Which side the one bottle goes on is said in the quote
                    rowsFor: o => o.sandBottle ? [['Sand bottle', o.sandBottle + (/two|2/i.test(o.sandBottle) ? '' : `, ${o.sandSide === 'right' ? "passenger's" : "driver's"} side`)]] : [] });
                // A ball washer and a cooler on either side, or two coolers; never two washers. `sides`: what each choice
                // puts left and right (priced from the bundles' Accessories 2 and 3, see bundleTempoGroups); the quote
                // gets a row per side. The group also stands for the cooler among the quote accessories
                const sideName = { washer: 'Ball and club washer', cooler: 'Caddy Master cooler' };
                const sides = Object.fromEntries(m.golfSides.map((name, k) => [name, m.golfSideItems[k]]));
                add({ id: 'ballWasher', covers: ['cooler'], section: 'Accessories', title: 'Ball washer and cooler', type: 'single',
                    labels: Object.fromEntries(m.golfSides.map(n => [n, n.replace(/ left(?=,|$)/, " (driver's side)").replace(/ right$/, " (passenger's side)")])),
                    hint: `${i > 0 ? 'Included, choose one' : 'Optional'}. One ball washer per cart, on the left or the right`, options: m.golfSides, included: i > 0, startEmpty: i === 0, sides,
                    // The Premium Caddie Cooler has its own row (the bundles' side items are the Caddy Master and the washer),
                    // one row for both sides
                    quoteRows: Object.fromEntries(Object.entries(sides).map(([name, [left, right]]) => {
                        const premium = [left === 'premium' && 'left', right === 'premium' && 'right'].filter(Boolean);
                        return [name, [
                            left && left !== 'premium' && ['Golf accessory, left side', sideName[left]],
                            right && right !== 'premium' && ['Golf accessory, right side', sideName[right]],
                            premium.length && ['Premium caddie cooler', `Premium Caddie Cooler (SJK-1363), ${premium.length === 2 ? 'x2, left and right' : premium[0] + ' side'}`]
                        ].filter(Boolean)];
                    })) });
            }
        }
        if (layout === '2') add({ id: 'caddyStand', section: 'Accessories', title: 'Caddy stand', type: 'flag', label: 'Add a caddy stand' });
    } else if (m.lifestyleCooler[i]) {
        add({ id: 'cooler', section: 'Accessories', title: 'Cooler', type: 'qty' });
    }
    if (plusTwo) add({ id: 'flipSeat', section: 'Accessories', title: 'Rear flip seat', type: 'single', options: m.flipSeat[line][product.layout][i], included: true });

    // Upgrades (lithium is standard on Pro / Elite)
    // Scratch / Signature only: Golf / Essential has no battery upgrade (2026-11-26, the user's choice)
    if (i === 1) add({ id: 'batteryUpgrade', section: 'Upgrades', title: 'Lithium battery', type: 'flag', label: m.batteryUpgrade, replaces: 'battery' });
    if (!m.speedCodeIncluded[i]) add({ id: 'speedCode', section: 'Upgrades', title: 'Speed code', type: 'flag', label: 'Speed code (with fee)' });
    if (liftOffered(product, i)) add({ id: 'lift', section: 'Upgrades', title: 'Lift kit', type: 'flag', label: 'Lifted 3.5" GC lift kit' });
    if (plusTwo && line === 'lifestyle') {
        const bags = m.bagAttachment.lifestyle[i];
        if (bags.length) add({ id: 'bagAttachment', section: 'Upgrades', title: 'Golf bag attachment', type: 'optional', options: bags });
    }
    if (m.audioUpgrades[i].length) add({ id: 'audio', section: 'Upgrades', title: 'Audio', type: 'multi', options: m.audioUpgrades[i] });
    if (m.electronicsAddOns[i].length) add({ id: 'charging', section: 'Upgrades', title: 'Charging', type: 'multi', options: m.electronicsAddOns[i] });
    // Driver attachment: the premium steering wheel and its scorecard holder, included on Pro / Elite, not an add-on
    // (2026-12-04, the user's rule), quoted as two lines
    if (m.steering[i].length) add({ id: 'steering', section: 'Included', title: 'Driver attachment', type: 'fixed', value: 'Premium Steering Wheel with Scorecard Holder',
        rowsFor: () => [['Steering wheel', m.steering[i][0]], ['Scorecard holder', m.steering[i][1]]] });
    if (m.overhead[line][i].length) add({ id: 'overhead', covers: ['audio'], section: 'Accessories', title: 'Overhead attachment', type: 'optional', options: m.overhead[line][i] });
    // Tinted windshield: not on Golf / Essential (2026-11-26, the user's choice)
    // Scratch / Signature and Pro / Elite: tinted, or the premium hinged one, as an upgrade (2026-11-27, the user's choice)
    if (i > 0) add({ id: 'windshield', section: 'Upgrades', title: 'Windshield', type: 'optional', options: ['Tinted windshield', 'Premium Hinged Windshield'], replaces: 'hingedWindshield' });
    if (!m.floorMat[line][i]) add({ id: 'floorMat', section: 'Upgrades', title: 'Floor mat', type: 'flag', label: 'GC floor mat' });
    if (m.mirrors[line][i].length) add({ id: 'mirrors', section: 'Upgrades', title: 'Mirrors', type: 'optional', options: m.mirrors[line][i] }); // one mirror package: each already includes the side mirrors (2026-11-19)
    // No under seat storage tray on the Lifestyle line (2026-11-27, the user's choice)
    const storage = m.storage[i].filter(n => line !== 'lifestyle' || !/under seat/i.test(n));
    if (storage.length) add({ id: 'storage', section: 'Upgrades', title: 'Storage', type: 'multi', options: storage });
    // Golfer and Lifestyle 2+2, every build: the 2+2 three-sided rain enclosure in beige, white or black first (2026-11-27, the user's choice)
    const enclosures = [...(layout === '2+2' ? TEMPO_ENCLOSURE_22 : []), ...(layout === '2' ? m.enclosureTwoSeat : m.enclosureFourSeat)[i]];
    if (enclosures.length) add({ id: 'enclosure', section: 'Upgrades', title: 'Rain enclosure', type: 'optional', options: enclosures });
    // Cooling (Zero Breeze) taken out of the builder (2026-11-26, the user's choice)
    return groups;
}

// The lift kit: on Scratch / Signature and Pro / Elite only. Golf and Essential have none (2026-11-28, the user's choice, though
// the Bundles sheet lists a lift kit and 14" wheels for the Golfer 2+2 / 4 Golf and Lifestyle 2+2 Essential)
function liftOffered(product, i) {
    return !!TEMPO_MATRIX_LEGACY.lift[i];
}

// Sub-choices that appear once a parent option is chosen
function getTempoSubGroupsLegacy(product, i, o) {
    const m = TEMPO_MATRIX_LEGACY;
    const subs = [];
    // Shown wherever a lift is offered; locked until the cart is lifted (2026-11-19)
    if (liftOffered(product, i)) {
        subs.push({ id: 'liftAddOns', parent: 'lift', title: 'Lift add-ons', type: 'multi', options: m.liftAddOns, locked: !o.lift });
    }
    if (o.flipSeat) {
        subs.push({ id: 'flipSeatColor', parent: 'flipSeat', title: 'Flip seat color', type: 'single',
            options: o.flipSeat === 'Club Car Premium Flip Seat' ? m.onwardColors : i === 2 ? [...m.genesisColors[2], ...m.genesisColors[1]] : m.genesisColors[i] });
    }
    return subs;
}


// Every Tempo model follows the "Versions" document (Versions (1).pdf, 2026-11-17; TEMPO_MATRIX_LEGACY): what each
// build includes, what it can be upgraded with, and what it doesn't have. Before, all but Lifestyle 2 and 4 followed
// the Bundles sheet (TEMPO_MATRIX, kept for reference); a choice the bundles have no line for comes into the
// quotation unmatched, for sales to price
function isLegacyTempo(product) {
    return !!product && !!TEMPO_LINES[product.version];
}

function tempoMatrix(product) {
    return isLegacyTempo(product) ? TEMPO_MATRIX_LEGACY : TEMPO_MATRIX;
}

// Swatches for the document's paint names that the Club Car list doesn't have (approximate screen colours; the
// Chameleon White's pearl pink, mint and blue, and the 3D Paint's holographic sweep, made stronger 2026-12-02 so the
// cart preview shows the finish, not a plain white or grey)
const TEMPO_EXTRA_BODY_HEX = {
    'Chameleon (7 colors) Black Red': 'linear-gradient(135deg, #1C1D1F, #8E1B22, #C4161C)',
    'Chameleon (7 colors) Violet Blue': 'linear-gradient(135deg, #5B2C83, #1F4FBF, #2F5D8A)',
    'Chameleon (7 colors) Green Blue': 'linear-gradient(135deg, #2E9E6B, #1F6FB2, #0F5A45)',
    'Chameleon (3 colors) White': 'linear-gradient(135deg, #F4F4F2, #EFE6F1, #E6F1EC, #E8EDF6)'
};

// Photos of the premium GC custom paints on a hood (the website audit, 2026-11-30): a flat swatch can't show a
// holographic or colour-shifting finish, so the swatch is the photo, and the photo shows larger once picked
const PAINT_PHOTOS = {
    '3D Paint': 'image/Paints/3d-paint.jpg',
    'Chameleon (7 colors) Black Red': 'image/Paints/chameleon-7-black-red.jpg',
    'Chameleon (7 colors) Violet Blue': 'image/Paints/chameleon-7-violet-blue.jpg',
    'Chameleon (7 colors) Green Blue': 'image/Paints/chameleon-7-green-blue.jpg',
    'Chameleon (3 colors) White': 'image/Paints/chameleon-3-white.jpg'
};
// The swatch's background: the paint's photo when it has one, else its colour
// (single quotes: the swatch's style attribute is in double quotes; 2026-12-01, the photos didn't show)
const swatchBackground = c => PAINT_PHOTOS[c.name] ? `center / cover url('${PAINT_PHOTOS[c.name]}')` : c.hex;

// The picked paint's photo under the swatches, or nothing
function paintPhotoHtml(name) {
    const src = PAINT_PHOTOS[name];
    return src ? `<figure class="paint-photo"><img src="${src}" alt="${attrText(name)} paint on a Tempo hood" loading="lazy"><figcaption class="text-xs text-mute">${attrText(name)}, on a Tempo hood</figcaption></figure>` : '';
}

// The document's seat names, matched to the seat photos and swatches the site already has
const SEAT_ALIASES = {
    'Classic Premium Seat Camello': 'Premium Camello (Special Promo)',
    'Classic Premium Seat Black and Gray': 'Premium Black and Grey (Special Promo)',
    'Elite Bright White Seat': 'Elite Bright White',
    'Premium Upholstered Seat Camello': 'Premium Camello (Special Promo)',
    'Premium Upholstered Seat Black and Gray': 'Premium Black and Grey (Special Promo)',
    'Classic Premium Seat Back Camello': 'Premium Camello (Special Promo)',
    'Classic Premium Seat Back Black and Gray': 'Premium Black and Grey (Special Promo)'
};

// A build's name as shown: "Scratch Golfer" (its label), or its name when it has none
function buildLabel(level) {
    return level.label || level.name;
}

// The same for a page: the trailing "Golfer" of "Scratch Golfer" / "Pro Golfer" set smaller, in italic
function buildLabelHtml(level) {
    const m = buildLabel(level).match(/^(.+) (Golfer)$/);
    return m ? `${m[1]} <em class="build-script">${m[2]}</em>` : buildLabel(level);
}

// "Golfer 2 · Scratch Golfer": a model and its build level named together
// A Lifestyle build is named "Lifestyle" and its seats (2026-11-27, the user's choice): "Lifestyle 2 · Essential"
const buildTitleName = product => (product.version === 'lifestyle' && product.layout ? `Lifestyle ${product.layout}` : product.name);

function buildTitle(product, level) {
    if (product.allBuilds) return product.name;
    return `${buildTitleName(product)} · ${buildLabel(level)}`;
}

function buildTitleHtml(product, level) {
    if (product.allBuilds) return product.name;
    return `${buildTitleName(product)} · ${buildLabelHtml(level)}`;
}

// Build line, level and layout of a Tempo model
function isTempoVersion(product) {
    return !!(product && product.version && TEMPO_LINES[product.version]);
}

function tempoLayoutRow(product) {
    return product.layout === '4+2' ? '4' : product.layout;
}

// Index of the selected build level on the open model page (0 when none is selected yet)
function detailLevelIndex(product) {
    if (!isTempoVersion(product)) return 0;
    const i = TEMPO_LINES[product.version].levels.findIndex(l => l.id === detailBuild.level);
    return i < 0 ? 0 : i;
}

// What the build cards list as included for each level, read from the level's Equipment groups so a card always
// matches its builder. `layout` is the model's ('2', '2+2', '4', '4+2'); the line pages describe the 2-seater.
function tempoLevelIncludes(line, i, layout = '2') {
    const m = TEMPO_MATRIX;
    const groups = getTempoOptionGroups({ version: line, layout }, i);
    const find = id => groups.find(g => g.id === id);
    const wheels = find('wheels'), standard = wheels.upgradeFrom || wheels.options.length;
    const lights = find('lighting'), steering = find('steering');
    return [
        shownName(`${m.battery[i]} battery`),
        standard > 1 ? `${wheels.options[0]}, or ${standard - 1} other wheel choices` : wheels.options[0],
        lights ? lights.value : 'No headlights',
        `${tempoBodyNames({ version: line, layout }, i).length} body colors, ${m.seat[i].length} seat colors`,
        find('sandBottle') && 'Bag cover, sand bottle, a ball and club cleaner and a cooler (or two coolers)',
        find('flipSeat') && find('flipSeat').value,
        find('mirrors') && 'Side mirrors (5 panel rear mirror optional)',
        steering && 'Premium steering wheel'
    ].filter(Boolean);
}

// The line under each build card: its upgrades, as its bundle offers them
function tempoLevelNote(line, i, layout = '2') {
    const groups = getTempoOptionGroups({ version: line, layout }, i);
    const names = { batteryUpgrade: 'lithium battery', windshieldUpgrade: 'tinted windshield', mirrorsUpgrade: '5 panel rear mirror',
        steeringUpgrade: 'scorecard steering wheel', sandBottleUpgrade: 'second sand bottle', wheels: '14" wheels', audio: 'speaker', addOns: 'sound bar, CarPlay and storage',
        charging: 'wireless charging', floorMat: 'floor mat', speedCode: 'speed code', lift: 'lift kit', caddyStand: 'caddy stand' };
    const list = groups.filter(g => names[g.id] && (g.id !== 'wheels' || g.upgradeFrom)).map(g => names[g.id]);
    return list.length ? `Upgrades: ${list.join(', ')}.` : '';
}

// A Tempo line in the shape the build cards and comparison tables use
function tempoBuildSet(line, layout) {
    const def = TEMPO_LINES[line];
    return {
        title: def.title,
        confirmed: true,
        builds: def.levels.map((l, i) => isLegacyTempo({ version: line, layout })
            ? ({ ...l, includes: tempoLevelIncludesLegacy(line, i, layout), note: tempoLevelNoteLegacy(line, i) })
            : ({ ...l, includes: tempoLevelIncludes(line, i, layout), note: tempoLevelNote(line, i, layout) }))
    };
}

function getProductBuildSet(product) {
    if (!product) return null;
    if (!isTempoVersion(product)) return BUILD_SETS[product.buildSet] || null;
    // The cards' colour counts and lights are this model's own, as the builder offers them (2026-11-20): the counts
    // and the lights in the shared text could say "3 seat colors" where the model's build has 2
    const set = tempoBuildSet(product.version, product.layout);
    return { ...set, builds: set.builds.map((b, i) => {
        let groups = [];
        try { groups = getTempoOptionGroups(product, i); } catch (e) { return b; }
        const lights = groups.find(g => g.id === 'lighting');
        const lightText = !lights ? null : lights.type === 'fixed' ? shownName(lights.value)
            : `${shownName(lights.bundleDefault || lights.options[0])}${lights.options.length > 1 ? `, or ${lights.options.length - 1} other light kit${lights.options.length > 2 ? 's' : ''}` : ''}`;
        const includes = b.includes.map(line => {
            if (/body colors?, \d+ seat colors?/.test(line)) return `${getProductBodyColors(product, i).length} body colors, ${tempoSeatNames(product, i).length} seat colors`;
            if (lightText && /light/i.test(line) && !/^No headlights$/.test(line)) return lightText;
            return line;
        });
        return { ...b, includes: product.version === 'golfer' ? golferCardWording(includes, i) : includes };
    }) };
}

// The Golfer build cards' included lines in marketing's wording (2026-12-04, from their page-text edits on Golfer 2,
// for every Golfer seater)
function golferCardWording(includes, i) {
    return includes.flatMap(line => {
        if (line === 'Lead-acid battery') return 'Trojan FLA lead-acid battery';
        if (line === '8" steel rims with cover') return '8" rims';
        if (line === 'No headlights') return [];
        if (line === 'GC bag cover, black') return 'Bag cover, black';
        if (/^Bag cover, sand bottle/.test(line)) return i === 1 ? 'Bag cover with choices' : 'Bag cover, sand bottle, ball washers and Caddy cooler';
        if (line === 'Club Car Tempo Deluxe Light Kit, or 1 other light kit') return 'Deluxe Light Kit or go without one';
        return line.replace(/^GC LED /, 'LED ').replace(/^(\d+") Club Car premium wheels/, '$1 premium wheels');
    });
}

// What a Tempo build carries and offers, from its bundle (see TEMPO_MATRIX). `big`: the 4 and 4+2 layouts
function tempoBundleSpec(line, layout, i) {
    const golfer = line === 'golfer', big = layout === '4', plusTwo = layout === '2+2';
    const lifestyleBig = !golfer && big; // Lifestyle 4+2 (and 4): its base build differs
    return {
        agm: i === 0 && !(golfer && layout === '2') && !lifestyleBig,
        light: i === 1 || (i === 0 && !golfer) ? 'gc' : i === 2 ? 'premium' : null,
        mirrors: i > 0 || lifestyleBig,
        speedCode: i > 0 || lifestyleBig,
        lift: !(i === 0 && lifestyleBig),
        wheels14: !(i === 0 && lifestyleBig),
        floorMat: !big,
        charger: i === 2 && !big,
        steering: i === 2 ? (lifestyleBig ? [TEMPO_MATRIX.steering[0]] : TEMPO_MATRIX.steering) : null,
        speaker: i === 1,
        proAddOns: i === 2,
        golfAccessories: golfer && !plusTwo,
        plainRims: golfer && big && i === 0
    };
}

// Option groups for a Tempo model at a build level. Types: fixed (shown, nothing to pick), single (pick
// one, the first is the default), optional (pick one or none), multi (any number), qty (none, 1 or 2),
// flag (on / off). Optional and qty groups have no "None" choice: tapping the chosen one again clears it.
// `included` marks a single group whose pick comes with the build. `section` groups them on the page. A group's
// title is the quote row the admin prices it from (account.js BUNDLE_PART_ROWS), so titles and ids stay put.
// The speed code is no longer offered or shown (2026-11-19, the user's choice), whatever the Bundles list
const TEMPO_HIDDEN_GROUPS = ['speedCode'];

function getTempoOptionGroups(product, i) {
    if (product.allBuilds) return allBuildsGroups(product);
    const groups = bundleTempoGroups(product, i, codeTempoOptionGroups(product, i)).filter(g => !TEMPO_HIDDEN_GROUPS.includes(g.id));
    // The lift kit comes right before the wheels, in their section (2026-11-19): turning it on opens the 14" wheels
    const li = groups.findIndex(g => g.id === 'lift'), wi = groups.findIndex(g => g.id === 'wheels');
    if (li >= 0 && wi >= 0) {
        const wheels = groups[wi];
        const lift = { ...groups.splice(li, 1)[0], section: wheels.section, unlocks: 'wheels' };
        groups.splice(groups.indexOf(wheels), 0, lift);
        groups[groups.indexOf(wheels)] = { ...versionsWheelsGroup(wheels), liftUnlocks: true };
    } else if (wi >= 0 && isLegacyTempo(product)) groups[wi] = versionsWheelsGroup(groups[wi]); // every wheel on every build (2026-12-04)
    // Mirrors (2026-11-19): packages ("Side Mirror + 5 pannel") are choose-one; single mirrors are one side pair and one
    // inner mirror at most (choosing another of the same kind replaces it)
    const mirrors = groups.find(g => g.id === 'mirrors');
    if (mirrors && mirrors.options) { // (an included mirror, like Essential's side mirrors, has no choices)
        const packages = mirrors.options.every(n => /^side mirror/i.test(n));
        groups[groups.indexOf(mirrors)] = packages ? { ...mirrors, type: 'optional' } : { ...mirrors, type: 'multi',
            exclusive: [mirrors.options.filter(n => /side mirror/i.test(n)), mirrors.options.filter(n => !/side mirror/i.test(n))],
            hint: 'Optional: one pair of side mirrors and one inner mirror' };
    }
    // Audio and charging are one group, "Electronics and audio" (2026-11-19, the user's choice)
    const audio = groups.find(g => g.id === 'audio'), charging = groups.find(g => g.id === 'charging');
    // The Versions sheet's electronics the Bundles don't list are kept too (2026-11-19): a code option no Bundles
    // option stands for is added to its group (quoted unpriced until the Bundles have it)
    const code = codeTempoOptionGroups(product, i);
    [audio, charging].filter(g => g && g.bundleIds).forEach(g => {
        const own = (code.find(x => x.id === g.id) || {}).options || [];
        const covered = new Set(g.options.map(n => BUNDLE_VISUAL.option[n] || n));
        const add = own.filter(n => !covered.has(n) && !g.options.includes(n));
        if (add.length) g.options = [...g.options, ...add];
    });
    if (charging) {
        if (audio) {
            groups[groups.indexOf(audio)] = { ...audio, title: 'Electronics and audio', options: [...audio.options, ...charging.options],
                bundleIds: audio.bundleIds || charging.bundleIds ? { ...(audio.bundleIds || {}), ...(charging.bundleIds || {}) } : undefined };
            groups.splice(groups.indexOf(charging), 1);
        } else groups[groups.indexOf(charging)] = { ...charging, title: 'Electronics and audio' };
    } else if (audio) groups[groups.indexOf(audio)] = { ...audio, title: 'Electronics and audio' };
    return isLegacyTempo(product) ? arrangeTempoGroups(product, i, groups) : groups;
}

// The builder's layout (2026-11-26, the user's brief): the lift and its parts at the top; what's included, its
// choices behind "Customize package"; Upgrades (battery, headlight, tinted windshield, caddy stand first, then the
// rest); and Accessories as Side, Overhead and Driver attachments and Mirrors. `part` says which; `order` sorts
const OVERHEAD_RE = /overhead|5\s*pann?el|sound\s*bar/i;
const isOverheadName = n => OVERHEAD_RE.test(n) && !/carplay|entertainment/i.test(n); // the CarPlay unit is electronics
// Upgrades, in this order (2026-11-26, the user's choice): headlight, windshield, caddy stand. Accessories start with
// the driver attachment, overhead attachment and electronics, then storage, rain enclosure and floor mat (the side
// attachment and mirrors follow)
const UPGRADE_ORDER = ['lighting', 'windshield', 'caddyStand'];
// (the mirrors right after storage; Lifestyle's cooler where the Golfer's side attachment is, 2026-11-26)
// (2026-11-27, the user's choice: the mirrors right after the overhead attachment)
const EXTRA_ORDER = ['steering', 'overhead', 'mirrors', 'audio', 'storage', 'cooler', 'enclosure', 'floorMat'];
function arrangeTempoGroups(product, i, groups) {
    const out = groups.map(g => ({ ...g }));
    const get = id => out.find(g => g.id === id);
    // Overhead items found in other groups (the Bundles' add-ons and mirrors) move to the Overhead attachment on Pro /
    // Elite; the USB ports go everywhere
    // Golfer and Lifestyle 2+2 (2026-11-26, the user's choice: the document, not the Bundles, for now): the document's mirrors (one
    // pair of side mirrors and one inner mirror at most), and the Onward flip seat by the document's name
    // The Lifestyle 4+2 is the Lifestyle 4 with a flip seat (2026-11-26, the user's choice): the same document mirrors
    if (product.layout === '2+2' || product.layout === '4+2') {
        const mirrors = get('mirrors');
        if (mirrors && i > 0) {
            Object.assign(mirrors, { type: 'multi', options: [...TEMPO_MIRRORS_LEGACY], bundleIds: undefined, hint: 'Optional: one pair of side mirrors and one inner mirror',
                exclusive: [TEMPO_MIRRORS_LEGACY.filter(n => /^side mirror/i.test(n)), TEMPO_MIRRORS_LEGACY.filter(n => /convex|inner/i.test(n))] });
        }
        const flip = get('flipSeat');
        if (product.layout === '2+2' && flip && flip.options) flip.labels = { ...(flip.labels || {}), 'Club Car Premium Flip Seat': 'Onward Premium Flip Seat' };
        // Golfer 2+2 (2026-11-27, the user's choice): the premium flip seat only with a Camello, Black or White seat;
        // any other seat (Tsunami and the rest) takes the rear flip seat
        if (product.version === 'golfer' && product.layout === '2+2' && flip && flip.options && flip.options.length > 1) {
            flip.optionLock = n => (/premium/i.test(n) && !premiumFlipSeatOk(product, i) ? 'Needs a Camello, Black or White seat' : '');
        }
    }
    // Lifestyle Essential's headlights are the document's GC Tempo LED headlights and tail lights on every layout (the
    // Bundles named others on the 2+2 and 4+2)
    const essentialLights = get('lighting');
    if (product.version === 'lifestyle' && i === 0 && essentialLights && essentialLights.type === 'fixed') {
        Object.assign(essentialLights, { value: TEMPO_MATRIX_LEGACY.lighting.lifestyle[0][0], bundleIds: undefined });
    }
    const overhead = get('overhead');
    ['audio', 'storage', 'mirrors'].forEach(id => {
        const g = get(id);
        if (!g || !g.options) return;
        if (overhead) {
            g.options.filter(isOverheadName).forEach(n => {
                if (!overhead.options.some(x => x === n || optionLikeness(x, n) > 0)) overhead.options = [...overhead.options, n];
                else if (g.bundleIds && g.bundleIds[n]) { const same = overhead.options.find(x => x === n || optionLikeness(x, n) > 0); overhead.bundleIds = { ...(overhead.bundleIds || {}), [same]: g.bundleIds[n] }; }
                if (g.bundleIds && g.bundleIds[n] && overhead.options.includes(n)) overhead.bundleIds = { ...(overhead.bundleIds || {}), [n]: g.bundleIds[n] };
            });
            g.options = g.options.filter(n => !isOverheadName(n));
        }
        g.options = g.options.filter(n => !/usb/i.test(n));
    });
    // Convex rear mirrors only on the 2+2, 4 and 4+2 (2026-11-26)
    const mirrors = get('mirrors');
    // (Side mirrors stay an option among the mirrors even where they're included, 2026-11-26, the user's choice)
    if (mirrors && mirrors.options && product.layout === '2') {
        mirrors.options = mirrors.options.filter(n => !/convex/i.test(n));
        if (mirrors.exclusive) mirrors.exclusive = mirrors.exclusive.map(set => set.filter(n => !/convex/i.test(n)));
    }
    // Scratch / Signature and Pro / Elite (2026-11-27, the user's choice): the 5 panel mirror is with the mirrors, not the overhead
    // attachment; it goes with the GC sound bar, but not with the overhead storage console
    const fivePanel = i >= 1 && overhead && mirrors && mirrors.options && overhead.options.includes('5 Panel Mirror');
    if (fivePanel) {
        overhead.options = overhead.options.filter(n => n !== '5 Panel Mirror');
        if (!mirrors.options.includes('5 Panel Mirror')) mirrors.options = [...mirrors.options, '5 Panel Mirror'];
    }
    // The 4-seater and 4+2 (Scratch / Signature, Pro / Elite) also have the long convex mirror (2026-11-27, the user's
    // choice): one inner mirror, and not with the 5 panel mirror or any overhead attachment
    if (mirrors && mirrors.options && i >= 1 && tempoLayoutRow(product) === '4' && !mirrors.options.includes(LONG_CONVEX)) {
        mirrors.options = [...mirrors.options, LONG_CONVEX];
        if (mirrors.exclusive) mirrors.exclusive = mirrors.exclusive.map(set => (set.some(n => /convex|5 panel/i.test(n)) ? [...set, LONG_CONVEX] : set));
    }
    // Side mirrors with turn signals need headlights and tail lights
    if (mirrors) mirrors.optionLock = (n, o) => (/turn signal/i.test(n) && !hasTailLights(product, i, o) ? 'Needs headlights and tail lights'
        : fivePanel && /5 panel/i.test(n) && fivePanelBlocked(o) ? `Not with the ${o.overhead}`
        : n === LONG_CONVEX && longConvexBlocker(o) ? `Not with the ${longConvexBlocker(o)}` : '');
    // ...and the other way: with the 5 panel mirror, only the Club Car Premium Sound Bar overhead
    if (fivePanel) overhead.optionLock = (n, o) => (hasFivePanel(o) && !fivePanelPartner(n) ? 'Not with the 5 Panel Mirror' : '');
    // Headlight: Golf starts with none; Scratch and Pro can choose none, but don't start with it
    const lights = get('lighting');
    if (lights && lights.type === 'single') {
        const none = lights.options.find(n => /^no headlight/i.test(n)) || (product.version === 'golfer' ? 'No headlight' : null);
        if (none) {
            const rest = lights.options.filter(n => n !== none);
            lights.options = i === 0 && product.version === 'golfer' ? [none, ...rest] : [...rest, none];
            lights.bundleDefault = i === 0 && product.version === 'golfer' ? none : (lights.bundleDefault && lights.bundleDefault !== none ? lights.bundleDefault : rest[0]);
        }
        Object.assign(lights, { title: 'Headlight', open: true });
    }
    const battery = get('batteryUpgrade');
    if (battery) battery.title = 'Battery';
    // Electronics (2026-11-26, the user's choice): wireless charging only
    const audio = get('audio');
    if (audio && audio.options) Object.assign(audio, { title: 'Electronics', options: audio.options.filter(n => !/carplay|entertainment/i.test(n)) });
    // (Lifestyle Signature as Golfer Scratch, 2026-11-26)
    // (Lifestyle Elite too, 2026-11-26: the document gives it the Golfer Pro's wheels; its headlight is fixed)
    if (product.version === 'golfer' || (product.version === 'lifestyle' && i >= 1)) {
        // The document's light kits, not the Bundles' (12V Basic, 12v Deluxe, SRLLK-21): a kit the Bundles don't have
        // comes into the quotation unpriced
        const docLights = TEMPO_MATRIX_LEGACY.lighting[product.version][i];
        if (lights && lights.type === 'single' && docLights.length) {
            const none = docLights.filter(n => /^no headlight/i.test(n)), kits = docLights.filter(n => !/^no headlight/i.test(n));
            Object.assign(lights, { options: [...kits, ...none], bundleDefault: kits[0], bundleIds: undefined });
        }
        // The document's wheels: the standard ones, and the Rims Upgrade ones once lifted
        const wheels = get('wheels');
        const doc = golferDocWheels()[i];
        if (wheels && doc) wheels.allowed = { std: doc.std.map(n => wheelOptionName(wheels.options, n)).filter(Boolean), up: doc.up.filter(n => wheels.options.includes(n)) };
        // A build in the Bundles sheet takes its wheels from it instead (below)
        if (wheels && sheetWheels(product, i)) wheels.allowed = sheetWheels(product, i, wheels.options);
        // Golfer Scratch and Lifestyle Signature lifted can also keep the 12" street wheels, Triton on 215/35-12 or Hela on Kruizer 205/40-R12
        // (2026-11-27, the user's choice)
        if (wheels && wheels.allowed && i === 1) wheels.groupedLift = true; // lifted: size, then tire, then rims (Scratch and Signature, 2026-11-27)
        if (wheels && wheels.allowed && i === 1 && !sheetWheels(product, i)) {
            const street = [wheelCombo(12, 'Triton Machined Black', '215/35-12'), wheelCombo(12, 'Hela Bright Chrome', 'Kruizer 205/40-R12')].filter(n => wheels.options.includes(n));
            wheels.allowed.up = [...wheels.allowed.up, ...street.filter(n => !wheels.allowed.up.includes(n))];
        }
        // Golfer Scratch lifted: the 12" Hela on the 23x10.5-12 off-road tires too (2026-11-27, the user's choice; the
        // Gridlock and Talon on them taken out again)
        if (wheels && wheels.allowed && i === 1 && !sheetWheels(product, i)) { // Scratch and Signature
            const offroad = [wheelCombo(12, 'Hela Bright Chrome', '23x10.5-12')].filter(n => wheels.options.includes(n));
            wheels.allowed.up = [...wheels.allowed.up, ...offroad.filter(n => !wheels.allowed.up.includes(n))];
        }
        // Golfer Pro and Lifestyle Elite lifted: every 12" rim on its four tires, and every 14" rim on 225/30, Kraken or Morpheus tires
        // (2026-11-27, the user's photos); the document's wheels stay first
        if (wheels && wheels.allowed && i === 2 && !sheetWheels(product, i)) {
            const more = wheels.options.filter(n => { const p = parseWheel(n); return p && (p.size === 12 || /225\/30|Kraken|Morpheus/i.test(p.tire)) && !/PVD|Chrome inserts/.test(p.rim); });
            wheels.allowed.up = [...wheels.allowed.up, ...more.filter(n => !wheels.allowed.up.includes(n))];
        }
    } else if (i === 0) {
        // Lifestyle Essential, like Golf (2026-11-26, the user's choice): its 8" steel wheels only, lifted or not; the
        // Lifestyle 2+2 Essential follows the Bundles sheet (its lift and 14" wheels, 2026-11-28)
        const wheels = get('wheels');
        if (wheels) wheels.allowed = sheetWheels(product, i, wheels.options) || { std: golferDocWheels()[0].std.map(n => wheelOptionName(wheels.options, n)).filter(Boolean), up: [] };
    }
    // Every wheel on every build (2026-12-04, the user's choice), in groups: the build's standard wheel (what it includes:
    // 8" steel, or 10" on Pro / Elite), the 10", and every 12" rim on street tires; lifted, every 12" and 14" wheel. A
    // wheel the build's bundle doesn't price comes into the quotation unpriced
    const allWheels = get('wheels');
    if (allWheels && allWheels.rims && allWheels.allowed) {
        const standard = allWheels.allowed.std[0] || allWheels.bundleDefault;
        const sized = size => allWheels.options.filter(n => { const p = parseWheel(n); return p && p.size === size; });
        allWheels.standard = standard;
        allWheels.allowed = {
            std: [standard, ...(standard === WHEEL_STEEL_8 ? [WHEEL_ALLOY_10] : []), ...sized(12).filter(n => !isOffroad12(parseWheel(n).tire))],
            up: get('lift') ? [...sized(12), ...sized(14)] : []
        };
    }
    // The under seat storage tray: not with a lithium battery (2026-12-04, the user's choice): gone where lithium is
    // standard (Pro / Elite), and locked while the lithium upgrade is on
    const storageGroup = get('storage');
    if (storageGroup && storageGroup.options) {
        if (/lithium/i.test(TEMPO_MATRIX_LEGACY.battery[i])) storageGroup.options = storageGroup.options.filter(n => !/under seat/i.test(n));
        else storageGroup.optionLock = (n, o) => (/under seat/i.test(n) && o.batteryUpgrade ? 'Not with the lithium battery' : '');
    }
    // Windshield (2026-12-04, the user's choice): the included Clear Hinged first, then the upgrades, the Premium Tinted
    // Hinged one too
    const windshield = get('windshield');
    if (windshield && windshield.options) {
        if (!windshield.options.includes(PREMIUM_TINTED_WINDSHIELD)) windshield.options = [...windshield.options, PREMIUM_TINTED_WINDSHIELD];
        windshield.baseOption = 'Clear Hinged Windshield';
    }
    const kept = out.filter(g => !(g.options && !g.options.length && g.type !== 'fixed'));
    kept.forEach(g => {
        if (g.type === 'fixed') g.part = 'included';
        else if (g.id === 'lift') g.part = 'lift';
        else if (g.id === 'wheels') g.part = 'included'; // its standard choices behind Customize package; lifted ones under the lift
        else if (['ballWasher', 'sandBottle'].includes(g.id)) g.part = 'side';
        // The lithium battery is changed with the included items, under Customize package (2026-11-26)
        else if (g.id === 'batteryUpgrade') g.part = 'included';
        // Accessories start with storage, the rain enclosure and the floor mat, before the attachments (2026-11-26)
        else if (EXTRA_ORDER.includes(g.id)) g.part = 'extras';
        else if (UPGRADE_ORDER.includes(g.id) || !g.included) g.part = 'upgrades';
        else g.part = 'included';
        g.order = UPGRADE_ORDER.includes(g.id) ? UPGRADE_ORDER.indexOf(g.id) : EXTRA_ORDER.includes(g.id) ? EXTRA_ORDER.indexOf(g.id) : 99;
    });
    // The driver attachment: the steering wheel and its scorecard holder, included on Pro / Elite
    return kept;
}

// Versions.docx's wheels for the Golfer line, by level: "Rims & Tires" (std) and "Rims Upgrade" (up, with the lift)
// (a function: the wheel names it uses are defined further down)
function golferDocWheels() {
    const w = (size, rim, tire) => wheelCombo(size, rim, tire);
    // (the 12" Hela on the Bundles' Kruizer 205/40-R12 tire, not the document's 215/35-12: 2026-11-27, the user's choice)
    const street12 = [w(12, 'Triton Machined Black', '215/35-12'), w(12, 'Hela Bright Chrome', 'Kruizer 205/40-R12')];
    const g225 = ['Gridlock Machined Black', 'Gridlock Gloss Black', 'Talon Machined Black'].map(r => w(14, r, '225/30-14'));
    return [
        { std: [WHEEL_STEEL_8], up: [] },
        { std: [WHEEL_STEEL_8, ...street12], up: [...g225, w(12, 'Triton Machined Black', '23x10.5-12')] },
        { std: [WHEEL_ALLOY_10, ...street12], up: [w(14, 'Aerion Gloss Black', '225/30-14'), ...g225,
            ...['Aerion Gloss Black', 'Aerion Black Chrome', 'Athena Solid Gloss Black', 'Atlas Gunmetal', 'Zeus Gloss Black and Machined', 'Mercury'].map(r => w(14, r, 'Kraken 23x10-14')),
            w(12, 'Hela Bright Chrome', '23x10.5-12'), w(12, 'Triton Machined Black', '23x10.5-12')] }
    ];
}

// The tires and rims each build has in the Bundles sheet ("Bundles 11.27.26" tab, 2026-11-28, the user's choice: "follow
// the sheet"), and nothing else. Standard: 8" steel with cover (Golf, Essential, Scratch, Signature) or the 10" alloy (Pro,
// Elite), and on Scratch / Signature / Pro / Elite the 12" Triton (215/35-12) and Hela (Kruizer 205/40-R12, its parts
// row; the Golfer 2 Scratch's website name says 215/35-12). Lifted: the five 14" Kraken wheels; the Golfer 2 Scratch and
// Pro also the 14" Gridlock on 225/30-14 (Gloss Black, Machined Black) and on 23x10-14 (Gloss Black: its parts row is the
// All Black rim, though its website name says Machined Black; the tire still shown as the Kraken, 2026-11-28), and the 12"
// Triton and Hela on Kraken 23x10-12. The Golfer 2 Golf and Lifestyle 4+2 Essential have no lift. Lifted, the 12" street
// wheels stay on offer too (the sheet lists them for the build without the lift; 2026-11-28, the user's choice: "include
// the 12 in lift"). Lifestyle 2 and 4, not in the sheet, take its Lifestyle wheels (2026-12-02).
// With `options`, the lists as the build's wheel group names them (names it doesn't have are left out)
const SHEET_KRAKEN_14 = ['Nokken with Chrome inserts', 'Aerion Gloss Black', 'Aerion PVD Black', 'Zeus Gloss Black and Machined', 'Athena Solid Gloss Black'];
function sheetWheels(product, i, options) {
    // Lifestyle 2 and 4 aren't in the sheet: they follow its Lifestyle wheels too, as the 2+2 and 4+2 have them (2026-12-02, the
    // user's choice: "match it to Bundles 11.27.26"; they had the Versions document's Golfer wheels, the Elite lifted on 78)
    const inSheet = product.version === 'golfer' ? ['2', '2+2', '4'].includes(product.layout) : ['2', '2+2', '4', '4+2'].includes(product.layout);
    if (!inSheet) return null;
    const w = (size, rim, tire) => wheelCombo(size, rim, tire);
    const street12 = [w(12, 'Triton Machined Black', '215/35-12'), w(12, 'Hela Bright Chrome', 'Kruizer 205/40-R12')];
    const std = i === 0 ? [WHEEL_STEEL_8] : [i === 1 ? WHEEL_STEEL_8 : WHEEL_ALLOY_10, ...street12];
    let up = [];
    if (liftOffered(product, i)) {
        up = SHEET_KRAKEN_14.map(r => w(14, r, 'Kraken 23x10-14'));
        // (the Lifestyle 2 too: each Lifestyle build has its Golfer match's tires, Essential = Golfer, Signature = Scratch,
        // Elite = Pro; 2026-12-02, the user's choice)
        if (product.layout === '2') up.push(w(14, 'Gridlock Gloss Black', '225/30-14'), w(14, 'Gridlock Machined Black', '225/30-14'),
            w(14, 'Gridlock Gloss Black', 'Kraken 23x10-14'), w(12, 'Triton Machined Black', 'Kraken 23X10-12'), w(12, 'Hela Bright Chrome', 'Kraken 23X10-12'));
        if (i > 0) up.push(...street12);
    }
    if (!options) return { std, up };
    const named = n => wheelOptionName(options, n);
    return { std: std.map(named).filter(Boolean), up: up.map(named).filter(Boolean) };
}

// A wheel as a build's wheel group names it: a build without the lift keeps the Bundles' own names ("8in", "10in"), so
// the steel and alloy wheels are matched to those too; null when the group doesn't have it (2026-11-28: matched by the
// long names only, a Golf or Essential build had no wheel chosen, and its quote request no wheel row)
function wheelOptionName(options, n) {
    if (options.includes(n)) return n;
    if (n === WHEEL_STEEL_8 && options.includes('8in')) return '8in';
    if (n === WHEEL_ALLOY_10 && options.includes('10in')) return '10in';
    return null;
}

// Lights with tail lights: the kit chosen, or the build's own (the deluxe kit has both)
function hasTailLights(product, i, o) {
    const g = getTempoOptionGroups(product, i).find(x => x.id === 'lighting');
    const v = !g ? '' : g.type === 'fixed' ? g.value : (o && o.lighting) || '';
    return /tail|deluxe/i.test(v) && !/^no headlight/i.test(v);
}

// The Versions sheet's rims and tires ("tire & wheel combo" tab, 2026-11-19): every rim comes with any of its size's
// four tires. The tires are listed street first (12") and Kraken first (14"), the ones the Bundles price
const VERSIONS_WHEELS = {
    12: { rims: ['Hela Bright Chrome', 'Triton Machined Black', 'Athena Gloss Machined Black', 'Athena Gloss Black', 'Athena Bright Chrome',
            'Mercury Gloss Black', 'Gridlock Machined Black', 'Gridlock Gloss Black', 'Talon Machined Black'],
        tires: ['215/35-12', 'Kruizer 205/40-R12', 'Kraken 23X10-12', '23x10.5-12'] },
    14: { rims: ['Aerion Gloss Black', 'Aerion Black Chrome', 'Athena Solid Gloss Black', 'Athena Solid Bright Chrome', 'Atlas Solid Gloss Black',
            'Atlas Gunmetal', 'Zeus Gloss Black and Machined', 'Mercury', 'Nokken Gloss Black', 'Nokken Carbon Fiber Inserts',
            'Triton Machined Black', 'Gridlock Machined Black', 'Gridlock Gloss Black', 'Talon Machined Black'],
        tires: ['Kraken 23x10-14', 'Morpheus 215/50-R14', '225/30-14', '23x10.50-14'] }
};
// With the lift kit: 12" rims on the off-road tires only (2026-11-26; without the lift, the street tires only), and the
// six 14" Kraken wheels (the Nokken is the Bundles' chrome inserts one, its only Nokken on Kraken)
const OFFROAD_12_TIRES = ['Kraken 23X10-12', '23x10.5-12'];
const isOffroad12 = t => OFFROAD_12_TIRES.includes(t);
const LIFT_KRAKEN_RIMS = ['Aerion Gloss Black', 'Athena Solid Gloss Black', 'Atlas Solid Gloss Black', 'Zeus Gloss Black and Machined', 'Nokken with Chrome inserts', 'Gridlock Machined Black'];
const LIFT_KRAKEN_TIRE = 'Kraken 23x10-14';
const isKrakenTire = t => /kraken/i.test(t);
const WHEEL_STEEL_8 = '8" steel rims with cover';
const WHEEL_ALLOY_10 = '10" 5 Spoke Alloy Wheel In Gunmetal';
const PREMIUM_TINTED_WINDSHIELD = 'Premium Tinted Hinged Windshield';
const wheelCombo = (size, rim, tire) => `${size}" ${rim} with ${size}" ${tire}`;
function parseWheel(name) {
    const m = String(name || '').match(/^(1[24])" (.+?) with \1" (.+)$/);
    return m ? { size: +m[1], rim: m[2], tire: m[3] } : null;
}

// A Bundles wheel name as the sheet's combination, or null when the sheet has no such rim (never the nearest one)
function bundleWheelCombo(name) {
    const n = String(name || '').trim();
    if (n === '8in') return WHEEL_STEEL_8;
    if (n === '10in') return WHEEL_ALLOY_10;
    if (n === '12in Triton') return wheelCombo(12, 'Triton Machined Black', '215/35-12');
    if (n === '12in Hela') return wheelCombo(12, 'Hela Bright Chrome', 'Kruizer 205/40-R12'); // its bundle's tire (2026-11-27, the user's choice)
    const k = n.match(/^(.*?)\s+with\s+Kr?aken\s+Tires?$/i);
    if (!k) return null;
    const words = k[1].toLowerCase().replace(/\bchome\b/, 'chrome').split(/\s+/).filter(w => !['with', 'inserts'].includes(w));
    const hits = VERSIONS_WHEELS[14].rims.filter(r => words.every(w => r.toLowerCase().split(/\s+/).includes(w)));
    return hits.length === 1 ? wheelCombo(14, hits[0], 'Kraken 23x10-14') : null;
}

// The wheels group as rims and tires: the build's standard wheels, then every 12" and 14" rim with its tires. A
// Bundles wheel the sheet doesn't have stays, as its own rim with its one tire. Bundle ids follow the combinations
function versionsWheelsGroup(g) {
    const ids = g.bundleIds || {};
    const std = [], byId = {}, extra = { 12: [], 14: [] };
    let def;
    const stdCode = g.options.slice(0, g.upgradeFrom || g.options.length);
    (g.bundleIds ? g.options : stdCode).forEach(n => {
        const combo = bundleWheelCombo(n) || (/^8/.test(n) ? WHEEL_STEEL_8 : /^10/.test(n) ? WHEEL_ALLOY_10 : null);
        if (combo) { if (ids[n]) byId[combo] = ids[n]; if (n === g.bundleDefault) def = combo; if (!parseWheel(combo) && !std.includes(combo)) std.push(combo); return; }
        const k = String(n).match(/^(.*?)\s+with\s+Kr?aken\s+Tires?$/i);
        if (k && g.bundleIds) { const rim = k[1].replace(/\bChome\b/i, 'Chrome'); extra[14].push(rim); byId[wheelCombo(14, rim, 'Kraken 23x10-14')] = ids[n]; }
    });
    if (!std.length) std.push(WHEEL_STEEL_8);
    if (!std.includes(WHEEL_ALLOY_10)) std.push(WHEEL_ALLOY_10); // every build offers the 10" (2026-12-04, the user's choice)
    const rims = { 12: [], 14: [] };
    [12, 14].forEach(size => {
        VERSIONS_WHEELS[size].rims.forEach(rim => rims[size].push({ rim, tires: VERSIONS_WHEELS[size].tires }));
        extra[size].forEach(rim => rims[size].push({ rim, tires: [size === 14 ? 'Kraken 23x10-14' : VERSIONS_WHEELS[size].tires[0]] }));
    });
    // every 14" wheel the Bundles sheet lists, on its Kraken tire (the Nokken, and the Aerion PVD Black: 2026-12-02, Lifestyle 2
    // and 4 follow the sheet's Lifestyle wheels and their list didn't have it)
    SHEET_KRAKEN_14.forEach(rim => {
        const r = rims[14].find(x => x.rim === rim);
        if (!r) rims[14].push({ rim, tires: [LIFT_KRAKEN_TIRE] });
        else if (!r.tires.includes(LIFT_KRAKEN_TIRE)) r.tires = [...r.tires, LIFT_KRAKEN_TIRE];
    });
    const combos = size => rims[size].flatMap(r => r.tires.map(t => wheelCombo(size, r.rim, t)));
    const options = [...std, ...combos(12), ...combos(14)];
    const labels = Object.fromEntries(options.map(n => { const p = parseWheel(n); return [n, p ? `${p.size}" ${p.rim} rims, ${p.tire} tires` : n === WHEEL_STEEL_8 ? '8" steel rims with cover, standard tires' : '10" 5-spoke gunmetal alloy rims, standard tires']; }));
    return { ...g, options, labels, rims, upgradeFrom: std.length + combos(12).length, bundleIds: g.bundleIds ? byId : undefined,
        bundleDefault: def || std[0], hint: 'Choose a rim, then its tire. 14" rims come with the lift kit' };
}

// A wheel choice as the visitor reads it: the rims and the tires (2026-11-19). The Bundles name most wheels by the
// rim alone ("12in Triton"); the quotation keeps the Bundles' own name
function wheelLabel(name) {
    const n = String(name || '').trim();
    const known = {
        '8in': '8" steel rims with wheel cover, standard tires',
        '10in': '10" Club Car premium rims, standard tires',
        '12in Triton': '12" Triton Machined Black rims, 215/35-12 tires',
        '12in Hela': '12" Hela Bright Chrome rims, Kruizer 205/40-R12 tires'
    };
    if (known[n]) return known[n];
    const kraken = n.match(/^(.*?)\s+with\s+Kr?aken\s+Tires?$/i);
    if (kraken) {
        const rim = kraken[1].replace(/\bChome\b/i, 'Chrome').replace(/^(\S+) with (.+)$/, '$1 rims with $2');
        return `14" ${/rims/.test(rim) ? rim : rim + ' rims'}, Kraken 23x10-14 tires`;
    }
    return n;
}

function codeTempoOptionGroups(product, i) {
    if (isLegacyTempo(product)) return getTempoOptionGroupsLegacy(product, i);
    const m = TEMPO_MATRIX;
    const line = product.version;
    const layout = tempoLayoutRow(product);
    const plusTwo = /\+2$/.test(product.layout);
    const s = tempoBundleSpec(line, layout, i);
    const groups = [];
    const add = g => groups.push(g);
    const include = (id, title, value) => add({ id, section: 'Included', title, type: 'fixed', value });

    // Included, each with its upgrade where the bundle has one: the upgrade (`replaces`) takes the included item's
    // place in the quote (getTempoOptionRows), so the admin prices one or the other. Ids match the quote accessories
    // they make redundant (see getBuildDetails)
    const upgrades = [];
    const upgrade = (replaces, title, options) => upgrades.push(options.length > 1
        ? { id: `${replaces}Upgrade`, replaces, section: 'Upgrades', title, type: 'optional', options }
        : { id: `${replaces}Upgrade`, replaces, section: 'Upgrades', title, type: 'flag', label: options[0] });
    include('battery', 'Battery', m.battery[i]);
    upgrade('battery', 'Battery upgrade', [m.batteryLithium, ...(s.agm ? [m.batteryAgm] : [])]);
    include('windshield', 'Windshield', m.windshield[0]);
    if (i === 2) upgrade('windshield', 'Windshield upgrade', [m.windshield[1]]);
    if (s.mirrors) {
        include('mirrors', 'Mirrors', m.mirrors[0]);
        upgrade('mirrors', 'Mirror upgrade', [m.mirrors[1]]);
    }
    if (s.steering) {
        include('steering', 'Steering wheel', s.steering[0]);
        if (s.steering.length > 1) upgrade('steering', 'Steering wheel upgrade', [s.steering[1]]);
    }
    if (plusTwo) include('flipSeat', 'Rear seat', product.layout === '2+2' ? 'Rear-facing flip seat (2+2 kit)' : 'Rear-facing flip seat (stretch kit)');
    // Lighting: the GC kit, or on Pro / Elite the Club Car kit that comes with the premium unit; none on Golfer
    if (s.light) include('lighting', 'Lighting', s.light === 'gc' ? m.lightGc : m.lightPremium);
    // Wheels: the standard choices, then 14" wheels as an upgrade, locked until the visitor turns the 14"
    // upgrade on (`wheelUpgrade`)
    const standardWheels = s.plainRims ? [m.wheelsPlain] : m.wheels[i];
    const upgradeWheels = s.wheels14 ? m.wheels14 : [];
    add({ id: 'wheels', section: 'Wheels and lighting', title: 'Wheels', type: 'single',
        options: [...standardWheels, ...upgradeWheels], upgradeFrom: upgradeWheels.length ? standardWheels.length : undefined });

    // Golf accessories (Golfer 2 and 4): bag cover, sand bottle, and a cooler or a ball and club cleaner each side
    if (s.golfAccessories) {
        const bags = m.bagCover[i];
        if (bags.length > 1) add({ id: 'bagCover', section: 'Accessories', title: 'Bag cover', type: 'single', options: bags, included: true });
        else include('bagCover', 'Bag cover', bags[0]);
        include('sandBottle', 'Sand bottle', m.sandBottle[0]);
        upgrade('sandBottle', 'Sand bottle upgrade', [m.sandBottle[1]]);
        // The left group also stands for the cooler among the quote accessories
        // One pick, as before: a cleaner and a cooler, or two coolers; never two cleaners. The quote still gets a
        // row for each side (the bundle's Accessories 2 and 3), from `quoteRows`. Also stands for the cooler among
        // the quote accessories
        const [cleaner, cooler] = m.golfSide;
        add({ id: 'ballWasher', covers: ['cooler'], section: 'Accessories', title: 'Ball and club cleaner or cooler', type: 'single', included: true,
            hint: 'Included, choose one. One ball and club cleaner per cart', options: m.golfSides,
            quoteRows: {
                [m.golfSides[0]]: [['Golf accessory, left side', cleaner], ['Golf accessory, right side', cooler]],
                [m.golfSides[1]]: [['Golf accessory, left side', cooler], ['Golf accessory, right side', cooler]]
            } });
        add({ id: 'caddyStand', section: 'Accessories', title: 'Caddy stand', type: 'flag', label: 'Add a caddy stand' });
    }

    // Upgrades: the included items' first, then the add-ons
    upgrades.forEach(add);
    if (s.speaker) add({ id: 'audio', section: 'Upgrades', title: 'Audio', type: 'flag', label: m.speaker });
    if (s.proAddOns) add({ id: 'addOns', covers: ['storage'], section: 'Upgrades', title: 'Audio and storage', type: 'multi', options: m.proAddOns });
    if (s.charger) add({ id: 'charging', section: 'Upgrades', title: 'Charging', type: 'flag', label: m.charger });
    if (s.floorMat) add({ id: 'floorMat', section: 'Upgrades', title: 'Floor mat', type: 'flag', label: m.floorMat });
    if (s.speedCode) add({ id: 'speedCode', section: 'Upgrades', title: 'Speed code', type: 'flag', label: m.speedCode });
    if (s.lift) add({ id: 'lift', section: 'Upgrades', title: 'Lift kit', type: 'flag', label: m.lift });
    return groups;
}

// Sub-choices that appear once a parent option is chosen (none on the bundle builds: the bundles price no
// sub-choices; Lifestyle 2 and 4 keep theirs)
function getTempoSubGroups(product, i, o) {
    return isLegacyTempo(product) ? getTempoSubGroupsLegacy(product, i, o) : [];
}

// Fresh choices for a level: the first of each pick-one group, nothing else added
function defaultTempoOptions(product, i) {
    const o = {};
    getTempoOptionGroups(product, i).forEach(g => {
        if (g.type === 'single') o[g.id] = g.startEmpty ? '' : g.bundleDefault || g.options[0];
        if (g.type === 'optional') o[g.id] = '';
        if (g.type === 'multi') o[g.id] = [];
        if (g.type === 'qty') o[g.id] = 0;
        if (g.type === 'flag') o[g.id] = false;
    });
    o.wheelUpgrade = false;
    // Lifestyle 2 and 4's sub-choices (lift add-ons)
    o.liftAddOns = [];
    o.flipSeatColor = '';
    o.sandSide = 'left';
    return o;
}

// Vehicle models referenced by the header menus and pillar pages.
// `slug` links to a PRODUCTS_DATA page when one exists; `image: null` shows a placeholder.
// `label` (optional) is the short name shown in menus and on the pillar pages (e.g. "2 Seater");
// `name` stays the full model name used in quotes and on the model pages. `finderImage` (optional): its photo in the
// cart finder's Seats step, when that differs from the menus' (2026-11-28)
const VEHICLE_MODELS = {
    'g-tempo-2':     { name: 'Golfer 2', label: '2 Seater',            image: 'image/Products/builds/golfer-2-golfer.jpg',                slug: 'golfer-tempo-2', badge: 'Bestseller', finderImage: 'image/Products/builds/finder-golfer-2.jpg' },
    'g-tempo-2-2':   { name: 'Golfer 2+2', label: '2+2 Seater',          image: 'image/Products/builds/golfer-2-2-golfer.jpg',       slug: 'golfer-tempo-2-2', finderImage: 'image/Products/builds/finder-golfer-2-2.jpg' },
    'g-tempo-4':     { name: 'Golfer 4', label: '4 Seater',             image: 'image/Products/builds/golfer-4-golfer.jpg',             slug: 'golfer-tempo-4', finderImage: 'image/Products/builds/finder-golfer-4.jpg' },
    'l-tempo-2':     { name: 'Tempo 2', label: '2 Seater',             image: 'image/Products/builds/lifestyle-2-essential.jpg',                 slug: 'lifestyle-tempo-2', finderImage: 'image/Products/builds/finder-lifestyle-2.jpg' },
    'l-tempo-2-2':   { name: 'Tempo 2+2', label: '2+2 Seater',           image: 'image/Products/Tempo 2+2 - Family.png',     slug: 'lifestyle-tempo-2-2', finderImage: 'image/Products/builds/finder-lifestyle-2-2.jpg' },
    'l-tempo-4':     { name: 'Tempo 4', label: '4 Seater',             image: 'image/Products/builds/lifestyle-4-essential.jpg',             slug: 'lifestyle-tempo-4', finderImage: 'image/Products/builds/finder-lifestyle-4.jpg' },
    'l-tempo-4-2':   { name: 'Tempo 4+2', label: '4+2 Seater',           image: 'image/Products/4 plus2 Lifted.png',         slug: 'lifestyle-tempo-4-2', finderImage: 'image/Products/builds/finder-lifestyle-4-2.jpg' },
    'villager-6':    { name: 'Villager 6',          image: 'image/Products/Villager 6.png',             slug: 'villager-6' },
    'villager-8':    { name: 'Villager 8',          image: 'image/Products/Villager 8 photo.jpg',       slug: 'villager-8' },
    'transporter-4': { name: 'Transporter 4',       image: 'image/Products/Transporter 4 canopy.jpg',   slug: 'transporter-400' },
    'transporter-6': { name: 'Transporter 6',       image: 'image/Products/Transporter 6 canopy.jpg',   slug: null },
    'minibus-14':    { name: 'Minibus 14',          image: 'image/Products/gc-minibus.jpg',             slug: 'minibus-14' },
    // (the 21- and 23-seaters, 2026-12-01, the user's choice; both show the one minibus photo there is, the website audit's)
    'minibus-21':    { name: 'Minibus 21',          image: 'image/Products/Minibus 21-23.jpg',         slug: null },
    'minibus-23':    { name: 'Minibus 23',          image: 'image/Products/Minibus 21-23.jpg',         slug: null },
    'ca300':         { name: 'Carryall 300',        image: 'image/Products/CA300.png',                  slug: 'carryall-300' },
    'ca500':         { name: 'Carryall 500',        image: 'image/Products/CA500.png',                  slug: 'carryall-500' },
    'ca700':         { name: 'Carryall 700',        image: 'image/Products/CA700.png',                  slug: null },
    'amenities':     { name: 'Amenities Cart',      image: 'image/Products/House keeping.png',          slug: null },
    'linen':         { name: 'Linen Cart',          image: null,                                        slug: null },
    'food-delivery': { name: 'Food Delivery Cart',  image: 'image/Products/F&B.png',                    slug: null },
    'engineering':   { name: 'Engineering Cart',    image: null,                                        slug: null },
    'handyman':      { name: 'Tempo Handyman',      image: null,                                        slug: null },
    'landscaping':   { name: 'Landscaping Cart',    image: null,                                        slug: null },
    'cafe-express':  { name: 'Café Express',        image: 'image/Products/Cafe Express.png',           slug: 'cafe-express' },
    'custom':        { name: 'Custom Build',        image: null,                                        slug: null },
    // Certified Pre-owned (2026-12-03, the user's mockup): four layouts, each opening its builder (PRE_OWNED_BASES);
    // the photos are Club Car Precedent renders (2026-12-04)
    'r-tempo-2':     { name: 'Certified Pre-Owned 2-Seater', label: '2 seater', image: 'image/reman/precedent-2.png', slug: 'pre-owned-tempo-2', blurb: 'Compact, agile, and easy to maneuver. Ideal for solo rounds, couples, or quick trips around the estate or resort.' },
    'r-tempo-2-2':   { name: 'Certified Pre-Owned 2+2', label: '2+2 seater', image: 'image/reman/precedent-2-2.png', slug: 'pre-owned-tempo-2-2', blurb: 'Two front seats plus a rear flip-down seat that converts into a flat cargo bed—perfect for carrying extra passengers or gear.' },
    'r-tempo-4':     { name: 'Certified Pre-Owned 4-Seater', label: '4 seater', image: 'image/reman/precedent-4.png', slug: 'pre-owned-tempo-4', blurb: 'All-forward-facing seating for four with extra legroom and a smooth ride. Built for comfortable family cruising and neighborhood drives.' },
    'r-tempo-4-2':   { name: 'Certified Pre-Owned 4+2', label: '4+2 seater', image: 'image/reman/precedent-4-2.png', slug: 'pre-owned-tempo-4-2', blurb: 'Maximum capacity with four forward-facing seats and a rear flip seat for two more—or fold it down for extra cargo space.' }
};

// Certified Pre-owned builders (2026-12-03, the user's choice): one page per layout, built like a Golfer / Lifestyle page
// but with no build step: its colours, seats, canopies and options are those of every build of that layout, Golfer and
// Lifestyle together (allBuilds). Each starts from the model whose photos and renders it shows; the page keeps that
// model's top build (Pro / Elite) as its level, for the photos. Not priced from the Bundles: sales quote it
const PRE_OWNED_BASES = { 'r-tempo-2': 'golfer-tempo-2', 'r-tempo-2-2': 'golfer-tempo-2-2', 'r-tempo-4': 'golfer-tempo-4', 'r-tempo-4-2': 'lifestyle-tempo-4-2' };
Object.entries(PRE_OWNED_BASES).forEach(([key, baseSlug]) => {
    const m = VEHICLE_MODELS[key], base = PRODUCTS_DATA.find(p => p.slug === baseSlug);
    PRODUCTS_DATA.push({ ...base, id: m.slug, slug: m.slug, name: m.name, category: 'Certified Pre-owned', heroProduct: false,
        allBuilds: true, baseSlug, tagline: `Certified pre-owned, ${m.label}.`, description: m.blurb, image: m.image });
    // the base model's colour previews, under this page's name
    if (typeof COLOR_PREVIEW !== 'undefined') Object.keys(COLOR_PREVIEW).filter(k => k === baseSlug || k.startsWith(baseSlug + ':'))
        .forEach(k => { COLOR_PREVIEW[m.slug + k.slice(baseSlug.length)] = COLOR_PREVIEW[k]; });
});

// The lights a pre-owned (Precedent) cart can have (2026-12-04, the user's photos). Names to be confirmed by sales
const PRE_OWNED_LIGHTS = ['Precedent LED light bar', 'Precedent split LED headlights', 'Precedent LED light kit with running lights'];

// The models a pre-owned builder combines: its base model first, then the other line's model of the same layout
function allBuildSources(product) {
    const base = PRODUCTS_DATA.find(p => p.slug === product.baseSlug);
    return [base, ...PRODUCTS_DATA.filter(p => p !== base && !p.allBuilds && isTempoVersion(p) && p.layout === product.layout)];
}

// Every build's names for a slot, each once (top build first): the lines and the Bundles name some the same thing
// differently ("Camello", "Classic Premium Seat Camello"), so one per picture, or for seats and colours per colour words
function allBuildsNames(product, names, slot) {
    const out = [], seen = new Set();
    const key = n => { const v = visualName(slot, n); return slot === 'canopy' ? v : visualWords(slot, v).join(' ') || v; };
    allBuildSources(product).forEach(p => [2, 1, 0].forEach(i => names(p, i).forEach(n => {
        if (seen.has(key(n))) return;
        seen.add(key(n));
        out.push(n);
    })));
    return out;
}

// Every build's option groups as one list: a group in several builds offers all their choices; something included in
// one build and different in another becomes a choice, and included in only some builds an option to add; an upgrade
// of something that became a choice is dropped (the choice holds it), and so is an option another group already offers
const allBuildsCache = {};
function allBuildsGroups(product) {
    const cached = allBuildsCache[product.slug];
    if (cached && cached.catalog === BUNDLE_CATALOG) return cached.groups;
    const values = g => g.type === 'fixed' ? [g.value] : g.type === 'flag' ? [g.label] : (g.options || []);
    const byId = {}, out = [], found = {};
    let builds = 0;
    allBuildSources(product).forEach(p => [2, 1, 0].forEach(i => { builds++; getTempoOptionGroups(p, i).forEach(g => {
        found[g.id] = (found[g.id] || 0) + 1;
        const have = byId[g.id];
        if (!have) { byId[g.id] = { ...g, bundleIds: undefined, ...(g.rims ? { rims: { 12: g.rims[12].map(r => ({ ...r })), 14: g.rims[14].map(r => ({ ...r })) } } : {}) }; out.push(byId[g.id]); return; }
        if (g.id === 'wheels') {
            // the other builds' standard wheels (the 8" steel) and rims; a build without the lift kit lists its wheels by
            // the Bundles' names ("8in"), the same wheels the lift builds list as the builder's, so it adds none
            if (!g.rims || !have.rims) return;
            const std = g.options.filter(n => !parseWheel(n) && !have.options.includes(n));
            const at = have.options.findIndex(n => parseWheel(n));
            have.options = [...have.options.slice(0, at), ...std, ...have.options.slice(at)];
            have.upgradeFrom += std.length;
            have.labels = { ...g.labels, ...have.labels };
            // (the cards show each build's allowed wheels: standard, and once lifted)
            if (g.allowed && have.allowed) have.allowed = { std: [...new Set([...have.allowed.std, ...g.allowed.std])], up: [...new Set([...have.allowed.up, ...g.allowed.up])] };
            [12, 14].forEach(size => (g.rims[size] || []).forEach(r => {
                const own = have.rims[size].find(x => x.rim === r.rim);
                if (!own) have.rims[size] = [...have.rims[size], r];
                else own.tires = [...new Set([...own.tires, ...r.tires])];
            }));
            return;
        }
        const add = values(g).filter(n => !values(have).includes(n));
        if (!add.length || have.type === 'flag') return;
        if (have.type === 'fixed') Object.assign(have, { type: 'single', included: true, options: [have.value, ...add], value: undefined });
        else have.options = [...have.options, ...add];
    }); }));
    const optional = out.map(g => g.type === 'fixed' && found[g.id] < builds ? { ...g, type: 'flag', label: g.value, value: undefined } : g);
    const offered = g => optional.some(x => x !== g && (x.options || []).includes(g.label));
    const groups = optional.filter(g => !(g.replaces && byId[g.replaces] && byId[g.replaces].type === 'single')
        && !(g.type === 'flag' && byId[g.id].type === 'fixed' && offered(g)))
        // (2026-12-04, the user's choice) no cooler count; and the Precedent's own lights, not the Tempo's
        .filter(g => g.id !== 'cooler')
        .map(g => g.id === 'lighting' ? { ...g, type: 'single', included: true, options: PRE_OWNED_LIGHTS, value: undefined, bundleDefault: undefined, labels: undefined, title: 'Headlight', part: 'upgrades', order: -1,
            optionLock: (_, o) => (o.alpha ? 'The Alpha body has its own lights' : '') } : g);
    // (2026-12-04, the user's choice) the Alpha body upgrade: it comes with its own lights, so the Precedent lights are
    // off while it's on, and in its own finish, so there are no colours to choose. Chosen first, above the colours
    // (renderPreOwnedBody), so not listed under Upgrades
    groups.push({ id: 'alpha', section: 'Upgrades', title: 'Alpha body', type: 'flag', label: 'Upgrade to Alpha', part: 'body', clears: 'lighting' });
    allBuildsCache[product.slug] = { catalog: BUNDLE_CATALOG, groups };
    return groups;
}

// Menu hierarchy: pillar -> subcategory -> group -> model keys. Drives the header dropdowns, the mobile
// drawer, the Cart page tab sub-menus and the pillar landing pages. `links` add extra menu entries that
// jump to a section of the pillar page; `enquiry` adds a business enquiry prompt to a subcategory.
// `parent` puts a pillar under another one in the header (The Golfer and Lifestyle sit under Private Golf
// Carts); a subcategory's `page` links its section to that pillar's own page.
const NAV_SEGMENTS = [
    {
        id: 'private',
        label: 'Private Golf Carts',
        category: null,
        tagline: 'Golf carts for the course, the village and home.',
        description: 'Golfer carts for regular golf, and Lifestyle carts for family transport and life around a private property.',
        image: 'image/Hero/fam-hero.jpeg',
        subcategories: [
            { id: 'golfer', label: 'The Golfer', page: 'golfer', groups: [{ label: 'The Golfer', items: ['g-tempo-2', 'g-tempo-2-2', 'g-tempo-4'] }] },
            { id: 'lifestyle', label: 'Lifestyle & Private Use', page: 'lifestyle', groups: [{ label: 'Lifestyle & Private Use', items: ['l-tempo-2', 'l-tempo-2-2', 'l-tempo-4', 'l-tempo-4-2'] }] }
        ]
    },
    {
        id: 'golfer',
        parent: 'private',
        label: 'The Golfer',
        category: 'The Golfer',
        tagline: 'Built around the way you play.',
        description: 'A personal cart for regular golf. Golfer 2, Golfer 2+2 and Golfer 4, each in Golfer, Scratch and Pro builds.',
        image: 'image/Products/Premium.png',
        version: 'golfer',
        links: [{ label: 'Compare Golfer / Scratch / Pro', anchor: 'compare' }],
        subcategories: [
            { id: 'models', label: 'Models', groups: [{ label: 'Models', items: ['g-tempo-2', 'g-tempo-2-2', 'g-tempo-4'] }] }
        ]
    },
    {
        id: 'lifestyle',
        parent: 'private',
        label: 'Lifestyle & Private Use',
        category: 'Lifestyle & Private Use',
        tagline: 'Mobility for homes, villages, estates and farms.',
        description: 'Essential, Signature and Elite builds with optional upgrades, for family transport and life around a private property.',
        image: 'image/Products/Tempo 2+2 - Family.png',
        version: 'lifestyle',
        links: [{ label: 'Compare builds', anchor: 'compare' }], // (Explore lifted packages went with its section, 2026-12-02)
        subcategories: [
            // menuHeading: false: the dropdown lists the models without a 'Models' heading above them
            { id: 'models', label: 'Models', menuHeading: false, groups: [{ label: 'Models', items: ['l-tempo-2', 'l-tempo-2-2', 'l-tempo-4', 'l-tempo-4-2'] }] }
        ]
    },
    {
        id: 'resort',
        label: 'Resorts & Hospitality',
        // (2026-12-02, the user's choice) a centred hero that fits the screen, like Service and Parts, then the carts
        // with a side menu that shows one group at a time
        sideMenu: true,
        category: 'Resort & Hospitality',
        tagline: 'Guest transport and daily property operations.',
        description: 'Match the vehicle to passenger flow, luggage and daily operating conditions, then add utility and fit-to-task builds for the jobs behind the scenes.',
        image: 'image/Products/Villager 8.png',
        subcategories: [
            {
                id: 'guest-transportation',
                label: 'Guest Transportation',
                enquiry: 'Tell us your passenger demand, route, terrain, luggage needs and operating hours. We will recommend a suitable transport setup.',
                groups: [{ label: 'Guest Transportation', items: ['villager-6', 'villager-8', 'transporter-4', 'transporter-6', 'minibus-14', 'minibus-21', 'minibus-23'] }]
            },
            {
                id: 'utility-operations',
                label: 'Utility & Operations',
                intro: 'Start with the job. Select the vehicle and equipment around it.',
                groups: [{ label: 'Utility & Operations', items: ['ca300', 'ca500', 'ca700'] }]
            },
            {
                id: 'fit-to-task',
                label: 'Fit-to-Task',
                enquiry: 'Need a cart for a specific job? Tell us what it needs to carry and where it will operate.',
                groups: [{ label: 'Fit-to-Task', items: ['amenities', 'linen', 'food-delivery', 'engineering', 'handyman', 'landscaping', 'cafe-express', 'custom'] }]
            }
        ]
    },
    {
        id: 'remanufactured',
        label: 'Certified Pre-owned',
        category: null,
        tagline: 'A clear value offering.',
        description: 'Rebuilt golf and lifestyle carts, with utility where available. Each unit is quoted with its seating layout, rebuild scope, battery type and condition, included equipment, warranty terms and available upgrades.',
        image: 'image/Products/reman 4.png',
        // The page's hero (2026-11-19): three rebuilt carts, the middle one in front (renderPhotoTrio)
        heroTrio: [
            { src: 'image/reman/reman-red.jpg', alt: 'A rebuilt red Tempo, lifted, with off-road tires, alloy wheels and a chrome grille' },
            { src: 'image/reman/reman-silver.jpg', alt: 'A rebuilt silver Precedent four-seater with striped seats, and its dashboard' },
            { src: 'image/reman/reman-blue.jpg', alt: 'A rebuilt blue Precedent with a rear flip seat and black roof, and its dashboard' }
        ],
        subcategories: [
            {
                id: 'available-units',
                label: 'Available Builds',
                intro: 'Availability changes as units are rebuilt. Ask for the current units, photos and rebuild details.',
                groups: [{ label: 'Available Builds', items: ['r-tempo-2', 'r-tempo-2-2', 'r-tempo-4', 'r-tempo-4-2'] }]
            }
        ]
        // The Coming soon parts (Cart Market banner, Sell your cart section and menu item) were taken out (2026-12-01, the user's choice)
    }
];

// Header navigation order from the website review (30 Oct 2026): private carts first, then fleet, custom
// builds, resort, rebuilt carts, aftersales, parts and stories. Home is the logo (2026-12-09).
const MAIN_NAV = [
    { segment: 'private' },
    { label: 'Fleet Solutions', href: 'fleet/', page: 'solutions' },
    // Custom Carts hidden for now (2026-12-01, the user's choice)
    // { label: 'Custom Carts', href: 'custom-carts/', page: 'custom-carts' },
    { segment: 'resort' },
    { segment: 'remanufactured' },
    { label: 'Service', href: 'service/', page: 'service', menu: 'service' }, // was Service and Parts (2026-12-09, the user's choice)
    // Its own menu and page (2026-12-09, the user's choice): it was a path under Service
    { label: 'Parts & Accessories', href: 'parts/', page: 'parts' },
    { label: "Stories & FAQ's", href: 'blog/', page: 'blogs' }
];

// Primary action for individual buyers: start on the hero product's build selector
function buildYourCart() {
    navigateTo('product-details', 'golfer-tempo-2');
    setTimeout(() => scrollToDetailSection('build'), 350);
}

// ==========================================
// HOMEPAGE CONTENT
// ==========================================

// The range as one group photo: the four families standing together, largest to smallest, each sized by
// its real height (about 2.4 m, 2.0 m, 1.9 m and 1.8 m) on one ground line. Photos are the product
// cut-outs trimmed to the cart (image/lineup/). Positions are percentages of a 3.57 : 1 stage; each cart
// overlaps the next slightly, and later carts sit in front, so every cart's front stays visible.
// Five families since 2026-11-17 (the Transporter, cut out by scripts/cut-lineup.mjs): all at 80% of their former
// size so the five fit, on a lower 4.46 : 1 strip (.lineup-range); width = height x the photo's aspect / 4.46
// One row since 2026-11-19 (after a two-row formation the same day): side by side on one ground line, no overlap,
// each sized by its real height, on a 5.17 : 1 stage (.lineup-range). left, width and height are percentages of the
// stage; the photos keep their shape and stand on their slot's bottom edge
const HOME_LINEUP = [
    { name: 'Minibus', seats: '14, 21 and 23 seats', image: 'image/lineup/minibus.png', slug: 'minibus-14', left: 0.5, width: 25.3, height: 85 },
    { name: 'Villager', seats: '6 to 8 seats', image: 'image/lineup/villager.png', slug: 'villager-8', left: 26.8, width: 20.8, height: 71 },
    { name: 'Transporter', seats: '4 seats with cargo bed and 6 seats ', image: 'image/lineup/transporter-roof.png', slug: 'transporter-400', left: 48.6, width: 18.6, height: 67 },
    { name: 'Carryall', seats: '2 seats and a cargo bed', image: 'image/lineup/carryall.png', slug: 'carryall-500', left: 68.2, width: 17.9, height: 67 },
    { name: 'Tempo', seats: '2 to 6 seats', image: 'image/lineup/tempo.png', slug: 'golfer-tempo-2', left: 87.1, width: 12.4, height: 64 }
];

// Shop by use, in the review's order. Private Golf Carts leads with the largest photo; Rebuilt is a text-led strip (see renderHomeUses)
const HOME_USES = {
    private: { image: 'image/Banners/golf.jpg', alt: 'Green Tempo 2+2 with beige seats on a fairway', width: 1800, height: 1239 },
    golfer: { image: 'image/Banners/golf.jpg', alt: 'Green Tempo 2+2 with beige seats on a fairway', width: 1800, height: 1239 },
    lifestyle: { image: 'image/Banners/personal.jpg', alt: 'Two golfers greeting each other beside a white Tempo 2', width: 990, height: 960 },
    resort: { image: 'image/Banners/resort.jpg', alt: 'Cream guest shuttle parked at a resort entrance', width: 1800, height: 1399 }
};



// lat / lon from OpenStreetMap: Manila and Clark match the building; Cebu (Casuntingan) and Laguna
// (Pulong Santa Cruz) match the neighbourhood, so the site shows them to 2 decimals (about 1 km)
const BRANCHES = [
    {
        name: 'Manila Branch',
        city: 'Manila', region: 'Metro Manila', lat: 14.5857, lon: 120.9947,
        address: '1877 Honda Cars Manila Building, Paz M. Guazon St. cor Pres. Quirino Ave. Paco, Manila, 1007 National Capital Region',
        phones: ['(02) 7745-5089', '(+63) 999 997 7688', '(+63) 917 631 2184']
    },
    {
        name: 'Cebu Branch',
        city: 'Mandaue City', region: 'Cebu', lat: 10.3453, lon: 123.9305,
        address: 'Unit 301 Clotilde Commercial Center, ML Quezon Ave., Casuntingan, Mandaue City, 6014 Cebu',
        phones: ['(+63) 917 310 5239']
    },
    {
        name: 'Laguna Branch',
        city: 'Santa Rosa', region: 'Laguna', lat: 14.2776, lon: 121.0835,
        address: 'Nissan Technopark, Purok 5 NMPI Rd, City of Santa Rosa, Laguna',
        phones: []
    },
    {
        name: 'Clark Branch',
        city: 'Clark Freeport Zone', region: 'Pampanga', lat: 15.1742, lon: 120.5309,
        address: 'Unit 16E-F, Philexcel Business Park, M.A. Roxas Highway, Clark Freeport Zone, Pampanga',
        phones: []
    }
];

// DRAFT answers built only from facts already on the site; review before publishing
const HOME_FAQS = [
    { q: 'Which golf cart is right for me?', a: 'It depends on where you will drive and how many people you carry. Two-seaters suit golf and personal errands, 2+2 models add rear-facing seats for family and friends, and 6 to 14 seat shuttles are built for moving groups. Our team can recommend a model for your property.' },
    { q: 'Do you supply fleets for resorts, golf courses, and townships?', a: 'Yes. We supply guest transport, people movers, and utility vehicles for resorts, golf courses, industrial sites, and townships, including fit-to-task builds such as F&B and laundry carts.' },
    { q: 'How do I charge an electric golf cart?', a: 'Our carts charge from a standard 110V/220V outlet. For best battery life, charge after every use instead of waiting for the battery to run low.' },
    { q: 'Can I customize colors, seats, and accessories?', a: 'Yes. Choose from body colors, premium seats, lighting, enclosures, audio, and more from our genuine accessory range. Mention your preferences when you request a quote.' },
    { q: 'Do you offer after-sales service and parts?', a: 'Yes. Our service team handles inspections, battery and electrical checks, and repairs, and we stock spare parts and accessories. Visit our Service page or contact a branch to book.' },
    { q: 'Where can I see the carts in person?', a: 'Visit any of our branches in Manila, Cebu, Laguna (Santa Rosa) or Pampanga (Clark). You can also request a quote and our team will arrange a viewing for you.' }
];

// Scrolls to a homepage section, navigating home first when needed
function goToHomeSection(sectionId) {
    const scroll = () => {
        const target = document.getElementById(sectionId);
        if (target) target.scrollIntoView({ behavior: scrollBehavior() });
    };
    if (currentPage === 'home') {
        scroll();
    } else {
        navigateTo('home');
        setTimeout(scroll, 400);
    }
}

// Opens the Fleet page at its proposal form (the fleet and resort delivery stories' buttons)
function goToFleetProposal() {
    navigateTo('solutions');
    setTimeout(() => {
        const form = document.getElementById('fleet-proposal');
        if (form) form.scrollIntoView({ behavior: scrollBehavior() });
    }, 400);
}

// Quote requests are saved in Supabase (recordQuote in account.js); the database then has the customer and the
// staff emailed (google-apps-script/golfcarts-mail.gs). Resolves false when the request couldn't be saved
async function sendQuoteRequest(form, fields, slug) {
    const button = form.querySelector('button[type="submit"]');
    if (button) button.disabled = true;
    try {
        const { error } = await recordQuote(fields, slug);
        if (error) throw error;
        return true;
    } catch (err) {
        showToast('Your request could not be sent. Please call (02) 7745-5089 or email info@golfcarts.ph.');
        return false;
    } finally {
        if (button) button.disabled = false;
    }
}

// --- Before a cart quote is sent (2026-11-18): the Lift Kit offer; after: the request-sent message ---
// The offer shows for a Tempo that isn't lifted and has no lift kit chosen yet, and whose build has a lift kit (in
// the bundles, when its build is there). Upgrade adds the row "Lift kit" and, from the bundles, the lift kit option's
// id, so the quotation takes exactly its parts; Continue sends it as it is; the close button (or Esc) goes back to the
// form without sending
const LIFT_OFFER = { row: 'Lift kit', value: 'GC premium lift kit', image: 'image/Options/lift-gc-35.jpg' };

// The build's lift kit in the bundles ({ id, option }); null when the build isn't in the bundles; false when it is
// there without a lift kit (then there's nothing to offer)
function liftBundleOption(product, rows) {
    const build = (rows.find(([k]) => k === 'Build') || [])[1];
    const i = build && isTempoVersion(product) ? TEMPO_LINES[product.version].levels.findIndex(l => l.name === build) : -1;
    if (i < 0 || !catalogBuild(product, i)) return null;
    const o = (catalogOptions(product, i, 'lift kit upgrade') || [])[0];
    return o ? { id: o.id, option: o.option } : false;
}

function liftOffer(slug, rows) {
    const product = PRODUCTS_DATA.find(p => p.slug === slug);
    if (!product || !isTempoVersion(product) || /lift/i.test(`${product.slug} ${product.name}`)) return null;
    if ((rows || []).some(([label, value]) => /lift/i.test(`${label} ${value}`) && !/^no\b|none/i.test(String(value)))) return null;
    const bundle = liftBundleOption(product, rows || []);
    return bundle === false ? null : { bundle };
}

let requestDialogDone = null;
function requestDialog(html, labelledBy) {
    let box = document.getElementById('request-dialog');
    if (!box) {
        box = document.createElement('div');
        box.id = 'request-dialog';
        box.className = 'fixed inset-0 z-[60] hidden overflow-y-auto bg-[rgba(21,23,20,0.6)] p-4 flex items-center';
        box.onclick = e => { if (e.target === box) closeRequestDialog(null); };
        document.body.appendChild(box);
    }
    box.innerHTML = `<div role="dialog" aria-modal="true" aria-labelledby="${labelledBy}" class="request-dialog relative w-full max-w-md mx-auto bg-paper border border-line">
        <button type="button" onclick="closeRequestDialog(null)" class="absolute top-2 right-2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-paper/90 text-ink" aria-label="Close">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>${html}</div>`;
    box.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    const focus = box.querySelector('[data-autofocus]') || box.querySelector('button');
    if (focus) setTimeout(() => focus.focus(), 0);
    return new Promise(resolve => { requestDialogDone = resolve; });
}

function closeRequestDialog(answer) {
    const box = document.getElementById('request-dialog');
    if (!box || box.classList.contains('hidden')) return;
    box.classList.add('hidden');
    // The quote pop-up underneath keeps the page from scrolling while it's open
    if (!document.querySelector('#quote-modal:not(.hidden)')) document.body.classList.remove('overflow-hidden');
    const done = requestDialogDone;
    requestDialogDone = null;
    if (done) done(answer);
}
// First, and only this pop-up: Esc mustn't also close the quote form under it
document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !document.querySelector('#request-dialog:not(.hidden)')) return;
    e.stopImmediatePropagation();
    closeRequestDialog(null);
}, true);

// Resolves 'upgrade', 'continue', or null (closed: don't send)
function askLiftUpgrade() {
    return requestDialog(`
        <img src="${LIFT_OFFER.image}" alt="The GC Premium lift kit fitted under a Club Car Tempo" class="w-full aspect-[900/425] object-cover block">
        <div class="p-6 space-y-3">
            <h2 id="lift-offer-title" class="type-md text-ink">Want to upgrade with a Lift Kit?</h2>
            <p class="text-sm text-ink-2 leading-relaxed">The GC Premium lift kit raises your cart for more ground clearance, a bolder stance and room for bigger wheels. We'll include it in your quotation.</p>
            <div class="flex flex-wrap gap-3 pt-2">
                <button type="button" onclick="closeRequestDialog('upgrade')" class="btn btn-primary" data-autofocus>Upgrade</button>
                <button type="button" onclick="closeRequestDialog('continue')" class="btn btn-outline">Continue</button>
            </div>
        </div>`, 'lift-offer-title');
}

// Asks, and on Upgrade adds the lift kit to the rows (and its bundle option's id to ids). False: closed, don't send
async function offerLiftKit(slug, rows, ids) {
    const offer = liftOffer(slug, rows);
    if (!offer) return true;
    const answer = await askLiftUpgrade();
    if (!answer) return false;
    if (answer === 'upgrade') {
        rows.push([LIFT_OFFER.row, offer.bundle ? offer.bundle.option : LIFT_OFFER.value]);
        if (offer.bundle) ids.push(offer.bundle.id);
    }
    return true;
}

// The request-sent message, in place of a toast: what happens next and the reference to quote
function showRequestSent(reference, next) {
    requestDialog(`
        <div class="p-7 text-center space-y-3">
            <span class="request-sent-mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.25"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
            <h2 id="request-sent-title" class="type-md text-ink">Request sent successfully</h2>
            <p class="text-sm text-ink-2">Your reference is <b class="text-ink">${attrText(reference)}</b>.</p>
            <p class="text-sm text-mute leading-relaxed">We emailed you a confirmation. ${attrText(next)}</p>
            <div class="pt-2"><button type="button" onclick="closeRequestDialog(null)" class="btn btn-primary" data-autofocus>Done</button></div>
        </div>`, 'request-sent-title');
}

async function handleHomeQuoteSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    const model = form.querySelector('#hq-model');
    const modelName = model ? model.options[model.selectedIndex].textContent : '';
    const rows = [['Model', modelName]];
    if (!await offerLiftKit(model && model.value, rows, [])) return;
    const reference = await quoteReference('QT');
    const sent = await sendQuoteRequest(form, {
        reference, source: 'Home form', name: data.get('name'), email: data.get('email'), phone: data.get('phone'),
        model: modelName, quantity: data.get('quantity'), branch: data.get('branch'), notes: data.get('notes'),
        rows: JSON.stringify(rows)
    }, model && model.value);
    if (!sent) return;
    form.reset();
    showRequestSent(reference, 'Our sales team will send your quotation.');
}

// Customer quotes on the About page

const TESTIMONIALS_DATA = [
    {
        quote: "Club cars are great. Good quality carts with great after sales service from golfcarts.ph. Company of choice to deal with.",
        author: "Anil Sehwani"
    },
    {
        quote: "We used a gas cart for quite some time before making the switch to the electric club car...moving around the course became more peaceful, less problematic, and generally more enjoyable. The cart looks really good too!",
        author: "BJ Imperial"
    }
];

// Blog Articles Data
const BLOGS_DATA = [
    {
        slug: 'club-car-asia-awards-2024',
        title: 'Two 2024 Club Car Asia Awards for SJK Guahan',
        category: 'Company News',
        date: '2026-11-07',
        image: 'image/Stories/club-car-asia-best-marketing-2024.jpg',
        imageAlt: 'The SJK Guahan team on stage under the 2024 Club Car Asia Best Marketing Award screen, holding the trophy.',
        isPhoto: true,
        excerpt: 'SJK Guahan, doing business as Golf Cart PH, received the Best Marketing Award and an Excellent Performance Award from Club Car Asia.',
        content: [
            'SJK Guahan Inc, doing business as Golf Cart PH, was recognized twice at the 2024 Club Car Asia awards.',
            'The company received the 2024 Club Car Asia Best Marketing Award. It also received the 2024 Club Car Asia Excellent Performance Award for UV, shared with E-Plus Co Ltd and Trans-Pacific Links Japan Co., Ltd.',
            'These sit alongside two earlier recognitions from Club Car: the 2022 Breakthrough Award and the 2023 Black & Gold Partner plaque.'
        ],
        galleryGrid: 'sm:grid-cols-[3fr_2fr]',
        gallery: [
            { src: 'image/Stories/club-car-asia-excellent-performance-2024.jpg', alt: 'Representatives of E-Plus, SJK Guahan and Trans-Pacific Links Japan on stage with their 2024 Club Car Asia Excellent Performance Award trophies.' },
            { src: 'image/Stories/sjk-guahan-club-car-awards.jpg', alt: 'SJK Guahan\'s four Club Car awards on a wooden table: Best Marketing, Excellent Performance, the 2022 Breakthrough Award and the 2023 Black and Gold Partner plaque.' }
        ]
    },
    {
        slug: 'philippine-hospitality-summit-2026',
        title: 'Golfcarts.ph at the 9th Philippine Hospitality Summit',
        category: 'Events',
        date: '2026-02-12',
        image: 'image/Stories/hospitality-summit-2026-stand.jpg',
        imageAlt: 'The Golfcarts.ph stand at the summit: a cream Club Car Villager on a blue carpet with Club Car flags, brochures and a putting mat.',
        isPhoto: true,
        excerpt: 'We joined the summit at City of Dreams Manila as an exhibitor sponsor, with a Club Car Villager and a putting challenge at our stand.',
        content: [
            'Golfcarts.ph was an exhibitor sponsor at the 9th Philippine Hospitality Summit, held on February 11 and 12, 2026 at City of Dreams Manila. The theme was Hospitality Forward: Embracing Innovation, AI, and Sustainability in a Competitive Era.',
            'Our stand featured a Club Car Villager, with brochures and our team on hand to talk with visitors.',
            'Visitors could also try our One Putt Challenge: register, take one putt, and sink it to win a prize.'
        ],
        gallery: [
            { src: 'image/Stories/hospitality-summit-2026-putting.jpg', alt: 'A visitor takes a putt on the mat beside the Villager while others watch.' },
            { src: 'image/Stories/hospitality-summit-2026-welcome.jpg', alt: 'A handshake beside the Villager at the Golfcarts.ph and Club Car stand.' },
            { src: 'image/Stories/hospitality-summit-2026-cart-front.jpg', alt: 'The front of the Club Car Villager with the Golfcarts.ph name on its cowl.' },
            { src: 'image/Stories/hospitality-summit-2026-session.jpg', alt: 'A speaker presents on stage to a seated audience at the summit.' },
            { src: 'image/Stories/hospitality-summit-2026-entrance.jpg', alt: 'The Grand Ballroom entrance with the 9th Philippine Hospitality Summit banner and sponsor boards.' }
        ]
    },
    {
        slug: 'club-car-service-training-2026',
        title: 'Club Car Service Training for Our Team',
        category: 'Company News',
        date: '2026-05-20',
        image: 'image/Stories/service-training-2026-team.jpg',
        imageAlt: 'The Golfcarts.ph service team in uniform, standing with a blue and a white Club Car cart between two Club Car flags.',
        isPhoto: true,
        excerpt: 'Our service team spent the day on new products, battery diagnostics and hands-on work around the carts.',
        content: [
            'Our service team sat down for a Club Car service training on May 20, 2026.',
            'The agenda covered new products and service guidance, including wiring diagrams, battery diagnostic tools, common faults and the warranty process.',
            'The team then gathered around the carts for hands-on work, looking closely at the battery compartment and going over a new cart together.'
        ],
        gallery: [
            { src: 'image/Stories/service-training-2026-class.jpg', alt: 'The service team, seen from behind in yellow Service shirts, listening to a trainer beside a screen showing the training agenda.' },
            { src: 'image/Stories/service-training-2026-battery.jpg', alt: 'The trainer points out parts in the open battery compartment of a cart.' },
            { src: 'image/Stories/service-training-2026-wiring.jpg', alt: 'The trainer looks over the battery wiring of a cart, with the team gathered close.' },
            { src: 'image/Stories/service-training-2026-cart.jpg', alt: 'The team gathered around a new blue Club Car cart in the workshop.' },
            { src: 'image/Stories/service-training-2026-group.jpg', alt: 'Six people from the training together in front of the SJK Guahan sign.' }
        ]
    },
    {
        slug: 'philippine-golfcon-2026',
        title: 'Golfcarts.ph at Philippine GolfCon 2026',
        category: 'Events',
        date: '2026-03-14',
        image: 'image/Stories/golfcon-2026-stand.jpg',
        imageAlt: 'The Golfcarts.ph and Club Car stand at GolfCon 2026, with colored cart bodies, wheels and tires, seats and a branded counter.',
        isPhoto: true,
        excerpt: 'We brought Club Car carts and custom options to the golf convention at the Manila Marriott Hotel.',
        content: [
            'Golfcarts.ph exhibited at Philippine GolfCon 2026, which opened on March 14 at the Manila Marriott Hotel.',
            'Our stand showed Club Car golf carts alongside custom options: colored body panels, wheels and tires, and seats.',
            'Visitors could talk with our team and sign up with a QR code at the counter.'
        ],
        gallery: [
            { src: 'image/Stories/golfcon-2026-sign.jpg', alt: 'Large lit letters spelling GolfCon 2026 in the hotel hallway.' },
            { src: 'image/Stories/golfcon-2026-carts.jpg', alt: 'A blue-gray Club Car cart with tan seats beside a white lifted cart at the stand.' },
            { src: 'image/Stories/golfcon-2026-cart.jpg', alt: 'A blue-gray Club Car cart with black wheels on green turf at the stand.' },
            { src: 'image/Stories/golfcon-2026-team.jpg', alt: 'Four members of the team behind the Golfcarts.ph counter with its QR sign-up card.' }
        ]
    },
    {
        slug: 'ateneo-arthaland-minibus',
        title: 'Two Club Car Minibuses for Ateneo, a Donation from Arthaland',
        category: 'Company News',
        date: '2026-02-06',
        image: 'image/Stories/ateneo-minibus-pair.jpg',
        imageAlt: 'Two blue and white Club Car Minibuses with Ateneo and Arthaland on their windshields.',
        isPhoto: true,
        excerpt: 'Two blue and white Club Car Minibuses carry the Ateneo and Arthaland names, marked as a donation from Arthaland.',
        content: [
            'Two Club Car Minibuses in blue and white carry the Ateneo and Arthaland names on their windshields. Along the side, each is marked as a donation from Arthaland.',
            'The open-sided Minibus seats its passengers in rows, and it is part of the Club Car range we offer.'
        ],
        gallery: [
            { src: 'image/Stories/ateneo-minibus-road.jpg', alt: 'A blue and white Minibus with passengers on board, driving past parked cars under the trees.' },
            { src: 'image/Stories/ateneo-minibus-side.jpg', alt: 'A close view of a Minibus wheel and the Club Car Minibus badge on its side.' },
            { src: 'image/Stories/ateneo-minibus-parked.jpg', alt: 'The two Minibuses parked side by side under a covered stop.' },
            { src: 'image/Stories/ateneo-minibus-team.jpg', alt: 'Five people standing together in front of the two Minibuses.' }
        ]
    },
    // Fleet deliveries (2026-12-03, the user's "Article of Delivery of Fleets"): on the Fleet page's "Our fleet deliveries" too.
    // No delivery dates were given, so they show none (The Orchard's banner dates its turnover July 5, 2023)
    ...[
        { slug: 'alabang-country-club-fleet', club: 'Alabang Country Club', title: 'A Refined Fleet Upgrade for Alabang Country Club',
            image: 'image/Stories/fleet-alabang-country-club.jpg', imageAlt: 'A row of new white Club Car carts with clear windshields, parked at Alabang Country Club.',
            excerpt: 'Custom fleet equipped with lithium batteries and magnetic bag covers.',
            content: [
                'Golf Carts PH proudly delivers a customized fleet to Alabang Country Club, featuring carts equipped with modern lithium battery technology and practical magnetic bag covers.',
                'Combining improved battery performance with thoughtful functional additions, these carts are configured to provide a more convenient and dependable experience on the course. The lithium battery configuration offers a modern alternative to traditional power systems, while the magnetic bag covers provide added convenience and protection for golfers\' equipment.',
                'A delivery that brings together performance, functionality, and the standards expected of a premier golf destination.'
            ] },
        { slug: 'vista-country-club-fleet', club: 'The Vista Country Club', title: 'Designed for Convenience at The Vista Country Club',
            image: 'image/Stories/fleet-vista-country-club.jpg', imageAlt: 'Five white Club Car carts numbered 008, 003, 052, 010 and 027 with The Vista Country Club logo, parked at the clubhouse entrance.',
            excerpt: 'Custom-configured fleet fitted with dedicated caddie carriers.',
            content: [
                'Golf Carts PH delivers a specially configured fleet to The Vista Country Club, featuring carts fitted with dedicated caddie carriers.',
                'Designed with course operations and convenience in mind, the additional carrier configuration provides a practical solution for transporting caddie equipment and essentials around the property. This functional addition helps support the day-to-day requirements of golf course operations while maintaining the comfort and versatility of the carts.',
                'A tailored fleet delivery designed to complement the needs of the club and its golfing community.'
            ] },
        { slug: 'the-country-club-fleet', club: 'The Country Club', title: 'A Distinctive Finish for The Country Club',
            image: 'image/Stories/fleet-the-country-club.jpg', imageAlt: 'A long row of Club Car carts in a dark chameleon paint finish with tan seats, parked beside the course.',
            excerpt: 'Custom fleet finished in signature chameleon paint.',
            content: [
                'Golf Carts PH proudly delivers a customized fleet to The Country Club, featuring a special chameleon paint finish that gives the carts a distinctive and eye-catching appearance.',
                'The unique paint treatment creates a dynamic color-shifting effect, allowing the carts to display varying tones depending on the lighting and viewing angle. This specialized finish adds an exclusive touch to the fleet, setting it apart from standard golf cart configurations.',
                'A statement in personalization and craftsmanship, bringing a distinctive visual identity to the club\'s golf cart fleet.'
            ] },
        { slug: 'orchard-golf-country-club-fleet', club: 'The Orchard Golf and Country Club', title: 'A Fleet That Reflects The Orchard\'s Identity',
            image: 'image/Stories/fleet-orchard-golf-country-club.jpg', imageAlt: 'A row of green Club Car carts with The Orchard crest under the clubhouse canopy, below a banner for the turnover of 30 new Club Car golf carts.',
            excerpt: 'All-green custom fleet matched to the club\'s official colors.',
            content: [
                'Golf Carts PH delivers a specially customized fleet to The Orchard Golf & Country Club, featuring an all-green paint configuration designed to complement the club\'s established visual identity.',
                'Finished in a consistent green exterior, the carts are customized to harmonize with The Orchard\'s recognizable branding and lush golf course surroundings. Beyond their functionality on the course, the matching finish gives the fleet a cohesive and polished appearance that reflects the property\'s character.',
                'A customized delivery that brings together visual consistency, thoughtful design, and the distinctive identity of one of the country\'s premier golf destinations.'
            ] }
    ].map(p => ({ ...p, category: 'Fleet Delivery', isPhoto: true })),
    {
        slug: 'choosing-the-right-golf-cart',
        title: 'How to Choose the Right Golf Cart for Your Needs',
        category: 'Buying Guide',
        kind: 'guide',
        date: '2026-09-15',
        image: 'image/Products/Tempo 2+2 - Family - Sangria Red.png',
        excerpt: 'Personal, resort, commercial or golf course use? Here is what to consider before you pick a model.',
        content: [
            'Start with how the cart will be used. A family cart for a gated subdivision needs comfort and safety features, while a resort shuttle needs seating capacity and a smooth, quiet ride.',
            'Next, count your passengers. Two-seaters suit golf and personal errands, 2+2 models add rear-facing seats for family and friends, and 6 to 14 seat shuttles are built for moving groups.',
            'Finally, think about terrain. Lifted models handle gravel roads and unpaved trails, while standard models are ideal for paved paths and fairways.'
        ]
    },
    {
        slug: 'electric-cart-battery-care',
        title: 'Battery Care Tips to Keep Your Electric Cart Running Longer',
        category: 'Maintenance',
        kind: 'guide',
        date: '2026-08-28',
        image: 'image/Products/Villager 6.png',
        excerpt: 'Simple charging and storage habits that protect your battery and keep your fleet on the road.',
        content: [
            'Charge after every use instead of waiting for the battery to run low. Regular charging keeps the battery healthy and ready for the next trip.',
            'Store your cart in a cool, shaded place. Heat is one of the biggest causes of battery wear.',
            'Schedule regular check-ups with our service team so small issues are caught before they become costly repairs.'
        ]
    },
    {
        slug: 'resort-guest-mobility',
        title: 'Elevating the Guest Experience with Resort Shuttles',
        category: 'Resort',
        kind: 'guide',
        date: '2026-08-10',
        image: 'image/Products/Villager 8.png',
        excerpt: 'Quiet, eco-friendly shuttles help resorts move guests comfortably between villas, pools and restaurants.',
        content: [
            'First impressions matter. A quiet, comfortable shuttle from the lobby to the villa sets the tone for a guest\'s whole stay.',
            'Electric shuttles produce zero emissions on site, which keeps pathways quiet and gardens clean.',
            'With options from 4+2 lifted carts to 8-seat Villagers, resorts can match vehicles to every route on the property.'
        ]
    }
];

// Stories and Guides are edited in the admin (site_edits rows "story:<slug>", applied by account.js applyAdminEdits),
// so what staff typed is escaped where it's drawn
function newestBlogs() {
    // (a story without a date, like the fleet deliveries, comes after the dated ones)
    return [...BLOGS_DATA].sort((a, b) => (b.date ? new Date(b.date) : 0) - (a.date ? new Date(a.date) : 0));
}

function formatBlogDate(dateStr) {
    if (!dateStr) return '';
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

// State Engine Variables
let currentPage = 'home';
let currentSlug = null;
let productFilterCategory = 'All';
let productSearchQuery = '';

// ==========================================
// ROUTING: every page has a real URL
// ==========================================
// The site's base path comes from <base href>: "/" locally, "/golfcarts.ph/" on GitHub Pages
// (set by scripts/build.mjs). Paths below are relative to it.
function siteBasePath() {
    const base = document.querySelector('base');
    return base ? new URL(base.href).pathname : '/';
}

// Page + slug -> path relative to the site base, e.g. ('product-details', 'golfer-tempo-2') -> 'models/golfer-tempo-2/'
function routeToPath(page, slug = null) {
    switch (page) {
        case 'products': return productFilterCategory && productFilterCategory !== 'All'
            ? `carts/?category=${encodeURIComponent(productFilterCategory)}` : 'carts/';
        case 'product-details': return `models/${slug}/`;
        case 'segment': return `use/${slug}/`;
        case 'solutions': return 'fleet/';
        case 'custom-carts': return 'custom-carts/';
        case 'service': return 'service/';
        case 'parts': return 'parts/';
        case 'shop': return 'shop/';
        case 'blogs': return 'blog/';
        case 'blog-details': return `blog/${slug}/`;
        case 'about': return 'about/';
        case 'contact': return 'contact/';
        case 'golfer': return 'golfer/';
        case 'cart': return 'your-cart/';
        case 'admin': return 'admin/';
        case 'custom': return `p/${slug}/`;
        default: return '';
    }
}

// Pages made with the page builder (account.js, 2026-11-16): { slug, title, intro, menu, menuLabel }, filled from the
// site edits ('custom-page:<slug>'). Each lives at p/<slug>/; it has no pre-rendered page, so its address opens through
// 404.html and the page is drawn once the edits arrive (as a story added in the admin is)
const CUSTOM_PAGES = [];

// Absolute path -> { page, slug }; unknown paths fall back to the homepage
function pathToRoute(pathname, search = '') {
    const base = siteBasePath();
    const rel = pathname.startsWith(base) ? pathname.slice(base.length) : pathname.replace(/^\//, '');
    const [first, second] = rel.split('/').filter(Boolean);
    const simple = { carts: 'products', fleet: 'solutions', 'custom-carts': 'custom-carts', service: 'service', parts: 'parts', shop: 'shop', blog: 'blogs', about: 'about', contact: 'contact', golfer: 'golfer', 'your-cart': 'cart', admin: 'admin' };
    if (first === 'models' && PRODUCTS_DATA.some(p => p.slug === second)) return { page: 'product-details', slug: second };
    if (first === 'use' && NAV_SEGMENTS.some(s => s.id === second)) return { page: 'segment', slug: second };
    if (first === 'blog' && second && BLOGS_DATA.some(b => b.slug === second)) return { page: 'blog-details', slug: second };
    if (first === 'p' && second && CUSTOM_PAGES.some(c => c.slug === second)) return { page: 'custom', slug: second };
    if (simple[first] && !second) {
        const category = new URLSearchParams(search).get('category');
        return { page: simple[first], slug: null, category };
    }
    return rel.replace(/^index\.html$/, '') ? { page: 'not-found', slug: null } : { page: 'home', slug: null };
}

// Link target for <a href> (relative, so it resolves against <base href>)
function routeHref(page, slug = null) {
    return routeToPath(page, slug) || './';
}

// Title and description for each page, used by the browser on navigation and by the pre-render build
function getPageMeta(page, slug = null) {
    const site = 'Golfcarts.ph';
    const defaultDescription = 'Low-speed electric vehicles for private roads: golf carts, resort shuttles and utility vehicles for golf courses, resorts, gated villages, estates and industrial sites. Branches in Manila, Cebu, Laguna and Clark.';
    const product = page === 'product-details' && PRODUCTS_DATA.find(p => p.slug === slug);
    const segment = page === 'segment' && NAV_SEGMENTS.find(s => s.id === slug);
    const post = page === 'blog-details' && BLOGS_DATA.find(b => b.slug === slug);
    if (product) return {
        title: `${product.name}${product.category ? `, ${categoryLabel(product.category)}` : ''} | ${site}`,
        description: `${product.tagline || ''} ${product.description || ''}`.trim().slice(0, 158),
        image: product.image
    };
    if (segment) return { title: `${segment.label} | ${site}`, description: (segment.description || defaultDescription).slice(0, 158), image: segment.image || null };
    if (post) return { title: `${post.title} | ${site}`, description: (post.excerpt || defaultDescription).slice(0, 158), image: post.image };
    const custom = page === 'custom' && CUSTOM_PAGES.find(c => c.slug === slug);
    if (custom) return { title: `${custom.title} | ${site}`, description: (custom.intro || defaultDescription).slice(0, 158), image: null };
    const pages = {
        home: { title: `${site} | Low-speed electric vehicles for private roads`, description: defaultDescription },
        products: { title: `All carts | ${site}`, description: 'Every Golfcarts.ph cart: golf, lifestyle, resort and utility models, with colors, seats and accessories.' },
        solutions: { title: `Fleet solutions | ${site}`, description: 'Fleet proposals for golf courses, resorts, estates and industrial sites: guest transport, utility and fit-to-task carts.' },
        'custom-carts': { title: `Custom carts | ${site}`, description: 'Club Car carts we have rebuilt and made our customers\' own: colors, seats, roofs, lift kits and wheels, built to order.' },
        shop: { title: `Shop all carts | ${site}`, description: 'Every golf cart we sell, in every build: Golfer, Lifestyle and Resorts & Hospitality carts. Filter by category and seats, then build yours or ask for a quote.' },
        parts: { title: `Parts & Accessories | ${site}`, description: 'Club Car parts, tires and rims, and accessories for your golf cart. Add what you need to an order and our sales team sends you a quote.' },
        service: { title: `Service and Parts | ${site}`, description: 'Book a service, order parts and get maintenance and charging advice from the Golfcarts.ph team.' },
        blogs: { title: `Stories and Guides | ${site}`, description: 'Company stories, buying guides and maintenance tips for low-speed electric vehicles.' },
        about: { title: `About | ${site}`, description: 'Golfcarts.ph, run by SJK Guahan Inc., sells, customizes and services low-speed electric vehicles for private roads.' },
        contact: { title: `Contact | ${site}`, description: 'Visit or call our branches in Manila, Cebu, Laguna and Clark, or send us a message.' },
        golfer: { title: `Be a Member | ${site}`, description: 'An optional Member account: save your cart builds, see your quotes and get member news.' },
        cart: { title: `Your Cart | ${site}`, description: 'The cart builds, parts and accessories you plan to buy. Ask our sales team for a quote when you are ready.' },
        admin: { title: `Admin | ${site}`, description: defaultDescription },
        'not-found': { title: `Page not found | ${site}`, description: defaultDescription }
    };
    return { ...(pages[page] || pages.home), image: null };
}

function applyPageMeta(page, slug) {
    const meta = getPageMeta(page, slug);
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);
}

// Edge light: elements with .edge-light get a green light on their border that follows the mouse
// (positions come from --mx / --my; the look is in site.css). Mouse only: touch has no hover.
document.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const el = e.target.closest && e.target.closest('.edge-light');
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
}, { passive: true });

// Light / dark mode. Light is the default; the choice is kept in this browser (localStorage) and applied
// before first paint by a small script in index.html. The toggle buttons sit in the header.
function currentTheme() {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function setTheme(theme) {
    if (theme === 'dark') document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    try { localStorage.setItem('theme', theme); } catch (e) { /* private mode: the choice lasts for this page only */ }
    syncThemeToggles();
}

// Holiday theme: a seasonal photo behind the whole site, and something falling: snow at Christmas, spiders and cobwebs
// at Halloween, hearts on Hearts Day. Off as shipped; Marketing turns it on and picks the theme and photos in the admin
// (site_edits row "holiday", applied by account.js). The photo shows in light mode only and never in the admin
// (site.css, html.holiday); the falling effect skips the admin and anyone who asked for less motion.
//
// Each photo is placed by where its decoration is, so the decoration always shows and the photo is never enlarged
// more than it has to be:
//   anchor   the side or corner the decoration is on; the photo is pinned there
//   ratio    the photo's width / height (below 1: a tall photo)
//   fill     the photo's own plain background colour, filling the rest of the screen around it
// The photo's shape against the screen's decides its size (holidaySize): a photo the same shape as the screen covers
// it, pinned to the decoration so any cropping is on the plain side; a photo the other shape is shown whole, as tall
// or as wide as the screen, on its decorated side, never enlarged to fill (which would cut the decoration off)
//   veil     how much of the page colour lies over it, so the site's text stays readable (most on dark or red photos)
const HOLIDAY_DESIGNS = {
    'cream-corners': { theme: 'christmas', label: 'Cream, decorations in the corners', image: 'image/Holiday/holiday-cream-corners.jpg', ratio: 1024 / 672, anchor: 'center', fill: '#FEF9F3', veil: 0.3 },
    'white-greenery': { theme: 'christmas', label: 'White, greenery on the left', image: 'image/Holiday/holiday-white-greenery.jpg', ratio: 1024 / 434, anchor: 'left center', fill: '#FEFEFE', veil: 0.35 },
    'white-portrait': { theme: 'christmas', label: 'White, decorations down the right (tall)', image: 'image/Holiday/holiday-white-portrait.jpg', ratio: 682 / 1024, anchor: 'right center', fill: '#EEEEEE', veil: 0.3 },
    'red-ornaments': { theme: 'christmas', label: 'Red, ornaments along the bottom', image: 'image/Holiday/holiday-red-ornaments.jpg', ratio: 1024 / 687, anchor: 'center bottom', fill: '#BE212A', veil: 0.78 },
    'halloween-pumpkins': { theme: 'halloween', label: 'Pumpkins and a cart, bottom right (tall)', image: 'image/Holiday/holiday-halloween-pumpkins.jpg', ratio: 683 / 1024, anchor: 'right bottom', fill: '#D6E0E1', veil: 0.3 },
    'halloween-dark': { theme: 'halloween', label: 'Glowing cart in the dark', image: 'image/Holiday/holiday-halloween-dark.jpg', ratio: 1024 / 765, anchor: 'center', fill: '#000000', veil: 0.82 },
    'hearts-white': { theme: 'hearts', label: 'Hearts and carts, left and bottom', image: 'image/Holiday/holiday-hearts-white.jpg', ratio: 1024 / 681, anchor: 'left bottom', fill: '#F0EAEA', veil: 0.3 },
    'hearts-pink': { theme: 'hearts', label: 'Pink, gift box on the left (tall)', image: 'image/Holiday/holiday-hearts-pink.jpg', ratio: 683 / 1024, anchor: 'left center', fill: '#FEC5CC', veil: 0.4 }
};
// Each theme: its name, what falls, and the photos it starts with on computers and on phones
const HOLIDAY_THEMES = {
    christmas: { label: 'Christmas', effect: 'Falling snow', design: 'cream-corners', phone: 'white-portrait' },
    halloween: { label: 'Halloween', effect: 'A spider on its thread and a cobweb', design: 'halloween-pumpkins', phone: 'halloween-pumpkins' },
    hearts: { label: 'Hearts Day', effect: 'Falling hearts', design: 'hearts-white', phone: 'hearts-pink' }
};
// Hidden for now (the user's choice, 2026-11-11): the theme stays off on the site whatever the admin saved, and the
// admin doesn't show its editor. false brings both back
const HOLIDAY_HIDDEN = true;
const HOLIDAY = { on: false, theme: 'christmas', design: 'cream-corners', phone: 'white-portrait', effects: true };

const HOLIDAY_SHAPES = {
    flake: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M12 2l-2 2.5M12 2l2 2.5M12 22l-2-2.5M12 22l2-2.5"/></svg>',
    spider: '<svg viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M9 10L4 7M9 12H3.5M9 14l-5 3M10 15.5L7 20M15 10l5-3M15 12h5.5M15 14l5 3M14 15.5l3 4.5"/></g><ellipse cx="12" cy="13" rx="3.2" ry="4" fill="currentColor"/><circle cx="12" cy="8.2" r="2.1" fill="currentColor"/></svg>',
    web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.9"><path d="M12 1v22M1 12h22M4.2 4.2l15.6 15.6M19.8 4.2L4.2 19.8"/><path d="M12 5.5l4.6 1.9 1.9 4.6-1.9 4.6-4.6 1.9-4.6-1.9-1.9-4.6 1.9-4.6zM12 9l2.1.9.9 2.1-.9 2.1-2.1.9-2.1-.9-.9-2.1.9-2.1z"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 21s-7.5-4.6-9.6-9.3C.8 8.2 2.9 4 6.8 4c2.1 0 3.6 1.2 5.2 3 1.6-1.8 3.1-3 5.2-3 3.9 0 6 4.2 4.4 7.7C19.5 16.4 12 21 12 21z"/></svg>'
};
const HEART_COLORS = ['#D7262C', '#E8476A', '#F28FA6', '#B3122B', '#FF6B8A'];
// Each piece's class, written out in full so the style build keeps it
const HOLIDAY_PIECE_CLASS = { dot: 'holiday-dot', flake: 'holiday-shape', heart: 'holiday-heart' };

// The falling pieces, spread by a fixed pattern (not random) so they look the same on every page.
// Halloween is just one cobweb, still in the bottom corner, and one spider that drops on its thread from the top and
// climbs back (many of them crowded the page)
function holidayFlakes(theme) {
    if (theme === 'halloween') {
        return `<span class="holiday-corner-web holiday-web">${HOLIDAY_SHAPES.web}</span>`
            + `<span class="holiday-dangle"><span class="holiday-spider">${HOLIDAY_SHAPES.spider}</span></span>`;
    }
    const at = (i, n, spread) => ((i * spread) % n) / n;
    return Array.from({ length: 36 }, (_, i) => {
        let kind, size, spin = (i % 2 ? 1 : -1) * 260, color = '';
        if (theme === 'hearts') {
            kind = 'heart';
            size = 10 + (i % 5) * 4;
            spin = (i % 2 ? 1 : -1) * (20 + (i % 3) * 15);
            color = `;color:${HEART_COLORS[i % HEART_COLORS.length]}`;
        } else {
            kind = i % 3 === 0 ? 'flake' : 'dot';
            size = kind === 'flake' ? 14 + (i % 4) * 4 : 4 + (i % 5) * 2;
        }
        const style = `--x:${(at(i, 36, 13) * 100).toFixed(1)}%;--s:${size}px;--d:${(10 + (i % 7) * 2.2).toFixed(1)}s;--delay:-${(at(i, 36, 7) * 22).toFixed(1)}s;--sway:${(i % 2 ? 1 : -1) * (20 + (i % 5) * 12)}px;--spin:${spin}deg;--o:${(0.65 + (i % 4) * 0.1).toFixed(2)}${color}`;
        return `<span class="holiday-flake ${HOLIDAY_PIECE_CLASS[kind]}" style="${style}">${HOLIDAY_SHAPES[kind] || ''}</span>`;
    }).join('');
}

// The whole background for one screen shape, as CSS: the veil, a soft fade from the photo's edge into its plain colour
// (so there's no visible join), and the photo on its colour
function holidayBackground(design, uprightScreen) {
    const tall = design.ratio < 1;
    const [x, y = 'center'] = design.anchor.split(' ');
    const rgb = [1, 3, 5].map(i => parseInt(design.fill.slice(i, i + 2), 16)).join(', ');
    const veil = `linear-gradient(rgba(246, 246, 242, ${design.veil}), rgba(246, 246, 242, ${design.veil}))`;
    const fade = to => `linear-gradient(to ${to}, rgba(${rgb}, 1), rgba(${rgb}, 0))`;
    const url = `url(${JSON.stringify(new URL(design.image, document.baseURI).href)})`;
    const layers = [veil];
    let size;
    if (tall === uprightScreen) {
        size = 'cover'; // the same shape as the screen: it fills it, pinned to its decoration
    } else if (tall) {
        // A tall photo on a wide screen: as tall as the screen, on its decorated side; its inner edge fades into the colour
        size = 'auto 100%';
        const w = `calc(100vh * ${design.ratio.toFixed(4)})`;
        if (x !== 'center') layers.push(`${fade(x === 'right' ? 'right' : 'left')} ${x} calc(${w} - 120px) top / 120px 100% no-repeat`);
    } else {
        // A wide photo on an upright screen: shown whole, as wide as the screen, where its decoration is; its open edges fade
        size = '100% auto';
        const h = `calc(100vw / ${design.ratio.toFixed(4)})`;
        // A thin fade: just enough to hide the join, since a wide photo's decoration can run right up to its edge
        if (y !== 'top') layers.push(`${fade('bottom')} left ${y === 'bottom' ? `bottom calc(${h} - 24px)` : `top calc(50vh - ${h} / 2)`} / 100% 24px no-repeat`);
        if (y !== 'bottom') layers.push(`${fade('top')} left ${y === 'top' ? `top calc(${h} - 24px)` : `top calc(50vh + ${h} / 2 - 24px)`} / 100% 24px no-repeat`);
    }
    layers.push(`${url} ${design.anchor} / ${size} no-repeat ${design.fill}`);
    return layers.join(', ');
}

function applyHoliday() {
    const root = document.documentElement;
    if (!document.body) return;
    const theme = HOLIDAY_THEMES[HOLIDAY.theme] ? HOLIDAY.theme : 'christmas';
    const on = !HOLIDAY_HIDDEN && !!HOLIDAY.on, falling = on && (HOLIDAY.effects !== undefined ? HOLIDAY.effects : HOLIDAY.snow) !== false;
    root.classList.toggle('holiday', on);
    if (on) {
        const design = id => HOLIDAY_DESIGNS[id] || HOLIDAY_DESIGNS[HOLIDAY_THEMES[theme].design];
        const computer = design(HOLIDAY.design), phone = design(HOLIDAY.phone || HOLIDAY.design);
        // A wide screen, a tablet held upright (the computer photo), and a phone (upright, its own photo)
        root.style.setProperty('--holiday-bg', holidayBackground(computer, false));
        root.style.setProperty('--holiday-bg-tall', holidayBackground(computer, true));
        root.style.setProperty('--holiday-bg-phone', holidayBackground(phone, true));
    }
    let el = document.getElementById('holiday-snow');
    if (el && (!falling || el.dataset.theme !== theme)) { el.remove(); el = null; }
    if (falling && !el) {
        el = document.createElement('div');
        el.id = 'holiday-snow';
        el.className = 'holiday-snow';
        el.dataset.theme = theme;
        el.setAttribute('aria-hidden', 'true');
        el.innerHTML = holidayFlakes(theme);
        document.body.appendChild(el);
    }
}

function syncThemeToggles() {
    const dark = currentTheme() === 'dark';
    document.querySelectorAll('.theme-toggle').forEach(btn => btn.setAttribute('aria-pressed', String(dark)));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#121411' : '#F6F6F2');
}

document.addEventListener('click', e => {
    if (e.target.closest && e.target.closest('.theme-toggle')) setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
});

// Real links: <a href="..." data-route="page" data-slug="..."> navigate in place (new tab / modifier clicks still work)
document.addEventListener('click', e => {
    const a = e.target.closest('a[data-route]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    // Links to the cart list show every cart unless they name a category
    if (a.dataset.route === 'products') productFilterCategory = a.dataset.category || 'All';
    navigateTo(a.dataset.route, a.dataset.slug || null);
});

window.addEventListener('popstate', () => {
    const route = pathToRoute(location.pathname, location.search);
    if (route.category) productFilterCategory = route.category;
    navigateTo(route.page, route.slug, { fromHistory: true });
});

// Application Initialization
window.addEventListener('DOMContentLoaded', () => {
    // Open the page the address points at (pre-rendered pages are re-rendered in place, same markup)
    const route = pathToRoute(location.pathname, location.search);
    currentPage = route.page;
    currentSlug = route.slug;
    if (route.category) productFilterCategory = route.category;

    syncThemeToggles();
    renderSegmentMenus();
    initMobileMenu();
    populateModalProductDropdown();
    applyPageMeta(currentPage, currentSlug);
    updateNavState();
    renderApp();
    showSiteIntro();
});

// ==========================================
// SITE INTRO (2026-11-18): a short video over the page when someone opens the site, once per visit (the tab's
// session), on whatever page the link opened. Sound: it starts with sound where the browser allows it; most only
// let a page play sound after the visitor's first tap, click or key, so there it starts muted and the sound comes on
// at that first tap, click or key (2026-11-18: no sound or skip buttons, the user's choice). It closes at its end,
// or with the small x at its top right, Escape or a click outside it. Not on the admin
// pages, not for anyone who asked for less motion, and not after `until` (the season's last day, Manila time), so
// it retires on its own. To change it, replace the video and poster, and the dates
// ==========================================
const SITE_INTRO = {
    video: 'video/intro-christmas.mp4',
    poster: 'image/Holiday/intro-christmas-poster.jpg',
    label: 'Happy holidays from Golfcarts.ph',
    until: '2027-01-01', // ended early (2027-01-02, the user: Christmas is done; was 2027-01-07)
    key: 'gcph-intro-christmas-2026'
};

function showSiteIntro() {
    const intro = SITE_INTRO;
    if (!intro || !intro.video || currentPage === 'admin') return;
    // Not while the build pre-renders the pages (JSDOM): the intro would be saved into every page's HTML
    if (/jsdom/i.test(navigator.userAgent)) return;
    const today = new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10); // Manila date
    if (intro.until && today > intro.until) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try { if (sessionStorage.getItem(intro.key)) return; sessionStorage.setItem(intro.key, '1'); } catch (e) { /* private mode: shows once per page load */ }

    const box = document.createElement('div');
    box.className = 'site-intro';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', intro.label);
    box.innerHTML = `
        <div class="site-intro-frame">
            <video src="${attrText(intro.video)}" poster="${attrText(intro.poster)}" playsinline preload="auto" aria-label="${attrText(intro.label)}"></video>
            <button type="button" class="site-intro-close" aria-label="Close"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
        </div>`;
    document.body.appendChild(box);
    document.body.classList.add('overflow-hidden');
    const video = box.querySelector('video');
    const closeBtn = box.querySelector('.site-intro-close');
    // Browsers count a tap as the visitor's own action when the finger lifts (pointerup / touchend), not when it lands
    const unmuteEvents = ['pointerup', 'touchend', 'click', 'keydown'];
    const returnFocus = document.activeElement;

    let closed = false;
    const close = () => {
        if (closed) return;
        closed = true;
        document.removeEventListener('keydown', onKey, true);
        unmuteEvents.forEach(type => document.removeEventListener(type, unmute, true));
        box.classList.add('is-leaving');
        video.pause();
        setTimeout(() => {
            box.remove();
            // Another pop-up may have opened meanwhile; it keeps the page's scroll locked
            const otherOpen = [...document.querySelectorAll('[aria-modal="true"]')].some(d => d.getClientRects().length);
            if (!otherOpen) document.body.classList.remove('overflow-hidden');
            if (returnFocus && returnFocus.focus) returnFocus.focus();
        }, 400);
    };
    const onKey = e => {
        if (e.key === 'Escape') { e.stopPropagation(); close(); }
        // Tab stays on the intro's close button while it shows
        if (e.key === 'Tab') { e.preventDefault(); closeBtn.focus(); }
    };
    document.addEventListener('keydown', onKey, true);
    box.addEventListener('click', e => { if (e.target === box) close(); });
    closeBtn.addEventListener('click', close);
    // Sound: if the video had to start muted, the first tap, click or key anywhere (except the x) turns it on
    function unmute(e) {
        if (closed || (e.target && e.target.closest && e.target.closest('.site-intro-close'))) return;
        video.muted = false;
        const p = video.play();
        // Still refused: back to muted so it keeps playing, and the next tap tries again
        const refused = () => { video.muted = true; const q = video.play(); if (q && q.catch) q.catch(() => {}); };
        if (p && p.then) p.then(() => unmuteEvents.forEach(type => document.removeEventListener(type, unmute, true)), refused);
    }
    video.addEventListener('ended', close);
    // A video that can't load or play doesn't keep the page covered
    video.addEventListener('error', close);
    // With sound first; a browser that blocks that plays it muted, and the first tap brings the sound in
    const playMuted = () => {
        if (closed) return;
        video.muted = true;
        const p = video.play();
        if (p && p.catch) p.catch(() => close());
        unmuteEvents.forEach(type => document.addEventListener(type, unmute, true));
    };
    video.muted = false;
    const started = video.play();
    if (started && started.catch) started.catch(playMuted);
    // Safety net: never longer than the video plus a few seconds, even if it stalls
    setTimeout(close, 20000);
    requestAnimationFrame(() => box.classList.add('is-open'));
    closeBtn.focus({ preventScroll: true });
}

function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    if (btn) btn.addEventListener('click', () => toggleMobileMenu());
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            toggleMobileMenu(false);
            closeQuoteModal();
            closeWheelUpgrade();
            closeFinder();
        }
    });
}

// Opens or closes the mobile menu; pass true / false to force a state
function toggleMobileMenu(open) {
    const drawer = document.getElementById('mobile-drawer');
    const btn = document.getElementById('mobile-menu-btn');
    if (!drawer) return;
    const show = typeof open === 'boolean' ? open : drawer.classList.contains('hidden');
    drawer.classList.toggle('hidden', !show);
    document.body.classList.toggle('overflow-hidden', show);
    if (btn) {
        btn.setAttribute('aria-expanded', String(show));
        const label = btn.querySelector('.mobile-menu-label');
        if (label) label.textContent = show ? 'Close' : 'Menu';
    }
}

// Marks the header link for the current page (pillar pages and their carts mark their pillar)
function updateNavState() {
    const pillarProduct = currentPage === 'product-details' && PRODUCTS_DATA.find(p => p.slug === currentSlug);
    const listCategory = currentPage === 'products' && productFilterCategory !== 'All' ? productFilterCategory : null;
    const pillar = currentPage === 'segment' ? NAV_SEGMENTS.find(s => s.id === currentSlug)
        : pillarProduct ? NAV_SEGMENTS.find(s => s.category === pillarProduct.category)
        : listCategory ? NAV_SEGMENTS.find(s => s.category === listCategory) : null;
    // A pillar listed under another one (The Golfer under Private Golf Carts) marks its parent
    const pillarSeg = pillar ? pillar.parent || pillar.id : null;
    const activePage = currentPage === 'blog-details' ? 'blogs' : (pillarSeg || listCategory) ? null : currentPage === 'product-details' ? 'products' : currentPage;
    document.querySelectorAll('.nav-link').forEach(link => {
        const active = (activePage && link.dataset.page === activePage) || (pillarSeg && link.dataset.segment === pillarSeg)
            || (listCategory && link.dataset.category === listCategory);
        if (active) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
    });
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    const text = document.getElementById('toast-text');
    if (container && text) {
        text.innerText = message;
        container.classList.remove('translate-y-20', 'opacity-0');
        setTimeout(() => {
            container.classList.add('translate-y-20', 'opacity-0');
        }, 3500);
    }
}

// Smooth scrolling, unless the visitor asked for reduced motion (2026-12-19, the user's ask: the page scrolls freely
// now, and links glide to their place)
function scrollBehavior() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
}

function navigateTo(page, slug = null, options = {}) {
    // Opening Service & Support starts on its homepage, no path chosen (2026-12-02; openServicePath picks one after)
    if (page === 'service' && currentPage !== 'service') { servicePath = null; servicePickPending = null; }
    currentPage = page;
    currentSlug = slug;
    // Record the page in the address bar so back / forward / sharing work
    if (!options.fromHistory) {
        const url = siteBasePath() + routeToPath(page, slug);
        if (url !== location.pathname + location.search) history.pushState({ page, slug }, '', url);
    }
    applyPageMeta(page, slug);
    // A new page starts at its top at once (a glide up over the old page's length would show the new page sliding by)
    window.scrollTo({ top: 0, behavior: 'instant' });
    
    toggleMobileMenu(false);
    updateNavState();

    renderApp();
    // Keyboard and screen reader users start at the new page's content, not back at the header
    const main = document.getElementById('app-viewport');
    if (main) main.focus({ preventScroll: true });
}

function setCategoryFilter(cat) {
    productFilterCategory = cat;
    history.replaceState({ page: 'products' }, '', siteBasePath() + routeToPath('products'));
    applyPageMeta('products');
    updateNavState();
    renderApp();
}

// --- PILLAR MENUS (The Golfer / Lifestyle & Private Use / Resort & Hospitality / Remanufactured) ---

// ==========================================
// CART FINDER: "Private Golf Carts" in the header opens three steps over the page, so a visitor chooses before
// they browse: what the cart is for (The Golfer or Lifestyle & Private Use), how many seats, then the build. The
// last choice opens that model's page on that build. The models and builds come from NAV_SEGMENTS, VEHICLE_MODELS,
// PRODUCTS_DATA and TEMPO_LINES, so the finder offers what the menus and model pages do.
// ==========================================
const FINDER_USES = [
    { id: 'golfer', label: 'The Golfer', short: 'Golfer', text: 'For regular golf: bag cover, golf accessories and the builds golfers ask for.', image: 'image/Products/builds/finder-golfer.jpg' },
    { id: 'lifestyle', label: 'Lifestyle & Private Use', short: 'Lifestyle', text: 'For family transport and getting around a home, village, estate or farm.', image: 'image/Products/builds/finder-lifestyle.jpg' }
];

let finder = { step: 1, use: null, model: null };
let finderReturnFocus = null;

// The models for a use, in the menu's order: { key, label, product }
function finderModels(useId) {
    const sub = NAV_SEGMENTS.find(s => s.id === 'private').subcategories.find(s => s.id === useId);
    return sub.groups.flatMap(g => g.items).map(key => ({ key, ...VEHICLE_MODELS[key], product: PRODUCTS_DATA.find(p => p.slug === VEHICLE_MODELS[key].slug) }))
        .filter(m => m.product);
}

// `use` ('golfer' or 'lifestyle') starts on that use's seats step (2026-12-04, the Lifestyle banner's button)
function openFinder(use) {
    const box = document.getElementById('finder');
    if (!box) { openSegment(use || 'private'); return; }
    if (box.classList.contains('hidden')) finderReturnFocus = document.activeElement;
    finder = use ? { step: 2, use, model: null } : { step: 1, use: null, model: null };
    toggleMobileMenu(false);
    renderFinder();
    box.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
}

// The floating cart (2026-12-07, the user's design): the first tap rolls it open, the next opens the finder; a tap
// anywhere else, or Escape, rolls it back. It also opens while the page scrolls and closes once it stops (kept open
// under a mouse pointer, so it can be clicked)
function setBuildFloat(open) {
    const btn = document.getElementById('build-float');
    if (btn) btn.setAttribute('aria-expanded', String(open));
}
function tapBuildFloat() {
    clearTimeout(buildFloatTimer);
    const open = document.getElementById('build-float').getAttribute('aria-expanded') === 'true';
    setBuildFloat(!open);
    if (open) openFinder();
}
document.addEventListener('click', e => { if (!(e.target.closest && e.target.closest('#build-float'))) setBuildFloat(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setBuildFloat(false); });
let buildFloatTimer = 0;
function closeBuildFloatSoon() {
    clearTimeout(buildFloatTimer);
    buildFloatTimer = setTimeout(() => {
        const btn = document.getElementById('build-float');
        if (btn && window.matchMedia('(hover: hover)').matches && btn.matches(':hover')) closeBuildFloatSoon();
        else setBuildFloat(false);
    }, 800);
}
window.addEventListener('scroll', () => { setBuildFloat(true); closeBuildFloatSoon(); }, { passive: true });

function closeFinder() {
    const box = document.getElementById('finder');
    if (!box || box.classList.contains('hidden')) return;
    box.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    if (finderReturnFocus && finderReturnFocus.focus) finderReturnFocus.focus();
}

// Phones (2026-12-07, the user's design): a tap marks the card and Continue goes on; on wider screens a click goes straight on
const finderOnPhone = () => window.matchMedia('(max-width: 639px)').matches;

function finderTap(value) {
    if (!finderOnPhone()) { finderChoose(value); return; }
    finder.picked = value;
    document.querySelectorAll('#finder-dialog .finder-card').forEach(card => card.setAttribute('aria-pressed', card.dataset.value === value ? 'true' : 'false'));
}

function finderChoose(value) {
    if (finder.step === 1) finder = { step: 2, use: value, model: null };
    else if (finder.step === 2) {
        // Seats chosen (2026-11-19): straight to the model page's builds (Step 3 there), the three side by side
        const model = VEHICLE_MODELS[value];
        closeFinder();
        navigateTo('product-details', model.slug);
        setTimeout(() => { if (typeof detailBuildFocus !== 'undefined') detailBuildFocus = false; scrollToDetailSection('build'); }, 350);
        return;
    } else {
        // The build: open its model page on it, at the build section
        const model = VEHICLE_MODELS[finder.model];
        closeFinder();
        navigateTo('product-details', model.slug);
        setTimeout(() => { focusBuildLevel(value); scrollToDetailSection('build'); }, 350);
        return;
    }
    renderFinder();
}

function finderBack() {
    finder = finder.step === 3 ? { ...finder, step: 2, model: null, picked: finder.model } : { step: 1, use: null, model: null, picked: finder.use };
    renderFinder();
}

function finderCard({ value, image, title, badge, text, detail }) {
    return `<button type="button" class="finder-card" data-value="${value}" onclick="finderTap('${value}')">
        <span class="finder-photo"><img src="${image}" alt="" decoding="async"></span>
        <span class="finder-card-body">
            <span class="finder-card-title">${title}${badge ? ` <span class="finder-badge">${badge}</span>` : ''}</span>
            ${detail ? `<span class="finder-card-detail">${detail}</span>` : ''}
            ${text ? `<span class="finder-card-text">${text}</span>` : ''}
        </span>
        <span class="finder-radio" aria-hidden="true"></span>
    </button>`;
}

function renderFinder() {
    const dialog = document.getElementById('finder-dialog');
    const use = FINDER_USES.find(u => u.id === finder.use);
    const model = finder.model && VEHICLE_MODELS[finder.model];
    let title, cards;
    if (finder.step === 1) {
        title = 'What will you use your cart for?';
        cards = FINDER_USES.map(u => finderCard({ value: u.id, image: u.image, title: u.label, text: u.text }));
    } else if (finder.step === 2) {
        title = 'How many seats do you need?';
        cards = finderModels(finder.use).map(m => finderCard({ value: m.key, image: m.finderImage || m.image, title: m.label, badge: m.badge, detail: m.product.seating }));
    } else {
        const product = PRODUCTS_DATA.find(p => p.slug === model.slug);
        title = 'Choose your build';
        cards = TEMPO_LINES[product.version].levels.map(level => finderCard({
            value: level.id, image: (product.buildPhotos && product.buildPhotos[level.id]) || product.image,
            title: buildLabelHtml(level), detail: level.tagline, text: level.about || level.blurb || ''
        }));
    }
    const trail = [use && use.label, model && model.label].filter(Boolean);
    dialog.innerHTML = `
        <div class="finder-head">
            <ol class="finder-steps" aria-label="Steps">
                ${['Use', 'Seats'].map((s, i) => `<li${i + 1 === finder.step ? ' aria-current="step"' : ''}${i + 1 < finder.step ? ' class="is-done"' : ''}><span class="finder-step-num" aria-hidden="true">${i + 1 < finder.step ? '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.25"><path d="M3.5 8.5l3 3 6-7"/></svg>' : ''}</span>${s}</li>`).join('')}
            </ol>
            <button type="button" onclick="closeFinder()" aria-label="Close" class="auth-close">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
            </button>
        </div>
        ${trail.length ? `<p class="finder-trail">${trail.map(escapeTrail).join(' <span aria-hidden="true">/</span> ')}</p>` : ''}
        <h2 id="finder-title" class="finder-title">${title}</h2>
        <div class="finder-grid ${{ 2: 'finder-grid-2', 3: 'finder-grid-3', 4: 'finder-grid-4' }[cards.length] || ''}">${cards.join('')}</div>
        <div class="finder-foot">
            ${finder.step > 1 ? '<button type="button" onclick="finderBack()" class="btn btn-outline">Back</button>' : '<span></span>'}
            <button type="button" onclick="finderChoose(finder.picked)" class="btn btn-primary finder-continue">Continue</button>
        </div>`;
    document.getElementById('finder').scrollTop = 0;
    let first = dialog.querySelector('.finder-card');
    // Phones: one card is always marked, the first unless the visitor came back to their choice
    if (first && finderOnPhone()) {
        first = [...dialog.querySelectorAll('.finder-card')].find(card => card.dataset.value === finder.picked) || first;
        finderTap(first.dataset.value);
    }
    if (first) setTimeout(() => first.focus(), 0);
}

function escapeTrail(text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function modelAnchorId(segmentId, subId, modelKey) {
    return `${segmentId}-${subId}-${modelKey}`;
}

// Opens a segment landing page, optionally scrolling to a subcategory or model card
function openSegment(segmentId, anchorId = null) {
    navigateTo('segment', segmentId);
    if (anchorId) {
        setTimeout(() => {
            const target = document.getElementById(anchorId);
            const panel = target && target.closest('[data-seg-panel]');
            if (panel) showSegmentSub(panel.dataset.segPanel, false);
            if (target && target.dataset.segPanel) { target.closest('section').scrollIntoView({ behavior: scrollBehavior(), block: 'start' }); return; }
            if (target) {
                target.scrollIntoView({ behavior: scrollBehavior(), block: 'center' });
                target.classList.add('segment-card-flash');
                setTimeout(() => target.classList.remove('segment-card-flash'), 1600);
            }
        }, 350);
    }
}

// Menu click for a model: its own page when it has one, otherwise its card on the pillar page
function modelMenuAction(seg, sub, key) {
    const model = VEHICLE_MODELS[key];
    return model.slug
        ? `navigateTo('product-details', '${model.slug}')`
        : `openSegment('${seg.id}', '${modelAnchorId(seg.id, sub.id, key)}')`;
}

// Menu entry for a model: a link to its own page when it has one, otherwise a button to its card on the pillar page
function modelMenuItem(seg, sub, key, className) {
    const model = VEHICLE_MODELS[key];
    const badge = model.badge ? ` <span class="text-green-text text-xs font-medium">${model.badge}</span>` : '';
    return model.slug
        ? `<a href="${routeHref('product-details', model.slug)}" data-route="product-details" data-slug="${model.slug}" class="${className}" role="menuitem">${model.label || model.name}${badge}</a>`
        : `<button type="button" onclick="${modelMenuAction(seg, sub, key)}" class="${className}" role="menuitem">${model.label || model.name}${badge}</button>`;
}

// Hover/focus sub-menu for a pillar (header nav and Cart page tabs)
function renderSegmentDropdown(seg) {
    return `
        <div class="segment-dropdown" role="menu">
            <div class="segment-dropdown-inner grid gap-8" style="grid-template-columns: repeat(${seg.subcategories.length}, minmax(180px, 1fr));">
                ${seg.subcategories.map(sub => `
                    <div class="space-y-3">
                        ${sub.menuHeading === false ? '' : `<button type="button" onclick="openSegment('${seg.id}', '${seg.id}-${sub.id}')" class="block text-left text-[0.8125rem] font-medium text-mute hover:text-ink">${sub.label}</button>`}
                        ${sub.groups.map(group => `
                            <div class="space-y-0.5">
                                ${group.label !== sub.label ? `<p class="text-xs font-semibold text-ink">${group.label}</p>` : ''}
                                ${group.items.map(key => modelMenuItem(seg, sub, key, 'segment-dropdown-item')).join('')}
                            </div>
                        `).join('')}
                        ${sub === seg.subcategories[seg.subcategories.length - 1] && seg.comingSoon ? `
                            <div class="pt-3 mt-2 border-t border-line">
                                <button type="button" onclick="openSegment('${seg.id}', '${seg.id}-${seg.comingSoon.id}')" class="segment-dropdown-item" role="menuitem">${seg.comingSoon.label} <span class="soon-tag">Coming soon</span></button>
                            </div>
                        ` : ''}
                        ${sub === seg.subcategories[0] && seg.links ? `
                            <div class="pt-3 mt-2 border-t border-line space-y-0.5">
                                ${seg.links.map(l => `<button type="button" onclick="openSegment('${seg.id}', '${seg.id}-${l.anchor}')" class="segment-dropdown-item" role="menuitem">${l.label}</button>`).join('')}
                            </div>
                        ` : ''}
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Desktop header navigation, in the blueprint's order
function renderMainNav() {
    const nav = document.getElementById('main-nav');
    if (!nav) return;
    nav.innerHTML = MAIN_NAV.map(item => {
        const seg = item.segment && NAV_SEGMENTS.find(s => s.id === item.segment);
        // Private Golf Carts opens the cart finder (use, seats, build) rather than a dropdown
        if (seg && seg.id === 'private') {
            return `<a href="${routeHref('segment', seg.id)}" onclick="event.preventDefault(); openFinder()" class="nav-link header-nav-link" data-segment="${seg.id}" aria-haspopup="dialog">${seg.label}</a>`;
        }
        if (seg) {
            return `
                <div class="segment-menu header-menu relative">
                    <a href="${routeHref('segment', seg.id)}" data-route="segment" data-slug="${seg.id}" class="nav-link header-nav-link" data-segment="${seg.id}" aria-haspopup="true">${seg.label}<svg class="nav-chevron" viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 4.5l3 3 3-3"/></svg></a>
                    ${renderSegmentDropdown(seg)}
                </div>`;
        }
        // Service & Support: its three paths in a dropdown (2026-12-02, the user's choice)
        if (item.menu === 'service') return `
                <div class="segment-menu header-menu relative">
                    <a href="${item.href}" data-route="${item.page}" data-page="${item.page}" class="nav-link header-nav-link" aria-haspopup="true">${item.label}<svg class="nav-chevron" viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 4.5l3 3 3-3"/></svg></a>
                    <div class="segment-dropdown" role="menu"><div class="segment-dropdown-inner space-y-0.5" style="min-width: 220px;">
                        ${SERVICE_PATHS.map(p => `<button type="button" role="menuitem" onclick="openServicePath('${p.id}')" class="segment-dropdown-item">${p.title}</button>`).join('')}
                    </div></div>
                </div>`;
        return `<a href="${item.href}" ${item.page ? `data-route="${item.page}" data-page="${item.page}"` : `onclick="event.preventDefault(); ${item.action}"`} ${item.category ? `data-category="${item.category}"` : ''} class="nav-link header-nav-link">${item.label}</a>`;
    }).join('');
}

// The phone menu's lists under Resorts & Hospitality and Certified Pre-owned: hidden for now, each name opens its page
// (2026-12-07, the user's choice). true brings them back
const MOBILE_SEGMENT_LISTS = false;

function renderSegmentMenus() {
    renderMainNav();
    const mobile = document.getElementById('mobile-segment-menus');
    if (mobile) {
        // Same items and order as the header
        mobile.innerHTML = MAIN_NAV.map(item => {
            const seg = item.segment && NAV_SEGMENTS.find(s => s.id === item.segment);
            if (item.menu === 'service') return `
            <details class="mobile-segment">
                <summary><span>${item.label}</span><span class="disclosure-sign" aria-hidden="true"></span></summary>
                <div class="mobile-segment-models">
                    <a href="${item.href}" data-route="${item.page}" class="font-semibold text-ink">All of ${item.label}</a>
                    ${SERVICE_PATHS.map(p => `<button type="button" onclick="toggleMobileMenu(false); openServicePath('${p.id}')" class="text-left">${p.title}</button>`).join('')}
                </div>
            </details>`;
            if (!seg) return `<a href="${item.href}" ${item.page ? `data-route="${item.page}"` : `onclick="event.preventDefault(); toggleMobileMenu(); ${item.action}"`} class="mobile-nav-link">${item.label}</a>`;
            if (seg.id === 'private') return `<button type="button" onclick="openFinder()" class="mobile-nav-link w-full text-left" aria-haspopup="dialog">${seg.label}</button>`;
            if (!MOBILE_SEGMENT_LISTS) return `<a href="${routeHref('segment', seg.id)}" data-route="segment" data-slug="${seg.id}" class="mobile-nav-link">${seg.label}</a>`;
            return `
            <details class="mobile-segment">
                <summary><span>${seg.label}</span><span class="disclosure-sign" aria-hidden="true"></span></summary>
                <div class="mobile-segment-models">
                    <a href="${routeHref('segment', seg.id)}" data-route="segment" data-slug="${seg.id}" class="font-semibold text-ink">All ${seg.label}</a>
                    ${seg.subcategories.map(sub => `
                        ${seg.subcategories.length > 1 ? `<p class="pt-3 text-[0.8125rem] font-medium text-mute">${sub.label}</p>` : ''}
                        ${sub.groups.flatMap(group => group.items).map(key => modelMenuItem(seg, sub, key, '')).join('')}
                    `).join('')}
                    ${seg.comingSoon ? `<button type="button" onclick="toggleMobileMenu(false); openSegment('${seg.id}', '${seg.id}-${seg.comingSoon.id}')" class="text-left">${seg.comingSoon.label} <span class="soon-tag">Coming soon</span></button>` : ''}
                </div>
            </details>`;
        }).join('');
    }
}

function populateModalProductDropdown() {
    const select = document.getElementById('modal-product-select');
    if (select) {
        // Values are product slugs (two carts share the name "Tempo 2"); menu models without a page use their name
        const extraModels = Object.values(VEHICLE_MODELS).filter(m => !m.slug);
        // A blank first: the Model field is hidden (2026-12-01), so a pop-up opened without a model sends none
        select.innerHTML = '<option value=""></option>' + PRODUCTS_DATA.map(p => `<option value="${p.slug}">${p.name} (${categoryLabel(p.category)})</option>`).join('')
            + extraModels.map(m => `<option value="${m.name}">${m.name}</option>`).join('');
    }
}

// Finds a product by slug or by name (quote buttons pass either)
function findProductRef(ref) {
    if (!ref) return null;
    const lower = String(ref).toLowerCase();
    return PRODUCTS_DATA.find(p => p.slug === ref) || PRODUCTS_DATA.find(p => p.name.toLowerCase() === lower) || null;
}

// The quote form's location (2026-11-19): regions, then the chosen region's cities and municipalities as type-ahead
// suggestions. The list loads once, when the form first opens; the last location used is filled in next time.
// Then the city's barangays (2026-12-15): data/barangays/<the region's place in the list>.json, loaded per region
let PH_LOCATIONS = null;
const PH_BARANGAYS = {};
const QUOTE_LOCATION_KEY = 'gcph-quote-location';

async function loadQuoteLocations(p = 'modal') {
    const region = document.getElementById(`${p}-region`);
    if (!region) return;
    if (!PH_LOCATIONS) {
        try { PH_LOCATIONS = await (await fetch('data/ph-locations.json')).json(); } catch (e) { PH_LOCATIONS = null; }
    }
    // (each form fills its own list: the quote pop-up, and the service booking since 2026-12-29)
    if (PH_LOCATIONS && region.options.length <= 1) region.insertAdjacentHTML('beforeend', PH_LOCATIONS.map(([r]) => `<option>${attrText(r)}</option>`).join(''));
    // Filled in from last time, when the form is empty
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(QUOTE_LOCATION_KEY) || 'null'); } catch (e) { /* private mode */ }
    if (saved && !region.value && PH_LOCATIONS && PH_LOCATIONS.some(([r]) => r === saved.region)) {
        region.value = saved.region;
        onQuoteRegionChange(p);
        document.getElementById(`${p}-city`).value = saved.city || '';
        await onQuoteCityChange(p);
        const barangay = document.getElementById(`${p}-barangay`);
        if (!barangay.disabled && [...document.getElementById(`${p}-barangay-list`).options].some(o => o.value === saved.barangay)) barangay.value = saved.barangay;
    }
}

function onQuoteRegionChange(p = 'modal') {
    const region = document.getElementById(`${p}-region`), city = document.getElementById(`${p}-city`);
    const list = document.getElementById(`${p}-city-list`);
    const cities = ((PH_LOCATIONS || []).find(([r]) => r === region.value) || [, []])[1];
    list.innerHTML = cities.map(c => `<option value="${attrText(c)}"></option>`).join('');
    city.disabled = !region.value;
    city.placeholder = region.value ? 'Start typing, then pick from the list' : 'Choose a region first';
    if (city.value && !cities.includes(city.value)) city.value = '';
    onQuoteCityChange(p);
}

// Shows the barangays once the city matches one on the list
async function onQuoteCityChange(p = 'modal') {
    const region = document.getElementById(`${p}-region`), city = document.getElementById(`${p}-city`);
    const barangay = document.getElementById(`${p}-barangay`), list = document.getElementById(`${p}-barangay-list`);
    if (!barangay) return;
    const i = (PH_LOCATIONS || []).findIndex(([r]) => r === region.value);
    const wanted = city.value.trim();
    let names = [];
    if (i >= 0 && PH_LOCATIONS[i][1].includes(wanted)) {
        if (!PH_BARANGAYS[i]) {
            try { PH_BARANGAYS[i] = await (await fetch(`data/barangays/${i}.json`)).json(); } catch (e) { PH_BARANGAYS[i] = null; }
        }
        if (city.value.trim() !== wanted) return; // the city changed while the list was loading
        names = (PH_BARANGAYS[i] || {})[wanted] || [];
    }
    if (list.dataset.city === wanted && names.length) return;
    list.dataset.city = wanted;
    list.innerHTML = names.map(b => `<option value="${attrText(b)}"></option>`).join('');
    // Without the list (it didn't load), the barangay can still be typed
    const ready = i >= 0 && PH_LOCATIONS[i][1].includes(wanted);
    barangay.disabled = !ready;
    barangay.placeholder = ready ? (names.length ? 'Start typing, then pick from the list' : 'Type your barangay') : 'Choose a city first';
    if (barangay.value && !(ready && (!names.length || names.includes(barangay.value)))) barangay.value = '';
}

// "Alabang, Muntinlupa City, NCR – National Capital Region" for the request; also kept for next time
function quoteLocationText(p = 'modal') {
    const region = document.getElementById(`${p}-region`), city = document.getElementById(`${p}-city`);
    const barangay = document.getElementById(`${p}-barangay`);
    if (!region || !region.value) return '';
    const b = barangay ? barangay.value.trim() : '';
    try { localStorage.setItem(QUOTE_LOCATION_KEY, JSON.stringify({ region: region.value, city: city.value.trim(), barangay: b })); } catch (e) { /* private mode */ }
    return [b, city.value.trim(), region.value].filter(Boolean).join(', ');
}

// A custom cart's quote (2026-11-18): the form shows the cart's photo and name in place of the model list and the
// accessories, and the request says which cart (its name, its photo number and a link to the photo)
let quoteCustomCart = null;

function openCustomCartQuote(i) {
    const ph = CUSTOM_CART_PHOTOS[i];
    if (!ph) return;
    openQuoteModal();
    quoteCustomCart = { name: ph.name || 'Cart', number: i + 1, src: ph.src, alt: ph.alt };
    setQuoteCustomCartMode();
}

// Shows or hides the model list for the custom cart quote, and redraws the summary
function setQuoteCustomCartMode() {
    const select = document.getElementById('modal-product-select');
    const field = select && select.closest('.field');
    if (field) field.classList.toggle('hidden', !!quoteCustomCart); // a class: .field sets its own display
    if (select) { select.required = false; if (quoteCustomCart) select.value = ''; }
    renderQuoteSummary();
}

function openQuoteModal(productName = '', notes = '') {
    // Opened any other way: the usual form, with the model list
    quoteCustomCart = null;
    setQuoteCustomCartMode();
    const modal = document.getElementById('quote-modal');
    const select = document.getElementById('modal-product-select');
    const notesField = document.getElementById('modal-notes');
    if (notesField) notesField.value = notes;
    if (modal) {
        if (select) select.value = '';
        if (productName && select) {
            const match = findProductRef(productName);
            if (match) select.value = match.slug;
            else if ([...select.options].some(o => o.value === productName)) select.value = productName;
        }
        // Accessories picked on a model page go with that model's quote only
        if (!select || select.value !== quoteAccessoriesSlug) quoteAccessories = new Set();
        // Opened from a model page: carry everything chosen there (build, packages, colors) into the request
        quoteBuild = currentPage === 'product-details' ? getBuildDetails() : null;
        renderQuoteSummary();
        prefillGolferForms(modal);
        loadQuoteLocations();
        modal.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
        quoteModalReturnFocus = document.activeElement;
        const first = document.getElementById('modal-name');
        if (first) setTimeout(() => first.focus(), 0);
    }
}

let quoteModalReturnFocus = null;

function closeQuoteModal() {
    const modal = document.getElementById('quote-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    if (quoteModalReturnFocus && quoteModalReturnFocus.focus) quoteModalReturnFocus.focus();
}

async function handleModalQuoteSubmit(e) {
    e.preventDefault();
    const refCode = await quoteReference('QT');
    const select = document.getElementById('modal-product-select');
    const rows = getQuoteSummaryRows();
    const ids = [...(quoteBuild && select && select.value === quoteBuild.slug ? quoteBuild.bundleOptions || [] : [])];
    const custom = quoteCustomCart;
    if (!custom && !await offerLiftKit(select && select.value, rows, ids)) return;
    // The location, a row of its own (2026-11-19)
    const location = quoteLocationText();
    if (location) rows.push(['Location', location]);
    // Everything the visitor chose goes into the request alongside their own notes
    const details = document.getElementById('quote-details');
    if (details) details.value = `Reference: ${refCode}\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}`;
    const data = new FormData(e.target);
    const sent = await sendQuoteRequest(e.target, {
        reference: refCode, source: 'Quote pop-up', name: data.get('name'), email: data.get('email'), phone: data.get('phone'),
        model: custom ? `Custom cart: ${custom.name} (photo ${custom.number})` : select && select.selectedIndex >= 0 ? select.options[select.selectedIndex].textContent : '',
        notes: data.get('notes'), rows: JSON.stringify(rows), bundle_options: ids
    }, custom ? '' : select && select.value);
    if (!sent) return;
    closeQuoteModal();
    quoteCustomCart = null;
    setQuoteCustomCartMode();
    const count = quoteAccessories.size;
    const accessoryNote = count ? ` with ${count} accessor${count === 1 ? 'y' : 'ies'}` : '';
    showRequestSent(refCode, `Our sales team will send your quotation${accessoryNote ? ` for your cart${accessoryNote}` : ''}.`);
    e.target.reset();
    quoteAccessories = new Set();
    quoteBuild = null;
    refreshDetailAccessories();
}

// --- QUOTE SUMMARY: what the visitor chose, shown in the quote form and sent with the request ---
let quoteBuild = null;

// The current model page's choices as label / value rows
function getBuildDetails() {
    const product = PRODUCTS_DATA.find(p => p.slug === currentSlug);
    if (!product) return null;
    const buildSet = getProductBuildSet(product);
    const level = buildSet && (buildSet.builds.find(b => b.id === detailBuild.level) || buildSet.builds[0]);
    // A Tempo is named by its seats ("2+2 Seater Club Car"), so the build is just its level ("Scratch")
    const rows = [['Model', product.allBuilds ? `Certified Pre-Owned ${product.layout} Seater Club Car`
        : isTempoVersion(product) ? `${product.layout} Seater Club Car` : `${product.name} (${categoryLabel(product.category)})`]];
    if (level && !product.allBuilds) rows.push(['Build', level.name]);
    // Seat and canopy not picked yet: the build's own (the bundles' Included), as the quotation will price it
    const li = detailLevelIndex(product);
    const chosen = {
        body: detailBuild.body,
        seat: detailBuild.seat || catalogDefault(product, li, 'seat'),
        canopy: detailBuild.canopy || catalogDefault(product, li, 'canopy')
    };
    // (a pre-owned cart upgraded to the Alpha body has no colours chosen: its own finish)
    if (!product.allBuilds || !(detailBuild.options || {}).alpha) {
        if (detailBodyColors(product).length) rows.push(['Body color', chosen.body || 'Standard']);
        if (getDetailSeatGroups(product).length) rows.push(['Seat', chosen.seat || 'Standard']);
        if (getDetailCanopyOptions(product).length) rows.push(['Canopy', chosen.canopy || 'Standard']);
    }
    if (isTempoVersion(product)) rows.push(...getTempoOptionRows(product));
    // The bundle options chosen, by id (2026-11-18): body, seat, canopy and battery
    const battery = (rows.find(([k]) => k === 'Battery') || [])[1];
    const bundleOptions = [catalogOptionId(product, li, 'body', chosen.body), catalogOptionId(product, li, 'seat', chosen.seat),
        catalogOptionId(product, li, 'canopy', chosen.canopy), catalogOptionId(product, li, 'battery', battery),
        ...(isTempoVersion(product) ? tempoOptionIds(product, li, detailBuild.options || {}) : [])].filter(Boolean);
    // Build options decided on the model page; the quote's accessory list doesn't offer them again
    const covered = isTempoVersion(product)
        ? getTempoOptionGroups(product, detailLevelIndex(product)).flatMap(g => [g.id, ...(g.covers || [])])
        : [];
    return { slug: product.slug, rows, covered, lifted: !!(detailBuild.options && detailBuild.options.lift), bundleOptions };
}

// Rows for the model currently selected in the quote form (the build only applies to the model it came from)
function getQuoteSummaryRows() {
    if (quoteCustomCart) {
        const c = quoteCustomCart;
        return [['Custom cart', `${c.name} (photo ${c.number} of the Custom carts page)`], ['Photo', new URL(c.src, document.baseURI).href]];
    }
    const select = document.getElementById('modal-product-select');
    const rows = quoteBuild && select && select.value === quoteBuild.slug ? quoteBuild.rows.slice() : [];
    if (!rows.length && select && select.value) {
        const option = select.options[select.selectedIndex];
        rows.push(['Model', option ? option.textContent : select.value]);
    }
    const accessories = [...quoteAccessories].map(findAccessory).filter(Boolean);
    rows.push(['Accessories', accessories.length ? accessories.map(a => a.sku ? `${a.name} (${a.sku})` : a.name).join(', ') : 'None']);
    return rows;
}

function getQuoteSummaryText() {
    return getQuoteSummaryRows().map(([k, v]) => `${k}: ${v}`).join('\n');
}

function renderQuoteSummary() {
    const box = document.getElementById('quote-summary');
    if (!box) return;
    if (quoteCustomCart) {
        const c = quoteCustomCart;
        box.innerHTML = `
            <p class="text-sm font-medium text-ink mb-2">Your request</p>
            <figure class="quote-custom-cart">
                <img src="${c.src}" alt="${attrText(c.alt)}">
                <figcaption><span class="cc-strip-name">${attrText(c.name)}</span><span class="text-sm text-mute">Custom cart, photo ${c.number}</span></figcaption>
            </figure>`;
        return;
    }
    box.innerHTML = `
        <p class="text-sm font-medium text-ink mb-2">Your request</p>
        <dl class="border-y border-line divide-y divide-line text-sm">
            ${getQuoteSummaryRows().map(([k, v]) => `
                <div class="grid grid-cols-[7rem_1fr] gap-3 py-2"><dt class="text-mute">${k}</dt><dd class="text-ink">${shownName(v)}</dd></div>
            `).join('')}
        </dl>`;
}

// SPA View Renderer Switchboard
function renderApp() {
    const viewport = document.getElementById('app-viewport');
    if (!viewport) return;
    // The page editor's unsaved carousel, Red Series, event and holiday theme, drawn on the page (account.js)
    if (typeof peBeforeRender === 'function') peBeforeRender();
    stopLogoGrid();
    if (branchMap) { branchMap.stop(); branchMap = null; }
    if (homeBanners) { homeBanners.stop(); homeBanners = null; }
    if (homeStage) { homeStage.stop(); homeStage = null; }
    if (detailDepth) { detailDepth.stop(); detailDepth = null; }

    viewport.dataset.page = currentPage;
    if (currentPage === 'home') {
        viewport.innerHTML = renderHomePage();
        initHomePage();
    } else if (currentPage === 'products') {
        viewport.innerHTML = renderProductsPage();
        bindProductsFilterEvents();
    } else if (currentPage === 'product-details') {
        viewport.innerHTML = renderProductDetailsPage();
        // (2026-12-09, the user's choice) the cart photo holds still: the depth tilt is off. initDetailDepth(); turns it back on
        updateConfirmGate();
        // Name a Tempo's page after the build it opens on
        const opened = currentDetailProduct();
        if (opened && detailBuild.level) updateDetailBuildText(opened);
    } else if (currentPage === 'segment') {
        viewport.innerHTML = renderSegmentPage();
    } else if (currentPage === 'solutions') {
        viewport.innerHTML = renderSolutionsPage();
    } else if (currentPage === 'custom-carts') {
        viewport.innerHTML = renderCustomCartsPage();
    } else if (currentPage === 'service') {
        viewport.innerHTML = renderServicePage();
        initServicePage();
    } else if (currentPage === 'blogs') {
        viewport.innerHTML = renderBlogsPage();
    } else if (currentPage === 'blog-details') {
        viewport.innerHTML = renderBlogDetailsPage();
    } else if (currentPage === 'about') {
        viewport.innerHTML = renderAboutPage();
    } else if (currentPage === 'contact') {
        viewport.innerHTML = renderContactPage();
        initBranchMap();
    } else if (currentPage === 'golfer') {
        viewport.innerHTML = renderGolferPage();
    } else if (currentPage === 'shop') {
        viewport.innerHTML = renderShopPage();
    } else if (currentPage === 'parts') {
        viewport.innerHTML = renderPartsPage();
    } else if (currentPage === 'cart') {
        viewport.innerHTML = renderCartPage();
    } else if (currentPage === 'admin') {
        viewport.innerHTML = renderAdminPage();
    } else if (currentPage === 'not-found') {
        viewport.innerHTML = renderNotFoundPage();
    } else if (currentPage === 'custom') {
        viewport.innerHTML = renderCustomPage();
    }
    renderCustomPageLinks();

    initRevealOnScroll();
    // The admin is a workspace of its own: the site's header and footer are hidden there (site.css, .admin-mode)
    document.body.classList.toggle('admin-mode', currentPage === 'admin');
    // A logged-in golfer's name, email and number go into the page's quote and contact forms (account.js)
    prefillGolferForms(viewport);
    // Sections added with the page builder, then the page text edited on the page by staff, and their controls (account.js)
    if (typeof applyPageSections === 'function') applyPageSections();
    if (typeof applyPageText === 'function') applyPageText();
    if (typeof peAfterRender === 'function') peAfterRender();
}

// --- PAGE RENDERING FUNCTIONS ---

// Fades major sections in once as they scroll into view (elements with the .rise class)
function initRevealOnScroll() {
    const items = document.querySelectorAll('.rise:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
        items.forEach(el => el.classList.add('is-visible'));
        return;
    }
    // Shown once its top is 15% of the screen into view. A share of the section's own height (threshold 0.15)
    // never comes for a section taller than about 6.5 screens, such as the Scratch / Pro equipment list, which then
    // stayed invisible.
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -15% 0px' });
    items.forEach(el => observer.observe(el));
}

// Battery comparison rows. `bars` are relative 0-100 lengths for the meter (higher = better for the buyer).
const BATTERY_COMPARISON = [
    { label: 'Lifespan', lead: '3–5 years', lithium: '8–12+ years', bars: [35, 100] },
    { label: 'Charging time', lead: '8–10 hours', lithium: '2–4 hours', bars: [30, 100] },
    { label: 'Battery weight', lead: '135–180 kg', lithium: '45–68 kg', bars: [35, 100] },
    { label: 'Maintenance', lead: 'Monthly water top-ups and terminal cleaning', lithium: 'None. Sealed, with built-in battery management', bars: [25, 100] },
    { label: 'Power on hills', lead: 'Slows down as the charge drops', lithium: 'Full power until empty', bars: [45, 100] },
    { label: 'Upfront cost', lead: 'Lower', lithium: 'About 2–3× higher', bars: [100, 40] },
    { label: '10-year cost', lead: 'Higher: 2–3 pack replacements', lithium: 'Lower: one pack lasts the decade', bars: [40, 100] }
];

// `side` is 'lead' or 'lithium'. Bars grow outward from the middle column: the lead-acid bar is anchored
// on its right edge, the lithium bar on its left, so each row reads as a head-to-head comparison.
function renderBatteryBar(value, side) {
    const isLithium = side === 'lithium';
    return `
        <div class="battery-track ${isLithium ? 'justify-start' : 'justify-end'}" aria-hidden="true">
            <div class="battery-bar bg-green" style="--bar:${value}%"></div>
        </div>`;
}

// Lead-acid on the left, what is being compared in the middle, lithium on the right
function renderHomeBatteryCompare() {
    return `
        <section id="home-battery" class="rise home-section max-w-site mx-auto px-5 sm:px-8 lg:px-12">
            <!-- Centred, the line under the heading, at every screen size (2026-12-02, the user's choice) -->
            <div class="flex flex-col items-center text-center gap-4 lg:gap-6 mb-12 lg:mb-16" data-txt-fixed>
                <h2 class="type-xl text-ink">Lead-acid or lithium?</h2>
                <p class="measure">It comes down to a lower price today, or lower costs and less upkeep over the life of the cart.</p>
            </div>

            <div class="max-w-5xl mx-auto">
                <div class="battery-grid">
                    <div class="battery-cell-lead px-4 sm:px-6 pt-4 pb-4 md:text-right bg-stone">
                        <p class="type-md text-ink">Lead-acid</p>
                        <p class="text-sm text-ink-2 mt-1">Flooded (FLA)</p>
                    </div>
                    <div class="battery-cell-label hidden md:block"></div>
                    <div class="battery-cell-lithium px-4 sm:px-6 pb-4 pt-4 bg-stone">
                        <p class="type-md text-ink">Lithium</p>
                        <p class="text-sm text-ink-2 mt-1">LiFePO₄ · lower running cost</p>
                    </div>
                </div>

                ${BATTERY_COMPARISON.map(row => `
                    <div class="battery-row battery-grid">
                        <p class="battery-cell-label px-4 pt-4 md:py-4 text-sm font-medium text-ink md:text-center">${row.label}</p>
                        <div class="battery-cell-lead px-4 sm:px-6 py-3 md:py-4 space-y-2 md:text-right bg-stone">
                            <p class="text-sm leading-snug text-ink font-medium">${row.lead}</p>
                            ${renderBatteryBar(row.bars[0], 'lead')}
                        </div>
                        <div class="battery-cell-lithium px-4 sm:px-6 py-3 md:py-4 space-y-2 bg-stone">
                            <p class="text-sm leading-snug text-ink font-medium">${row.lithium}</p>
                            ${renderBatteryBar(row.bars[1], 'lithium')}
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="max-w-5xl mx-auto grid md:grid-cols-2 gap-px bg-line border-y border-line mt-16">
                <div class="bg-paper py-8 px-6 md:px-10 space-y-4">
                    <h3 class="type-md text-ink">Lead-acid suits you if you</h3>
                    <ul class="home-list">
                        <li>are working with a tight upfront budget</li>
                        <li>plan to keep the cart for two years or less</li>
                        <li>don't mind monthly water checks</li>
                    </ul>
                    <button type="button" onclick="openQuoteModal('', 'Battery preference: Lead-Acid')" class="btn btn-outline">Quote with lead-acid</button>
                </div>
                <div class="bg-paper py-8 px-6 md:px-10 space-y-4">
                    <h3 class="type-md text-ink">Lithium suits you if you</h3>
                    <ul class="home-list">
                        <li>keep the cart long-term, or run a resort, golf or village fleet</li>
                        <li>drive on hills or rough ground</li>
                        <li>want fast charging and no battery maintenance</li>
                    </ul>
                    <button type="button" onclick="openQuoteModal('', 'Battery preference: Lithium')" class="btn btn-primary">Quote with lithium</button>
                </div>
            </div>
            <p class="max-w-5xl mx-auto mt-6 text-[0.8125rem] text-mute">Typical figures for golf cart battery packs. Actual results vary with model, use and charging habits.</p>
        </section>
    `;
}

// Why Club Car (2026-11-18): the logo, then why its aluminum frames outlast steel. Between the battery comparison and
// the client logos. Its own id, so the page editor's saved edits on the other sections keep their places
function renderHomeClubCar() {
    return `
        <section id="home-clubcar" class="rise home-section max-w-site mx-auto px-5 sm:px-8 lg:px-12" aria-labelledby="home-clubcar-title">
            <div class="clubcar-band grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <!-- With the PGA logo under it (2026-11-25; its light grey ground made transparent) -->
                <div class="lg:col-span-5 flex flex-col gap-8">
                    <img src="image/Brand/club-car-logo.png" alt="Club Car" width="800" height="271" loading="lazy" class="w-full max-w-[15rem] sm:max-w-[22rem] lg:max-w-[26rem] h-auto">
                    <img src="image/Brand/pga-logo.png" alt="PGA of America" width="1116" height="325" loading="lazy" class="w-full max-w-[15rem] sm:max-w-[22rem] lg:max-w-[26rem] h-auto">
                </div>
                <div class="lg:col-span-7 space-y-6">
                    <h2 id="home-clubcar-title" class="type-lg text-ink">Why Club Car Stood Out</h2>
                    <p class="measure">While most other major manufacturers traditionally relied on welded tubular steel frames, Club Car committed early to extruded aluminum. Because aluminum resists rust and corrosion, older Club Car chassis—especially the 1980–2004 DS—became favorites for secondary-market rebuilders, hunting buggies, and custom neighborhood carts long after their golf course leases ended.</p>
                </div>
            </div>
        </section>
    `;
}

// "2 Seats (Forward Facing)" + "85 km per charge" + "30 km/h max" -> "2 seats · 85 km range · 30 km/h"
function homeSpecLine(p) {
    const seats = (p.seating || '').replace(/\s*\(.*\)/, '').replace('Seats', 'seats').replace('Cargo Box', 'cargo bed');
    return [seats, p.range && p.range.replace(' per charge', ' range'), p.speed && p.speed.replace(' max', '')].filter(Boolean).join(' · ');
}

// Promotional banners (the original homepage slider). The text is part of each image, so `alt`
// repeats it for screen readers; each banner has its own action under the slider.
// The homepage header banners (image/Hero/hero1-6.png, shown from their web-size copies hero1-6.jpg)
// Order from the website review: private, fleet, custom, (resort, rebuilt: artwork still to come), service.
// The Red Series promo stays last until its place is decided.
// These are the shipped banners; Marketing and super admins can replace them in the admin's Site content (the
// site_edits row "banners", applied by account.js applyAdminEdits), so what they typed is escaped where it's drawn.
const HOME_BANNERS = [
    { image: 'image/Hero/hero1.jpg', alt: 'Fairway? Covered. Quiet, smooth, and ready to roll. Upgrade your ride with us!', cta: 'Explore Private Carts', route: 'segment', slug: 'private' },
    { image: 'image/Hero/hero6.jpg', alt: 'A fleet of white golf carts lined up at a resort entrance', cta: 'Plan Your Fleet', route: 'solutions', slug: null },
    { image: 'image/Hero/hero4.jpg', alt: 'Two Tempo golf carts, red and silver, on a golf course', cta: 'Build Your Cart', route: 'product-details', slug: 'golfer-tempo-2' },
    { image: 'image/Hero/hero5.jpg', alt: 'More than just golf carts. We keep you rolling. Message us to learn how we can help!', cta: 'Book a Service', route: 'service', slug: null },
    { image: 'image/Hero/hero3.jpg', alt: 'Meet our GC Red Series!', cta: 'See the Red Series', route: 'product-details', slug: 'golfer-tempo-2' },
    // A video banner (2026-11-18): "video" plays while the slide shows; "image" is its first frame, shown while it
    // loads and when motion is turned down. The slide lasts as long as the video
    { image: 'image/Hero/hero-rebuilds.jpg', video: 'image/Hero/hero-rebuilds.mp4', alt: 'Certified pre-owned Club Car carts: dealer-certified rebuilt cart deals, every model built to order with either battery setup.', cta: 'Shop Our Rebuilds', route: 'segment', slug: 'remanufactured' }
];
// Where a banner's button sits on its picture, chosen per banner in the admin (2026-12-04): bottom left (the default),
// bottom centre, or centred under a centred headline. A banner with no button text shows no button; its picture still
// goes where the button would (banner-cta-off)
const BANNER_CTA_PLACES = { 'bottom-center': ' banner-cta-bottom-center', center: ' banner-cta-center' };
// (2026-12-15, the user's choice) or anywhere: dragged on the banner in the page editor, ctaX across and ctaY down in
// % (0: at the left or top edge, 100: at the right or bottom; site.css), on tablets and computers (a phone keeps them
// under the picture)
const bannerCtaFree = b => Number.isFinite(b.ctaX) && Number.isFinite(b.ctaY);
const bannerCtaPlace = b => bannerCtaFree(b) ? ` banner-cta-free" style="--cta-x: ${b.ctaX}%; --cta-y: ${b.ctaY}%` : `${BANNER_CTA_PLACES[b.ctaPlace] || ''}${b.ctaPlace === 'center' && b.headPlace === 'center' ? ' is-under-words' : ''}`;
const HOME_BANNER_MS = 3000;
const HOME_BANNER_VIDEO_MS = 4300; // until the video says how long it is
let homeBanners = null;

// A banner button's link: one to Private Golf Carts opens the cart finder, as the menu does
// (2026-12-15) and one to Service's Upgrades, or Repair and maintenance, opens the Service page on it, as the menu does
function bannerLink(route, slug) {
    if (route === 'service' && SERVICE_PATHS.some(p => p.id === slug)) return `href="${attrText(routeHref(route))}" onclick="event.preventDefault(); openServicePath('${slug}')"`;
    return `href="${attrText(routeHref(route, slug))}" ${route === 'segment' && ['private', 'golfer', 'lifestyle'].includes(slug) ? `onclick="event.preventDefault(); openFinder(${slug === 'private' ? '' : `'${slug}'`})" aria-haspopup="dialog"` : `data-route="${attrText(route)}" ${slug ? `data-slug="${attrText(slug)}"` : ''}`}`;
}

// Words on a banner's picture (2026-12-09, the user's choice), typed in the admin instead of drawn into the photo, so they
// stay sharp: a headline (its second line gold), the two logos above it, and names placed on the picture (across and down
// in % of it). The headline sits on the left or, centred, at the top, with a line under it in italics. All sized in cqw, hundredths of the banner's width, so a phone shows the same layout, smaller
function renderBannerWords(b) {
    const pc = v => Math.min(100, Math.max(0, Number(v) || 0));
    const labels = (b.labels || []).filter(l => l && (String(l.big || '').trim() || String(l.small || '').trim()));
    const head = b.head1 || b.head2 || b.sub || b.logos;
    if (!head && !labels.length) return '';
    return `<div class="banner-words">
                            ${head ? `<div class="banner-head${b.headPlace === 'center' ? ' is-center' : ''}">
                                ${b.logos ? '<p class="banner-logos"><img src="image/GCPH_logo_light.png" alt="Golfcarts.ph" width="720" height="386"><img src="image/Brand/club-car-logo.png" alt="Club Car" width="800" height="271"></p>' : ''}
                                ${b.head1 ? `<p class="banner-head-1">${attrText(b.head1)}</p>` : ''}
                                ${b.head2 ? `<p class="banner-head-2">${attrText(b.head2)}</p>` : ''}
                                ${b.sub ? `<p class="banner-sub">${attrText(b.sub)}</p>` : ''}
                            </div>` : ''}
                            ${labels.map(l => `<p class="banner-label is-${['left', 'center'].includes(l.align) ? l.align : 'right'}" style="left: ${pc(l.x)}%; top: ${pc(l.y)}%">${l.big ? `<b>${attrText(l.big)}</b>` : ''}${l.small ? `<i>${attrText(l.small)}</i>` : ''}</p>`).join('')}
                        </div>`;
}

function renderHomeBanners() {
    const total = HOME_BANNERS.length;
    return `
        <section class="home-banners${HOME_BANNERS.some(b => b.phone) ? ' has-phone' : ''}" aria-roledescription="carousel" aria-label="Golfcarts.ph highlights">
            <h1 class="sr-only">Golfcarts.ph: low-speed electric vehicles for private roads</h1>
            <div id="home-banners" class="banner-stage">
                ${HOME_BANNERS.map((b, i) => `
                    <div class="banner-slide ${i === 0 ? 'is-active' : ''}${b.phone ? ' is-phone' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${total}" ${i === 0 ? '' : 'aria-hidden="true" inert'}>
                        <!-- (2026-12-26) A banner's phone picture (1080 x 1920, its words and buttons drawn in) fills a phone's screen -->
                        ${b.video
                            ? `<video src="${attrText(b.video)}" poster="${attrText(b.image)}" muted playsinline preload="${i === 0 ? 'auto' : 'metadata'}" width="2880" height="864" aria-label="${attrText(b.alt)}"></video>${b.phone ? `<img class="banner-phone" src="${attrText(b.phone)}" alt="${attrText(b.alt)}" width="1080" height="1920" loading="lazy" decoding="async">` : ''}`
                            : `${b.phone ? `<picture><source media="(max-width: 767px)" srcset="${attrText(b.phone)}" width="1080" height="1920">` : ''}<img src="${attrText(b.image)}" alt="${attrText(b.alt)}" width="2880" height="864" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">${b.phone ? '</picture>' : ''}`}
                        ${renderBannerWords(b)}
                    </div>
                `).join('')}
                <!-- Each banner's button, on its picture (2026-12-02, the user's choice) -->
                <div id="home-banner-ctas" class="banner-cta-over" data-txt-keep>
                        ${HOME_BANNERS.map((b, i) => `<div class="banner-cta-group${i === 0 ? '' : ' hidden'}${b.phone ? ' is-phone' : ''}${bannerCtaPlace(b)}" data-banner-group="${i}" data-txt-keep><a ${bannerLink(b.route, b.slug)} class="btn btn-primary${String(b.cta || '').trim() ? '' : ' banner-cta-off'}" data-banner-cta="${i}">${attrText(String(b.cta || '').trim() || 'Learn more')}</a>${String(b.cta2 || '').trim() ? `<a ${bannerLink(b.route2, b.slug2)} class="btn banner-cta-2">${attrText(b.cta2.trim())}</a>` : ''}</div>`).join('')}
                    </div>
            </div>
            <div class="banner-bar">
                <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 py-4 flex flex-wrap items-center justify-end gap-4">
                    <div class="flex items-center gap-4">
                        <p class="text-sm text-mute tabular-nums hidden sm:block"><span id="home-banner-index">1</span> / ${total}</p>
                        <div class="banner-progress" aria-hidden="true" data-txt-pass>
                            ${HOME_BANNERS.map((_, i) => `<button type="button" tabindex="-1" class="banner-dot ${i === 0 ? 'is-active' : ''}" data-banner-go="${i}"><span></span></button>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
            <p id="home-banner-status" class="sr-only" aria-live="polite"></p>
        </section>
    `;
}

// Crossfades between banners; advances every few seconds unless paused, hovered, focused, off screen,
// or the visitor prefers reduced motion
function initHomeBanners() {
    if (homeBanners) homeBanners.stop();
    homeBanners = null;
    const stage = document.getElementById('home-banners');
    if (!stage) return;
    const section = stage.closest('section');
    const slides = [...stage.querySelectorAll('.banner-slide')];
    const ctas = [...document.querySelectorAll('[data-banner-group]')];
    const dots = [...section.querySelectorAll('.banner-dot')];
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = { index: 0, paused: reduceMotion, hovered: false, focused: false, onScreen: true, timer: 0 };
    // How long a slide shows: a video slide, as long as its video (2026-11-18); a photo, HOME_BANNER_MS
    // (2026-12-26) not a video a phone picture hides on a phone: it doesn't play there
    const videoOf = i => { const v = slides[i] && slides[i].querySelector('video'); return v && v.offsetParent ? v : null; };
    const slideMs = i => {
        const v = videoOf(i);
        if (!v) return HOME_BANNER_MS;
        return v.duration && isFinite(v.duration) ? Math.max(HOME_BANNER_MS, Math.round(v.duration * 1000)) : HOME_BANNER_VIDEO_MS;
    };
    // The showing slide's video plays from the start (not when motion is turned down: its first frame stays); the
    // others stop, so only one video uses the phone's data and battery at a time
    const syncVideos = () => slides.forEach((_, k) => {
        const v = videoOf(k);
        if (!v) return;
        if (k === state.index && !reduceMotion && state.onScreen && !document.hidden) {
            if (v.paused) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
        } else if (!v.paused || (k !== state.index && v.currentTime)) {
            v.pause();
            if (k !== state.index) v.currentTime = 0;
        }
    });

    const show = (i, announce) => {
        state.index = (i + slides.length) % slides.length;
        slides.forEach((s, k) => {
            const on = k === state.index;
            s.classList.toggle('is-active', on);
            if (on) { s.removeAttribute('aria-hidden'); s.inert = false; }
            else { s.setAttribute('aria-hidden', 'true'); s.inert = true; }
        });
        const v = videoOf(state.index);
        if (v && !reduceMotion) v.currentTime = 0;
        ctas.forEach((a, k) => a.classList.toggle('hidden', k !== state.index));
        dots.forEach((d, k) => d.classList.toggle('is-active', k === state.index));
        document.getElementById('home-banner-index').textContent = state.index + 1;
        if (announce) document.getElementById('home-banner-status').textContent = `Banner ${state.index + 1} of ${slides.length}`;
        restart();
    };
    const running = () => !state.paused && !state.hovered && !state.focused && state.onScreen && !document.hidden;
    // The progress bar of the active banner fills over the interval while the slider runs
    // (The bar's length follows the slide's own time; it was fixed at 6 s while slides changed every 3)
    const restart = () => {
        clearTimeout(state.timer);
        section.classList.toggle('is-running', running());
        const ms = slideMs(state.index);
        dots.forEach(d => { const bar = d.firstElementChild; bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; bar.style.animationDuration = `${ms}ms`; });
        syncVideos();
        if (running()) state.timer = setTimeout(() => show(state.index + 1, false), ms);
    };
    // A video's length is known once its details load; if it is showing, its timer starts again with the real length
    slides.forEach((s, k) => { const v = s.querySelector('video'); if (v) v.addEventListener('loadedmetadata', () => { if (k === state.index) restart(); }); });
    const setPaused = paused => {
        state.paused = paused;
        restart();
    };

    // The previous, pause and next buttons were removed (the user's choice, 2026-11-11): the lines still jump to a banner
    const onClick = e => {
        const go = e.target.closest('[data-banner-go]');
        if (go) return show(+go.dataset.bannerGo, true);
        // Clicking the banner's picture goes where its button goes (2026-12-01, the user's choice; a Private Golf Carts banner
        // opens the cart finder, as the menu does); not while editing the page
        const slide = e.target.closest('.banner-slide');
        if (!slide || document.body.classList.contains('page-editing') || document.body.classList.contains('page-building')) return;
        const cta = section.querySelector(`[data-banner-cta="${[...slide.parentNode.children].indexOf(slide)}"]`);
        if (cta) cta.click();
    };
    const hover = on => () => { state.hovered = on; restart(); };
    const focus = on => () => { state.focused = on && section.contains(document.activeElement); restart(); };
    section.addEventListener('click', onClick);
    stage.addEventListener('mouseenter', hover(true));
    stage.addEventListener('mouseleave', hover(false));
    section.addEventListener('focusin', focus(true));
    section.addEventListener('focusout', () => setTimeout(focus(true), 0));
    const onVisibility = () => restart();
    document.addEventListener('visibilitychange', onVisibility);
    const observer = 'IntersectionObserver' in window
        // (2026-12-26) and, while it shows, the chat bubble and Build your cart step aside on a phone (site.css)
        ? new IntersectionObserver(([entry]) => { state.onScreen = entry.isIntersecting; document.body.classList.toggle('hero-on-screen', entry.isIntersecting); restart(); }, { threshold: 0.3 })
        : null;
    if (observer) observer.observe(stage);

    setPaused(state.paused);

    homeBanners = {
        show: i => show(i, false),
        pause: () => setPaused(true),
        stop() {
            clearTimeout(state.timer);
            slides.forEach(s => { const v = s.querySelector('video'); if (v) v.pause(); });
            if (observer) observer.disconnect();
            document.body.classList.remove('hero-on-screen');
            document.removeEventListener('visibilitychange', onVisibility);
            section.removeEventListener('click', onClick);
        }
    };
}

function renderHomeRange() {
    return `
        <section class="rise home-section" aria-labelledby="home-range-title">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12">
                <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6 lg:mb-8">
                    <h2 id="home-range-title" class="type-xl text-ink max-w-[13ch]">Available from two to 23 seats.</h2>
                </div>
                <ul class="lineup lineup-range" aria-label="Model families">
                    ${HOME_LINEUP.map((c, i) => `
                        <li class="lineup-item" style="--left:${c.left}%; --width:${c.width}%; --height:${c.height}%;${c.bottom != null ? ` --bottom:${c.bottom}%;` : ''} z-index:${i + 1}">
                            <a href="${routeHref('product-details', c.slug)}" data-route="product-details" data-slug="${c.slug}" class="lineup-cart">
                                <img src="${c.image}" alt="">
                                <span class="lineup-label">
                                    <span class="lineup-name">${c.name}</span>
                                    <span class="lineup-seats">${c.seats}</span>
                                </span>
                            </a>
                        </li>
                    `).join('')}
                </ul>
            </div>
        </section>
    `;
}

// The Red Series promo: the three red carts standing on the Red Series background, set out like the range
// line-up (HOME_LINEUP). Cut-outs from scripts/cut-promo.mjs; all three were shot at one scale, so each keeps its
// height in the photo. Positions are percentages of the 3.33 : 1 background, which runs the full page width; the
// carts stand right of its title, side by side without covering each other.
const HOME_PROMO = [
    { name: 'Golfer 4', seats: '4 seats in two forward rows', image: 'image/Promo/cutouts/red-series-tempo-4.png', slug: 'golfer-tempo-4', left: 28.5, width: 28.5, height: 70, seat: 'Beige', canopy: '88" Canopy Black' },
    { name: 'Golfer 2+2', seats: '2 forward and 2 rear seats', image: 'image/Promo/cutouts/red-series-tempo-2-2.png', slug: 'golfer-tempo-2-2', left: 58, width: 20.7, height: 66.2, seat: 'Beige', canopy: '2+2 Canopy Black' },
    { name: 'Golfer 2', seats: '2 seats', image: 'image/Promo/cutouts/red-series-tempo-2.png', slug: 'golfer-tempo-2', left: 79.5, width: 19.6, height: 66.1, seat: 'White', canopy: '2 Pass Canopy White' }
];

// The names of the four Christmas carts in the stage photo (2026-12-04, the user's mockup), each under its cart:
// left / bottom are percentages of the 3.33 : 1 stage. They follow the photo's carts, so a new stage photo needs them moved
const HOME_PROMO_NAMES = [
    { name: 'Rudolph Cart', note: '2 seater golfer', left: 7, bottom: 19 },
    { name: 'Evergreen Rider', note: '2 seater Pro golfer', left: 30, bottom: 9 },
    { name: 'Red Sleigh', note: '2+2 seater golfer', left: 53.5, bottom: 9 },
    { name: 'Santa Cruiser', note: '4 seater Scratch golfer', left: 76, bottom: 5 }
];

// The section's photos and effects. Marketing can change these, and each cart's photo, name, seats line, seat and
// canopy, in the admin (site_edits row "promo", applied by account.js); the model, build, Sangria body and each cart's
// place in the line-up stay as set here. What staff typed is escaped where it's drawn.
// The stage: marketing's photo with the four carts (two red, two green), so a Reset in the admin keeps it (2026-12-04,
// the user's choice: a Reset had put the plain background back). Its address stays the one marketing uploaded, which
// their page edit (home-promo-title/bg0, the "Special Christmas Edition" photo) is made over
const HOME_PROMO_SETTINGS = { cover: 'image/Promo/christmas-cover.jpg', coverAlt: 'Christmas Special Carts', stage: sitePhotosLocal('https://xcmkkvzxstzxqefhhgxa.supabase.co/storage/v1/object/public/site-photos/promo/1794992739423-5kz9x.jpg'), effects: true };

// A Red Series cart is one fixed cart, nothing to choose (the user's choice, 2026-11-07): the Scratch build in Sangria,
// with the seats and canopy in its photo and the build's standard equipment. Its quote carries all of that, so the
// admin prices it from the Scratch bundle like any other build.
const RED_SERIES_LEVEL = 1; // Scratch
const RED_SERIES_BODY = 'Sangria';

function redSeriesDetails(cart) {
    const product = PRODUCTS_DATA.find(p => p.slug === cart.slug);
    const level = getProductBuildSet(product).builds[RED_SERIES_LEVEL];
    const equipment = [['Body color', RED_SERIES_BODY], ['Seat', cart.seat], ['Canopy', cart.canopy],
        ...tempoOptionRows(product, RED_SERIES_LEVEL, defaultTempoOptions(product, RED_SERIES_LEVEL))];
    return { equipment, build: { slug: product.slug, lifted: false,
        rows: [['Model', `${product.layout} Seater Club Car`], ['Build', level.name], ...equipment],
        covered: getTempoOptionGroups(product, RED_SERIES_LEVEL).flatMap(g => [g.id, ...(g.covers || [])]) } };
}

function openRedSeries(index) {
    const cart = HOME_PROMO[index];
    let modal = document.getElementById('red-series-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'red-series-modal';
        modal.className = 'fixed inset-0 z-50 hidden overflow-y-auto bg-[rgba(21,23,20,0.6)] p-5 sm:p-6 flex';
        modal.onclick = e => { if (e.target === modal) closeRedSeries(); };
        modal.onkeydown = e => { if (e.key === 'Escape') closeRedSeries(); };
        document.body.appendChild(modal);
    }
    modal.returnFocus = document.activeElement;
    modal.innerHTML = `
        <div role="dialog" aria-modal="true" aria-labelledby="red-series-title" class="red-series-card m-auto w-full max-w-xl bg-paper border border-line">
            <div class="red-series-scroll">
                <div class="red-series-photo"><img src="${attrText(cart.image)}" alt="${attrText(cart.name)} in the Red Series"></div>
                <div class="px-5 sm:px-6 pt-5">
                    <h2 id="red-series-title" class="type-md text-ink">${attrText(cart.name)} · Red Series</h2>
                    <p class="text-sm text-mute mt-1">${attrText(cart.seats)}</p>
                    <dl class="red-series-list">${redSeriesDetails(cart).equipment.map(([label, value]) => `<div><dt>${attrText(label)}</dt><dd>${attrText(value)}</dd></div>`).join('')}</dl>
                </div>
            </div>
            <div class="red-series-actions">
                <button type="button" onclick="quoteRedSeries(${index})" class="btn btn-primary flex-1">Get a quote</button>
                <button type="button" onclick="closeRedSeries()" class="btn btn-outline">Close</button>
            </div>
        </div>`;
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    modal.querySelector('.btn-primary').focus();
}

function closeRedSeries() {
    const modal = document.getElementById('red-series-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    if (modal.returnFocus && document.contains(modal.returnFocus)) modal.returnFocus.focus();
}

// The quote form opens on this cart: its model chosen and its whole spec as the request's rows
function quoteRedSeries(index) {
    const cart = HOME_PROMO[index];
    closeRedSeries();
    openQuoteModal(cart.slug, `${cart.name} Red Series`);
    quoteBuild = redSeriesDetails(cart).build;
    renderQuoteSummary();
}

// Festive effects behind the carts: glitter drifting down, and sparkles twinkling. Spread by a
// fixed pattern (not random) so the pre-rendered page and the live page match.
const PROMO_SPARKLE = '<svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="currentColor" d="M12 0c.6 6.5 5.5 11.4 12 12-6.5.6-11.4 5.5-12 12-.6-6.5-5.5-11.4-12-12C6.5 11.4 11.4 6.5 12 0z"/></svg>';

// Falling glitter (2026-11-17; was snowflakes and holly): gold, red, green and silver specks, stars and confetti
// drifting down and catching the light as they turn
const PROMO_GLITTER = ['gold', 'gold', 'red', 'gold', 'green', 'silver'];
function renderPromoEffects() {
    const at = (i, n, spread) => ((i * spread) % n) / n;
    const falling = Array.from({ length: 34 }, (_, i) => {
        const kind = i % 3 === 0 ? 'star' : i % 3 === 1 ? 'speck' : 'confetti';
        const size = kind === 'star' ? 10 + (i % 4) * 4 : kind === 'speck' ? 4 + (i % 3) * 2 : 6 + (i % 3) * 2;
        const style = `--x:${(at(i, 34, 13) * 100).toFixed(1)}%; --size:${size}px; --dur:${(8 + (i % 7) * 1.4).toFixed(1)}s; --delay:-${(at(i, 34, 7) * 14).toFixed(1)}s; --sway:${(i % 2 ? 1 : -1) * (12 + (i % 4) * 8)}px; --shine:${(0.9 + (i % 5) * 0.35).toFixed(2)}s`;
        return `<span class="promo-fall promo-glitter promo-glitter-${kind} promo-glitter-${PROMO_GLITTER[i % PROMO_GLITTER.length]}" style="${style}"><i>${kind === 'star' ? PROMO_SPARKLE : ''}</i></span>`;
    }).join('');
    const sparkles = Array.from({ length: 16 }, (_, i) => {
        const style = `--x:${(4 + at(i, 16, 7) * 92).toFixed(1)}%; --y:${(6 + at(i, 16, 5) * 60).toFixed(1)}%; --size:${10 + (i % 4) * 6}px; --dur:${(2.2 + (i % 5) * 0.6).toFixed(1)}s; --delay:-${(at(i, 16, 3) * 3).toFixed(1)}s`;
        return `<span class="promo-sparkle ${i % 3 ? '' : 'promo-sparkle-gold'}" style="${style}">${PROMO_SPARKLE}</span>`;
    }).join('');
    return `<div class="promo-fx" aria-hidden="true">${sparkles}${falling}</div>`;
}

function renderHomePromo() {
    const s = HOME_PROMO_SETTINGS, fx = s.effects === false ? '' : renderPromoEffects();
    // The background behind the carts, as a CSS variable the stylesheet uses. A full address: a relative one would be
    // read from the stylesheet's folder (css/). JSON quoting keeps it a CSS string
    const stage = new URL(s.stage, document.baseURI).href;
    return `
        <section class="rise home-section home-promo" aria-labelledby="home-promo-title">
            <div class="promo-stage" style="--promo-stage-img:url(${attrText(JSON.stringify(stage))})" data-page-bg="${attrText(s.stage)}" data-page-bg-var="--promo-stage-img">
                <h2 id="home-promo-title" class="sr-only">Red Series</h2>
                ${fx}
                <div class="promo-cover">
                    <img src="${attrText(s.cover)}" alt="${attrText(s.coverAlt || 'Red Series')}" loading="lazy" decoding="async">
                    ${fx}
                    <button type="button" class="promo-arrow promo-open" onclick="togglePromoCover(true)" data-txt-pass>
                        Open
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                    </button>
                </div>
                <button type="button" class="promo-arrow promo-back" onclick="togglePromoCover(false)" data-txt-pass aria-label="Back to the Red Series banner" hidden>
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>
                </button>
                <ul class="promo-names" aria-label="Christmas special carts">
                    ${HOME_PROMO_NAMES.map(c => `<li style="--left:${c.left}%; --bottom:${c.bottom}%"><span class="promo-name">${c.name}</span>${c.note ? `<span class="promo-name-note">${c.note}</span>` : ''}</li>`).join('')}
                </ul>
                <!-- The three Red Series cut-outs (HOME_PROMO) and their hint are off (2026-12-04, the user's choice): the
                     background photo shows the four carts, named above -->
            </div>
        </section>
    `;
}

// Red Series cover: the banner lies over the carts; its arrow slides it away to show them, the back arrow returns it
function togglePromoCover(open, quiet) {
    const stage = document.querySelector('.promo-stage');
    if (!stage) return;
    stage.classList.toggle('is-open', open);
    const back = stage.querySelector('.promo-back');
    stage.querySelector('.promo-cover').inert = open;
    back.hidden = !open;
    if (!quiet) (open ? back : stage.querySelector('.promo-open')).focus();
}


// Five tiles (2026-11-17): Private Golf Carts, The Golfer and Fleet Solutions in a row of three, then Rebuilt and
// Pre Owned and Resort and Hospitality in a row of two. The photos are this section's own (image/Banners); the
// segment pages keep theirs (HOME_USES)
const HOME_USE_TILES = [
    // New photo 2026-11-19: a privately owned, customized Tempo at a home (the user's choice; it was a cart on a fairway).
    // (A wider photo of the same cart, 2026-11-19, so it fills the tile; `whole: true` shows a tall photo complete on a
    // blurred copy of itself)
    { route: 'segment', slug: 'private', image: 'image/Banners/private-golf-carts-tempo.jpg', alt: 'A white Tempo with caramel seats, a brush guard and alloy wheels in a home driveway under bougainvillea', width: 1600, height: 1200 },
    { route: 'segment', slug: 'golfer', image: 'image/Banners/b2c golf.JPG', alt: 'Two Tempo carts on a golf course cart path', width: 5328, height: 4000 },
    { route: 'solutions', label: 'Fleet Solutions', tagline: 'Fleets for golf courses, resorts and sites.', image: 'image/Banners/Fleet Solutions1.JPG', alt: 'Five numbered fleet carts lined up under a clubhouse', width: 5328, height: 4000 },
    // Resort first, then Certified Pre-owned (2026-12-04, the user's choice). The tagline, photo and title were
    // marketing's page edits, kept here since edits follow a tile's place and would drop off when the tiles swap
    { route: 'segment', slug: 'resort', label: 'Resorts & Hospitality', image: 'image/Banners/Resort and Hospitality.png', alt: 'A black six-seat shuttle at a resort hotel entrance', width: 1086, height: 1448 },
    { route: 'segment', slug: 'remanufactured', tagline: 'Each vehicle is fitted with all-new parts and premium-quality equipment, ensuring dependable performance, enhanced durability, and the quality standards that GolfCarts PH stands behind.', image: 'image/Banners/certified-pre-owned.png', position: '57% 50%', alt: 'A blue and a red rebuilt Tempo parked on the grass', width: 648, height: 796 }
];

function renderHomeUses() {
    const tile = (t, aspect) => {
        const seg = t.slug ? NAV_SEGMENTS.find(s => s.id === t.slug) : null;
        return `
            <!-- Not a link for now (2026-11-19, the user's choice): the tiles show the uses without opening their pages -->
            <div class="block">
                <div class="overflow-hidden ${aspect}${t.whole ? ' media-whole' : ''}">
                    ${t.whole ? `<span class="media-whole-bg" style="background-image: url('${t.image}')" aria-hidden="true"></span>` : ''}
                    <img src="${t.image}" alt="${t.alt}" width="${t.width}" height="${t.height}" loading="lazy" decoding="async" class="w-full h-full ${t.whole ? 'object-contain' : 'object-cover'}"${t.position ? ` style="object-position: ${t.position}"` : ''}>
                </div>
                <div class="pt-5 space-y-2">
                    <h3 class="type-lg text-ink">${t.label || seg.label}</h3>
                    <p class="measure">${t.tagline || seg.tagline}</p>
                </div>
            </div>`;
    };
    return `
        <section class="rise home-section bg-paper" aria-labelledby="home-uses-title">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12">
                <h2 id="home-uses-title" class="type-xl text-ink mb-12 lg:mb-16 max-w-[14ch]">Shop by how you'll use it.</h2>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-14">
                    ${HOME_USE_TILES.slice(0, 3).map(t => tile(t, 'aspect-[4/3]')).join('')}
                </div>
                <!-- The second row's two tiles, as wide as the first row's three, centred -->
                <div class="grid grid-cols-1 md:flex md:justify-center gap-x-8 gap-y-14 mt-14">
                    ${HOME_USE_TILES.slice(3).map(t => `<div class="md:w-[calc((100%-4rem)/3)]">${tile(t, 'aspect-[4/3]')}</div>`).join('')}
                </div>
            </div>
        </section>
    `;
}

// One Tempo 2 that repaints from a few swatches, leading into the full builder
// Warranty (2026-11-17; was "What's under the seat", with the battery, motor and charge figures and the animated
// tour video): the heading on the left, the Club Car warranty in brief filling the right, and a link to Service and
// support under it
// The detailed warranty (2026-11-17), Club Car's Tempo terms from "warranty for Version and models.docx": three tables
// by model, picked with the buttons above the table. Shown in a pop-up from the homepage Warranty section's "Click for
// more info", and on the Service and support page (#warranty). Rows: [item, sub-items, coverage]
const WARRANTY_GROUPS = [
    { label: 'Tempo', models: 'Tempo 2-seater golf carts', rows: [
        ['Vehicle mainframe', '', 'Limited lifetime'],
        ['Suspension', 'Steering gearbox, steering column, shocks and leaf springs', '4 years'],
        ['Electric powertrain', 'Electric motor, transaxle and MCOR', '3 years'],
        ['FLA battery', 'Flooded lead acid battery', '4 years or 20,000 hrs'],
        ['AGM batteries', 'Absorbent glass mat maintenance-free battery', '2 years or 8,000 hrs'],
        ['Lithium batteries', 'LiFePO4 (lithium iron phosphate) battery', '5 years or 28,000 hrs'],
        ['Lithium charger', '', '1.5 years or 14,000 hrs'],
        ['Major electronics', 'Solid state speed controller and battery charger', '4 years'],
        ['Pedal group', 'Pedal group mechanical assembly, brake cluster assemblies, brake cables and accelerator pedal position sensor (APPS)', '4 years'],
        ['Seats', 'Seat bottom, seat back and armrests', '4 years'],
        ['Canopy system', 'Canopy, rear canopy supports, drainage system and structural accessory module (SAM)', '4 years'],
        ['Body group', 'Beauty panels and front / rear underbody', '3 years'],
        ['All remaining components', 'Solenoid, limit switches, voltage regulator, F&R switch, and options and accessories supplied by Club Car, including components not specified otherwise', '2 years']
    ] },
    { label: 'Tempo 2+2 and Handyman', models: 'Tempo 2+2 and Tempo Handyman', rows: [
        ['Vehicle mainframe', '', 'Limited lifetime'],
        ['Suspension', 'Steering gearbox, steering column, shocks and leaf springs', '4 years'],
        ['Electric powertrain', 'Electric motor, transaxle and MCOR', '3 years'],
        ['FLA battery', '20,000 amp-hours or four years', '4 years'],
        ['AGM battery', '20,000 amp-hours or 2 years', '2 years'],
        ['Lithium battery', '28,000 amp-hours or 5 years', '5 years'],
        ['Lithium charger', '', '1.5 years or 14,000 hrs'],
        ['Major electronics', 'Solid state speed controller and battery charger', '4 years or 16,000 amp-hrs'],
        ['Pedal group', 'Pedal group mechanical assembly, brake cluster assemblies, brake cables and accelerator pedal position sensor (APPS)', '4 years'],
        ['Seats', 'Seat bottom, seat back and armrests', '2 years or 2,000 hrs'],
        ['Canopy system', 'Canopy, rear canopy supports, drainage system and structural accessory module (SAM)', '2 years or 2,000 hrs'],
        ['Body group', 'Beauty panels and front / rear underbody', '3 years'],
        ['All remaining components', 'Solenoid, limit switches, voltage regulator, F&R switch, and options and accessories supplied by Club Car, including components not specified otherwise', '2 years']
    ] },
    { label: 'Tempo 4 & 6, Carryall, Villager', models: 'Tempo 4 & 6 Handyman, 4+2, 6+2, Carryall, and Villager 6 & 8', rows: [
        ['Vehicle mainframe', '', '2 years or 2,000 hrs'],
        ['Suspension', 'Steering gearbox, steering column, shocks and leaf springs', '2 years or 2,000 hrs'],
        ['Electric powertrain', 'Electric motor, transaxle and MCOR', '3 years or 2,000 hrs'],
        ['FLA batteries', 'High-capacity deep cycle flooded lead acid', '4 years or 16,000 hrs'],
        ['AGM batteries', 'Absorbent glass mat maintenance-free battery', '2 years or 8,000 hrs'],
        ['Lithium batteries', 'LiFePO4 (lithium iron phosphate) battery', '5 years or 28,000 hrs'],
        ['Lithium charger', '', '1.5 years or 14,000 hrs'],
        ['Major electronics', 'Solid state speed controller and battery charger', '4 years or 16,000 hrs'],
        ['Other electronics', 'VCM and DBR VCM', 'Not applicable'],
        ['Pedal group', 'Pedal group assembly, brake cluster assemblies and brake cables', '2 years or 2,000 hrs'],
        ['Seats', 'Seat bottom, seat back and armrests', '2 years or 2,000 hrs'],
        ['Canopy system', 'Canopy, rear canopy supports, drainage system and structural accessory module (SAM)', '2 years or 2,000 hrs'],
        ['Cab assembly', 'Cab assembly and doors (if equipped)', '2 years or 2,000 hrs']
    ] }
];
const WARRANTY_NOTE = 'Coverage by part. Warranty is subject to applicable operating-hour limits and Club Car\'s terms and conditions; ask our service team about your cart.';

// The Tempo table only (2026-11-17, the user's choice): no model buttons. The other two tables stay in WARRANTY_GROUPS
// for later
function renderWarrantyTable() {
    const g = WARRANTY_GROUPS[0];
    return `
        <div class="overflow-x-auto"><table class="warranty-table w-full min-w-[520px] text-left">
            <thead><tr><th scope="col">Item</th><th scope="col">Covers</th><th scope="col">Coverage</th></tr></thead>
            <tbody>${g.rows.map(([item, sub, cover]) => `<tr><th scope="row">${attrText(item)}</th><td>${attrText(sub) || '—'}</td><td>${attrText(cover)}</td></tr>`).join('')}</tbody>
        </table></div>`;
}

let warrantyReturnFocus = null;
function openWarrantyModal() {
    let modal = document.getElementById('warranty-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'warranty-modal';
        modal.className = 'fixed inset-0 z-50 hidden overflow-y-auto bg-[rgba(21,23,20,0.6)] p-0 sm:p-3 flex items-center';
        modal.onclick = e => { if (e.target === modal) closeWarrantyModal(); };
        document.body.appendChild(modal);
    }
    modal.innerHTML = `
        <div role="dialog" aria-modal="true" aria-labelledby="warranty-modal-title" class="relative w-full max-w-4xl mx-auto sm:my-auto bg-paper border border-line min-h-full sm:min-h-0 sm:max-h-[calc(100vh-1.5rem)] flex flex-col px-6 py-5 lg:px-8">
            <button type="button" onclick="closeWarrantyModal()" class="absolute top-3 right-3 w-10 h-10 flex items-center justify-center text-ink" aria-label="Close">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
            </button>
            <h2 id="warranty-modal-title" class="type-md text-ink mb-1">Warranty coverage for Tempo.</h2>
            <p class="text-sm text-mute mb-4 pr-8">${WARRANTY_NOTE}</p>
            <div class="flex-1 min-h-0 overflow-auto">${renderWarrantyTable()}</div>
            <div class="flex flex-wrap gap-3 mt-4">
                <a href="${routeHref('service')}#service-request" data-route="service" onclick="closeWarrantyModal()" class="btn btn-primary">Contact our service team</a>
                <button type="button" onclick="closeWarrantyModal()" class="btn btn-outline">Close</button>
            </div>
        </div>`;
    warrantyReturnFocus = document.activeElement;
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    modal.querySelector('[aria-label="Close"]').focus();
}

function closeWarrantyModal() {
    const modal = document.getElementById('warranty-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    if (warrantyReturnFocus && warrantyReturnFocus.focus) warrantyReturnFocus.focus();
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeWarrantyModal(); });

function renderHomeInside() {
    return `
        <section class="rise home-inside" aria-labelledby="home-inside-title" data-txt-fixed>
            <!-- Centred (2026-11-17), the page's full width (2026-12-02): the warranty's small print and its button in one column. The heading is for screen
                 readers only (2026-11-18); it stays in place so the page editor's saved edits keep their positions -->
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-[4.5rem] text-center">
                <h2 id="home-inside-title" class="sr-only">Warranty.</h2>
                <div class="space-y-6">
                    <p class="text-[0.8125rem] leading-relaxed text-mute mx-auto">*The Club Car Golf Carts comes with comprehensive warranty coverage for added peace of mind, including a limited lifetime warranty on the vehicle mainframe, up to 5 years on lithium batteries, 4 years on FLA batteries, suspension, electric components, seats, canopy, and other major parts, and 3 years on the electric powertrain and body group. AGM batteries and other remaining components are covered for 2 years, while the lithium charger has a 1.5-year warranty. Warranty coverage is subject to applicable operating-hour limits and Club Car's terms and conditions.</p>
                    <button type="button" onclick="openWarrantyModal()" class="btn btn-primary btn-sm">Click for more info</button>
                </div>
            </div>
        </section>
    `;
}

// ==========================================
// HOMEPAGE CART STAGE: the Golfer 2 in its three builds (Golfer, Scratch, Pro), one at a time on a light studio
// backdrop tinted for each build. The build photos are on white, and the cart is multiplied onto the backdrop, so
// the white falls away and the photo's own ground shadow stays. With a mouse, the cart leans toward the pointer;
// picking another build drives the cart off and the next one in. Still for reduced motion. (The drifting leaves
// were taken out 2026-11-26.)
// ==========================================
// Golfer / Lifestyle toggle (2026-12-01, the user's choice): the stage shows the Golfer 2 or the Lifestyle 2
// Golfer only (2026-12-04, the user's choice: Lifestyle taken off); the line switch shows with two or more
const HOME_STAGE_LINES = { golfer: 'golfer-tempo-2' };
let homeStageLine = 'golfer';
const homeStageSlug = () => HOME_STAGE_LINES[homeStageLine];
// Backdrop per build: centre, middle and edge of the radial gradient
const HOME_STAGE_BACKDROPS = {
    golf: ['#FBFBF8', '#E9EEE0', '#C9D4B8'],
    scratch: ['#FCFAF6', '#EFE8DA', '#D6C9AE'],
    pro: ['#FAFBFB', '#E6EAEC', '#C3CCD1'],
    essential: ['#FBFBF8', '#ECEEE6', '#CDD3C3'],
    signature: ['#FCFAF6', '#EFE9DE', '#D8CCB4'],
    elite: ['#FAFAFB', '#E8E8EC', '#C8C8D0']
};

let homeStage = null;
let homeStageIndex = 0;

// The shown line's builds, each with its photo, the body colour in that photo, its standard body colours and its backdrop
function homeStageBuilds() {
    const product = PRODUCTS_DATA.find(p => p.slug === homeStageSlug());
    return TEMPO_LINES[homeStageLine].levels.map((level, k) => ({
        level, product,
        photo: product.buildPhotos[level.id],
        body: (product.buildLooks[level.id] || {}).body || '',
        colors: getProductBodyColors(product, k).filter(c => c.tier === 'Standard Club Car Colors'),
        backdrop: HOME_STAGE_BACKDROPS[level.id]
    }));
}

// Compare (2026-11-17): the Golfer, Scratch and Pro side by side in a pop-up, as the "Versions" document's Golfer page
// has them (Versions (1).pdf: Tempo Golf, Tempo Scratch Golf, Tempo Pro; the 2-seater's canopy row). Each row: a
// label, then per build a photo of the part with its line, or a dash where the build has none; colours as swatches.
// The document's typos are fixed (Sapphire; Tsunami Silver Grey & Black was listed twice). The model page's build
// options follow the Bundles sheet, which differs from the document in places
const OPT = name => `image/Options/${name}.jpg`;
const HOME_COMPARE_COLORS = [
    { body: ['White', 'Cashmere'], seat: ['White', 'Beige'] },
    { body: ['White', 'Black', 'Cashmere', 'Sangria', 'Sapphire', 'Green', 'Platinum Grey'],
        seat: ['White', 'Beige', 'Black', 'Grey', 'Tsunami Silver Red & Black', 'Tsunami Silver Grey & Black', 'Tsunami Silver Blue & Black', 'GC Black Premium Seat'] },
    { body: ['White', 'Black', 'Cashmere', 'Sangria', 'Sapphire', 'Green', 'Platinum Grey', 'Metallic Platinum', 'Atomic Orange', 'Synergy Green',
        'Metallic Blue', 'Metallic Grey', 'Metallic Green', 'Metallic Glacier White', 'Metallic Black', '3D Paint', 'Chameleon (7 colors) Black Red',
        'Chameleon (7 colors) Violet Blue', 'Chameleon (7 colors) Green Blue', 'Chameleon (3 colors) White'],
        seat: ['Classic Premium Seat Camello', 'Classic Premium Seat Black and Gray', 'Elite Bright White Seat'] }
];
const LIFT_TEXT = 'Lifted 3.5" GC, with Tempo fenders; GC brush guard and nerf bar optional';
const MIRROR_TEXT = 'Side mirrors, side mirrors with turn signal, 5 panel mirror, convex inner mirror (short or long)';
// [label, [Golf, Scratch, Pro]]: a cell is [photo, text] (photo may be null), or null where the build has none
const HOME_COMPARE_ROWS = [
    ['Lighting', [null,
        // (the Tempo light kit's photo, not the Apex's, and the names without "Tempo": the website audit, 2026-11-30)
        [OPT('light-gc-tempo-full-fitted'), 'Choice of: GC LED headlights and taillights, GC LED headlights, GC Apex LED headlights and taillights, or no headlight'],
        [OPT('light-cc-deluxe'), 'Club Car Tempo Deluxe Light Kit, or no headlight']]],
    ['Colors', 'colors'],
    ['Canopy', [[null, '2 Pass Canopy: white or beige'], [null, '2 Pass Canopy: white, beige or black'], [null, '2 Pass Canopy: white, beige or black']]],
    ['Battery', [[OPT('battery-trojan-8v'), 'Lead-acid'], [OPT('battery-trojan-8v'), 'Lead-acid'], [OPT('battery-battlite'), 'Lithium']]],
    ['Rims & tires', [[OPT('wheel-8-steel-swatch'), '8" steel rims with cover'],
        [OPT('wheel-8-steel-swatch'), '8" steel rims with cover, 12" Triton Machined Black (215/35-12 tires) or 12" Hela Bright Chrome (Kruizer 205/40-R12 tires)'],
        [OPT('wheel-10-5spoke-gunmetal'), '10" 5 Spoke Alloy Wheel in Gunmetal, 12" Triton Machined Black (215/35-12 tires) or 12" Hela Bright Chrome (Kruizer 205/40-R12 tires)']]],
    ['Rims upgrade', [null,
        [OPT('wheel-14-gridlock-machined-225'), '14" Gridlock Machined Black or Gloss Black, 14" Talon (225/30-14); 12" Triton Machined Black (23x10.5-12)'],
        [OPT('wheel-14-aerion-gloss-kraken'), '14 choices: 14" Aerion, Gridlock, Talon (225/30-14); Aerion, Athena, Atlas, Zeus, Mercury (Kraken 23x10-14); 12" Hela, Triton (23x10.5-12)']]],
    ['Golf accessories', [[OPT('bag-cover-black'), 'GC Bag Cover, black'],
        [OPT('bag-cover-black'), 'GC bag cover (black, beige, white) or CC magnetic (black, beige); sand bottle (max 2); ball washer; Caddy Master cooler'],
        [OPT('bag-cover-magnetic-black'), 'CC magnetic bag cover (black, beige); sand bottle (max 2); ball washer; Caddy Master cooler']]],
    ['Caddy stand', [[OPT('caddy-stand'), 'Caddy stand'], [OPT('caddy-stand'), 'Caddy stand'], [OPT('caddy-stand'), 'Caddy stand']]],
    ['Lifted upgrade', [null, [OPT('lift-gc-35'), LIFT_TEXT], [OPT('lift-gc-35'), LIFT_TEXT]]],
    ['Steering & floor mat', [[OPT('floor-mat-gc'), 'GC floor mat'], [OPT('floor-mat-gc'), 'GC floor mat'],
        [OPT('steering-scorecard'), 'Premium steering wheel with scorecard holder (upgrade); GC floor mat']]],
    ['Mirrors', [null, [OPT('mirror-side'), MIRROR_TEXT], [OPT('mirror-side'), MIRROR_TEXT]]],
    ['Electronics', [null, null,
        [OPT('audio-cc-soundbar'), 'Wireless charging']]],
    ['Overhead attachment', [null, null,
        [OPT('overhead-storage-console'), 'One of: overhead storage console, 5 panel mirror, GC Sound Bar 27" RGB, Club Car Premium Sound Bar']]],
    ['Storage', [null, [OPT('overhead-storage-console'), 'Overhead storage console, under seat storage tray'],
        [OPT('overhead-storage-console'), 'Under seat storage tray']]],
    ['Windshield', [[null, 'Clear hinged windshield (included)'], [null, 'Clear hinged (included); tinted or premium hinged (upgrade)'], [null, 'Clear hinged (included); tinted or premium hinged (upgrade)']]],
    ['Rain enclosure', [null, [OPT('enclosure-3-beige'), 'Three-sided (CCJX): beige, white or black'],
        [OPT('enclosure-3-black'), 'Two-sided black (CC), or three-sided (CCJX): beige, white or black']]],
    ['Cooling', [null, [null, 'Zero Breeze Mark 3 (with an enclosure)'], [null, 'Zero Breeze Mark 3 (with an enclosure)']]]
];

function homeCompareColors(k) {
    const elite = PRODUCTS_DATA.find(p => p.slug === 'lifestyle-tempo-2');
    const hex = { ...Object.fromEntries(COLOR_FAMILIES.tempo.body.flatMap(g => g.colors).map(c => [c.name, c.hex])), ...Object.fromEntries(getProductBodyColors(elite, 2).map(c => [c.name, c.hex])) };
    const swatch = (name, bg) => `<span class="home-compare-swatch" style="background:${bg || '#ccc'}" title="${attrText(name)}" aria-label="${attrText(name)}" role="img"></span>`;
    const c = HOME_COMPARE_COLORS[k];
    return `<div class="home-compare-colors"><p class="home-compare-label">Body</p><div class="home-compare-swatches">${c.body.map(n => swatch(n, hex[n])).join('')}</div>
        <p class="home-compare-label">Seat</p><div class="home-compare-swatches">${c.seat.map(n => swatch(n, getTrimHex('seat', n))).join('')}</div></div>`;
}

function renderHomeCompare(product, buildSet) {
    const cell = (row, k) => {
        if (row === 'colors') return homeCompareColors(k);
        const c = row[k];
        if (!c) return '<span class="home-compare-none" aria-label="Not included">—</span>';
        return `${c[0] ? `<span class="home-compare-photo"><img src="${c[0]}" alt="" loading="lazy"></span>` : ''}<p>${c[1]}</p>`;
    };
    return `
        <!-- On a phone a long text is cut at three lines; a tap on it shows the rest (2026-12-07, the user's mockup) -->
        <div class="home-compare-scroll"><div class="home-compare md:min-w-[640px]" onclick="const c = event.target.closest('.home-compare-cell'); if (c) c.classList.toggle('is-open')">
            <div class="home-compare-head home-compare-corner"></div>
            ${buildSet.builds.map(b => `<div class="home-compare-head">
                <img src="${product.buildPhotos[b.id]}" alt="" loading="lazy">
                <div><p class="type-md text-ink">${buildLabelHtml(b)}</p><p class="text-xs text-mute mt-1">${b.tagline}</p></div></div>`).join('')}
            ${HOME_COMPARE_ROWS.map(([label, row]) => `<div class="home-compare-cell home-compare-rowlabel">${label}</div>`
                + [0, 1, 2].map(k => `<div class="home-compare-cell">${cell(row, k)}</div>`).join('')).join('')}
        </div></div>`;
}

let homeCompareReturnFocus = null;
function openHomeStageCompare() {
    // The pop-up compares the Golfer builds; the Lifestyle builds are compared on the Lifestyle page
    const product = PRODUCTS_DATA.find(p => p.slug === homeStageSlug());
    const buildSet = getProductBuildSet(product);
    const lifestyle = homeStageLine === 'lifestyle';
    if (!buildSet) return;
    let modal = document.getElementById('home-compare-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'home-compare-modal';
        modal.className = 'fixed inset-0 z-50 hidden overflow-y-auto bg-[rgba(21,23,20,0.6)] p-0 sm:p-3 flex items-center';
        modal.onclick = e => { if (e.target === modal) closeHomeStageCompare(); };
        document.body.appendChild(modal);
    }
    modal.innerHTML = `
        <div role="dialog" aria-modal="true" aria-labelledby="home-compare-title" class="relative w-full max-w-5xl mx-auto sm:my-auto bg-paper border border-line h-full sm:h-[calc(100vh-1.5rem)] flex flex-col px-4 md:px-6 py-5 lg:px-8">
            <button type="button" onclick="closeHomeStageCompare()" class="absolute top-3 right-3 w-10 h-10 flex items-center justify-center text-ink" aria-label="Close">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
            </button>
            <p class="text-xs text-mute">${lifestyle ? `Lifestyle ${product.layout}` : product.name} · Club Car Tempo</p>
            <h2 id="home-compare-title" class="type-md text-ink mt-1 mb-3 pr-8">Compare ${buildSet.builds.map(buildLabelHtml).join(', ')}.</h2>
            ${lifestyle ? `<div class="home-compare-scroll">${renderBuildCompareTable(tempoBuildSet('lifestyle'))}</div>` : renderHomeCompare(product, buildSet)}
            <div class="flex flex-wrap gap-3 mt-4">
                <a href="${routeHref('product-details', product.slug)}" data-route="product-details" data-slug="${product.slug}" onclick="closeHomeStageCompare()" class="btn btn-primary">Build your ${product.name}</a>
                <button type="button" onclick="closeHomeStageCompare()" class="btn btn-outline">Close</button>
            </div>
        </div>`;
    homeCompareReturnFocus = document.activeElement;
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    modal.querySelector('[aria-label="Close"]').focus();
}

function closeHomeStageCompare() {
    const modal = document.getElementById('home-compare-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    if (homeCompareReturnFocus && homeCompareReturnFocus.focus) homeCompareReturnFocus.focus();
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeHomeStageCompare(); });

function homeStageSwatches(build) {
    return build.colors.map(c => `<button type="button" role="radio" class="home-stage-swatch" data-color="${attrText(c.name)}" aria-checked="${c.name === build.body}" aria-label="${attrText(c.name)}" title="${attrText(c.name)}" style="background:${c.hex}"></button>`).join('');
}

// A body colour's backdrop: the colour washed into white, faint at the centre and stronger toward the edge. Very
// light colours (White, Cashmere) are deepened first, or the backdrop would go flat white behind a white cart
function homeStageTint(hex) {
    let rgb = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    if (rgb[0] * 0.299 + rgb[1] * 0.587 + rgb[2] * 0.114 > 190) rgb = rgb.map(v => v * 0.7);
    return [0.04, 0.16, 0.34].map(a => '#' + rgb.map(v => Math.round(255 + (v - 255) * a).toString(16).padStart(2, '0')).join(''));
}

function homeStageBackdrop(build) {
    return `--stage-inner:${build.backdrop[0]}; --stage-mid:${build.backdrop[1]}; --stage-outer:${build.backdrop[2]}`;
}

function homeStageFacts(product) {
    return [['Seating', product.seating.split(' (')[0]], ['Top speed', product.speed.replace(' max', '')], ['Motor', product.powertrain]]
        .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
}

// Each build's features (2026-11-17), as round photos under the stage's cart: the Golfer's four, the Scratch adds
// three, the Pro two more (square crops in image/Banners/golfer-features). The CarPlay circle shows the Club Car
// overhead unit until a photo of the CarPlay unit is added
const HOME_STAGE_FEATURE = {
    dashboard: { name: 'Dashboard', image: 'image/Banners/golfer-features/dashboard.jpg', alt: 'Dashboard and steering wheel' },
    charger: { name: 'USB charger', image: 'image/Banners/golfer-features/wired-charger.jpg', alt: 'Wired USB charger' },
    ballHolder: { name: 'Golf ball holder', image: 'image/Banners/golfer-features/golf-ball-holder.jpg', alt: 'Side storage with golf ball holder' },
    cups: { name: 'Cup holders', image: 'image/Banners/golfer-features/cup-holders.jpg', alt: 'Cup holders' },
    cooler: { name: 'Cooler and ball washer', image: 'image/Banners/golfer-features/cooler-ball-washer.jpg', alt: 'Caddy cooler and ball washer' },
    mirror: { name: 'Side mirrors', image: 'image/Banners/golfer-features/mirror.jpg', alt: 'Side mirrors' },
    sand: { name: 'Sand bottle', image: 'image/Banners/golfer-features/sand-bottle.jpg', alt: 'Sand bottle' },
    steering: { name: 'Premium steering wheel', image: 'image/Banners/golfer-features/steering-premium.jpg', alt: 'Premium steering wheel' },
    carplay: { name: 'Apple CarPlay', image: 'image/Banners/golfer-features/carplay.jpg', alt: 'Overhead entertainment with Apple CarPlay' },
    speaker: { name: 'Bluetooth speaker', image: 'image/Banners/golfer-features/gc-bluetooth-speaker.jpg', alt: 'GC Bluetooth speaker' }
};
const HOME_STAGE_FEATURES = {
    // The dashboard circle left out (2026-11-19, the user's choice)
    golf: ['charger', 'ballHolder', 'cups'],
    scratch: ['charger', 'ballHolder', 'cups', 'cooler', 'mirror', 'sand', 'speaker'],
    pro: ['charger', 'ballHolder', 'cups', 'cooler', 'mirror', 'sand', 'steering', 'carplay']
};
// prev (2026-12-02): the features of the build shown before; the ones this build adds pop in, ringed in green with a
// "+" (in turn, --k), so a higher build's extras stand out
const homeStageFeats = (level, prev) => {
    let added = 0;
    return (HOME_STAGE_FEATURES[level.id] || []).map(key => {
        const f = HOME_STAGE_FEATURE[key], isNew = prev && !prev.includes(key);
        return `<li${isNew ? ` class="is-new" style="--k:${added++}"` : ''}><button type="button" class="home-stage-feat" onclick="showStageFeat(this)"><img src="${f.image}" alt="${f.alt}" title="${f.alt}" width="320" height="320" loading="lazy"><span aria-hidden="true">${f.name}</span></button></li>`;
    }).join('');
};
// A circle opens its photo large (2026-12-07, the user's choice): the photo and name as shown, with marketing's edits
function showStageFeat(button) {
    button.dataset.photo = button.querySelector('img').getAttribute('src');
    button.dataset.name = button.querySelector('span').textContent;
    showOptionPhoto(button);
}
// The caption's note: how many this build adds to the one before (blank when none)
const homeStageFeatsMore = (level, prev) => {
    const n = prev ? (HOME_STAGE_FEATURES[level.id] || []).filter(k => !prev.includes(k)).length : 0;
    return n ? `+${n} with ${level.name}` : '';
};

// Christmas (2026-12-04, the user's mockup, for the season): falling snow, a frosty backdrop, a Santa hat on the back
// of the cart's canopy, gifts by its wheels and holly in the corners. false takes them off
const HOME_STAGE_XMAS = false; // off after the season (2027-01-02, the user: "Christmas is done")
// The cart stands still (2026-12-04, the user's choice): no bobbing, no leaning to the pointer, no driving off and on
// between builds
const HOME_STAGE_STILL = true;
// Where the Santa hat sits on each stage photo: on the back of the canopy (a quarter of the roof in from its rear
// end), the brim's middle as a share of the photo's width and height, its width (share of the photo) and its tilt,
// the roof's slope there (measured on the photos, 2026-12-04)
const HOME_STAGE_HATS = {
    'golfer-2-golfer': [0.361, 0.138, 0.36, -14],
    'golfer-2-scratch-right': [0.356, 0.108, 0.36, -13],
    'golfer-2-pro': [0.335, 0.078, 0.36, -9],
    'lifestyle-2-essential': [0.264, 0.126, 0.36, -12],
    'lifestyle-2-signature': [0.331, 0.078, 0.36, -11],
    'lifestyle-2-elite': [0.333, 0.073, 0.36, -12],
    // (the Lifestyle 2 Signature photo uploaded in the admin)
    '1795799178520-c77vi': [0.361, 0.104, 0.36, -12]
};
const homeStageHatStyle = photo => {
    const h = HOME_STAGE_HATS[(/([^/.]+)\.(?:jpe?g|png|webp)/i.exec(photo) || [])[1]];
    return h ? `--hat-x:${h[0] * 100}%; --hat-y:${h[1] * 100}%; --hat-w:${h[2] * 100}%; --hat-r:${h[3]}deg` : '--hat-w:0';
};
// The Christmas pieces (image/Christmas, cut from the user's Gemini pictures by scripts/cut-xmas-art.mjs)
const XMAS_ART = name => `image/Christmas/${name}.png`;

function renderHomeStage() {
    const builds = homeStageBuilds();
    const { level, product, photo, body } = builds[0];
    // The swatches stay hidden until initHomeStage finds the repaint works here (see livePreviewAvailable)
    return `
        <section id="home-stage" class="rise home-stage${HOME_STAGE_STILL ? ' is-still' : ''}${HOME_STAGE_XMAS ? ' is-frost' : ''}" style="${homeStageBackdrop(builds[0])}" aria-labelledby="home-stage-title">
            <div class="home-stage-ui">
                <div class="home-stage-cart" aria-hidden="true">
                    <div class="home-stage-bob">
                        <div class="home-stage-tilt">
                            <div class="home-stage-drive"${HOME_STAGE_XMAS ? ` style="${homeStageHatStyle(photo)}"` : ''}><img src="${photo}" alt="" onerror="if(!this.dataset.retry&&/\.webp$/.test(this.src)){this.dataset.retry=1;this.src=this.src.replace(/\.webp$/,'')}">${HOME_STAGE_XMAS ? `<img class="stage-hat" src="${XMAS_ART('santa-hat')}" alt="">` : ''}</div>
                        </div>
                    </div>
                    ${HOME_STAGE_XMAS ? `<img class="stage-gifts stage-gifts-left" src="${XMAS_ART('gifts-left')}" alt=""><img class="stage-gifts stage-gifts-right" src="${XMAS_ART('gifts-right')}" alt="">` : ''}
                </div>

                <div class="home-stage-copy">
                    <p class="home-stage-eyebrow">${homeStageLine === 'lifestyle' ? `Lifestyle ${product.layout}` : product.name} · Club Car Tempo</p>
                    <h2 id="home-stage-title" class="home-stage-title home-stage-swap" data-txt-scope="${level.id}">${buildLabelHtml(level)}</h2>
                    <p id="home-stage-tagline" class="home-stage-tagline home-stage-swap" data-txt-scope="${level.id}">${level.tagline}</p>
                    <p id="home-stage-desc" class="home-stage-desc home-stage-swap" data-txt-scope="${level.id}">${level.about || level.blurb || level.tagline}</p>
                    <div class="flex flex-wrap gap-3 pt-1">
                        <button type="button" onclick="buildFromHomeStage()" class="btn btn-primary" data-txt-scope="${level.id}"><span id="home-stage-build">Build the ${buildLabelHtml(level)}</span></button>
                        <button type="button" onclick="quoteFromHomeStage()" class="btn btn-outline">Get a quote</button>
                    </div>
                </div>

                <!-- On tablets and phones all of them show, small (2026-12-07, the user's choice; three at a time with arrows before) -->
                <div class="home-stage-feats-box">
                    <ul class="home-stage-feats" aria-label="Features of this build" data-txt-scope="${level.id}">${homeStageFeats(level)}</ul>
                </div>

                <div class="home-stage-models">
                    ${Object.keys(HOME_STAGE_LINES).length > 1 ? `<div class="home-stage-lines" role="group" aria-label="Cart line">
                        ${Object.keys(HOME_STAGE_LINES).map(k => `<button type="button" class="home-stage-line" aria-pressed="${k === homeStageLine}" onclick="setHomeStageLine('${k}')">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}
                    </div>` : ''}
                    <p id="home-stage-models-label" class="home-stage-eyebrow">Choose a build</p>
                    <div class="home-stage-cards" role="group" aria-labelledby="home-stage-models-label" data-txt-pass>
                        ${builds.map((b, k) => `
                            <button type="button" class="home-stage-card" data-build="${k}" aria-pressed="${k === 0}">
                                <img src="${b.photo}" alt="" loading="lazy" onerror="if(!this.dataset.retry&&/\.webp$/.test(this.src)){this.dataset.retry=1;this.src=this.src.replace(/\.webp$/,'')}">
                                <span>${buildLabelHtml(b.level)}</span>
                            </button>
                        `).join('')}
                    </div>
                    <!-- The body colours, under the build cards (2026-11-17) -->
                    <div class="home-stage-shown">
                        <div class="home-stage-swatches" role="radiogroup" aria-label="Body color" hidden>${homeStageSwatches(builds[0])}</div>
                        <p${body ? '' : ' hidden'}>Shown in <b id="home-stage-body">${body}</b></p>
                        <button type="button" onclick="openHomeStageCompare()" class="btn btn-outline home-stage-compare">Compare builds</button>
                    </div>
                </div>

                <dl class="home-stage-facts">${homeStageFacts(product)}</dl>
            </div>
            ${HOME_STAGE_XMAS ? `<div class="home-stage-snow" aria-hidden="true">${holidayFlakes('christmas')}</div>
            <img class="stage-corner stage-corner-top-right" src="${XMAS_ART('corner-top-right')}" alt="">
            <img class="stage-corner stage-corner-bottom-left" src="${XMAS_ART('corner-bottom-left')}" alt="">
            <img class="stage-corner stage-corner-bottom-right" src="${XMAS_ART('corner-bottom-right')}" alt="">` : ''}
        </section>
    `;
}

// The toggle: the stage again, for the other line
function setHomeStageLine(line) {
    if (line === homeStageLine || !HOME_STAGE_LINES[line]) return;
    homeStageLine = line;
    const section = document.getElementById('home-stage');
    if (!section) return;
    if (typeof releasePageText === 'function') releasePageText(section);
    section.outerHTML = renderHomeStage();
    document.getElementById('home-stage').classList.add('is-visible');
    initHomeStage();
    if (typeof applyPageText === 'function') applyPageText();
}

// The stage's Build button opens the Golfer 2 builder on the shown build
function buildFromHomeStage() {
    const { level } = homeStageBuilds()[homeStageIndex];
    navigateTo('product-details', homeStageSlug());
    setTimeout(() => {
        focusBuildLevel(level.id);
        scrollToDetailSection('build');
    }, 350);
}

function quoteFromHomeStage() {
    const { level } = homeStageBuilds()[homeStageIndex];
    openQuoteModal(homeStageSlug(), `Build: ${level.name}`);
}

function initHomeStage() {
    if (homeStage) homeStage.stop();
    homeStage = null;
    const section = document.getElementById('home-stage');
    if (!section) return;
    homeStageIndex = 0;
    const find = sel => section.querySelector(sel);
    const tilt = find('.home-stage-tilt'), drive = find('.home-stage-drive'), photo = drive.querySelector('img');
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canAnimate = !reduceMotion && !!window.IntersectionObserver && !!Element.prototype.animate;
    let switching = false, stopped = false, running = false, onScreen = false, colorToken = 0;
    const swatches = find('.home-stage-swatches');
    swatches.hidden = !livePreviewAvailable;
    const feats = find('.home-stage-feats');

    const setBackdrop = stops => ['--stage-inner', '--stage-mid', '--stage-outer'].forEach((v, k) => section.style.setProperty(v, stops[k]));

    const showBuild = i => {
        const prevFeats = HOME_STAGE_FEATURES[homeStageBuilds()[homeStageIndex].level.id] || [];
        homeStageIndex = i;
        colorToken++; // drops a repaint of the previous build that's still on its way
        const build = homeStageBuilds()[i];
        // The page-text editor's edits (account.js) come off before the new build's texts go in, and back on after
        if (typeof releasePageText === 'function') releasePageText(section);
        section.querySelectorAll('[data-txt-scope]').forEach(el => { el.dataset.txtScope = build.level.id; });
        swatches.innerHTML = homeStageSwatches(build);
        find('#home-stage-title').innerHTML = buildLabelHtml(build.level);
        find('#home-stage-tagline').textContent = build.level.tagline;
        find('#home-stage-desc').textContent = build.level.about || build.level.blurb || build.level.tagline;
        find('#home-stage-build').innerHTML = `Build the ${buildLabelHtml(build.level)}`;
        find('#home-stage-body').textContent = build.body;
        find('#home-stage-body').parentElement.hidden = !build.body;
        feats.innerHTML = homeStageFeats(build.level, prevFeats);
        feats.parentElement.dataset.more = homeStageFeatsMore(build.level, prevFeats);
        section.querySelectorAll('.home-stage-card').forEach((c, k) => c.setAttribute('aria-pressed', String(k === i)));
        setBackdrop(build.backdrop);
        photo.src = build.photo;
        if (HOME_STAGE_XMAS) drive.style.cssText = homeStageHatStyle(build.photo);
        if (typeof applyPageText === 'function') applyPageText();
    };

    // A build change: the cart drives off to the right (the carts face right), blurring with speed; then the next
    // one drives in from the left and overshoots a touch as it brakes
    const wait = a => a.finished.catch(() => {});
    const switchBuild = async i => {
        // (2026-12-04, the user's choice) the cart stays still: the next build shows in its place
        if (!canAnimate || HOME_STAGE_STILL) { showBuild(i); return; }
        switching = true;
        const swaps = section.querySelectorAll('.home-stage-swap');
        swaps.forEach(t => t.classList.add('is-out'));
        const off = drive.animate([
            { transform: 'translateX(0)', filter: 'blur(0)' },
            { transform: 'translateX(75vw) skewX(-6deg)', filter: 'blur(14px)' }
        ], { duration: 550, easing: 'cubic-bezier(0.55, 0, 0.9, 0.4)', fill: 'forwards' });
        await wait(off);
        if (stopped) return;

        showBuild(i);
        swaps.forEach(t => t.classList.remove('is-out'));
        if (photo.decode) await photo.decode().catch(() => {});
        if (stopped) return;
        const on = drive.animate([
            { transform: 'translateX(-75vw) skewX(-6deg)', filter: 'blur(14px)', offset: 0 },
            { transform: 'translateX(14px) skewX(1deg)', filter: 'blur(0)', offset: 0.75 },
            { transform: 'translateX(0) skewX(0)', filter: 'blur(0)', offset: 1 }
        ], { duration: 950, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
        off.cancel();
        await wait(on);
        switching = false;
    };

    // A body swatch repaints the shown build's photo in that colour (see recolor.js) and tints the backdrop with it;
    // its own colour is the photo itself on the build's backdrop
    const pickColor = name => {
        const build = homeStageBuilds()[homeStageIndex];
        const color = build.colors.find(c => c.name === name);
        if (!color) return;
        swatches.querySelectorAll('.home-stage-swatch').forEach(b => b.setAttribute('aria-checked', String(b.dataset.color === name)));
        find('#home-stage-body').textContent = name;
        find('#home-stage-body').parentElement.hidden = false;
        const token = ++colorToken;
        setBackdrop(name === build.body ? build.backdrop : homeStageTint(color.hex));
        if (name === build.body) { photo.src = build.photo; return; }
        renderCartPreview(`${homeStageSlug()}:${build.level.id}`, { body: color.hex }).then(url => {
            if (url && token === colorToken) photo.src = url;
        }).catch(() => {
            livePreviewAvailable = false;
            swatches.hidden = true;
            showBuild(homeStageIndex);
        });
    };

    const onClick = e => {
        const card = e.target.closest('.home-stage-card');
        if (card && !switching && +card.dataset.build !== homeStageIndex) switchBuild(+card.dataset.build);
        const swatch = e.target.closest('.home-stage-swatch');
        if (swatch && !switching) pickColor(swatch.dataset.color);
    };
    section.addEventListener('click', onClick);

    // Everything below is motion
    let observer = null, onVisibility = null;
    if (canAnimate) {
        // With a mouse: the cart leans toward the pointer
        const target = { x: 0, y: 0 }, eased = { x: 0, y: 0 };
        if (!HOME_STAGE_STILL && window.matchMedia('(pointer: fine)').matches) {
            section.addEventListener('pointermove', e => {
                const r = section.getBoundingClientRect();
                target.x = (e.clientX - r.left) / r.width - 0.5;
                target.y = (e.clientY - r.top) / r.height - 0.5;
            });
            section.addEventListener('pointerleave', () => { target.x = target.y = 0; });
        }

        const frame = () => {
            if (!running || !section.isConnected) { running = false; return; }
            eased.x += (target.x - eased.x) * 0.06;
            eased.y += (target.y - eased.y) * 0.06;
            tilt.style.transform = `perspective(1400px) rotateY(${eased.x * -14}deg) rotateX(${eased.y * 6}deg)`;
            requestAnimationFrame(frame);
        };

        // Only animate while the stage is on screen and the tab is visible; the other photos load on first sight
        let preloaded = false;
        const update = () => {
            const should = onScreen && !document.hidden && !stopped;
            if (should && !running) { running = true; requestAnimationFrame(frame); }
            if (!should) running = false;
        };
        observer = new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting;
            if (onScreen && !preloaded) {
                preloaded = true;
                homeStageBuilds().forEach(b => { new Image().src = b.photo; });
            }
            update();
        });
        observer.observe(section);
        onVisibility = update;
        document.addEventListener('visibilitychange', onVisibility);
    }

    homeStage = {
        stop() {
            stopped = true;
            running = false;
            section.removeEventListener('click', onClick);
            if (observer) observer.disconnect();
            if (onVisibility) document.removeEventListener('visibilitychange', onVisibility);
        }
    };
}

// ==========================================
// CLIENT LOGO GRID: logos travel clockwise around the outer ring of the grid. The centre block of cells
// becomes one large tile: at the end of each lap a logo slides in there and is shown large, then waits
// off the grid while the others take their turn, and comes back in at the top-left corner. Every client
// logo takes part, not only the ones that fit in the grid. The static grid is the fallback: no JavaScript,
// reduced motion, or a grid too small to have a centre.
// ==========================================
const LOGO_GRID_STEP_MS = 3200;
let logoGrid = null;

// Cell indexes (row-major) around the edge of a rows x cols grid, clockwise from the top-left corner
function logoRingOrder(rows, cols) {
    const ring = [];
    for (let c = 0; c < cols; c++) ring.push(c);
    for (let r = 1; r < rows; r++) ring.push(r * cols + cols - 1);
    for (let c = cols - 2; c >= 0; c--) ring.push((rows - 1) * cols + c);
    for (let r = rows - 2; r >= 1; r--) ring.push(r * cols);
    return ring;
}

function initLogoGrid() {
    stopLogoGrid();
    const wrap = document.getElementById('home-logos-wrap');
    const grid = document.getElementById('home-logos');
    const toggle = document.getElementById('home-logos-toggle');
    if (!wrap || !grid || !toggle) return;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cells = [...grid.children].filter(li => li.offsetParent !== null);
    const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length;
    const rows = cols ? Math.floor(cells.length / cols) : 0;
    if (reduceMotion || rows < 3 || cols < 3 || rows * cols !== cells.length) return;

    const ring = logoRingOrder(rows, cols);
    const inner = cells.map((_, i) => i).filter(i => !ring.includes(i));

    // The path every logo follows: each ring cell in turn, then the centre tile, then the waiting line
    // (hidden), then back to the first ring cell. One step moves every logo one place along it.
    const pathLength = Math.max(CLIENT_LOGOS.length, ring.length + 1);
    const layer = document.createElement('div');
    layer.className = 'home-logo-layer';
    layer.setAttribute('aria-hidden', 'true'); // the static list underneath keeps the logos' names for screen readers
    const feature = document.createElement('div');
    feature.className = 'home-logo-feature';
    layer.appendChild(feature);
    const logos = CLIENT_LOGOS.map(src => {
        const item = document.createElement('div');
        item.className = 'home-logo-float';
        item.innerHTML = `<img src="${src}" alt="" decoding="async">`;
        layer.appendChild(item);
        return item;
    });
    wrap.appendChild(layer);
    wrap.classList.add('is-animated');

    let offset = 0; // logo i sits at path position (i + offset) % pathLength

    const place = (animate = true) => {
        layer.classList.toggle('is-still', !animate);
        const box = cell => ({ x: cell.offsetLeft, y: cell.offsetTop, w: cell.offsetWidth, h: cell.offsetHeight });
        const first = box(cells[inner[0]]), last = box(cells[inner[inner.length - 1]]);
        // The centre tile covers the inner cells; it stops 1px short so the ring's grid lines stay visible
        const centre = { x: first.x, y: first.y, w: last.x + last.w - first.x - 1, h: last.y + last.h - first.y - 1 };
        Object.assign(feature.style, { width: `${centre.w}px`, height: `${centre.h}px`, transform: `translate(${centre.x}px, ${centre.y}px)` });
        const cellBox = box(cells[ring[0]]);
        const grow = Math.min(centre.w / cellBox.w, centre.h / cellBox.h) * 0.9;

        logos.forEach((item, i) => {
            const pos = (i + offset) % pathLength;
            let x, y, scale = 1, state;
            if (pos < ring.length) {
                ({ x, y } = box(cells[ring[pos]]));
                state = 'ring';
            } else if (pos === ring.length) {
                // Centred in the big tile and enlarged
                x = centre.x + (centre.w - cellBox.w) / 2;
                y = centre.y + (centre.h - cellBox.h) / 2;
                scale = grow;
                state = 'featured';
            } else {
                // Waiting: hidden on the first ring cell, ready to fade in there
                ({ x, y } = box(cells[ring[0]]));
                state = 'waiting';
            }
            item.style.width = `${cellBox.w}px`;
            item.style.height = `${cellBox.h}px`;
            item.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
            item.dataset.state = state;
        });
        if (!animate) {
            void layer.offsetWidth; // apply positions before transitions come back
            layer.classList.remove('is-still');
        }
    };
    place(false);

    const state = { paused: false, hovered: false, onScreen: true };
    const tick = () => {
        if (state.paused || state.hovered || !state.onScreen || document.hidden) return;
        offset = (offset + 1) % pathLength;
        place();
    };

    const setPaused = paused => {
        state.paused = paused;
        toggle.textContent = paused ? 'Play logos' : 'Pause logos';
        toggle.setAttribute('aria-pressed', String(paused));
    };
    const onToggle = () => setPaused(!state.paused);
    toggle.addEventListener('click', onToggle);
    layer.addEventListener('mouseenter', () => { state.hovered = true; });
    layer.addEventListener('mouseleave', () => { state.hovered = false; });
    setPaused(false);
    toggle.hidden = false;

    const onScreen = new IntersectionObserver(([entry]) => { state.onScreen = entry.isIntersecting; });
    onScreen.observe(wrap);
    // Keep logos on their cells when the layout changes; a different column count rebuilds the grid
    const resized = new ResizeObserver(() => {
        const nowCols = getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length;
        if (nowCols !== cols) initLogoGrid();
        else place(false);
    });
    resized.observe(grid);

    logoGrid = {
        timer: setInterval(tick, LOGO_GRID_STEP_MS),
        stop() {
            onScreen.disconnect();
            resized.disconnect();
            toggle.removeEventListener('click', onToggle);
            toggle.hidden = true;
            layer.remove();
            wrap.classList.remove('is-animated');
        }
    };
}

function stopLogoGrid() {
    if (!logoGrid) return;
    clearInterval(logoGrid.timer);
    logoGrid.stop();
    logoGrid = null;
}

function renderHomeTrust() {
    return `
        <section class="rise home-section" aria-labelledby="home-trust-title">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12">
                <div class="lg:col-span-4">
                    <h2 id="home-trust-title" class="type-lg text-ink">Running on courses, resorts and sites across the Philippines.</h2>
                </div>
                <div class="lg:col-span-8">
                    <!-- Logos animate around the grid (initLogoGrid); without JavaScript or with reduced motion it stays static -->
                    <div id="home-logos-wrap" class="relative">
                        <ul id="home-logos" class="home-logos" aria-label="Clients">
                            ${CLIENT_LOGOS.slice(0, 24).map((logo, i) => `
                                <li class="${i >= 12 ? 'hidden md:flex' : 'flex'}"><img src="${logo}" alt="Client logo ${i + 1}" loading="lazy" decoding="async"></li>
                            `).join('')}
                        </ul>
                    </div>
                    <button type="button" id="home-logos-toggle" class="link text-sm mt-4" aria-pressed="false" hidden>Pause logos</button>
                </div>
                <!-- Branches, clients and carts sold (2026-11-25, the user's figures), under the heading and the logos (2026-11-26) -->
                <div class="lg:col-span-12">
                    <dl class="home-trust-stats grid grid-cols-3 gap-3 sm:gap-6 border-t border-line pt-10 max-w-4xl mx-auto text-center">
                        <div><dt class="text-sm lg:text-base text-mute">Branches</dt><dd class="mt-2"><a href="./#home-branches" onclick="event.preventDefault(); goToHomeSection('home-branches')" class="group block"><span class="type-lg text-green block">${BRANCHES.length}</span><span class="link text-sm">See the map</span></a></dd></div>
                        <div><dt class="text-sm lg:text-base text-mute">Clients</dt><dd class="type-lg text-green mt-2">1,300+</dd></div>
                        <div><dt class="text-sm lg:text-base text-mute">Carts sold</dt><dd class="type-lg text-green mt-2">2,000+</dd></div>
                    </dl>
                </div>
            </div>
        </section>
    `;
}

// Events: a header banner for the current event, then its story beside its photos. The photos scroll upward
// and downward without stopping, in two columns as tall as the story. Web-size copies in image/Event/web
// (originals in image/Event).
const HOME_EVENT = {
    title: 'Halloween on Wheels: Golf Carts in Quezon City',
    header: 'image/Event/halloween-on-wheels.png',
    date: 'October 24, 2026 · Quezon City',
    text: [
        'On October 24, 2026, Quezon City got a little spookier and a lot more fun as our golf carts joined the Halloween festivities. Instead of the usual walk from house to house, the kids went trick-or-treating in style, riding our Villager 6 and Reman 2+2.',
        'The Villager 6 was the star of the group ride. With room for the whole squad, it carried costumed kids together: tiny witches, superheroes, skeletons, and pumpkins, all laughing and comparing candy hauls along the way. The Reman 2+2 was a hit with smaller groups and families. Its compact, comfortable seating made it perfect for parents and little ones who wanted to enjoy the night side by side.',
        'Both carts quietly rolled through the streets, so the kids could focus on the fun: waving at neighbors, collecting treats, and posing for photos. For parents, it meant less walking and more peace of mind, since everyone stayed together, seated, and easy to keep an eye on.',
        'The night showed how golf carts can be more than a way to get around a course or a village. They can turn an ordinary evening into a memorable family moment. From all of us at GolfCartPH, Happy Halloween!'
    ],
    photos: [
        { image: 'image/Event/web/halloween-1.jpg', alt: 'A red lifted golf cart decorated with cobwebs, a skull and a giant spider' },
        { image: 'image/Event/web/halloween-2.jpg', alt: 'A beige Villager decorated with cobwebs, flowers and Halloween lanterns' },
        { image: 'image/Event/web/halloween-3.jpg', alt: 'A family riding the decorated Villager in costume' },
        { image: 'image/Event/web/halloween-4.jpg', alt: 'Driving the decorated red cart behind its cobweb windshield' },
        { image: 'image/Event/web/halloween-5.jpg', alt: 'A child in costume riding in the back of the decorated Villager' }
    ]
};

// Halloween effects over the event header: bats flapping across, and a cobweb in the corner with a spider
// dropping and climbing on its thread. Decoration only: hidden from screen readers, never in the way of a click.
// A bat seen from below: a body and two wings, each wing beating up and down from its shoulder
const SPOOKY_BAT = '<svg viewBox="-32 -16 64 32" width="100%" height="100%" overflow="visible"><g fill="#14081f">'
    + '<path class="bat-wing bat-wing-left" d="M-3 -2C-8 -9 -18 -11 -30 -6c3 2 4 5 3 8-3-1-6 0-7 2 4 0 6 2 6 5-3-1-6 0-8 2 6 1 12 0 18-4 4 3 8 2 11-2 4 2 7-1 8-5z"/>'
    + '<path class="bat-wing bat-wing-right" d="M3 -2C8 -9 18 -11 30 -6c-3 2-4 5-3 8 3-1 6 0 7 2-4 0-6 2-6 5 3-1 6 0 8 2-6 1-12 0-18-4-4 3-8 2-11-2-4 2-7-1-8-5z"/>'
    + '<ellipse cx="0" cy="1" rx="3.6" ry="7"/><circle cx="0" cy="-6" r="3.4"/><path d="M-3 -8l-1.2-4 2.6 2.6zM3 -8l1.2-4-2.6 2.6z"/></g></svg>';
const SPOOKY_WEB = '<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="0.8"><path d="M100 0L0 100M100 0L30 100M100 0L60 100M100 0L0 70M100 0L0 40M100 0L0 10"/><path d="M88 0q-2 10 12 12M74 0q-4 22 26 26M58 0q-6 36 42 42M40 0q-8 52 60 60M22 0q-10 70 78 78"/></svg>';
const SPOOKY_SPIDER = '<svg viewBox="0 0 40 40" width="100%" height="100%"><g stroke="#0b0b0b" stroke-width="2" stroke-linecap="round" fill="none"><path d="M14 18l-8-6-4 4M14 21l-10 0-3 5M15 24l-7 6-1 6M26 18l8-6 4 4M26 21l10 0 3 5M25 24l7 6 1 6"/></g><ellipse cx="20" cy="22" rx="7" ry="8" fill="#0b0b0b"/><circle cx="20" cy="13" r="5" fill="#0b0b0b"/><circle cx="18" cy="12" r="1.2" fill="#ff3b3b"/><circle cx="22" cy="12" r="1.2" fill="#ff3b3b"/></svg>';

function renderSpookyEffects() {
    const bats = [
        { top: 18, size: 46, dur: 9, delay: 0, beat: 0.16, path: 1 },
        { top: 36, size: 30, dur: 12, delay: -5, beat: 0.12, path: 2 },
        { top: 10, size: 24, dur: 14, delay: -9, beat: 0.11, path: 3 },
        { top: 50, size: 36, dur: 10.5, delay: -2.5, beat: 0.14, path: 2 }
    ];
    return `
        <div class="spooky-fx" aria-hidden="true">
            ${bats.map(b => `<span class="spooky-bat" style="--top:${b.top}%; --size:${b.size}px; --dur:${b.dur}s; --delay:${b.delay}s; --beat:${b.beat}s"><span class="bat-path bat-path-${b.path}">${SPOOKY_BAT}</span></span>`).join('')}
            <span class="spooky-web">${SPOOKY_WEB}</span>
            <span class="spooky-spider"><span class="spooky-thread"></span><span class="spooky-spider-body">${SPOOKY_SPIDER}</span></span>
        </div>`;
}

// Edited in the admin (site_edits row "event", applied by account.js), so what staff typed is escaped where it's drawn.
// effects: the Halloween bats and spider over the header; off for any other event.
function renderHomeEvents() {
    const e = HOME_EVENT;
    // Each column shows every photo twice in a row, so its scroll loops seamlessly; the second column starts
    // partway through, so the two never line up
    const column = (start, down) => {
        const photos = [...e.photos.slice(start), ...e.photos.slice(0, start)];
        return `
            <div class="events-col ${down ? 'events-col-down' : ''}">
                <div class="events-track">
                    ${[...photos, ...photos].map((p, i) => `<img src="${attrText(p.image)}" alt="${i < photos.length && !down ? attrText(p.alt || '') : ''}" loading="lazy" decoding="async">`).join('')}
                </div>
            </div>`;
    };
    return `
        <section class="rise home-section" aria-labelledby="home-events-title">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12">
                <div class="relative">
                    <img src="${attrText(e.header)}" alt="${attrText(e.headerAlt || e.title)}" loading="lazy" decoding="async" class="w-full aspect-[1571/285] object-cover block">
                    ${e.effects === false ? '' : renderSpookyEffects()}
                </div>
                <!-- The event's story on the left, its photos on the right (stacked on phones) -->
                <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 mt-8">
                    <div class="space-y-4">
                        <p class="text-sm text-mute">Events · ${attrText(e.date)}</p>
                        <h2 id="home-events-title" class="type-md text-ink">${attrText(e.title)}</h2>
                        <!-- The first paragraph shows; Read more opens the rest -->
                        ${e.text.slice(0, 1).map(p => `<p class="text-[0.9375rem] leading-relaxed text-ink-2">${attrText(p)}</p>`).join('')}
                        <div id="home-events-more" class="space-y-4" hidden>
                            ${e.text.slice(1).map(p => `<p class="text-[0.9375rem] leading-relaxed text-ink-2">${attrText(p)}</p>`).join('')}
                        </div>
                        <button type="button" class="link text-sm block" aria-expanded="false" aria-controls="home-events-more" onclick="toggleEventStory(this)" data-txt-pass>Read more</button>
                        <a href="./#home-quote" onclick="event.preventDefault(); goToHomeSection('home-quote')" class="btn btn-primary">Bring carts to your event</a>
                    </div>
                    <div class="events-carousel" role="group" aria-label="${attrText(e.title)} photos">
                        <div class="events-frame">${column(0, false)}${column(2, true)}</div>
                    </div>
                </div>
            </div>
        </section>
    `;
}

// Events story: Read more opens the rest of the text, Read less closes it again
function toggleEventStory(button) {
    const more = document.getElementById('home-events-more');
    if (!more) return;
    more.hidden = !more.hidden;
    button.setAttribute('aria-expanded', String(!more.hidden));
    button.textContent = more.hidden ? 'Read more' : 'Read less';
}

function renderHomeQuote() {
    const vehicleOptions = PRODUCTS_DATA.filter(p => p.category !== 'Accessories');
    return `
        <section id="home-quote" class="rise home-section bg-paper border-t border-line scroll-mt-20" aria-labelledby="home-quote-title">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12">
                <div class="lg:col-span-4 space-y-5">
                    <h2 id="home-quote-title" class="type-xl text-ink">Get a quote.</h2>
                    <p class="measure">Choose a model and your nearest branch. We'll reply with pricing and lead times.</p>
                </div>
                <form onsubmit="handleHomeQuoteSubmit(event)" class="lg:col-span-7 lg:col-start-6 grid sm:grid-cols-2 gap-x-6 gap-y-5">
                    <div class="field"><label for="hq-name">Full name</label><input id="hq-name" name="name" required type="text" autocomplete="name"></div>
                    <div class="field"><label for="hq-phone">Mobile number</label><input id="hq-phone" name="phone" required type="tel" autocomplete="tel" placeholder="+63 900 000 0000"></div>
                    <div class="field"><label for="hq-email">Email</label><input id="hq-email" name="email" required type="email" autocomplete="email"></div>
                    <div class="field"><label for="hq-qty">Quantity</label><input id="hq-qty" name="quantity" type="number" min="1" value="1"></div>
                    <div class="field"><label for="hq-model">Model</label>
                        <select id="hq-model" name="model" required>
                            <option value="">Select a model</option>
                            ${vehicleOptions.map(p => `<option value="${p.slug}">${p.name} (${categoryLabel(p.category)})</option>`).join('')}
                        </select>
                    </div>
                    <div class="field"><label for="hq-branch">Nearest branch</label>
                        <select id="hq-branch" name="branch" required>
                            <option value="">Select a branch</option>
                            ${BRANCHES.map(b => `<option>${b.name}</option>`).join('')}
                        </select>
                    </div>
                    <div class="field sm:col-span-2"><label for="hq-notes">Notes (optional)</label><textarea id="hq-notes" name="notes" rows="3" placeholder="Color, accessories, delivery location"></textarea></div>
                    <div class="sm:col-span-2"><button type="submit" class="btn btn-primary">Send request</button></div>
                </form>
            </div>
        </section>
    `;
}

// ==========================================
// BRANCH MAP (back 2026-11-18, replacing the Leaflet street map): a dot-matrix map of the Philippines with the four branches. Routes run from Manila to the
// other branches; choosing a branch flies the camera to it. The coastline (image/map/philippines.svg) is
// Natural Earth 1:10m data, projected with the same formula as branchMapPoint() so the pins line up.
// Without JavaScript the branch list below the map carries everything.
// ==========================================
const BRANCH_MAP = {
    lon0: 116, lat0: 21.5,
    kx: 100 * Math.cos(12.5 * Math.PI / 180), ky: 100,
    hub: 0,               // Manila: routes start here
    focusWidth: 110,      // view width when flying to one branch (about 1.1 degrees: the city, its bay and nearby branches)
    flyMs: 1400
};
let branchMap = null;

// lat / lon -> map units (1 degree of latitude = 100 units)
function branchMapPoint(b) {
    return [(b.lon - BRANCH_MAP.lon0) * BRANCH_MAP.kx, (BRANCH_MAP.lat0 - b.lat) * BRANCH_MAP.ky];
}

function branchMapLatLon(x, y) {
    return [BRANCH_MAP.lat0 - y / BRANCH_MAP.ky, x / BRANCH_MAP.kx + BRANCH_MAP.lon0];
}

function formatLatLon(lat, lon) {
    return `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? 'N' : 'S'} ${Math.abs(lon).toFixed(2)}°${lon >= 0 ? 'E' : 'W'}`;
}

// A view that fits every branch, with room around it, at the given width / height ratio
function branchMapOverview(aspect) {
    const pts = BRANCHES.map(branchMapPoint);
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const w = (Math.max(...xs) - Math.min(...xs)) * 1.6, h = (Math.max(...ys) - Math.min(...ys)) * 1.35;
    const width = Math.max(w, h * aspect);
    return { cx, cy, w: width, h: width / aspect };
}

// Curved route from the hub to a branch: a quadratic curve bowed to one side
function branchRoutePath(from, to) {
    const [x1, y1] = from, [x2, y2] = to;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1;
    return `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${(mx - dy * 0.22).toFixed(1)} ${(my + dx * 0.22).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

function renderBranchMap(sectionId = 'home-branches') {
    const view = branchMapOverview(4 / 3);
    const pts = BRANCHES.map(branchMapPoint);
    const hub = pts[BRANCH_MAP.hub];
    return `
        <section id="${sectionId}" class="branch-map-section scroll-mt-16" aria-labelledby="${sectionId}-title">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-[4.5rem]">
                <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-14">
                    <h2 id="${sectionId}-title" class="type-xl text-ink">Four branches.</h2>
                    <p class="measure">Showrooms and service in Manila, Cebu, Laguna and Clark. Choose a branch to find it on the map.</p>
                </div>
                <div class="grid lg:grid-cols-12 gap-6 lg:gap-8">
                    <div id="branch-map" class="branch-map lg:col-span-8">
                        <svg id="branch-map-svg" viewBox="${(view.cx - view.w / 2).toFixed(1)} ${(view.cy - view.h / 2).toFixed(1)} ${view.w.toFixed(1)} ${view.h.toFixed(1)}"
                             role="img" aria-label="Map of the Philippines showing the four Golfcarts.ph branches">
                            <defs>
                                <pattern id="branch-map-dots" width="6" height="6" patternUnits="userSpaceOnUse">
                                    <circle cx="3" cy="3" r="1.1"></circle>
                                </pattern>
                            </defs>
                            <g id="branch-map-land"></g>
                            <g class="branch-map-routes">
                                ${pts.map((p, i) => i === BRANCH_MAP.hub ? '' : `
                                    <path id="branch-route-${i}" d="${branchRoutePath(hub, p)}" class="branch-route"></path>
                                    <circle class="branch-packet" r="2.5">
                                        <animateMotion dur="${3 + i * 0.6}s" repeatCount="indefinite"><mpath href="#branch-route-${i}"></mpath></animateMotion>
                                    </circle>`).join('')}
                            </g>
                            <g class="branch-map-pins">
                                ${BRANCHES.map((b, i) => `
                                    <g class="branch-pin" data-branch="${i}" transform="translate(${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)})">
                                        <circle class="branch-pin-pulse" r="6"></circle>
                                        <circle class="branch-pin-pulse branch-pin-pulse-late" r="6"></circle>
                                        <circle class="branch-pin-core" r="5"></circle>
                                        <text class="branch-pin-label" x="12" y="4">${b.name.replace(' Branch', '')}</text>
                                    </g>`).join('')}
                            </g>
                        </svg>
                        <div class="branch-map-grid" aria-hidden="true"></div>
                        <div class="branch-map-sweep" aria-hidden="true"></div>
                        <p class="branch-map-hud" aria-hidden="true"><span id="branch-map-readout">${formatLatLon(...branchMapLatLon(view.cx, view.cy))}</span><span id="branch-map-zoom">1.0×</span></p>
                        <button type="button" id="branch-map-reset" class="branch-map-reset" hidden>Show all branches</button>
                    </div>

                    <ol class="branch-list lg:col-span-4" aria-label="Branches">
                        ${BRANCHES.map((b, i) => `
                            <li class="branch-item edge-light" data-branch="${i}">
                                <button type="button" class="branch-item-select" data-branch="${i}" aria-pressed="false" aria-controls="branch-map">
                                    <span class="flex items-baseline justify-between gap-4">
                                        <span class="type-md text-ink">${b.name.replace(' Branch', '')}</span>
                                        <span class="branch-coords">${formatLatLon(b.lat, b.lon)}</span>
                                    </span>
                                    <span class="block text-sm text-ink-2 mt-2">${b.address}</span>
                                </button>
                                <p class="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm mt-3">
                                    ${b.phones.length
                                        ? b.phones.map(ph => `<a href="tel:${ph.replace(/[^\d+]/g, '')}" class="text-ink hover:underline underline-offset-4">${ph}</a>`).join('')
                                        : `<a href="${routeHref('contact')}" data-route="contact" class="text-ink hover:underline underline-offset-4">Contact us</a>`}
                                    <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.address)}" target="_blank" rel="noopener" class="branch-directions">Get directions<span class="sr-only"> to the ${b.name} (opens Google Maps)</span></a>
                                </p>
                            </li>
                        `).join('')}
                    </ol>
                </div>
            </div>
        </section>
    `;
}

// cubic-bezier(0.22, 1, 0.36, 1), the site's easing curve, as a function of time 0..1
function branchMapEase(t) {
    const p1x = 0.22, p1y = 1, p2x = 0.36, p2y = 1;
    const bez = (a, b, s) => 3 * a * s * (1 - s) ** 2 + 3 * b * s * s * (1 - s) + s ** 3;
    let s = t;
    for (let i = 0; i < 6; i++) {
        const x = bez(p1x, p2x, s) - t;
        const dx = 3 * p1x * (1 - s) ** 2 + 6 * (p2x - p1x) * s * (1 - s) + 3 * (1 - p2x) * s * s;
        if (Math.abs(dx) < 1e-6) break;
        s = Math.min(1, Math.max(0, s - x / dx));
    }
    return bez(p1y, p2y, s);
}

function initBranchMap() {
    if (branchMap) branchMap.stop();
    branchMap = null;
    const box = document.getElementById('branch-map');
    const svg = document.getElementById('branch-map-svg');
    // The camera needs a real browser; pre-rendered pages keep the static overview
    if (!box || !svg || !('ResizeObserver' in window)) return;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) svg.querySelectorAll('animateMotion').forEach(a => a.remove());

    const pins = [...svg.querySelectorAll('.branch-pin')];
    const items = [...document.querySelectorAll('.branch-item')];
    const pattern = svg.querySelector('#branch-map-dots');
    const readout = document.getElementById('branch-map-readout');
    const zoomLabel = document.getElementById('branch-map-zoom');
    const reset = document.getElementById('branch-map-reset');
    const pts = BRANCHES.map(branchMapPoint);
    let overview = null, view = null, frame = 0, selected = null;

    // Draws the camera: viewBox, plus pins, dots and packets kept at a constant size on screen
    const draw = v => {
        view = v;
        svg.setAttribute('viewBox', `${v.cx - v.w / 2} ${v.cy - v.h / 2} ${v.w} ${v.h}`);
        const unit = v.w / Math.max(1, box.clientWidth); // map units per screen pixel
        pins.forEach((pin, i) => pin.setAttribute('transform', `translate(${pts[i][0]} ${pts[i][1]}) scale(${unit})`));
        svg.querySelectorAll('.branch-packet').forEach(p => p.setAttribute('r', 2.5 * unit));
        const dot = 7 * unit;
        pattern.setAttribute('width', dot);
        pattern.setAttribute('height', dot);
        pattern.firstElementChild.setAttribute('cx', dot / 2);
        pattern.firstElementChild.setAttribute('cy', dot / 2);
        pattern.firstElementChild.setAttribute('r', 1.2 * unit);
        readout.textContent = formatLatLon(...branchMapLatLon(v.cx, v.cy));
        zoomLabel.textContent = `${(overview.w / v.w).toFixed(1)}×`;
    };

    // Smooth camera move: centre eases linearly, zoom eases on a log scale so it feels even
    const flyTo = target => {
        cancelAnimationFrame(frame);
        if (reduceMotion) { draw(target); return; }
        const from = { ...view }, start = performance.now();
        const step = now => {
            const t = Math.min(1, (now - start) / BRANCH_MAP.flyMs), e = branchMapEase(t);
            const w = Math.exp(Math.log(from.w) + (Math.log(target.w) - Math.log(from.w)) * e);
            draw({ cx: from.cx + (target.cx - from.cx) * e, cy: from.cy + (target.cy - from.cy) * e, w, h: w * (target.h / target.w) });
            if (t < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
    };

    const aspect = () => box.clientWidth / Math.max(1, box.clientHeight);
    const focusView = i => ({ cx: pts[i][0], cy: pts[i][1], w: BRANCH_MAP.focusWidth, h: BRANCH_MAP.focusWidth / aspect() });

    const select = i => {
        selected = i;
        items.forEach((li, k) => {
            li.classList.toggle('is-selected', k === i);
            li.querySelector('.branch-item-select').setAttribute('aria-pressed', String(k === i));
        });
        pins.forEach((pin, k) => pin.classList.toggle('is-selected', k === i));
        reset.hidden = i === null;
        flyTo(i === null ? overview : focusView(i));
    };
    const highlight = (i, on) => pins[i] && pins[i].classList.toggle('is-hovered', on);

    const onClick = e => {
        const btn = e.target.closest('.branch-item-select');
        if (btn) select(selected === +btn.dataset.branch ? null : +btn.dataset.branch);
        const pin = e.target.closest('.branch-pin');
        if (pin) select(+pin.dataset.branch);
        if (e.target.closest('#branch-map-reset')) select(null);
    };
    const onOver = e => { const li = e.target.closest('.branch-item'); if (li) highlight(+li.dataset.branch, true); };
    const onOut = e => { const li = e.target.closest('.branch-item'); if (li) highlight(+li.dataset.branch, false); };
    const section = box.closest('section');
    section.addEventListener('click', onClick);
    section.addEventListener('mouseover', onOver);
    section.addEventListener('mouseout', onOut);

    const layout = () => {
        overview = branchMapOverview(aspect());
        cancelAnimationFrame(frame);
        draw(selected === null ? overview : focusView(selected));
    };
    layout();
    const resized = new ResizeObserver(layout);
    resized.observe(box);

    // The coastline loads separately so pages without the map don't download it
    if (window.fetch) {
        fetch('image/map/philippines.svg').then(r => (r.ok ? r.text() : '')).then(text => {
            const d = (text.match(/\sd="([^"]+)"/) || [])[1];
            const land = document.getElementById('branch-map-land');
            if (d && land) land.innerHTML = `<path class="branch-map-land" d="${d}"></path>`;
        }).catch(() => {});
    }

    branchMap = {
        stop() {
            cancelAnimationFrame(frame);
            resized.disconnect();
            section.removeEventListener('click', onClick);
            section.removeEventListener('mouseover', onOver);
            section.removeEventListener('mouseout', onOut);
        }
    };
}

function renderHomeBranches() {
    return renderBranchMap('home-branches');
}

function renderHomeFaq() {
    return `
        <section class="rise home-section pt-0" aria-labelledby="home-faq-title">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12">
                <div class="lg:col-span-4 space-y-5">
                    <h2 id="home-faq-title" class="type-lg text-ink">Questions, answered.</h2>
                    <a href="${routeHref('contact')}" data-route="contact" class="link inline-block">Ask us something else</a>
                </div>
                <div class="lg:col-span-8 border-b border-line">
                    ${HOME_FAQS.map(faq => `
                        <details class="home-faq border-t border-line">
                            <summary class="flex items-start justify-between gap-6 py-6 cursor-pointer list-none text-lg text-ink font-medium">
                                <span>${faq.q}</span><span class="home-faq-sign" aria-hidden="true"></span>
                            </summary>
                            <p class="pb-6 -mt-2 measure">${faq.a}</p>
                        </details>
                    `).join('')}
                </div>
            </div>
        </section>
    `;
}

function renderHomePage() {
    return `
        ${renderHomeBanners()}

        ${renderHomeRange()}
        ${renderHomeUses()}
        ${renderHomePromo()}
        <section class="home-stage-intro max-w-site mx-auto px-5 sm:px-8 lg:px-12" aria-labelledby="home-stage-intro-title">
            <!-- (2026-12-02, the user's wording; Golfer and Lifestyle in green, handwritten) -->
            <h2 id="home-stage-intro-title" class="home-stage-intro-title text-ink text-center">Play Without Limits with <span class="hand-script">Golfer</span>.<br>Live Without Compromise with <span class="hand-script">Lifestyle</span>.</h2>
        </section>
        ${renderHomeStage()}
        ${renderHomeInside()}
        ${renderHomeBatteryCompare()}
        ${renderHomeClubCar()}
        ${renderHomeTrust()}
        ${renderHomeEvents()}
        ${renderHomeQuote()}
        ${renderHomeBranches()}
        ${renderHomeFaq()}
    `;
}

// Starts the homepage's moving parts: banner slider (the hero), cart stage, client logos, branch map and the video tour
function initHomePage() {
    initHomeBanners();
    initHomeStage();
    initLogoGrid();
    initBranchMap();
    initTrustCount();
}

// The homepage figures (branches, clients, carts sold) count up from 0 the first time they come into view
// (2026-11-26). Each counts to the number its text shows then, so a page-editor change to a figure is kept; still
// for reduced motion
function initTrustCount() {
    const els = [...document.querySelectorAll('.home-trust-stats .type-lg')];
    if (!els.length || !window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const run = el => {
        const text = el.textContent, m = text.match(/\d[\d,]*/);
        if (!m) return;
        const target = +m[0].replace(/,/g, ''), comma = m[0].includes(','), start = performance.now(), ms = 1600;
        const step = now => {
            if (!el.isConnected) return;
            const t = Math.min(1, (now - start) / ms), n = Math.round(target * (1 - Math.pow(1 - t, 3)));
            el.textContent = t < 1 ? text.replace(m[0], comma ? n.toLocaleString('en-US') : String(n)) : text;
            if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(entries => entries.forEach(e => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        run(e.target);
    }), { threshold: 0.6 });
    els.forEach(el => io.observe(el));
}

// A page made with the page builder: its title and intro; the sections added to it follow (account.js)
function renderCustomPage() {
    const page = CUSTOM_PAGES.find(c => c.slug === currentSlug);
    if (!page) return renderNotFoundPage();
    const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    return `
        <section id="custom-page-head" class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 pt-16 lg:pt-24 pb-8">
            <h1 class="type-xl text-ink">${esc(page.title)}</h1>
            ${page.intro ? `<p class="measure mt-6 text-lg leading-[1.7]">${esc(page.intro)}</p>` : ''}
        </section>
    `;
}

// The pages shown in the footer's Company menu, after its own links
function renderCustomPageLinks() {
    const list = document.getElementById('footer-company');
    if (!list) return;
    list.querySelectorAll('[data-custom-page]').forEach(li => li.remove());
    CUSTOM_PAGES.filter(c => c.menu).forEach(c => {
        const li = document.createElement('li');
        li.dataset.customPage = c.slug;
        const a = document.createElement('a');
        a.href = routeHref('custom', c.slug);
        a.dataset.route = 'custom';
        a.dataset.slug = c.slug;
        a.className = 'footer-link';
        a.textContent = c.menuLabel || c.title;
        li.append(a);
        list.append(li);
    });
}

function renderNotFoundPage() {
    return `
        <section class="home-section max-w-site mx-auto px-5 sm:px-8 lg:px-12 min-h-[60vh]">
            <h1 class="type-xl text-ink max-w-[14ch]">This page isn't on the map.</h1>
            <p class="measure mt-6">The link may be old or mistyped. Start from the homepage or see every cart.</p>
            <div class="flex flex-wrap gap-4 mt-10">
                <a href="./" data-route="home" class="btn btn-primary">Go to the homepage</a>
                <a href="${routeHref('products')}" data-route="products" class="btn btn-outline">See every cart</a>
            </div>
        </section>
    `;
}

// Of the "Parts & Accessories", the parts are fitted to the cart itself; the rest are add-on accessories (the user's
// split, 2026-11-09). A new item is an accessory unless it's added here.
const PART_SLUGS = new Set(['acc-lux-seat-brown', 'acc-lux-seat-white', 'acc-premium-seat-black', 'acc-premium-seat-grey', 'acc-rear-flip-seat',
    'acc-rear-armrest', 'acc-seat-belt', 'acc-deluxe-lights', 'acc-side-mirror', 'acc-5-panel-mirror', 'acc-dashboard', 'acc-brush-guard']);
const PRODUCT_KINDS = [['', 'All'], ['carts', 'Carts'], ['parts', 'Parts'], ['accessories', 'Accessories']];
let productKindFilter = ''; // the All carts page's filter: '', 'carts', 'parts' or 'accessories'

function productKind(p) {
    if (p.category !== 'Accessories') return 'carts';
    return PART_SLUGS.has(p.slug) ? 'parts' : 'accessories';
}

function filterProducts() {
    const q = productSearchQuery.toLowerCase();
    const kind = productFilterCategory === 'All' ? productKindFilter : '';
    return PRODUCTS_DATA.filter(p => !p.allBuilds && (productFilterCategory === 'All' || p.category === productFilterCategory)
        && (!kind || productKind(p) === kind)
        && (p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)));
}

// The filter row on the All carts page, with how many of each match the search
function renderProductKindFilter() {
    if (productFilterCategory !== 'All') return '';
    const q = productSearchQuery.toLowerCase();
    const matching = PRODUCTS_DATA.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    return `<div class="admin-chips product-kinds" role="group" aria-label="Show">${PRODUCT_KINDS.map(([id, label]) =>
        `<button type="button" aria-pressed="${productKindFilter === id}" onclick="setProductKind('${id}')">${label} <span>${id ? matching.filter(p => productKind(p) === id).length : matching.length}</span></button>`).join('')}</div>`;
}

// Redraws the results, count and filter row only, so the search box keeps what's typed
function refreshProductResults() {
    const list = filterProducts();
    const grid = document.getElementById('product-grid-container');
    if (grid) grid.innerHTML = renderProductResults(list);
    const count = document.getElementById('product-count');
    if (count) count.textContent = `${list.length} ${list.length === 1 ? 'result' : 'results'}`;
    const kinds = document.getElementById('product-kinds');
    if (kinds) kinds.innerHTML = renderProductKindFilter();
}

function setProductKind(id) {
    productKindFilter = id;
    refreshProductResults();
}

function renderProductGridItems(list) {
    // Each card opens its model page; its Get a quote opens the quote form with that model chosen
    return list.length
        ? list.map(p => `<li class="flex flex-col">${renderModelTile(p)}<button type="button" onclick="openQuoteModal('${p.slug}')" class="btn btn-outline product-quote">Get a quote</button></li>`).join('')
        : `<li class="col-span-full py-16 border-y border-line"><p class="type-md text-ink">Nothing matches "${productSearchQuery.replace(/</g, '&lt;')}".</p><p class="mt-2">Try a model name, such as Tempo or Villager.</p></li>`;
}

// Parts & Accessories, grouped by what they're for. An accessory missing here is listed under "Other".
const ACCESSORY_GROUPS = [
    { id: 'golf', title: 'Golf accessories', slugs: ['acc-bag-cover', 'acc-ball-cleaner', 'acc-cooler', 'acc-divot-sand-bottle'] },
    { id: 'seats', title: 'Seats and seating', slugs: ['acc-lux-seat-brown', 'acc-lux-seat-white', 'acc-premium-seat-black', 'acc-premium-seat-grey', 'acc-rear-flip-seat', 'acc-rear-armrest', 'acc-seat-belt'] },
    { id: 'weather', title: 'Weather protection', slugs: ['acc-golf-cover', 'acc-magnetic-cover'] },
    { id: 'lighting', title: 'Lighting and mirrors', slugs: ['acc-deluxe-lights', 'acc-5-panel-mirror', 'acc-side-mirror'] },
    { id: 'audio', title: 'Audio and dashboard', slugs: ['acc-premium-speaker', 'acc-dashboard'] },
    { id: 'exterior', title: 'Exterior and storage', slugs: ['acc-brush-guard', 'acc-velcro-bag'] }
];

// The accessory groups that have something in `list`, each with its items, in ACCESSORY_GROUPS order
function accessoryGroupsOf(list) {
    const grouped = ACCESSORY_GROUPS.flatMap(g => g.slugs);
    return [...ACCESSORY_GROUPS, { id: 'other', title: 'Other', slugs: list.map(p => p.slug).filter(s => !grouped.includes(s)) }]
        .map(g => ({ ...g, items: list.filter(p => g.slugs.includes(p.slug)) }))
        .filter(g => g.items.length);
}

// The results grid: one grid of carts, or on Parts & Accessories a titled grid per accessory group
function renderProductResults(list) {
    const grid = items => `<ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">${renderProductGridItems(items)}</ul>`;
    // Parts or accessories on their own: the denser grid, so the small items' photos aren't oversized
    if (productFilterCategory === 'All' && (productKindFilter === 'parts' || productKindFilter === 'accessories') && list.length) {
        return `<ul class="accessory-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">${renderProductGridItems(list)}</ul>`;
    }
    if (productFilterCategory !== 'Accessories' || !list.length) return grid(list);
    // Accessories are small parts: a denser grid than the carts', so their photos aren't oversized
    return accessoryGroupsOf(list).map(g => `
        <section id="acc-${g.id}" class="scroll-mt-32 mt-16 first:mt-0">
            <h2 class="type-lg text-ink mb-8">${g.title} <span class="text-mute text-base font-normal">(${g.items.length})</span></h2>
            <ul class="accessory-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">${renderProductGridItems(g.items)}</ul>
        </section>`).join('');
}

// Parts & Accessories: a button per group that scrolls to it
function renderAccessoryGroupNav() {
    if (productFilterCategory !== 'Accessories') return '';
    const groups = accessoryGroupsOf(PRODUCTS_DATA.filter(p => p.category === 'Accessories'));
    return `
        <nav class="flex flex-wrap gap-2 mt-8" aria-label="Accessory categories">
            ${groups.map(g => `<button type="button" onclick="document.getElementById('acc-${g.id}')?.scrollIntoView({ behavior: scrollBehavior() })" class="detail-trim">${g.title}</button>`).join('')}
        </nav>`;
}

function renderProductsPage() {
    const banner = CATEGORY_BANNERS[productFilterCategory];
    const filtered = filterProducts();

    return `
        <section class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 pt-16 lg:pt-24">
            <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
                <h1 class="type-xl text-ink lg:col-span-7">${banner ? banner.headline : 'Every cart we sell.'}</h1>
                <p class="measure lg:col-span-5">${banner ? banner.subheadline : 'Golf, lifestyle, resort and utility models, plus parts and accessories. Every cart can be built to order.'}</p>
            </div>

            <!-- Categories live in the header menu; this row only searches within the current list -->
            <div class="mt-12 flex flex-col-reverse md:flex-row md:items-end justify-between gap-4 border-b border-line pb-4">
                <p class="text-sm text-mute"><span id="product-count" aria-live="polite">${filtered.length} ${filtered.length === 1 ? 'result' : 'results'}</span>${productFilterCategory !== 'All'
                    ? ` · <a href="carts/" data-route="products" data-category="All" class="link text-ink">See all carts</a>` : ''}</p>
                <div class="field md:w-72 md:ml-auto">
                    <label for="product-search-input" class="sr-only">Search carts and accessories</label>
                    <input id="product-search-input" type="search" value="${productSearchQuery.replace(/"/g, '&quot;')}" placeholder="Search carts and accessories" class="!min-h-[2.75rem]">
                </div>
            </div>
            <div id="product-kinds">${renderProductKindFilter()}</div>
            ${renderAccessoryGroupNav()}
        </section>

        ${banner && banner.photo ? `
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 mt-10">
                <div class="aspect-[16/9] md:aspect-[21/8] overflow-hidden bg-stone">
                    <img src="${banner.photo}" alt="${banner.title}" class="w-full h-full object-cover" style="object-position:${banner.photoFocus || 'center'}">
                </div>
            </div>
        ` : ''}

        <section class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-12 lg:pb-[4.5rem]">
            <div id="product-grid-container">
                ${renderProductResults(filtered)}
            </div>
        </section>
    `;
}

function bindProductsFilterEvents() {
    const input = document.getElementById('product-search-input');
    if (!input) return;
    input.addEventListener('input', e => {
        productSearchQuery = e.target.value;
        refreshProductResults();
    });
}

// --- VEHICLE DETAIL PAGE (Overview / Colors / Features / Specifications) ---

// Available colors per model family, from the "Versions" cart-builder sheet (STEP 2 COLORS tab).
// Products opt in with `colorFamily`; hex values are approximate screen swatches.
const CHAMELEON_SWATCH = 'linear-gradient(135deg, #5B2C83, #1F6FB2, #2E9E6B)';

// Seat options for Tempo, Tempo Premium and Reman (sheet: "SELECT YOUR SEAT COLOR").
// The sheet's premium "Light Beige", "Black" and "Grey" are its Modern Premium seats, named in full here
// so they don't clash with the standard White / Beige / Black / Grey.
const CLUB_CAR_SEAT_GROUPS = [
    { tier: 'Standard Club Car Seats', options: ['White', 'Beige', 'Black', 'Grey'] },
    { tier: 'Premium Club Car Seats', options: [
        'Modern Premium Light Beige', 'Premium Camello', 'Modern Premium Black', 'Premium Black and Grey',
        'Modern Premium Grey', 'Elite Bright White', 'Premium Light Beige', 'Premium Off White', 'Premium Black',
        'Premium Grey', 'Premium Camello & Light Beige', 'Premium Camello & Off White', 'Premium Light Beige & Off White',
        'Premium Camello (Special Promo)', 'Premium Black and Grey (Special Promo)',
        'High-Back Sport Black Carbon Fiber with Silver Inlay', 'High-Back Luxury Honey Beige with Black Inlay',
        'High-Back Luxury Briar Brown'
    ] },
    { tier: 'Premium GC Seats', options: [
        'Tsunami Silver Red & Black', 'Tsunami Silver Grey & Black', 'Tsunami Silver Blue & Black',
        'GC White with Arm Rest', 'GC Beige with Arm Rest', 'GC Dark Brown with Arm Rest',
        'Coffee Brown Ventilated Premium Seats'
    ] }
];

// Seat photos from the "Versions" sheet's Guide tab (Photo Links column), saved to image/Seats.
// Two photos = front and rear seat. Only used with CLUB_CAR_SEAT_GROUPS (Carryall seats are a different style).
// The sheet links "GC Beige" to the file named "GC Brown Rear Seat"; both GC front links point to one
// shared photo, so only the rear photos are used for GC Beige / Dark Brown. Coffee Brown has no photo yet.
const SEAT_PHOTOS = {
    'White': ['standard-white'], 'Beige': ['standard-beige'], 'Black': ['standard-black'], 'Grey': ['standard-grey'],
    'Modern Premium Light Beige': ['modern-light-beige'], 'Premium Camello': ['modern-camello'],
    'Modern Premium Black': ['modern-black'], 'Premium Black and Grey': ['modern-black-grey'],
    'Modern Premium Grey': ['modern-grey'], 'Elite Bright White': ['elite-bright-white'],
    'Premium Light Beige': ['classic-light-beige'], 'Premium Off White': ['classic-off-white'],
    'Premium Black': ['classic-black'], 'Premium Grey': ['classic-grey'],
    'Premium Camello & Light Beige': ['classic-camello-light-beige'], 'Premium Camello & Off White': ['classic-camello-off-white'],
    'Premium Camello (Special Promo)': ['classic-camello'], 'Premium Black and Grey (Special Promo)': ['classic-black-grey'],
    'High-Back Sport Black Carbon Fiber with Silver Inlay': ['highback-black-silver'],
    'High-Back Luxury Honey Beige with Black Inlay': ['highback-honey-black'],
    'High-Back Luxury Briar Brown': ['highback-briar-brown'],
    'Tsunami Silver Red & Black': ['tsunami-red-front', 'tsunami-red-rear'],
    'Tsunami Silver Grey & Black': ['tsunami-grey-front', 'tsunami-grey-rear'],
    'Tsunami Silver Blue & Black': ['tsunami-blue-front', 'tsunami-blue-rear'],
    'GC White with Arm Rest': ['gc-white-front', 'gc-white-rear'],
    'GC Beige with Arm Rest': ['gc-brown-rear'],
    'GC Dark Brown with Arm Rest': ['gc-dark-brown-rear'],
    // (the Classic Premium black seat, as the Pro previews it: the sales team's folder, 2026-12-01; the audit's photo was
    // a plain bench of another design)
    'GC Black Premium Seat': ['gc-black']
};

function getSeatPhotos(seatGroups, option) {
    if (seatGroups !== CLUB_CAR_SEAT_GROUPS) return [];
    option = visualName('seat', option);
    return (SEAT_PHOTOS[SEAT_ALIASES[option] || option] || []).map(name => `image/Seats/${name}.jpg`);
}
const COLOR_FAMILIES = {
    tempo: {
        body: [
            // (Cashmere: the cream measured on the sales team's Cashmere photos, not the tan it was, the website audit 2026-11-30)
            { tier: 'Standard Club Car Colors', colors: [
                { name: 'White', hex: '#F5F5F2' }, { name: 'Black', hex: '#1C1D1F' }, { name: 'Cashmere', hex: '#E3DACA' },
                { name: 'Sangria', hex: '#8E1B22' }, { name: 'Sapphire', hex: '#1E3A78' }, { name: 'Green', hex: '#0F5A45' },
                { name: 'Platinum Grey', hex: '#8F9396' }
            ] },
            // Club Car Premium Painted Colors (the color chart, 2026-11-17): offered on Pro Golfer only (TEMPO_PRO_PAINT)
            { tier: 'Club Car Premium Painted Colors', colors: [
                { name: 'Metallic Platinum', hex: '#A9ADB1' },
                { name: 'Atomic Orange', hex: '#D9541B' }, { name: 'Synergy Green', hex: '#5BC236' },
                { name: 'Metallic Blue', hex: '#1F3FA6' },
                { name: 'Metallic Grey', hex: '#8D8F93' },
                { name: 'Metallic Green', hex: '#2C5E3B' },
                { name: 'Metallic Glacier White', hex: '#EEF0EF' },
                { name: 'Metallic Black', hex: '#2A2B2E' }
            ] },
            { tier: 'Premium GC Custom Paint', colors: [
                { name: '3D Paint', hex: 'linear-gradient(135deg, #AEB3BB, #B98AC9, #7FB8D1, #9EC48A, #CDB87A, #AEB3BB)' },
                { name: 'Chameleon (7 colors)', hex: CHAMELEON_SWATCH },
                { name: 'Chameleon (3 colors)', hex: CHAMELEON_SWATCH }
            ] }
        ],
        seatGroups: CLUB_CAR_SEAT_GROUPS
    },
    // Remanufactured Tempo carts; uses the same seat options as Tempo (per the sheet)
    reman: {
        body: [
            { tier: 'Remanufactured Colors', colors: [
                { name: 'Cashmere', hex: '#E3DACA' }, { name: 'Black', hex: '#1C1D1F' }, { name: 'Cayenne', hex: '#A4402A' }
            ] },
            { tier: 'Premium GC Custom Paint', colors: [
                { name: '3D Paint', hex: 'linear-gradient(135deg, #AEB3BB, #B98AC9, #7FB8D1, #9EC48A, #CDB87A, #AEB3BB)' },
                { name: 'Chameleon (7 colors)', hex: CHAMELEON_SWATCH },
                { name: 'Chameleon (3 colors)', hex: CHAMELEON_SWATCH }
            ] }
        ],
        seatGroups: CLUB_CAR_SEAT_GROUPS
    },
    villager: {
        body: [{ tier: 'Villager Colors', colors: [
            { name: 'White', hex: '#F5F5F2' }, { name: 'Beige', hex: '#D8C8A6' }, { name: 'Green', hex: '#0F5A45' }
        ] }]
    },
    carryall: {
        body: [{ tier: 'Transporter & Carryall Colors', colors: [
            { name: 'White', hex: '#F5F5F2' }, { name: 'Green', hex: '#0F5A45' }, { name: 'Grey', hex: '#8C8F92' }
        ] }],
        seatGroups: [{ tier: 'Carryall Seats', options: ['Gray', 'White', 'Black', 'Beige'] }]
    }
};

// Canopy options per model, from the sheet's "SELECT YOUR CANOPY COLOR" step. Products point here with `canopyKey`.
// CC = Club Car canopy, CN = the non-Club Car 80" / 120" canopy listed in the sheet.
const CANOPY_OPTIONS = {
    'tempo-2': ['White', 'Beige', 'Black'],
    // 2+2 Club Car seat kit: White/Beige/Black; Genesis and Metal flip-seat builds add Black CN
    'tempo-2+2': ['White', 'Beige', 'Black', 'Black CN'],
    'tempo-4': ['Black'],
    'tempo-4+2': ['White CC', 'Beige CC', 'Black CC', 'Black CN'],
    'tempo-6': ['White CC', 'Beige CC', 'Black CC', 'Black CN'],
    'tempo-6+2': ['White', 'Black'],
    'transporter-4': ['White', 'Beige', 'Black'],
    'transporter-6': ['White', 'Beige', 'Black'],
    'villager-6': ['White', 'Beige'],
    'villager-8': ['White', 'Beige'],
    'carryall-300': ['White', 'Beige', 'Black'],
    'carryall-500': ['White', 'Beige', 'Black'],
    'carryall-700': ['White', 'Beige', 'Black', 'White Long Canopy', 'Beige Long Canopy', 'Black Long Canopy'],
    'minibus-14': ['Black'],
    'minibus-23': ['Black']
};

// A product's body colors in their groups. Tempo models offer the colors of a build level (`level` is its
// index); without a level, all the colors any build offers (the last level offers them all).
function getProductBodyGroups(product, level) {
    const family = COLOR_FAMILIES[product.colorFamily];
    if (!family) return [];
    if (!isTempoVersion(product)) return family.body;
    // No level given: the build open on its page, else the top build
    const names = tempoBodyNames(product, level === undefined ? (product.slug === currentSlug ? detailLevelIndex(product) : 2) : level);
    const known = Object.fromEntries(family.body.flatMap(g => g.colors).map(c => [c.name, c.hex]));
    // A bundle colour shows its picture's swatch; a new one with no artwork yet, a neutral grey
    const colors = names.map(name => { const v = visualName('body', name); return { name, hex: known[v] || TEMPO_EXTRA_BODY_HEX[v] || '#C9CCD1' }; });
    const custom = colors.filter(c => TEMPO_CUSTOM_BODY.includes(visualName('body', c.name)));
    const painted = colors.filter(c => TEMPO_PRO_PAINT.includes(visualName('body', c.name)));
    return [
        { tier: 'Standard Club Car Colors', colors: colors.filter(c => !custom.includes(c) && !painted.includes(c)) },
        { tier: 'Club Car Premium Painted Colors', colors: painted },
        { tier: 'Premium GC Custom Paint', colors: custom }
    ].filter(g => g.colors.length);
}

// A Tempo build's body colors: the document's, plus on Pro Golfer (the golfer line's top build) the Club Car
// Premium Painted Colors (2026-11-17)
const TEMPO_PRO_PAINT = ['Metallic Platinum', 'Atomic Orange', 'Synergy Green', 'Metallic Blue', 'Metallic Grey', 'Metallic Green', 'Metallic Glacier White', 'Metallic Black'];
function codeBodyNames(product, i) {
    const base = tempoMatrix(product).body[i];
    return product.version === 'golfer' && i === 2 ? [...TEMPO_STD_BODY, ...TEMPO_PRO_PAINT, ...base.filter(n => !TEMPO_STD_BODY.includes(n))] : base;
}

// --- The builder follows the bundles (2026-11-18, the user's choice "A") ---
// A Tempo build's body colours, seats and canopies are its options in the admin's Bundles (Builds tab), by the same
// names, in the same order, the ticked one (Included) chosen at the start; the request carries their ids, so its
// quotation takes exactly those options' parts. The list comes from the database function bundle_catalog() (names
// and ids only, no costs), loaded with the site (account.js loadBundleCatalog) and kept for the next visit. A build
// the bundles don't have yet, or before the list arrives, keeps the code's own lists below.
// The pictures: each bundle option shows the photo, swatch and live recolour of the code's option of the same thing
// ("Camello" shows "Classic Premium Seat Camello"), found by its colour words; a new one shows a plain swatch until
// it has artwork. This only picks the picture, never what's priced
const BUNDLE_CATALOG_KEY = 'gcph-bundle-catalog';
let BUNDLE_CATALOG = (() => { try { return JSON.parse(localStorage.getItem(BUNDLE_CATALOG_KEY) || 'null'); } catch (e) { return null; } })();
const BUNDLE_VISUAL = { body: {}, seat: {}, canopy: {}, battery: {}, option: {} };
const VISUAL_FILLER = {
    body: ['body', 'panel', 'color', 'colors', 'colour'],
    seat: ['classic', 'premium', 'seat', 'front', 'rear', 'bench', 'cushion', 'and'],
    canopy: ['pass', 'passenger', 'canopy', 'onward', 'seater', 'top', '2+2', '4+2', 'gc'],
    battery: ['battery', 'battlite', 'trojan', '8v', '48v', 'lead', 'acid', 'deep', 'cycle', '100ah', 'ion', 'upgrade', 'kit']
};

function catalogBuild(product, i) {
    if (!BUNDLE_CATALOG || !product || !product.layout || !isTempoVersion(product) || typeof BUNDLE_PRODUCTS === 'undefined') return null;
    const level = TEMPO_LINES[product.version].levels[i];
    const name = BUNDLE_PRODUCTS[product.category];
    return level && name ? BUNDLE_CATALOG.find(b => b.product === name && b.config === `${product.layout} seater` && b.type === level.name) || null : null;
}

function catalogOptions(product, i, slot) {
    const b = catalogBuild(product, i);
    const opts = b ? b.options.filter(o => String(o.slot).trim().toLowerCase() === slot) : [];
    return opts.length ? opts : null;
}

function visualWords(slot, text) {
    const filler = new Set(VISUAL_FILLER[slot] || []);
    return [...new Set(String(text || '').toLowerCase().replace(/grey/g, 'gray').replace(/&/g, ' ')
        .split(/[^a-z0-9+]+/).filter(w => w.length > 1 && !filler.has(w)))].sort();
}

// The code's option a bundle option is a picture of: the same colour words, else the one code option holding all of
// its words ("Platinum" -> "Platinum Grey"); none when it isn't clear
function bridgeName(slot, name, codeNames) {
    const words = visualWords(slot, name);
    if (!words.length) return null;
    const exact = codeNames.find(c => visualWords(slot, c).join(' ') === words.join(' '));
    if (exact) return exact;
    const within = codeNames.filter(c => { const cw = visualWords(slot, c); return words.every(w => cw.includes(w)); });
    return within.length === 1 ? within[0] : null;
}

// A slot's names from the bundles (and their pictures noted), or null to keep the code's list
function catalogNames(product, i, slot, codeNames) {
    const opts = catalogOptions(product, i, slot);
    if (!opts) return null;
    opts.forEach(o => { const v = bridgeName(slot, o.option, codeNames || []); if (v) BUNDLE_VISUAL[slot][o.option] = v; });
    return opts.map(o => o.option);
}

// The picture name for a chosen name (itself when it's the code's own, or has no picture)
function visualName(slot, name) {
    return (name && BUNDLE_VISUAL[slot][name]) || name;
}

function catalogDefault(product, i, slot) {
    const o = (catalogOptions(product, i, slot) || []).find(x => x.default);
    // A canopy the build no longer lists under the Bundles' name (the Golfer 2+2 follows the document, 2026-11-26): its first
    if (o && slot === 'canopy' && isTempoVersion(product)) {
        const names = tempoCanopyNames(product, i);
        if (!names.includes(o.option)) return names[0] || null;
    }
    return o ? o.option : null;
}

// The bundle option a choice is: by its name (body, seat, canopy come from the bundles), or the battery by its words
function catalogOptionId(product, i, slot, name) {
    const opts = catalogOptions(product, i, slot);
    if (!opts || !name) return null;
    const same = opts.find(o => o.option === name);
    if (same) return same.id;
    const words = visualWords(slot, name).join(' ');
    const match = words ? opts.filter(o => visualWords(slot, o.option).join(' ') === words) : [];
    return match.length === 1 ? match[0].id : null;
}

// Pro / Elite have every colour Scratch / Signature have too (2026-11-26, the user's rule): its own first, then the
// lower build's that it doesn't already have (by name, or by the picture the name stands for). A colour the Pro's
// bundle doesn't have comes into the quotation unpriced
function withLowerColors(product, i, slot, names, lower) {
    if (i !== 2) return names;
    const have = new Set(names.map(n => visualName(slot, n)));
    return [...names, ...lower(product, 1).filter(n => !names.includes(n) && !have.has(visualName(slot, n)))];
}

function tempoBodyNames(product, i) {
    if (product.allBuilds) return allBuildsNames(product, tempoBodyNames, 'body');
    const code = codeBodyNames(product, i);
    const own = catalogNames(product, i, 'body', code) || code;
    // Versions.docx (2026-11-26): the Golfer Pro has the seven colours, 3D paint and the chameleons, not the metallics
    const names = product.version === 'golfer' ? own.filter(n => !TEMPO_PRO_PAINT.includes(visualName('body', n)) && !TEMPO_PRO_PAINT.includes(n)) : own;
    return withLowerColors(product, i, 'body', names, tempoBodyNames);
}

function tempoSeatNames(product, i) {
    if (product.allBuilds) return allBuildsNames(product, tempoSeatNames, 'seat');
    const code = tempoMatrix(product).seat[i];
    const names = withLowerColors(product, i, 'seat', catalogNames(product, i, 'seat', code) || code, tempoSeatNames);
    // Pro and Elite, every layout: not the plain White, Beige, Black and Gray seats (2026-11-27, the user's choice)
    return i === 2 ? names.filter(n => !['White', 'Beige', 'Black', 'Gray', 'Grey'].includes(n)) : names;
}

function tempoCanopyNames(product, i) {
    if (product.allBuilds) return allBuildsNames(product, tempoCanopyNames, 'canopy');
    // (the Golfer 2+2 Pro keeps the document's Onward canopies: the 80" black is Scratch's own canopy, not a colour)
    if (product.layout === '2+2') return tempoCanopyOwn(product, i);
    return withLowerColors(product, i, 'canopy', tempoCanopyOwn(product, i), tempoCanopyOwn);
}

function tempoCanopyOwn(product, i) {
    const code = tempoMatrix(product).canopy[tempoLayoutRow(product)][i];
    // Golfer 2+2 Golf and Scratch (2026-11-26): the document's names (the 80" GC Canopy; Scratch also the Onward 4-pass
    // in black, white or beige), not the Bundles'
    // (the Golfer 2+2 Scratch: Black, White and Beige only, without the 80" GC Canopy: the website audit, 2026-11-30)
    if (product.layout === '2+2' && i === 1 && product.version === 'golfer') return code.filter(n => !/^80"/.test(n));
    if (product.layout === '2+2' && i <= 1) return code;
    // Golfer 4 (2026-11-26): the document's 88" Canopy Black on every build, not the Bundles' "Canopy Set"
    // (the Lifestyle 4+2 too: it has the 4-seater canopy, 2026-11-26)
    // (the Lifestyle 4+2 Elite in black or beige: the website audit, 2026-11-30)
    if (product.version === 'lifestyle' && product.layout === '4+2' && i === 2) return [...code, '88" Canopy Beige'];
    if (tempoLayoutRow(product) === '4') return code;
    const names = catalogNames(product, i, 'canopy', code) || code;
    // Versions.docx (2026-11-26): Golf's 2-seater canopy is white or beige; a 2+2 takes 2+2 canopies, not 2-seater ones
    if (product.version !== 'golfer') return names;
    return names.filter(n => !(i === 0 && product.layout === '2' && /black/i.test(n)) && !(product.layout === '2+2' && /2[\s-]*seater|2 pass/i.test(n)));
}

// Phase 3 (2026-11-18): the upgrades follow the bundles too. Each builder group answers to the bundle slots below;
// when the build's bundle has them, the group's options are the bundle's options (names, order, Included one first
// chosen), each showing the photo of the code's option it's like, and a choice carries its option's id. A group whose
// slots the bundle doesn't have keeps the code's options (and the quotation flags what's chosen there). Groups not
// listed (golf sides, rear flip seat, rain enclosure, cooling, bag attachment) stay as they are
const GROUP_SLOTS = {
    wheels: ['wheel', '14in wheel'], lighting: ['light'], bagCover: ['bag cover'], sandBottle: ['accessories 1'],
    caddyStand: ['caddy stand'], speedCode: ['speed code'], lift: ['lift kit upgrade'], audio: ['add-on'], storage: ['add-on'],
    charging: ['charger'], steering: ['steeing wheel', 'steering wheel'], floorMat: ['floormat'], mirrors: ['mirror']
};

// How alike two option names are (the admin's word matching: "Kaken" is "Kraken", "GC floor mat" is "Floormat"),
// both ways; 0 when it isn't loaded (pages drawn ahead, before the admin script)
function optionLikeness(a, b) {
    if (typeof matchScore !== 'function') return 0;
    const ab = matchScore(a, b), ba = matchScore(b, a);
    return Math.max(ab.share, ba.share) >= 0.6 ? ab.share * 2 + ba.share + ab.found / 100 : 0;
}

// The one name in a list most like a name (none when two are equally like it)
function mostLike(name, list) {
    const scored = list.map(x => ({ x, s: optionLikeness(name, x) })).filter(e => e.s > 0).sort((p, q) => q.s - p.s);
    return scored.length && (scored.length === 1 || scored[0].s > scored[1].s) ? scored[0].x : null;
}

function bundleTempoGroups(product, i, groups) {
    if (!catalogBuild(product, i)) return groups;
    const codeOf = g => g.type === 'flag' ? [g.label] : g.type === 'fixed' ? [g.value] : (g.options || []);
    // A slot two groups share (audio and storage: the bundle's Add-on): each option goes to the group whose code
    // options it's like, else to the first of them
    // (a shared slot's option like none of them goes only to the slot's main group: a speaker isn't storage)
    const SHARED_MAIN = { 'add-on': 'audio' };
    const owner = new Map();
    groups.filter(g => GROUP_SLOTS[g.id]).forEach(g => GROUP_SLOTS[g.id].forEach(slot => (catalogOptions(product, i, slot) || []).forEach(o => {
        const like = mostLike(o.option, codeOf(g));
        if (!like && SHARED_MAIN[slot] && SHARED_MAIN[slot] !== g.id) return;
        const had = owner.get(o.id);
        if (!had || (like && !had.like)) owner.set(o.id, { group: g.id, like });
    })));
    return groups.map(g => {
        // A choice made of a left and a right item (the ball washer / cooler sides): both ids, from Accessories 2 (left)
        // and Accessories 3 (right), the washer by "washer" or "cleaner", the cooler by "cooler" (2026-11-18)
        if (g.sides) {
            // (the Premium Caddie Cooler isn't a bundle side item: no id, its own quote row)
            const find = (slot, kind) => kind && kind !== 'premium' && (catalogOptions(product, i, slot) || []).find(o => kind === 'cooler' ? /cooler/i.test(o.option) : /washer|cleaner/i.test(o.option));
            const ids = Object.fromEntries(Object.entries(g.sides).map(([name, [left, right]]) =>
                [name, [find('accessories 2', left), find('accessories 3', right)].filter(Boolean).map(o => o.id)]));
            return Object.values(ids).some(list => list.length) ? { ...g, bundleIds: ids } : g;
        }
        const slots = GROUP_SLOTS[g.id];
        if (!slots) return g;
        const bySlot = slots.map(slot => (catalogOptions(product, i, slot) || []).filter(o => (owner.get(o.id) || {}).group === g.id));
        const opts = bySlot.flat();
        if (!opts.length) return g;
        const ids = Object.fromEntries(opts.map(o => [o.option, o.id]));
        opts.forEach(o => { const like = mostLike(o.option, codeOf(g)); if (like && like !== o.option) BUNDLE_VISUAL.option[o.option] = like; });
        const def = opts.find(o => o.default);
        if (g.type === 'flag') {
            const o = opts.length === 1 ? opts[0] : opts.find(x => x.option === mostLike(g.label, opts.map(y => y.option)));
            if (!o) return g;
            if (o.option !== g.label && !BUNDLE_VISUAL.option[o.option]) BUNDLE_VISUAL.option[o.option] = g.label;
            return { ...g, label: o.option, bundleIds: { [o.option]: o.id } };
        }
        if (g.type === 'fixed') {
            const o = def || (opts.length === 1 ? opts[0] : null);
            return o ? { ...g, value: o.option, bundleIds: { [o.option]: o.id } } : g;
        }
        const names = opts.map(o => o.option);
        const out = { ...g, options: names, bundleIds: ids, bundleDefault: def ? def.option : undefined };
        // Wheels: the bundle's 14" wheels are the upgrade, behind its switch, after the standard rims
        if (g.id === 'wheels') out.upgradeFrom = bySlot[1].length ? bySlot[0].length : undefined;
        return out;
    });
}

// The bundle options a build's upgrade choices are, by id
function tempoOptionIds(product, i, o) {
    return getTempoOptionGroups(product, i).filter(g => g.bundleIds).flatMap(g => {
        const v = o[g.id];
        const chosen = g.type === 'flag' ? (v ? [g.label] : []) : g.type === 'fixed' ? [g.value] : Array.isArray(v) ? v : v ? [v] : [];
        return chosen.flatMap(n => g.bundleIds[n] || []).filter(Boolean); // an id, or a list (a left and a right item)
    });
}

// Flat list of a product's body colors, each with a photo when one exists for that color
function getProductBodyColors(product, level) {
    const photos = product.colorPhotos || {};
    return getProductBodyGroups(product, level).flatMap(group => group.colors.map(c => ({ ...c, tier: group.tier, image: photos[c.name] || photos[visualName('body', c.name)] || null })));
}

// Body colors, seat groups and canopies on the open model page (for Tempo models, those of the chosen build)
function detailLevelArg(product) {
    return isTempoVersion(product) ? detailLevelIndex(product) : undefined;
}

function detailBodyColors(product) {
    return getProductBodyColors(product, detailLevelArg(product));
}

function getDetailSeatGroups(product) {
    if (isTempoVersion(product)) return [{ tier: null, options: tempoSeatNames(product, detailLevelIndex(product)) }];
    const family = COLOR_FAMILIES[product.colorFamily];
    return (family && family.seatGroups) || [];
}

function getDetailCanopyOptions(product) {
    if (isTempoVersion(product)) return tempoCanopyNames(product, detailLevelIndex(product));
    return CANOPY_OPTIONS[product.canopyKey] || [];
}

// Accessory options from the "Versions" cart-builder sheet (STEP 4 ACCESSORIES tab).
// Each item can also say: `slot`, a kind a cart takes only one of (a second pick replaces the first);
// `builder`, the Tempo build option that covers it (chosen in the build, so not offered again here);
// `includedOn`, model tags whose carts already come with it; `notOn`, model tags it doesn't fit;
// `needsLift`, only offered for a lifted cart.
// `fits` lists the product accessoryTags each item is compatible with, based on the item names
// (e.g. "Villager 6 Rain Enclosure"); Precedent-only items are omitted. `product` links a catalog photo.
// Carts with a rear-facing seat, where the sand bottle, ball washer and caddie cooler would mount
const REAR_SEAT_TAGS = ['tempo-2+2', 'tempo-4+2'];
const ACCESSORY_CATALOG = [
    { group: 'Windshield', items: [
        { id: 'ws-clear', slot: 'windshield', builder: 'windshield', includedOn: ['tempo'], name: 'Clear Hinged Windshield', sku: 'SJK-0066', fits: ['tempo'], image: 'image/Options/windshield-clear.jpg' },
        { id: 'ws-tinted', slot: 'windshield', builder: 'windshield', name: 'Tinted Hinged Windshield', sku: 'SJK-1854', fits: ['tempo'], image: 'image/Accessories/Tinted Windshield png.png' },
        { id: 'ws-premium-clear', slot: 'windshield', name: 'Premium Clear Hinged Windshield', sku: 'SJK-1042', fits: ['onward'] },
        { id: 'ws-premium-tinted', slot: 'windshield', name: 'Premium Tinted Hinged Windshield', sku: 'SJK-1043', fits: ['onward'] }
    ] },
    { group: 'Lighting', items: [
        { id: 'lt-cc-tempo', slot: 'lighting', builder: 'lighting', name: 'CC Tempo Lights (Head Lights)', sku: 'SJK-0249', fits: ['tempo'], product: 'acc-deluxe-lights' },
        { id: 'lt-gc-tempo', slot: 'lighting', builder: 'lighting', name: 'GC Tempo Light Kit', sku: 'SJK-1921', fits: ['tempo'], image: 'image/Options/light-gc-tempo.jpg' },
        { id: 'lt-gc-tempo-full', slot: 'lighting', builder: 'lighting', name: 'GC Tempo Full Light Kit', sku: 'SJK-1573', fits: ['tempo'], image: 'image/Options/light-gc-tempo-full.jpg' },
        { id: 'lt-gc-tempo-rgb', slot: 'lighting', builder: 'lighting', name: 'GC Tempo Full Light Kit RGB', sku: 'SJK-1548', fits: ['tempo'], image: 'image/Options/light-gc-tempo-rgb.jpg' }
    ] },
    { group: 'Golf Accessories', items: [
        { id: 'golf-sand', notOn: REAR_SEAT_TAGS, builder: 'sandBottle', name: 'Sand Bottle', sku: 'SJK-0332', fits: ['golf'], product: 'acc-divot-sand-bottle' },
        { id: 'golf-washer', notOn: REAR_SEAT_TAGS, builder: 'ballWasher', name: 'Ball Washer', sku: 'SJK-0248', fits: ['golf'], product: 'acc-ball-cleaner' },
        { id: 'golf-cooler', notOn: REAR_SEAT_TAGS, slot: 'cooler', builder: 'cooler', name: 'Caddie Cooler', sku: 'SJK-0257', fits: ['golf'], product: 'acc-cooler' },
        { id: 'golf-cooler-premium', notOn: REAR_SEAT_TAGS, slot: 'cooler', builder: 'cooler', name: 'Premium Caddie Cooler', sku: 'SJK-1363', fits: ['golf'], image: 'image/Options/cooler-premium.jpg' },
        { id: 'golf-caddie', slot: 'caddie', name: 'Caddie Carrier', sku: 'SJK-1374', fits: ['golf'], image: 'image/Options/caddy-stand.jpg' },
        { id: 'golf-bag-mag-black', slot: 'bagCover', builder: 'bagCover', name: 'Premium Magnetic Bag Cover (Black)', sku: 'SJK-0344', fits: ['golf'], product: 'acc-bag-cover' },
        { id: 'golf-bag-mag-beige', slot: 'bagCover', builder: 'bagCover', name: 'Premium Magnetic Bag Cover (Beige)', sku: 'SJK-0347', fits: ['golf'], product: 'acc-bag-cover' },
        { id: 'golf-bag-black', slot: 'bagCover', builder: 'bagCover', name: 'Bag Cover (Black)', sku: 'SJK-0136', fits: ['golf'], product: 'acc-bag-cover' },
        { id: 'golf-bag-beige', slot: 'bagCover', builder: 'bagCover', name: 'Bag Cover (Beige)', sku: 'SJK-1038', fits: ['golf'], product: 'acc-bag-cover' },
        { id: 'golf-bag-white', slot: 'bagCover', builder: 'bagCover', name: 'Bag Cover (White)', sku: 'SJK-1040', fits: ['golf'], product: 'acc-bag-cover' }
    ] },
    { group: 'Mirrors', items: [
        { id: 'mir-side', slot: 'sideMirrors', builder: 'mirrors', name: 'Side Mirrors', sku: 'SJK-1146', fits: ['tempo', 'onward', 'villager', 'utility'], image: 'image/Options/mirror-side.jpg' },
        { id: 'mir-side-blinker', slot: 'sideMirrors', builder: 'mirrors', name: 'Side Mirrors with Blinkers', sku: 'SJK-1545', fits: ['tempo', 'onward', 'villager', 'utility'], product: 'acc-side-mirror' },
        { id: 'mir-5-panel', slot: 'rearMirror', builder: 'mirrors', name: '5 Panel Rear Mirror', sku: 'SJK-0154', fits: ['tempo', 'onward', 'villager'], product: 'acc-5-panel-mirror' },
        { id: 'mir-convex', slot: 'rearMirror', builder: 'mirrors', name: 'Convex Rear Mirror', sku: 'SJK-1461', fits: ['tempo', 'onward', 'villager', 'utility'], image: 'image/Options/mirror-convex-short.jpg' }
    ] },
    { group: 'Storage', items: [
        { id: 'sto-overhead', builder: 'storage', name: 'Overhead Storage Console', sku: 'SJK-0880', fits: ['tempo', 'onward'], image: 'image/Options/overhead-storage-console.jpg' },
        { id: 'sto-underseat', builder: 'storage', name: 'Rear Under Seat Storage Bucket', sku: 'SJK-1002', fits: ['tempo', 'onward'], image: 'image/Options/storage-rear-bucket.jpg' },
        { id: 'sto-glovebox', name: 'Onward Locking Glove Box Kit', sku: 'SJK-0881', fits: ['onward'], image: 'image/Options/storage-glove-box-onward.jpg' }
    ] },
    { group: 'Rain Enclosures', items: [
        { id: 'enc-onward-black', slot: 'enclosure', builder: 'enclosure', name: 'Two-Sided Rain Enclosure (Black)', fits: ['onward'], image: 'image/Options/enclosure-2-black-cc.jpg' },
        { id: 'enc-2-beige', slot: 'enclosure', builder: 'enclosure', name: 'Three-Sided Rain Enclosure (Beige)', sku: 'SJK-1855', fits: ['tempo-2'], product: 'acc-golf-cover', image: 'image/Options/enclosure-3-beige.jpg' },
        { id: 'enc-2-white', slot: 'enclosure', builder: 'enclosure', name: 'Three-Sided Rain Enclosure (White)', sku: 'SJK-1856', fits: ['tempo-2'], product: 'acc-golf-cover', image: 'image/Options/enclosure-3-white.jpg' },
        { id: 'enc-2-black', slot: 'enclosure', builder: 'enclosure', name: 'Three-Sided Rain Enclosure (Black)', sku: 'SJK-1509', fits: ['tempo-2'], product: 'acc-golf-cover', image: 'image/Options/enclosure-3-black.jpg' },
        { id: 'enc-22-black', slot: 'enclosure', builder: 'enclosure', name: '2+2 Three-Sided Rain Enclosure (Black)', sku: 'SJK-0467', fits: ['tempo-2+2'], image: 'image/Options/enclosure-22-black.jpg' },
        { id: 'enc-22-beige', slot: 'enclosure', builder: 'enclosure', name: '2+2 Three-Sided Rain Enclosure (Beige)', fits: ['tempo-2+2'], image: 'image/Options/enclosure-22-beige.jpg' },
        { id: 'enc-22-white', slot: 'enclosure', builder: 'enclosure', name: '2+2 Three-Sided Rain Enclosure (White)', sku: 'SJK-1905', fits: ['tempo-2+2'], image: 'image/Options/enclosure-22-white.jpg' },
        { id: 'enc-4-black', slot: 'enclosure', builder: 'enclosure', name: 'Tempo 4 Rain Enclosure (Black)', fits: ['tempo-4'] },
        { id: 'enc-4-beige', slot: 'enclosure', builder: 'enclosure', name: 'Tempo 4 Rain Enclosure (Beige)', fits: ['tempo-4'] },
        { id: 'enc-42-black', slot: 'enclosure', builder: 'enclosure', name: 'Tempo 4+2 Rain Enclosure (Black)', fits: ['tempo-4+2'] },
        { id: 'enc-42-beige', slot: 'enclosure', builder: 'enclosure', name: 'Tempo 4+2 Rain Enclosure (Beige)', fits: ['tempo-4+2'] },
        { id: 'enc-v6-white', slot: 'enclosure', builder: 'enclosure', name: 'Villager 6 Rain Enclosure (White)', sku: 'SJK-1814', fits: ['villager-6'] },
        { id: 'enc-v6-beige', slot: 'enclosure', builder: 'enclosure', name: 'Villager 6 Rain Enclosure (Beige)', sku: 'SJK-1815', fits: ['villager-6'] },
        { id: 'enc-v6-white-fold', slot: 'enclosure', builder: 'enclosure', name: 'Villager 6 Rain Enclosure, Fold Down (White)', fits: ['villager-6'] },
        { id: 'enc-v6-beige-fold', slot: 'enclosure', builder: 'enclosure', name: 'Villager 6 Rain Enclosure, Fold Down (Beige)', fits: ['villager-6'] },
        { id: 'enc-v8-white', slot: 'enclosure', builder: 'enclosure', name: 'Villager 8 Rain Enclosure (White)', sku: 'SJK-1816', fits: ['villager-8'] },
        { id: 'enc-v8-beige', slot: 'enclosure', builder: 'enclosure', name: 'Villager 8 Rain Enclosure (Beige)', sku: 'SJK-1817', fits: ['villager-8'] },
        { id: 'enc-v8-white-fold', slot: 'enclosure', builder: 'enclosure', name: 'Villager 8 Rain Enclosure, Fold Down (White)', fits: ['villager-8'] },
        { id: 'enc-v8-beige-fold', slot: 'enclosure', builder: 'enclosure', name: 'Villager 8 Rain Enclosure, Fold Down (Beige)', fits: ['villager-8'] },
        { id: 'enc-t4-white', slot: 'enclosure', builder: 'enclosure', name: 'Transporter 4 Long Rain Enclosure (White)', fits: ['transporter-4'] },
        { id: 'enc-t4-black', slot: 'enclosure', builder: 'enclosure', name: 'Transporter 4 Long Rain Enclosure (Black)', fits: ['transporter-4'] },
        { id: 'enc-t4-beige', slot: 'enclosure', builder: 'enclosure', name: 'Transporter 4 Long Rain Enclosure (Beige)', fits: ['transporter-4'] },
        { id: 'enc-ca-white', slot: 'enclosure', builder: 'enclosure', name: 'Carryall Rain Enclosure (White)', sku: 'SJK-1248', fits: ['carryall'] },
        { id: 'enc-ca-black', slot: 'enclosure', builder: 'enclosure', name: 'Carryall Rain Enclosure (Black)', fits: ['carryall'] },
        { id: 'enc-ca-beige', slot: 'enclosure', builder: 'enclosure', name: 'Carryall Rain Enclosure (Beige)', fits: ['carryall'] },
        { id: 'enc-mb14-black', slot: 'enclosure', builder: 'enclosure', name: 'Minibus 14 Rain Enclosure (Black)', fits: ['minibus'] },
        { id: 'enc-mb14-beige', slot: 'enclosure', builder: 'enclosure', name: 'Minibus 14 Rain Enclosure (Beige)', fits: ['minibus'] }
    ] },
    { group: 'Electronics', items: [
        { id: 'el-cc-soundbar', slot: 'audio', builder: 'electronics', name: 'Club Car Premium Sound Bar', sku: 'SJK-0787', fits: ['tempo', 'onward', 'villager'], product: 'acc-premium-speaker' },
        { id: 'el-gc-soundbar', slot: 'audio', builder: 'electronics', name: 'GC Sound Bar 27" RGB', sku: 'SJK-1564', fits: ['tempo', 'onward', 'villager'], image: 'image/Options/audio-gc-soundbar-27.jpg' },
        { id: 'el-wireless', builder: 'charging', name: 'Wireless Charging', sku: 'SJK-1510', fits: ['tempo', 'onward'], image: 'image/Options/charge-wireless.jpg' },
        { id: 'el-usb-premium', slot: 'usb', builder: 'charging', name: 'Premium USB-C Charging Port', sku: 'SJK-1178', fits: ['tempo', 'onward', 'villager', 'utility'], image: 'image/Options/charge-usb-c-voltmeter.jpg' },
        { id: 'el-usb-gc', slot: 'usb', builder: 'charging', name: 'GC USB-C Charging Port QC3.0 with Volt Meter', fits: ['tempo', 'onward', 'villager', 'utility'], image: 'image/Options/charge-usb-c-voltmeter.jpg' }
    ] },
    { group: 'Driver Accessories', items: [
        { id: 'drv-wheel', slot: 'steering', builder: 'steering', name: 'Premium Steering Wheel', sku: 'SJK-1355', fits: ['tempo', 'onward'], image: 'image/Options/steering-premium.jpg' },
        { id: 'drv-wheel-scorecard', slot: 'steering', builder: 'steering', name: 'Premium Steering Wheel with Scorecard', sku: 'SJK-1354', fits: ['golf'], image: 'image/Options/steering-scorecard.jpg' },
        { id: 'drv-floormat', builder: 'floorMat', name: 'GC Floor Mat', sku: 'SJK-1375', fits: ['tempo', 'onward', 'villager'], image: 'image/Options/floor-mat-gc.jpg' }
    ] },
    { group: 'Exterior', items: [
        { id: 'ext-fender-3', slot: 'fenders', builder: 'lift', needsLift: true, name: 'Tempo Fenders 3"', sku: 'SJK-1542', fits: ['tempo'], image: 'image/Options/fender-tempo-3.jpg' },
        { id: 'ext-fender-15', slot: 'fenders', builder: 'lift', needsLift: true, name: 'Tempo Fenders 1.5"', fits: ['tempo'], image: 'image/Options/fender-tempo-15.jpg' },
        { id: 'ext-fender-onward', slot: 'fenders', name: 'Onward Fenders', sku: 'SJK-1885', fits: ['onward'], image: 'image/Options/fender-flare-onward.jpg' },
        { id: 'ext-brush-guard', builder: 'lift', name: 'Brush Guard', sku: 'SJK-0119', fits: ['tempo', 'onward', 'utility'], product: 'acc-brush-guard' }
    ] },
    { group: 'Lifted Accessories', items: [
        { id: 'lift-4', slot: 'lift', builder: 'lift', name: '4" Lift Kit', sku: 'SJK-0330', fits: ['tempo'], image: 'image/Options/lift-cc-4.jpg' },
        { id: 'lift-nerf', builder: 'lift', needsLift: true, name: 'Nerf Bar', sku: 'SJK-0377', fits: ['lifted'], image: 'image/Options/nerf-bar.jpg' }
    ] }
];

let quoteAccessories = new Set();
// The model page the accessories were picked on
let quoteAccessoriesSlug = null;

function findAccessory(id) {
    for (const group of ACCESSORY_CATALOG) {
        const item = group.items.find(i => i.id === id);
        if (item) return item;
    }
    return null;
}

// The build the quote came from, when it is for the model selected in the quote form
function quoteBuildFor(productName) {
    const product = findProductRef(productName);
    return quoteBuild && product && quoteBuild.slug === product.slug ? quoteBuild : null;
}

// Accessory groups a cart can still take, looked up by product name (and the build chosen for it): those that
// fit the model, minus what it already comes with, what its build already decides, and lift parts for a cart
// that isn't lifted (by its build, or by a lift kit picked here)
function getCompatibleAccessoryGroups(productName, build = quoteBuildFor(productName)) {
    const product = findProductRef(productName);
    const tags = (product && product.accessoryTags) || [];
    const covered = build ? build.covered : [];
    const lifted = tags.includes('lifted') || (build && build.lifted) || [...quoteAccessories].some(id => (findAccessory(id) || {}).slot === 'lift');
    return ACCESSORY_CATALOG
        .map(g => ({ group: g.group, items: g.items.filter(i =>
            i.fits.some(t => tags.includes(t) || (t === 'lifted' && lifted)) &&
            !(i.includedOn && i.includedOn.some(t => tags.includes(t))) &&
            !(i.notOn && i.notOn.some(t => tags.includes(t))) &&
            !(i.builder && covered.includes(i.builder)) &&
            !(i.needsLift && !lifted)) }))
        .filter(g => g.items.length);
}

// The model page's accessories: what fits the model and isn't already decided in its Equipment and upgrades
function detailAccessoryGroups() {
    const product = currentDetailProduct();
    return product ? getCompatibleAccessoryGroups(product.slug, getBuildDetails()) : [];
}

// The accessory list under "More accessories" (Tempo) or "Accessories" (other models) on the model page
function renderAccessoryPicker() {
    const picker = document.getElementById('detail-accessories');
    if (!picker) return;
    const groups = detailAccessoryGroups();
    // A group whose items are all one kind takes one; a group with a few kinds (side and rear mirrors) one of each
    const onlyOne = g => g.items.length > 1 && g.items.every(i => i.slot && i.slot === g.items[0].slot);
    const oneEach = g => !onlyOne(g) && g.items.some(i => i.slot && g.items.filter(j => j.slot === i.slot).length > 1);
    const focused = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.accId : null;

    picker.innerHTML = (groups.length ? groups.map(g => `
        <fieldset>
            <legend class="text-sm text-ink-2 mb-3">${g.group}${onlyOne(g) ? ' <span class="text-mute">(choose one)</span>' : oneEach(g) ? ' <span class="text-mute">(one of each kind)</span>' : ''}</legend>
            <div class="grid gap-2 ${picker.dataset.cols === '2' ? 'sm:grid-cols-2' : ''}">
            ${g.items.map(item => {
                // The photo on the card, or a plain picture tile until there is one (text only, with an eye button,
                // when OPTION_CARD_PHOTOS is off)
                const image = item.image || (item.product && (PRODUCTS_DATA.find(p => p.slug === item.product) || {}).image);
                return `
                    <label class="flex items-center gap-3 p-2.5 bg-paper border ${quoteAccessories.has(item.id) ? 'border-ink' : 'border-line'} hover:border-ink-2 cursor-pointer">
                        <input type="checkbox" data-acc-id="${item.id}" ${quoteAccessories.has(item.id) ? 'checked' : ''} onchange="toggleQuoteAccessory('${item.id}')" class="w-4 h-4 accent-[#151714] flex-shrink-0">
                        ${OPTION_CARD_PHOTOS ? `<span class="w-16 h-16 bg-stone text-mute flex items-center justify-center overflow-hidden flex-shrink-0">${image ? `<img src="${image}" alt="" loading="lazy" class="max-w-full max-h-full object-contain mix-blend-multiply">` : OPTION_PLACEHOLDER}</span>` : ''}
                        <span class="flex-1 min-w-0 text-sm">
                            <span class="block text-ink">${item.name}</span>
                            ${item.sku ? `<span class="block text-xs text-mute">${item.sku}</span>` : ''}
                        </span>
                        ${OPTION_CARD_PHOTOS ? '' : optionEye(image, item.name).replace('class="opt-eye"', 'class="opt-eye opt-eye-static"')}
                    </label>`;
            }).join('')}
            </div>
        </fieldset>
    `).join('') + '<p class="text-sm text-ink-2">Accessories are paid add-ons. We price them in your quote and confirm fitment.</p>'
        : '<p class="text-sm text-ink-2">No more accessories to add for this build. Tell us anything else you need in the quote notes.</p>');
    if (focused) {
        const again = picker.querySelector(`[data-acc-id="${focused}"]`);
        if (again) again.focus();
    }
}

// After a build or accessory change: drops picks that no longer fit (the build now decides them, or the lift
// kit they need was removed) and redraws the button's count and the open list
function refreshDetailAccessories() {
    const fitting = new Set(detailAccessoryGroups().flatMap(g => g.items.map(i => i.id)));
    quoteAccessories = new Set([...quoteAccessories].filter(id => fitting.has(id)));
    const count = document.getElementById('detail-accessory-count');
    if (count) count.textContent = `(${quoteAccessories.size ? `${quoteAccessories.size} of ${fitting.size} selected` : fitting.size})`;
    renderAccessoryPicker();
}

function toggleQuoteAccessory(id) {
    const item = findAccessory(id);
    if (quoteAccessories.has(id)) quoteAccessories.delete(id);
    else {
        if (item && item.slot) quoteAccessories.forEach(other => { if ((findAccessory(other) || {}).slot === item.slot) quoteAccessories.delete(other); });
        quoteAccessories.add(id);
    }
    refreshDetailAccessories();
}

// Another model chosen in the quote form: the accessories picked for this page's model don't go with it
function onQuoteModelChange() {
    const select = document.getElementById('modal-product-select');
    if (!select || select.value !== quoteAccessoriesSlug) quoteAccessories = new Set();
    renderQuoteSummary();
}

// Swatch colors for every seat option, measured from the seat photos in image/Seats (the vinyl's main
// mid-tone, ignoring the cart frame and studio background). Two- and three-tone seats use a split swatch;
// the FIRST color is the seat's signature color, because the live preview repaints the seat with it.
const TRIM_COLOR_HEX = {
    // Standard Club Car seats (also used by Carryall seats)
    'White': '#ECEBE7', 'Beige': '#B99E85', 'Black': '#2B2A2C', 'Grey': '#AEAFAE', 'Gray': '#AEAFAE',
    // Modern Premium seats
    'Modern Premium Light Beige': '#D2BFAF', 'Premium Camello': '#B9845F', 'Modern Premium Black': '#2D2E2E',
    'Premium Black and Grey': 'linear-gradient(135deg, #2D2E2E 50%, #9A9693 50%)',
    'Modern Premium Grey': '#ABABAB',
    // Elite and Classic Premium seats
    'Elite Bright White': '#E4E5E8', // the seat is white all over; the black in the photo is the cart base
    'Premium Light Beige': '#D0BEA8', 'Premium Off White': '#E6E2DA', 'Premium Black': '#2E2D2D', 'Premium Grey': '#C1C1C1',
    'Premium Camello & Light Beige': 'linear-gradient(135deg, #AA7E5A 50%, #D7BBA2 50%)',
    'Premium Camello & Off White': 'linear-gradient(135deg, #AC7D58 50%, #E3DAD0 50%)',
    'Premium Light Beige & Off White': 'linear-gradient(135deg, #D0BEA8 50%, #E6E2DA 50%)',
    'Premium Camello (Special Promo)': '#AD8E6F',
    'Premium Black and Grey (Special Promo)': 'linear-gradient(135deg, #2A2A2A 50%, #8C8C8C 50%)',
    // High-back seats
    'High-Back Sport Black Carbon Fiber with Silver Inlay': 'linear-gradient(135deg, #2A2928 60%, #C1BFBC 60%)',
    'High-Back Luxury Honey Beige with Black Inlay': 'linear-gradient(135deg, #CF955A 60%, #1C1B1D 60%)',
    // Briar Brown is one colour all over (no inlay); the dark red in its photo is the cart body, not the seat
    'High-Back Luxury Briar Brown': '#7D6152',
    // Premium GC seats. Tsunami: mostly black, a coloured side panel and a silver stripe (see the seat photos).
    // Bands are roughly in the photo's proportions, colour panel first so the preview shows the option's colour.
    'Tsunami Silver Red & Black': 'linear-gradient(135deg, #B83F33 40%, #36352F 40% 82%, #B5B3AC 82%)',
    'Tsunami Silver Grey & Black': 'linear-gradient(135deg, #5B5955 40%, #2B2A27 40% 82%, #BDB9B0 82%)',
    'Tsunami Silver Blue & Black': 'linear-gradient(135deg, #3A3D72 40%, #363533 40% 82%, #B8B4AC 82%)',
    // GC arm-rest seats. The sheet's "GC Beige" photo is a caramel tan, so its swatch follows the photo.
    'GC White with Arm Rest': '#E8E9EC', 'GC Beige with Arm Rest': '#D9976C', 'GC Dark Brown with Arm Rest': '#765850',
    'Coffee Brown Ventilated Premium Seats': '#5A3A28', // no photo yet; approximate
    'GC Black Premium Seat': '#232324' // no photo yet; approximate
};

// Canopy swatches are kept separate from seats: a beige canopy is a lighter, greyer beige than a beige seat.
// Measured from the canopies in the cart photos. CC = Club Car canopy, CN = non-Club Car canopy.
const CANOPY_COLOR_HEX = {
    'White': '#E8E8E5', 'Beige': '#C8BBA2', 'Black': '#2E302F',
    'White CC': '#E8E8E5', 'Beige CC': '#C8BBA2', 'Black CC': '#2E302F', 'Black CN': '#333436',
    'White Long Canopy': '#E8E8E5', 'Beige Long Canopy': '#C8BBA2', 'Black Long Canopy': '#2E302F',
    // The Versions document's 80" GC canopy is the black non-Club Car canopy ("Black CN" in the earlier sheet)
    '80" GC Canopy': '#333436'
};

// Striped and two-tone seats: the live preview paints these as vertical bands across the seat instead of
// one colour (on photos with a single bench seat).
// Read left to right off the Tsunami seat photos: black bolster, colour panel, silver stripe, black centre,
// then the same mirrored. `to` is where each band ends, as a fraction of the seat's width.
function tsunamiBands(panel, silver, black) {
    return [
        { hex: black, to: 0.12 }, { hex: panel, to: 0.3 }, { hex: silver, to: 0.38 }, { hex: black, to: 0.62 },
        { hex: silver, to: 0.7 }, { hex: panel, to: 0.88 }, { hex: black, to: 1 }
    ];
}
// Two-tone premium seats (see the seat photos): each half of the bench has a centre panel in one colour,
// framed by outer bolsters in the other.
function twoToneBands(outer, center) {
    return [
        { hex: outer, to: 0.1 }, { hex: center, to: 0.42 }, { hex: outer, to: 0.58 },
        { hex: center, to: 0.9 }, { hex: outer, to: 1 }
    ];
}
const SEAT_PATTERNS = {
    'Tsunami Silver Red & Black': tsunamiBands('#B83F33', '#B5B3AC', '#36352F'),
    'Tsunami Silver Grey & Black': tsunamiBands('#5B5955', '#BDB9B0', '#2B2A27'),
    'Tsunami Silver Blue & Black': tsunamiBands('#3A3D72', '#B8B4AC', '#363533'),
    'Premium Black and Grey': twoToneBands('#2D2E2E', '#9A9693'),
    'Premium Black and Grey (Special Promo)': twoToneBands('#2A2A2A', '#8C8C8C'),
    'Premium Camello & Light Beige': twoToneBands('#AA7E5A', '#D7BBA2'),
    'Premium Camello & Off White': twoToneBands('#AC7D58', '#E3DAD0'),
    'Premium Light Beige & Off White': twoToneBands('#D0BEA8', '#E6E2DA'), // no photo; same layout assumed
    'High-Back Sport Black Carbon Fiber with Silver Inlay': twoToneBands('#2A2928', '#C1BFBC'),
    'High-Back Luxury Honey Beige with Black Inlay': twoToneBands('#CF955A', '#1C1B1D')
};

// Swatch value for a seat or canopy option. Seat names from the Versions document use the swatch of the
// matching seat (SEAT_ALIASES); a Tempo canopy takes the color named in it ("2 Pass Canopy Beige").
function getTrimHex(type, option) {
    if (!option) return null;
    option = visualName(type === 'canopy' ? 'canopy' : 'seat', option);
    if (type !== 'canopy') return TRIM_COLOR_HEX[SEAT_ALIASES[option] || option] || null;
    if (CANOPY_COLOR_HEX[option]) return CANOPY_COLOR_HEX[option];
    const word = (option.match(/\b(White|Beige|Black)\b/) || [])[1];
    return word ? CANOPY_COLOR_HEX[word] : null;
}

function getSeatPattern(option) {
    option = visualName('seat', option);
    return option ? SEAT_PATTERNS[SEAT_ALIASES[option] || option] || null : null;
}

// Current color choices on the vehicle page; reset each time a vehicle page renders
let detailBuild = { body: null, seat: null, canopy: null };

// Refreshes the "your build" pills shown on top of the color preview
function updateDetailBuildSummary() {
    const summary = document.getElementById('detail-build-summary');
    if (!summary) return;
    const product = PRODUCTS_DATA.find(p => p.slug === currentSlug);
    const bodyHex = product && detailBuild.body
        ? (getProductBodyColors(product).find(c => c.name === detailBuild.body) || {}).hex
        : null;
    const pill = (label, value, hex) => value ? `
        <span class="build-chip"><span class="detail-trim-dot" style="background:${hex}"></span><span class="text-ink-2">${label}</span> <span class="text-ink font-medium">${shownName(value)}</span></span>` : '';
    summary.innerHTML = pill('Body', detailBuild.body, bodyHex)
        + pill('Seat', detailBuild.seat, getTrimHex('seat', detailBuild.seat))
        + pill('Canopy', detailBuild.canopy, getTrimHex('canopy', detailBuild.canopy));
    updateDetailPreview();
    updateBuildPanel();
    // the paint photo follows the body chosen, whatever changed it (a build change too)
    const paint = document.getElementById('detail-paint-photo');
    if (paint) paint.innerHTML = paintPhotoHtml(detailBuild.body);
    if (typeof pageTextRedrawn === 'function') pageTextRedrawn();
}

// MAGNIFIER on the color preview: a round lens that follows the mouse over the photo, showing it COLOR_LENS_ZOOM
// times larger. On touch screens the photo still scrolls the page, so the lens only follows a finger once the
// magnifier button is on (it then holds the photo still under the finger).
const COLOR_LENS_ZOOM = 2.5;

function toggleColorLens() {
    const frame = document.querySelector('.colors-fit-frame');
    if (!frame) return;
    const on = frame.classList.toggle('color-lens-on');
    if (on) focusColorPart(null);
    const btn = document.getElementById('color-lens-toggle');
    if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (!on) hideColorLens();
}

// ==========================================
// CART DEPTH: gives the builder's cart photo depth. Each cart photo has a depth map (image/depth/, same file
// name; white = near, made once from the photo by a depth-estimation model). A canvas over the photo redraws it
// with near parts shifted one way and far parts the other, following the pointer across the Colors section, so
// the cart seems to turn a little. Phones get a slow sway instead. The photo itself stays in place underneath
// (invisible): the magnifier and the zoom-to-part still work from it, and the cart holds still while the pointer
// is on the photo so the magnifier matches. Not started for reduced motion, without WebGL, or for a photo with no
// depth map: the plain photo shows as before.
// ==========================================
let detailDepth = null;

// The depth map for the photo the preview is showing (repaints keep their base photo's shape)
function detailDepthSrc(img) {
    const product = currentDetailProduct();
    if (!product) return null;
    const key = detailPreviewKey(product);
    const shown = img.getAttribute('src') || '';
    const photo = shown.startsWith('data:') ? (hasLiveColorPreview(key) ? COLOR_PREVIEW[key].base : null) : shown;
    if (!photo) return null;
    const name = decodeURIComponent(photo.split('/').pop()).replace(/\.(png|jpe?g)(\.webp)?$/i, '');
    return `image/depth/${name}.jpg`;
}

function initDetailDepth() {
    if (detailDepth) detailDepth.stop();
    detailDepth = null;
    const img = document.getElementById('detail-color-img');
    const section = document.getElementById('colors');
    if (!img || !section || !window.WebGLRenderingContext || !window.IntersectionObserver) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const frame = img.parentElement;
    const canvas = document.createElement('canvas');
    canvas.className = 'absolute inset-0 w-full h-full mix-blend-multiply pointer-events-none';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.hidden = true;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return;
    img.after(canvas);

    const compile = (type, source) => { const s = gl.createShader(type); gl.shaderSource(s, source); gl.compileShader(s); return s; };
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, 'attribute vec2 at; varying vec2 uv; void main() { uv = at * 0.5 + 0.5; gl_Position = vec4(at, 0.0, 1.0); }'));
    // box: where the photo sits in the canvas (object-contain). The depth is read twice so edges land cleanly
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, `
        precision mediump float;
        uniform sampler2D photo, depth;
        uniform vec2 shift;
        uniform vec4 box;
        varying vec2 uv;
        void main() {
            vec2 p = (uv - box.xy) / box.zw;
            vec2 q = p + shift * (texture2D(depth, p).r - 0.5);
            q = p + shift * (texture2D(depth, q).r - 0.5);
            bool outside = p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0 || q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0;
            // A cut-out photo's transparent backdrop is laid on white (multiplied into the page, white is the page)
            vec4 c = texture2D(photo, q);
            gl_FragColor = outside ? vec4(1.0) : vec4(mix(vec3(1.0), c.rgb, c.a), 1.0);
        }`));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { canvas.remove(); return; }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(program, 'at');
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    const texture = unit => {
        const t = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, t);
        [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(w => gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE));
        [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(f => gl.texParameteri(gl.TEXTURE_2D, f, gl.LINEAR));
        return t;
    };
    texture(0);
    texture(1);
    gl.uniform1i(gl.getUniformLocation(program, 'photo'), 0);
    gl.uniform1i(gl.getUniformLocation(program, 'depth'), 1);
    const uShift = gl.getUniformLocation(program, 'shift'), uBox = gl.getUniformLocation(program, 'box');
    // RGBA (2026-11-16): taken as RGB, a cut-out photo's transparent backdrop came out black
    const upload = (unit, source) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source); };

    let depthSrc = null, depthReady = false, photoReady = false, stopped = false, running = false, onScreen = false, drawn = null;
    const show = on => { canvas.hidden = !on; img.style.opacity = on ? '0' : ''; };

    // Each time the photo changes (a repaint, another build): take it as the texture, and its depth map if new
    const onPhoto = () => {
        if (stopped || !img.naturalWidth) return;
        try { upload(0, img); photoReady = true; } catch (err) { photoReady = false; }
        const src = detailDepthSrc(img);
        if (src !== depthSrc) {
            depthSrc = src;
            depthReady = false;
            if (src) {
                const map = new Image();
                map.onload = () => { if (!stopped && depthSrc === src) { upload(1, map); depthReady = true; draw(); } };
                map.src = src;
            }
        }
        draw();
    };

    const target = { x: 0, y: 0 }, eased = { x: 0, y: 0 };
    const draw = () => {
        if (!photoReady || !depthReady) { show(false); return; }
        const w = img.clientWidth, h = img.clientHeight, ratio = Math.min(window.devicePixelRatio || 1, 2);
        if (!w || !h) return;
        if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
            canvas.width = Math.round(w * ratio);
            canvas.height = Math.round(h * ratio);
            gl.viewport(0, 0, canvas.width, canvas.height);
        }
        const scale = Math.min(w / img.naturalWidth, h / img.naturalHeight);
        const bw = img.naturalWidth * scale / w, bh = img.naturalHeight * scale / h;
        gl.uniform4f(uBox, (1 - bw) / 2, (1 - bh) / 2, bw, bh);
        gl.uniform2f(uShift, eased.x * 0.026, eased.y * -0.014); // more than this tears thin parts (struts) from what is behind them
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        // The zoom-to-part moves the photo: the canvas follows it
        canvas.style.transform = img.style.transform;
        canvas.style.transformOrigin = img.style.transformOrigin;
        canvas.style.transition = getComputedStyle(img).transition;
        show(true);
    };

    const fine = window.matchMedia('(pointer: fine)').matches;
    const onMove = e => {
        if (frame.contains(e.target)) { target.x = target.y = 0; return; } // still under the magnifier
        const r = frame.getBoundingClientRect();
        target.x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / r.width));
        target.y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / r.height));
    };
    const onLeave = () => { target.x = target.y = 0; };
    if (fine) {
        section.addEventListener('pointermove', onMove);
        section.addEventListener('pointerleave', onLeave);
    }

    const loop = () => {
        if (!running || !canvas.isConnected) { running = false; return; }
        if (!fine) { const t = performance.now() / 1000; target.x = Math.sin(t * 0.7) * 0.6; target.y = Math.sin(t * 0.45) * 0.3; }
        eased.x += (target.x - eased.x) * 0.07;
        eased.y += (target.y - eased.y) * 0.07;
        // Redraw when the cart has moved, the frame was resized or the zoom-to-part changed
        const state = `${eased.x.toFixed(3)} ${eased.y.toFixed(3)} ${img.clientWidth} ${img.style.transform}`;
        if (state !== drawn) { drawn = state; draw(); }
        requestAnimationFrame(loop);
    };
    const update = () => {
        const should = onScreen && !document.hidden && !stopped;
        if (should && !running) { running = true; requestAnimationFrame(loop); }
        if (!should) running = false;
    };
    const observer = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); });
    observer.observe(frame);
    document.addEventListener('visibilitychange', update);
    img.addEventListener('load', onPhoto);
    canvas.addEventListener('webglcontextlost', () => { photoReady = false; show(false); });
    if (img.complete) onPhoto();

    detailDepth = {
        stop() {
            stopped = true;
            running = false;
            observer.disconnect();
            document.removeEventListener('visibilitychange', update);
            img.removeEventListener('load', onPhoto);
            section.removeEventListener('pointermove', onMove);
            section.removeEventListener('pointerleave', onLeave);
            show(false);
            canvas.remove();
        }
    };
}

function hideColorLens() {
    const lens = document.getElementById('color-lens');
    if (lens) lens.classList.add('hidden');
}

function moveColorLens(e) {
    if (e.pointerType !== 'mouse' && !e.currentTarget.classList.contains('color-lens-on')) return;
    const img = document.getElementById('detail-color-img');
    const lens = document.getElementById('color-lens');
    if (!img || !lens || !img.naturalWidth) return;
    // Where the photo is drawn inside the img box (object-contain)
    const box = img.getBoundingClientRect();
    const scale = Math.min(box.width / img.naturalWidth, box.height / img.naturalHeight);
    const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
    const x = e.clientX - (box.left + (box.width - w) / 2), y = e.clientY - (box.top + (box.height - h) / 2);
    if (x < 0 || y < 0 || x > w || y > h) { hideColorLens(); return; }
    if (lens.dataset.src !== img.src) { lens.style.backgroundImage = `url("${img.src}")`; lens.dataset.src = img.src; }
    const size = lens.offsetWidth || 160;
    const frame = lens.parentElement.getBoundingClientRect();
    lens.style.backgroundSize = `${w * COLOR_LENS_ZOOM}px ${h * COLOR_LENS_ZOOM}px`;
    lens.style.backgroundPosition = `${size / 2 - x * COLOR_LENS_ZOOM}px ${size / 2 - y * COLOR_LENS_ZOOM}px`;
    // Kept inside the frame (which clips); a finger would cover the lens, so on touch it sits above the finger
    const clamp = (v, max) => Math.max(0, Math.min(max - size, v));
    lens.style.left = `${clamp(e.clientX - frame.left - size / 2, frame.width)}px`;
    lens.style.top = `${clamp(e.clientY - frame.top - size / 2 - (e.pointerType === 'mouse' ? 0 : size * 0.7), frame.height)}px`;
    lens.classList.remove('hidden');
}

// FOCUS on the color preview: picking a seat or canopy color zooms gently onto that part (its place in the photo
// comes from the photo's paint map, recolor.js), so the change is easy to see; picking a body color shows the whole
// cart again. The magnifier works on the whole photo, so turning it on shows the whole cart too.
// (2026-12-04, the user's choice) off on every cart: the photo stays still, the magnifier stays (was seat 1.45, canopy 1.35)
const COLOR_FOCUS_ZOOM = {};
let colorFocusPart = null;

function focusColorPart(part) {
    colorFocusPart = COLOR_FOCUS_ZOOM[part] ? part : null;
    applyColorFocus();
}

// The part's box in the photo, as fractions (most of its pixels: a stray speck doesn't stretch it)
async function colorPartBox(part) {
    const product = currentDetailProduct();
    if (!product || typeof recolorRegionCache === 'undefined') return null;
    const key = detailPreviewKey(product);
    const region = recolorRegionCache[key] && recolorRegionCache[key][part];
    if (!region || !region.idx || !region.idx.length) return null;
    if (!region.focusBox) {
        const base = await loadRecolorBase(COLOR_PREVIEW[key].base);
        const xs = region.idx.map(i => i % base.w).sort((a, b) => a - b), ys = region.idx.map(i => Math.floor(i / base.w)).sort((a, b) => a - b);
        const at = (list, q) => list[Math.floor((list.length - 1) * q)];
        region.focusBox = { x0: at(xs, 0.02) / base.w, x1: at(xs, 0.98) / base.w, y0: at(ys, 0.02) / base.h, y1: at(ys, 0.98) / base.h };
    }
    return region.focusBox;
}

async function applyColorFocus() {
    const img = document.getElementById('detail-color-img');
    if (!img) return;
    const part = colorFocusPart;
    const box = part ? await colorPartBox(part) : null;
    if (part !== colorFocusPart) return; // a newer pick came in meanwhile
    if (!box || !img.naturalWidth) { img.style.transform = ''; return; }
    // Where the photo is drawn in the img box (object-contain), untransformed
    const W = img.clientWidth, H = img.clientHeight;
    const fit = Math.min(W / img.naturalWidth, H / img.naturalHeight);
    const w = img.naturalWidth * fit, h = img.naturalHeight * fit, offX = (W - w) / 2, offY = (H - h) / 2;
    const b = { x0: offX + box.x0 * w, x1: offX + box.x1 * w, y0: offY + box.y0 * h, y1: offY + box.y1 * h };
    // Zoomed no more than keeps the whole part in view (with a margin)
    const s = Math.max(1, Math.min(COLOR_FOCUS_ZOOM[part], (W * 0.94) / (b.x1 - b.x0), (H * 0.94) / (b.y1 - b.y0)));
    // The part centred, then moved only as far as needed to keep it in view, never past the photo's edges
    const place = (lo, hi, size) => {
        let t = size / 2 - s * (lo + hi) / 2;
        t = Math.max(t, size * 0.03 - s * lo - 0); // top / left of the part stays in view
        t = Math.min(t, size * 0.97 - s * hi);    // bottom / right too
        return Math.min(0, Math.max(size - s * size, t));
    };
    img.style.transformOrigin = '0 0';
    img.style.transform = `translate(${place(b.x0, b.x1, W)}px, ${place(b.y0, b.y1, H)}px) scale(${s})`;
}

function hasLiveColorPreview(slug) {
    return typeof COLOR_PREVIEW !== 'undefined' && !!COLOR_PREVIEW[slug];
}

let detailPreviewToken = 0;
// Browsers block reading image pixels on pages opened as local files (file://), so the repaint only works
// when the site is served from a web address (GitHub Pages or a local server).
let livePreviewAvailable = location.protocol !== 'file:';

// Repaints the color preview photo for the current body / seat / canopy choices (see recolor.js)
// The photo the color preview repaints: on Golfer 2 / 2+2, the photo of the chosen build (Golfer, Scratch or
// Pro); on other models, the model's studio photo (the same engine as the homepage preview)
// A Tsunami seat (striped, with headrests): previewed on a photo with Tsunami seats. Black & Gray is two-tone but a
// Classic Premium seat (2026-12-01)
const seatIsTsunami = name => /tsunami/i.test(visualName('seat', name || '') || name || '');
// A Classic Premium seat: GC Black, Camello, Black & Gray (2026-12-01)
const seatIsClassic = name => /gc black|camello|classic|black (&|and) gr/i.test(visualName('seat', name || '') || name || '');

function detailPreviewKey(product) {
    const key = `${product.slug}:${detailBuild.level}`;
    if (!hasLiveColorPreview(key)) return product.slug;
    // A one-color seat on a build photographed with a striped seat shows on its plain-seat photo, when it has one
    const plain = COLOR_PREVIEW[key].plainSeatPhoto;
    // a Classic Premium seat (GC Black) on a build photographed without one: a photo with Classic seats, when it has one
    const classic = COLOR_PREVIEW[key].classicSeatPhoto;
    if (classic && detailBuild.seat && seatIsClassic(detailBuild.seat)) return classic;
    if (plain && detailBuild.seat && !seatIsTsunami(detailBuild.seat)) return plain;
    // and a patterned seat on a build photographed with a plain one shows on a photo with real patterned seats, when it has one
    const pattern = COLOR_PREVIEW[key].patternSeatPhoto;
    return pattern && detailBuild.seat && seatIsTsunami(detailBuild.seat) ? pattern : key;
}

function updateDetailPreview() {
    const product = PRODUCTS_DATA.find(p => p.slug === currentSlug);
    if (!product || !livePreviewAvailable) return;
    const key = detailPreviewKey(product);
    if (!hasLiveColorPreview(key)) return;
    const body = getProductBodyColors(product).find(c => c.name === detailBuild.body);
    // On a build photo, parts still in the photo's own colors stay exactly as photographed (a stand-in photo
    // brings its own colors)
    const look = (key !== product.slug && (COLOR_PREVIEW[key].look || (product.buildLooks && product.buildLooks[detailBuild.level]))) || {};
    const keep = part => key !== product.slug && (!detailBuild[part] || detailBuild[part] === look[part]);
    // A Tempo photo that isn't the build's own (the Lifestyle 2+2 and 4+2 photos, 2026-11-26): before a seat or canopy is
    // picked, the build's own one is shown (the 4+2 photo's black seats and white roof aren't the build's)
    const li = isTempoVersion(product) ? detailLevelIndex(product) : null;
    const own = part => detailBuild[part] || (li != null && key === product.slug ? catalogDefault(product, li, part)
        || ((part === 'seat' ? tempoSeatNames(product, li) : tempoCanopyNames(product, li)) || [])[0] : null);
    const token = ++detailPreviewToken;
    renderCartPreview(key, {
        body: keep('body') ? null : (body ? body.hex : null),
        seat: keep('seat') ? null : getTrimHex('seat', own('seat')),
        seatBands: keep('seat') ? null : getSeatPattern(own('seat')),
        seatStriped: keep('seat') ? null : seatIsTsunami(own('seat')),
        seatClassic: keep('seat') ? null : seatIsClassic(own('seat')),
        canopy: keep('canopy') ? null : getTrimHex('canopy', own('canopy'))
    }).then(url => {
        // Ignore results from an older click that finished after a newer one
        if (!url || token !== detailPreviewToken) return;
        const img = document.getElementById('detail-color-img');
        if (img) img.src = url;
        // The part's place is known once its paint map has loaded (the first repaint)
        if (colorFocusPart) applyColorFocus();
        const note = document.getElementById('detail-color-photo-note');
        if (note) {
            note.textContent = 'Color preview · final finish may vary';
            note.classList.remove('hidden');
        }
    }).catch(err => {
        // Preview can't be drawn here: stop trying and fall back to real color photos
        livePreviewAvailable = false;
        console.warn('Color preview unavailable; open the site from a web address to enable it.', err);
        const body = getProductBodyColors(product).find(c => c.name === detailBuild.body);
        const img = document.getElementById('detail-color-img');
        if (img) img.src = (body && body.image) || (product.buildPhotos && product.buildPhotos[detailBuild.level]) || product.image;
    });
}

// Seat / canopy color buttons: same active-state behaviour as the body swatches
function selectDetailTrim(type, value, fromVisitor) {
    if (fromVisitor) { detailBuild.colorsPicked = true; focusColorPart(type); }
    detailBuild[type] = value;
    document.querySelectorAll(`.detail-trim[data-type="${type}"]`).forEach(btn => {
        const active = btn.dataset.value === value;
        btn.classList.toggle('detail-trim-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    const label = document.getElementById(`detail-${type}-name`);
    if (label) label.textContent = shownName(value);
    if (type === 'seat') updateSeatPhoto(value);
    if (type === 'seat' && detailBuild.options && detailBuild.options.flipSeat) {
        const product = currentDetailProduct();
        if (product && isTempoVersion(product)) { fixTempoSubChoices(product, detailLevelIndex(product), detailBuild.options); refreshTempoOptions(); }
    }
    updateDetailBuildSummary();
}

// Shows the real photo(s) of the chosen seat under the seat picker; hidden when the seat has no photo
function updateSeatPhoto(value) {
    const panel = document.getElementById('detail-seat-photo');
    if (!panel) return;
    const product = PRODUCTS_DATA.find(p => p.slug === currentSlug);
    const family = product && COLOR_FAMILIES[product.colorFamily];
    // A 2-seater has only the front seat (2026-11-19): the rear seat's photo is left out
    const twoSeat = product && String(product.layout || '') === '2';
    const photos = getSeatPhotos(family && family.seatGroups, value).slice(0, twoSeat ? 1 : undefined);
    panel.classList.toggle('hidden', !photos.length);
    if (!photos.length) return;
    const labels = photos.length > 1 ? ['Front seat', 'Rear seat'] : twoSeat ? ['Front seat'] : [''];
    panel.querySelector('.seat-photo-grid').innerHTML = photos.map((src, i) => `
        <figure class="seat-photo">
            <img src="${src}" alt="${value}${labels[i] ? ' ' + labels[i].toLowerCase() : ''}" loading="lazy">
            ${labels[i] ? `<figcaption>${labels[i]}</figcaption>` : ''}
        </figure>
    `).join('');
    panel.querySelector('.seat-photo-name').textContent = value;
}

let detailTabObserver = null;

function isMeaningful(value) {
    return value && value !== 'N/A';
}

// Groups the flat product fields into BYD-style specification tables
// Club Car spec sheets from the sales team, copied as written (a model's specSheet names its sheet; the Golfer
// and Lifestyle versions of a cart share one)
const SPEC_POWER_TEMPO = [['Power Source', 'Battery Powered'], ['Horsepower', '3.3 HP'], ['Battery', 'Six (6) 8-volt, single-point watering'], ['Charger', '48 VDC, 13.5-amp DC high frequency'], ['Speed Range', 'Varies; 15 mph max. (24.1 kph)']];
const SPEC_BRAKES_TEMPO = [['Brakes', 'Self-Adjusting Rear Wheel Mechanical drum'], ['Park Brake', 'Foot Operated, Multi Lock']];
const SPEC_SHEETS = {
    'tempo-base': [
        { title: 'Power', rows: SPEC_POWER_TEMPO },
        { title: 'Steering', rows: [['Steering', 'Self-adjusting rack and pinion'], ['Suspension', 'Independent Leaf Spring with Hydraulics'], ['Turn Radius', '2,641 mm'], ['Clearance', '114.3 mm']] },
        { title: 'Brakes', rows: SPEC_BRAKES_TEMPO },
        { title: 'Body and Tires', rows: [['Body Finish', 'Molded-in-Color'], ['Tires', 'Kenda Hole N-1 18x8.5-8']] },
        { title: 'Dimensions & Weights', rows: [['Overall Length', '2320 mm'], ['Overall Height', '1740 mm'], ['Overall Width', '1290.3 mm'], ['Wheelbase', '1740 mm'], ['Curb Weight', '410 kg']] }
    ],
    'tempo-2-2': [
        { title: 'Power', rows: SPEC_POWER_TEMPO },
        { title: 'Steering', rows: [['Steering', 'Self-adjusting rack and pinion'], ['Suspension', 'Independent Leaf Spring with Hydraulics'], ['Turn Radius', '2,641 mm'], ['Clearance', '114.3 mm']] },
        { title: 'Brakes', rows: SPEC_BRAKES_TEMPO },
        { title: 'Body and Tires', rows: [['Body Finish', 'Molded-in-Color'], ['Tires', 'Kenda Hole N-1 18x8.5-8']] },
        { title: 'Dimensions & Weights', rows: [['Overall Length', '2568 mm'], ['Overall Height', '1265 mm'], ['Overall Width', '1290.3 mm'], ['Wheelbase', '1709.4 mm'], ['Curb Weight', '410 kg']] }
    ],
    'club-car-4': [
        { title: 'Power', rows: SPEC_POWER_TEMPO },
        { title: 'Steering', rows: [['Steering', 'Self-adjusting rack and pinion'], ['Suspension', 'Independent Leaf Spring with Hydraulics'], ['Turn Radius', '5303.5 mm'], ['Clearance', '114.3 mm']] },
        { title: 'Brakes', rows: SPEC_BRAKES_TEMPO },
        { title: 'Body and Tires', rows: [['Body Finish', 'Molded-in-Color'], ['Tires', 'Kenda Pro Tour 205/50-10']] },
        { title: 'Dimensions & Weights', rows: [['Overall Length', '3658 mm'], ['Overall Height', '1753 mm'], ['Overall Width', '1270 mm'], ['Wheelbase', '2565.4 mm'], ['Curb Weight', '485.3 kg']] }
    ],
    'club-car-4-2': [
        { title: 'Power', rows: SPEC_POWER_TEMPO },
        { title: 'Steering', rows: [['Steering', 'Self-adjusting rack and pinion'], ['Suspension', 'Independent Leaf Spring with Hydraulics'], ['Turn Radius', '5303.5 mm'], ['Clearance', '114.3 mm']] },
        { title: 'Brakes', rows: SPEC_BRAKES_TEMPO },
        { title: 'Body and Tires', rows: [['Body Finish', 'Molded-in-Color'], ['Tires', 'Kenda Hole N-1 18x8.5-8']] },
        { title: 'Dimensions & Weights', rows: [['Overall Length', '3658 mm'], ['Overall Height', '1753 mm'], ['Overall Width', '1270 mm'], ['Wheelbase', '2565.4 mm'], ['Curb Weight', '533.4 kg']] }
    ],
    // The sheet leaves Tires blank
    'transporter-4': [
        { title: 'Power', rows: [['Power Source', '48 VDC'], ['Horsepower', '3.7 HP'], ['Battery', 'Eight (8) 6-volt Flooded Lead Acid'], ['Charger', 'DELTAQ Quip (1kw high frequency)'], ['Speed Range', 'Varies; 17 mph max. (27.3 kph)']] },
        { title: 'Steering', rows: [['Steering', 'Self-adjusting rack and pinion'], ['Suspension', 'Independent Leaf Spring with Hydraulics'], ['Turn Radius', '5303.5 mm'], ['Clearance', '142mm']] },
        { title: 'Brakes', rows: [['Brakes', '4 Wheel Mechanical drum'], ['Park Brake', 'Foot Operated, Multi Lock']] },
        { title: 'Body and Tires', rows: [['Body Finish', 'Armorflex']] },
        { title: 'Dimensions & Weights', rows: [['Overall Length', '3561 mm'], ['Overall Height', '1196 mm'], ['Overall Width', '1270 mm'], ['Wheelbase', '2517.14 mm'], ['Curb Weight', '680 kg']] }
    ]
};

// One value from a model's spec sheet ('Horsepower', 'Curb Weight'), or undefined
function specSheetValue(product, label) {
    const row = (SPEC_SHEETS[product.specSheet] || []).flatMap(g => g.rows).find(([k]) => k === label);
    return row && row[1];
}

function getDetailSpecGroups(product) {
    // Accessories reuse vehicle field names for unrelated data, so only their own spec table applies
    if (product.category === 'Accessories') {
        return [{ title: 'Specifications', rows: Object.entries(product.specs || {}) }];
    }
    // A model's own copy of its spec sheet, when it was edited in the admin
    const sheet = product.specGroups || SPEC_SHEETS[product.specSheet];
    // ("Engine" is shown as "Power Source", also on a sheet edited in the admin before: the website audit, 2026-11-30)
    if (sheet) return [...sheet.map(g => ({ ...g, rows: g.rows.map(([k, v]) => [k === 'Engine' ? 'Power Source' : k, v]) })), { title: 'Capacity', rows: [['Seating', product.seating]] }];
    const groups = [
        { title: 'Performance', rows: [['Range', product.range], ['Top Speed', product.speed], ['Powertrain', product.powertrain]] },
        { title: 'Battery & Charging', rows: [['Battery', product.battery], ['Charging Time', product.chargingTime]] },
        { title: 'Capacity', rows: [['Seating', product.seating]] },
        { title: 'Technical', rows: Object.entries(product.specs || {}) }
    ];
    return groups
        .map(g => ({ ...g, rows: g.rows.filter(([, v]) => isMeaningful(v)) }))
        .filter(g => g.rows.length);
}

function selectDetailColor(index, fromVisitor) {
    if (fromVisitor) { detailBuild.colorsPicked = true; focusColorPart(null); }
    const product = PRODUCTS_DATA.find(p => p.slug === currentSlug);
    if (!product) return;
    const color = detailBodyColors(product)[index];
    if (!color) return;

    document.querySelectorAll('.detail-swatch').forEach((el, i) => {
        el.classList.toggle('detail-swatch-active', i === index);
        el.setAttribute('aria-checked', String(i === index));
    });
    const label = document.getElementById('detail-color-name');
    if (label) label.textContent = color.name;
    const paint = document.getElementById('detail-paint-photo');
    if (paint) paint.innerHTML = paintPhotoHtml(color.name);
    document.querySelectorAll('[data-color-tier]').forEach(p => { p.dataset.pick = p.parentElement.querySelector('.detail-swatch-active') ? color.name : ''; });
    const quoteBtn = document.getElementById('detail-color-quote');
    if (quoteBtn) quoteBtn.dataset.color = color.name;
    // Show the real photo for this color when we have one. Carts with a live preview are then repainted by
    // updateDetailPreview(); if that can't run (e.g. the page was opened from a local file), this photo stays.
    if (!hasLiveColorPreview(detailPreviewKey(product)) || !livePreviewAvailable) {
        const img = document.getElementById('detail-color-img');
        if (img) img.src = color.image || (product.buildPhotos && product.buildPhotos[detailBuild.level]) || product.image;
        const note = document.getElementById('detail-color-photo-note');
        if (note) {
            note.textContent = 'Photo shows a standard finish';
            note.classList.toggle('hidden', !!color.image);
        }
    }
    detailBuild.body = color.name;
    updateDetailBuildSummary();
}

// A lifted cart needs its wheels chosen before it's quoted or saved (2026-12-02)
function liftWheelsMissing() {
    const product = currentDetailProduct();
    const o = detailBuild.options || {};
    if (!product || !isTempoVersion(product) || !o.lift || o.wheels) return false;
    showToast('Choose the wheels and tires for your lifted cart first.');
    const box = document.querySelector('#detail-options [data-opt-key^="wheels:"]');
    if (box) box.closest('.opt-group, .opt-subpanel, .opt-section')?.scrollIntoView({ block: 'center' });
    return true;
}

function requestQuoteInColor() {
    if (liftWheelsMissing()) return;
    const product = PRODUCTS_DATA.find(p => p.slug === currentSlug);
    if (product) openQuoteModal(product.slug);
}

// Tempo pages keep Equipment and upgrades hidden until "Next section" is pressed (the user's choice, 2026-11-11).
// Holds the slug of the model page it was opened on, so it stays open while that page re-renders
let detailOptionsOpen = null;

// While it's open the steps above it are hidden, so the page can't be scrolled back up into them (2026-12-03,
// the user's choice); Back, or any link to an earlier section, closes it again
function showDetailOptions() {
    detailOptionsOpen = currentSlug;
    const section = document.getElementById('options');
    if (!section) return;
    section.hidden = false;
    section.classList.remove('is-review');
    document.querySelectorAll('[data-pre-options]').forEach(el => { el.hidden = true; });
    updateBuildPanel();
    applyOptionTab();
    scrollToDetailSection('options');
}

// PHONE VIEW of Equipment and upgrades (2026-12-07, the user's mockup): the choices under tabs, and Your build on a
// review screen of its own. Every choice carries its tab (data-opt-tab); only the phone styles hide the other tabs'
const isPhoneView = () => !!(window.matchMedia && window.matchMedia('(max-width: 767px)').matches);
const OPTION_TABS = [['body', 'Body'], ['wheels', 'Wheels & Lift'], ['upgrades', 'Upgrades'], ['accessories', 'Accessories'], ['weather', 'Weather']];
let optionTab = null, optionTabSlug = null; // (each model starts on its first tab)
const optionTabOf = g => ['wheels', 'lift'].includes(g.id) || g.parent === 'lift' ? 'wheels'
    : g.id === 'enclosure' ? 'weather'
    : g.part === 'upgrades' || ['battery', 'batteryUpgrade'].includes(g.id) ? 'upgrades' : 'accessories';
const tagOptionTab = (html, tab) => html.replace('<div', `<div data-opt-tab="${tab}"`);

function applyOptionTab() {
    const bar = document.getElementById('option-tabs'), box = document.getElementById('detail-options');
    if (!bar || !box) return;
    const tagged = [...box.querySelectorAll('[data-opt-tab]')];
    const tabs = OPTION_TABS.filter(([id]) => tagged.some(el => el.dataset.optTab === id && el.textContent.trim()));
    if (!tabs.length) return;
    if (optionTabSlug !== currentSlug || !tabs.some(([id]) => id === optionTab)) optionTab = tabs[0][0];
    optionTabSlug = currentSlug;
    const label = (id, name) => id === 'wheels' && !box.querySelector('.lift-cta') ? 'Wheels' : name;
    const left = bar.scrollLeft;
    bar.innerHTML = tabs.map(([id, name]) => `<button type="button" class="option-tab" data-tab="${id}" aria-pressed="${id === optionTab}" onclick="showOptionTab('${id}')">${label(id, name)}</button>`).join('');
    bar.scrollLeft = left;
    tagged.forEach(el => el.classList.toggle('opt-tab-off', el.dataset.optTab !== optionTab));
    // and the frames around them that have nothing left to show
    box.querySelectorAll('.opt-section, .opt-subpanel, .opt-subsection, .opt-cells').forEach(el => {
        if (!el.closest('[data-opt-tab]')) el.classList.toggle('opt-tab-off', !el.querySelector(`[data-opt-tab="${optionTab}"]`));
    });
}

function showOptionTab(id) {
    optionTab = id;
    applyOptionTab();
    const bar = document.getElementById('option-tabs'), tab = bar.querySelector(`[data-tab="${id}"]`);
    tab.focus({ preventScroll: true });
    bar.scrollTo({ left: tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2, behavior: scrollBehavior() });
}

function reviewBuild(on) {
    document.getElementById('options').classList.toggle('is-review', on);
    scrollToDetailSection('options');
}

function optionsBarBack() {
    if (document.getElementById('options').classList.contains('is-review')) reviewBuild(false);
    else closeDetailOptions();
}

// The pinned photo's magnifier: the whole photo (cart, lift and wheels are layers) grows around the finger
function toggleBuildZoom(btn) {
    const on = document.getElementById('options-photo').parentElement.classList.toggle('is-zoomed');
    btn.setAttribute('aria-pressed', String(on));
}
function moveBuildZoom(e) {
    const frame = e.currentTarget;
    if (!frame.classList.contains('is-zoomed')) return;
    const r = frame.getBoundingClientRect();
    frame.style.setProperty('--zoom-at', `${((e.clientX - r.left) / r.width * 100).toFixed(1)}% ${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`);
}

// Turned on its side, or resized past a step: the choices are drawn again for the new width
if (window.matchMedia) ['(max-width: 767px)', '(max-width: 1023px)'].forEach(q => {
    const m = window.matchMedia(q);
    if (m && m.addEventListener) m.addEventListener('change', () => { if (document.getElementById('detail-options')) refreshTempoOptions(); });
});

function closeDetailOptions(scroll = true) {
    detailOptionsOpen = null;
    const section = document.getElementById('options');
    if (section) section.hidden = true;
    document.querySelectorAll('[data-pre-options]').forEach(el => { el.hidden = false; });
    if (scroll) scrollToDetailSection('colors');
}

function scrollToDetailSection(id) {
    const target = document.getElementById(id);
    const options = document.getElementById('options');
    if (target && options && !options.hidden && options.hasAttribute('data-step') && (target.compareDocumentPosition(options) & Node.DOCUMENT_POSITION_FOLLOWING)) closeDetailOptions(false);
    if (target) target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
}

// Highlights the sticky tab for the section currently in view
function initDetailTabs() {
    if (detailTabObserver) detailTabObserver.disconnect();
    const sections = document.querySelectorAll('.detail-section');
    if (!sections.length || !('IntersectionObserver' in window)) return;

    detailTabObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            document.querySelectorAll('.detail-tab').forEach(tab => {
                tab.classList.toggle('detail-tab-active', (tab.dataset.covers || tab.dataset.target).split(' ').includes(entry.target.id));
            });
        });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(section => detailTabObserver.observe(section));
}

// --- BUILD SELECTOR: choose the build level, then its colors, equipment and upgrades ---

function currentDetailProduct() {
    return PRODUCTS_DATA.find(p => p.slug === currentSlug) || null;
}

// A Tempo option group's choice as text, with its sub-choices in brackets; null when nothing is chosen
function describeTempoChoice(product, i, group, o) {
    const v = o[group.id];
    let text = null;
    if (group.type === 'fixed') text = group.value;
    else if (group.type === 'single' || group.type === 'optional') text = v ? ((group.labels && group.labels[v]) || v) : null; // wheels: rims and tires (wheelLabel)
    else if (group.type === 'multi') text = v && v.length ? v.join(', ') : null;
    else if (group.type === 'qty') text = v ? String(v) : null;
    else if (group.type === 'flag') text = v ? group.label : null;
    if (!text) return null;
    const extra = getTempoSubGroups(product, i, o).filter(s => s.parent === group.id).map(s => {
        const sv = o[s.id];
        return Array.isArray(sv) ? (sv.length ? sv.join(', ') : null) : sv || null;
    }).filter(Boolean);
    return extra.length ? `${text} (${extra.join('; ')})` : text;
}

// Every Tempo equipment choice as quote rows ("Ball washer: 2", "Lift kit: Lifted 3.5" GC lift kit (...)")
function getTempoOptionRows(product) {
    return tempoOptionRows(product, detailLevelIndex(product), detailBuild.options || {});
}

function tempoOptionRows(product, i, o) {
    const groups = getTempoOptionGroups(product, i);
    // A chosen upgrade is the item: "Battery: Battlite lithium battery", not the lead-acid one and the upgrade both
    const chosen = Object.fromEntries(groups.filter(g => g.replaces).map(g => [g.replaces, describeTempoChoice(product, i, g, o)]).filter(([, v]) => v));
    // A group with `quoteRows` (the golf accessories) gives its choice as the rows the bundle prices
    return groups.filter(g => !g.replaces)
        .flatMap(g => g.rowsFor ? g.rowsFor(o) : g.quoteRows && g.quoteRows[o[g.id]] ? g.quoteRows[o[g.id]] : [[g.title, chosen[g.id] || describeTempoChoice(product, i, g, o)]])
        .filter(([, v]) => v);
}

// "Tempo 2 Scratch + Lifted 3.5" GC lift kit + 2 × Ball washer": the build and what's added to it
function getBuildSummaryText() {
    const product = currentDetailProduct();
    const buildSet = product && getProductBuildSet(product);
    if (!buildSet) return '';
    const level = buildSet.builds.find(b => b.id === detailBuild.level) || buildSet.builds[0];
    const parts = [buildTitle(product, level)];
    if (isTempoVersion(product)) {
        const i = detailLevelIndex(product);
        const o = detailBuild.options || {};
        getTempoOptionGroups(product, i).forEach(g => {
            const v = o[g.id];
            if (g.type === 'single' && g.upgradeFrom && g.options.indexOf(v) >= g.upgradeFrom) parts.push(v);
            if (g.type === 'optional' && v) parts.push(v);
            if (g.type === 'multi') parts.push(...(v || []));
            if (g.type === 'qty' && v) parts.push(`${v} × ${g.title}`);
            if (g.type === 'flag' && v) parts.push(g.label);
        });
    }
    const more = parts.length - 4;
    return (more > 1 ? [...parts.slice(0, 4), `${more} more`] : parts).join(' + ');
}

function updateBuildSummaryLine() {
    const line = document.getElementById('build-summary-line');
    if (line) line.textContent = getBuildSummaryText();
    updateBuildPanel();
    refreshDetailAccessories();
}

// The "Your build" side panel beside Equipment and upgrades (Tempo builds): the build, its colors and every
// choice made so far, with the quote button always in reach
// The build's included items as [title, value]: what it comes with as it is (an upgrade chosen in its place shows
// instead), its included items with alternatives (as chosen), and its standard wheel while that's the one chosen
function buildIncludedItems(product, i, o) {
    const all = getTempoOptionGroups(product, i);
    return all.filter(g => isIncludedNow(g, o)).map(g => {
        if (g.type === 'fixed') { const up = all.find(u => u.replaces === g.id), v = up && describeTempoChoice(product, i, up, o); return [g.title, v || g.value, !!v]; }
        // The wheels by their full name, not the Bundles' code ("8in", 2026-11-27)
        if (g.id === 'wheels') return [g.title, wheelLabel(describeTempoChoice(product, i, g, o)).replace('rims with cover', 'rims with wheel cover')];
        return [g.title, describeTempoChoice(product, i, g, o)];
    }).filter(([, v]) => v).map(([t, v, up]) => [t, shownName(v), !!up]);
}

// Included as the build stands: fixed items, included choices, and the wheels while on a standard (not upgrade) wheel
function isIncludedNow(g, o) {
    if (g.type === 'fixed') return true;
    // (a build with no lifted wheels, like Golf, keeps its standard wheel when lifted)
    // (a build with one wheel, like the Lifestyle 4+2 Essential's 8" steel, lists it too, 2026-11-28)
    if (g.id === 'wheels') return (!o.lift || (g.allowed && !g.allowed.up.length)) && (g.upgradeFrom != null || g.options.length === 1) && g.options.indexOf(o.wheels) > -1 && (g.standard ? o.wheels === g.standard : !parseWheel(o.wheels));
    return !!g.included;
}

// "Included with your build": its own box under the Your build panel
function renderBuildIncluded(product) {
    const i = detailLevelIndex(product), o = detailBuild.options || {};
    const items = buildIncludedItems(product, i, o);
    if (!items.length) return '';
    return `
        <p class="build-included-title">Included with your build</p>
        <ul class="build-included-list">${items.map(([t, v]) => `<li><span class="build-included-check" aria-hidden="true">✓</span><span><span class="build-included-label">${t}</span>${v}</span></li>`).join('')}</ul>`;
}

// An included item with alternatives, closed: what the cart already has, and a way to change it (openIncludedGroup)
function renderIncludedClosed(g, value) {
    return `
        <div class="opt-group" role="group" aria-label="${g.title}">
            <div class="opt-group-head"><p class="opt-group-title">${g.title}</p><p class="opt-group-hint">Included</p></div>
            <div class="opt-included-note">
                <span class="build-included-check" aria-hidden="true">✓</span>
                <div><p class="text-ink font-medium">${value}</p><p class="text-sm text-ink-2">Your cart already has this. Want to change it?</p></div>
                <button type="button" onclick="openIncludedGroup('${g.id}')" class="btn btn-outline btn-sm">Change</button>
            </div>
        </div>`;
}

function openIncludedGroup(id) {
    detailBuild.openIncluded = [...(detailBuild.openIncluded || []), id];
    refreshTempoOptions();
}

function renderBuildPanel(product) {
    const buildSet = getProductBuildSet(product);
    const level = buildSet.builds.find(b => b.id === detailBuild.level) || buildSet.builds[0];
    const i = detailLevelIndex(product);
    const o = detailBuild.options || {};
    const bodyHex = (getProductBodyColors(product).find(c => c.name === detailBuild.body) || {}).hex;
    const colors = [
        ['Body', detailBuild.body, bodyHex],
        ['Seat', detailBuild.seat || 'Standard', getTrimHex('seat', detailBuild.seat)],
        ['Canopy', detailBuild.canopy || 'Standard', getTrimHex('canopy', detailBuild.canopy)]
    ].filter(([, v]) => v);
    const choices = getTempoOptionGroups(product, i)
        .filter(g => !isIncludedNow(g, o))
        .map(g => [g.title, describeTempoChoice(product, i, g, o)])
        .filter(([, v]) => v);
    const upgraded = new Set(choices.map(([t]) => t));
    const included = buildIncludedItems(product, i, o).filter(([t]) => !upgraded.has(t));
    const tagged = (label, value) => row(`${label} <span class="build-upgrade-tag">Upgrade</span>`, value);
    const row = (label, value, hex) => `
        <div class="build-panel-row">
            <dt>${label}</dt>
            <dd>${hex ? `<span class="detail-trim-dot" style="background:${hex}"></span>` : ''}<span>${shownName(value)}</span></dd>
        </div>`;
    // The cart in its chosen colours, as the colour preview shows it (2026-12-02, the user's choice; kept in step by
    // syncBuildPanelPhoto)
    const preview = document.getElementById('detail-color-img');
    const photo = preview && preview.getAttribute('src');
    return `
        ${photo ? buildPanelPhoto(product, photo) : ''}
        <div class="build-panel-head">
            <p class="text-sm text-on-band-mute">Your build</p>
            <p class="type-md mt-1">${buildTitleHtml(product, level)} ${product.allBuilds ? '' : `<button type="button" onclick="scrollToDetailSection('build')" class="build-panel-link build-panel-change">Change build</button>`}</p>
        </div>
        <div class="build-panel-scroll">
            ${product.allBuilds && (detailBuild.options || {}).alpha ? '' : `<div class="build-panel-col"><p class="build-panel-sub">Colors</p><dl class="build-panel-list">
                ${colors.map(([l, v, h]) => row(l, v, h)).join('')}
            </dl></div>`}
            <!-- (2026-12-02, the user's choice) what the build includes, and the upgrades chosen; an included item that is
                 upgraded (the battery to lithium, the wheels) moves from Included to Upgrades -->
            <div class="build-panel-col build-panel-col-included"><p class="build-panel-sub">Included</p>
            <dl class="build-panel-list">
                ${included.map(([l, v]) => row(l, v)).join('')}
            </dl></div>
            ${choices.length ? `<div class="build-panel-col"><p class="build-panel-sub">Upgrades</p>
            <dl class="build-panel-list">
                ${choices.map(([l, v]) => tagged(l, v)).join('')}
            </dl>
            <p class="build-panel-note">Upgrades may change the price. We confirm it in your quote.</p></div>` : ''}
        </div>`;
}

// Get a quote and Add to order: after the last accessory, in a dark bar that joins the Your build column, an L
// (2026-12-04, the user's choice; they were at the foot of the panel)
function renderBuildFoot(product) {
    return `
        <button type="button" onclick="requestQuoteInColor()" class="btn btn-primary">Get a quote for this build</button>
        <button type="button" onclick="addBuildToCart()" class="btn btn-on-dark" data-cart-add>${cartButtonLabel(product)}</button>
        <p class="build-foot-note">We confirm inclusions, pricing and availability in the quote.</p>`;
}

function updateBuildPanel() {
    const panel = document.getElementById('detail-build-panel');
    const product = currentDetailProduct();
    if (panel && product && isTempoVersion(product)) panel.innerHTML = renderBuildPanel(product);
    const pinned = document.getElementById('options-photo'), preview = document.getElementById('detail-color-img');
    if (pinned && preview && product && isTempoVersion(product)) pinned.innerHTML = buildPanelPhoto(product, preview.getAttribute('src'));
    syncBuildPanelPhoto();
    placeBuildPanel();
    const box = document.getElementById('detail-included');
    if (box && product && isTempoVersion(product)) box.innerHTML = renderBuildIncluded(product);
}

// The side panel stays in view under the header and the section bar; when it's taller than the screen it scrolls with
// the page until its foot shows, then stays there (a sticky top that goes negative)
function placeBuildPanel() {
    const panel = document.getElementById('detail-build-panel');
    if (!panel) return;
    panel.style.top = `${Math.min(124, window.innerHeight - panel.offsetHeight - 16)}px`;
}
window.addEventListener('resize', () => placeBuildPanel());

// The build panel's photo follows the colour preview's (each repaint changes its src)
function syncBuildPanelPhoto() {
    const preview = document.getElementById('detail-color-img');
    if (!preview || preview._panelSync) return;
    preview._panelSync = new MutationObserver(() => {
        // (the panel's, and the one pinned on a phone)
        const imgs = document.querySelectorAll('#detail-build-panel .build-panel-photo img:first-child, #options-photo .build-panel-photo img:first-child');
        const shown = currentDetailProduct();
        if (imgs.length && !(shown && shown.allBuilds)) imgs.forEach(img => {
            img.src = preview.getAttribute('src');
            // and the chosen rims, for the photo now shown
            const product = currentDetailProduct();
            img.parentElement.querySelectorAll(':scope > .build-panel-wheels').forEach(el => el.remove());
            // (lifted, over the chassis layer and its rims, with the far front wheel's inner side)
            const lift = product && buildPanelLift(product);
            const under = [...img.parentElement.querySelectorAll(':scope > .build-panel-chassis')].pop() || img;
            if (product) under.insertAdjacentHTML('afterend', (lift && liftRimLayer(lift) ? '' : buildPanelWheels(product)) + (lift ? liftFarInner(lift) : ''));
        });
        else updateBuildPanel();
    });
    preview._panelSync.observe(preview, { attributes: true, attributeFilter: ['src'] });
}

// Choices for a new build level: keeps each earlier choice the new level still offers
function carryTempoOptions(product, i, prev) {
    const next = defaultTempoOptions(product, i);
    if (prev.sandSide) next.sandSide = prev.sandSide;
    getTempoOptionGroups(product, i).forEach(g => {
        const v = prev[g.id];
        if (v === undefined) return;
        // Golf's "No headlight" isn't carried to Scratch or Pro, which start with their own kit (2026-11-26)
        if (g.id === 'lighting' && /^no headlight/i.test(v) && !/^no headlight/i.test(next.lighting || '')) return;
        if (g.type === 'single' && g.options.includes(v)) next[g.id] = v;
        if (g.type === 'optional' && (v === '' || g.options.includes(v))) next[g.id] = v;
        if (g.type === 'multi') next[g.id] = v.filter(x => g.options.includes(x));
        if (g.type === 'qty' || g.type === 'flag') next[g.id] = v;
    });
    const wheels = getTempoOptionGroups(product, i).find(g => g.id === 'wheels');
    next.wheelUpgrade = !!(prev.wheelUpgrade && wheels && wheels.upgradeFrom);
    if (wheels && !next.wheelUpgrade && wheels.options.indexOf(next.wheels) >= (wheels.upgradeFrom || Infinity)) next.wheels = wheels.options[0];
    if (wheels && wheels.allowed && ![...wheels.allowed.std, ...wheels.allowed.up].includes(next.wheels)) next.wheels = wheels.allowed.std[0];
    // Still lifted on the new build: its wheels follow the lift (a lifted wheel, or its standard one if it has none)
    if (next.lift) syncLiftWheels(product, i, next);
    if (prev.liftAddOns) next.liftAddOns = prev.liftAddOns.slice();
    fixTempoSubChoices(product, i, next);
    return next;
}

// Keeps sub-choices valid (Lifestyle 2 and 4): a flip seat always has one of its colors, cooling needs an enclosure
// The 5 panel mirror pairs with the Club Car Premium Sound Bar only: not with the GC sound bar or the overhead storage
// console, on every build (2026-11-27, the user's choice)
const fivePanelPartner = n => /club car premium sound bar/i.test(n || '');
const fivePanelBlocked = o => !!o.overhead && !fivePanelPartner(o.overhead);
const hasFivePanel = o => (Array.isArray(o.mirrors) ? o.mirrors : [o.mirrors || '']).some(n => /5 panel/i.test(n));
// The long convex mirror: not with the 5 panel mirror or any overhead attachment (2026-11-27, the user's choice)
const LONG_CONVEX = 'Convex Inner Mirror (long)';
const longConvexBlocker = o => (o.overhead ? o.overhead : hasFivePanel(o) ? '5 Panel Mirror' : '');
// The Golfer 2+2's premium flip seat goes with a Camello, Black or White seat only (2026-11-27)
const premiumFlipSeatOk = (product, i) => /camello|black|white/i.test(chosenSeatName(product, i));
function fixTempoSubChoices(product, i, o) {
    if (longConvexBlocker(o)) {
        if (Array.isArray(o.mirrors)) o.mirrors = o.mirrors.filter(n => n !== LONG_CONVEX);
        else if (o.mirrors === LONG_CONVEX) o.mirrors = '';
    }
    if (product.version === 'golfer' && product.layout === '2+2' && /premium/i.test(o.flipSeat || '') && !premiumFlipSeatOk(product, i)) o.flipSeat = 'Rear Flip Seat';
    if (fivePanelBlocked(o)) {
        if (Array.isArray(o.mirrors)) o.mirrors = o.mirrors.filter(n => !/5 panel/i.test(n));
        else if (/5 panel/i.test(o.mirrors || '')) o.mirrors = '';
    }
    // The flip seat is upholstered like the front seat (2026-11-19): its colour is the seat chosen
    const flipColor = getTempoSubGroups(product, i, o).find(x => x.id === 'flipSeatColor');
    o.flipSeatColor = flipColor ? chosenSeatName(product, i) : '';
    if (!o.enclosure) o.cooling = false;
    if (o.batteryUpgrade && Array.isArray(o.storage)) o.storage = o.storage.filter(n => !/under seat/i.test(n));
    // the lift's parts go with it (2026-11-19); once lifted, its add-ons (brush guard, side step) start ticked, and can
    // be unticked (2026-12-02, the user's choice; liftDefaulted: done once per lift, so an untick stays)
    if (!o.lift) { o.liftAddOns = []; o.liftDefaulted = false; }
    else if (!o.liftDefaulted) {
        const addOns = getTempoSubGroups(product, i, o).find(x => x.id === 'liftAddOns');
        if (addOns) o.liftAddOns = addOns.options.slice();
        o.liftDefaulted = true;
    }
    if (!hasTailLights(product, i, o)) {
        if (Array.isArray(o.mirrors)) o.mirrors = o.mirrors.filter(n => !/turn signal/i.test(n));
        else if (/turn signal/i.test(o.mirrors || '')) o.mirrors = '';
    }
}

// The seat chosen on the page, else the build's own (the bundles' Included), else its first
function chosenSeatName(product, i) {
    return detailBuild.seat || catalogDefault(product, i, 'seat') || (tempoSeatNames(product, i) || [])[0] || '';
}

// Confirm (2026-11-19): the build is chosen and locked in, and the page moves on to its colors
function confirmBuildLevel(id) {
    if (detailBuild.level !== id) selectBuildLevel(id);
    detailBuild.confirmed = true;
    redrawBuildSection();
    updateConfirmGate();
    scrollToDetailSection('colors');
}

// Until a build is confirmed (2026-11-25, the user's rule), the sections after it (colors, equipment) are locked:
// shown faded under a notice, and a click in them says to confirm first
const CONFIRM_GATED = ['colors', 'options'];
const CONFIRM_NOTE = 'You need to confirm your build first to proceed to the next section.';

function updateConfirmGate() {
    const product = currentDetailProduct();
    const locked = !!product && isTempoVersion(product) && !detailBuild.confirmed;
    CONFIRM_GATED.forEach(id => {
        const section = document.getElementById(id);
        if (!section) return;
        section.classList.toggle('needs-confirm', locked);
        let note = section.querySelector(':scope > .confirm-gate');
        if (locked && !note) {
            section.insertAdjacentHTML('afterbegin', `<div class="confirm-gate" role="note"><p>${CONFIRM_NOTE}</p><button type="button" onclick="scrollToDetailSection('build')" class="btn btn-primary btn-sm">Go to Choose your build</button></div>`);
        } else if (!locked && note) note.remove();
    });
}

// A click inside a locked section (not on its notice): the message, and back to the builds
document.addEventListener('click', e => {
    const section = e.target.closest && e.target.closest('.needs-confirm');
    if (!section || e.target.closest('.confirm-gate')) return;
    e.preventDefault();
    e.stopPropagation();
    showToast(CONFIRM_NOTE);
    scrollToDetailSection('build');
}, true);

function selectBuildLevel(id) {
    const changed = detailBuild.level !== id;
    if (changed) { detailBuild.confirmed = false; detailBuild.openIncluded = []; setTimeout(updateConfirmGate, 0); }
    detailBuild.level = id;
    // Another build is another photo: show the whole cart
    focusColorPart(null);
    document.querySelectorAll('.build-card').forEach(card => {
        const active = card.dataset.build === id;
        card.classList.toggle('build-card-active', active);
        card.querySelector('[role="radio"]').setAttribute('aria-checked', active ? 'true' : 'false');
    });
    document.querySelectorAll('.build-tab').forEach(tab => tab.setAttribute('aria-pressed', tab.dataset.build === id ? 'true' : 'false'));
    const product = currentDetailProduct();
    if (product && isTempoVersion(product)) {
        // Another build starts over (2026-11-26, the user's rule): its own colours, no lift, no upgrades ticked and
        // Customize package closed; nothing picked on the previous build carries over
        const i = detailLevelIndex(product);
        if (changed) Object.assign(detailBuild, { body: null, seat: null, canopy: null, colorsPicked: false });
        if (!tempoSeatNames(product, i).includes(detailBuild.seat)) detailBuild.seat = null;
        if (!getDetailCanopyOptions(product).includes(detailBuild.canopy)) detailBuild.canopy = null;
        applyBuildLook(product);
        const bodies = detailBodyColors(product);
        // The body kept if the new build offers it, else the new build's own (Included in the bundles), else its first
        const keep = bodies.findIndex(c => c.name === detailBuild.body);
        const bodyIdx = keep >= 0 ? keep : Math.max(0, bodies.findIndex(c => c.name === catalogDefault(product, i, 'body')));
        if (changed) {
            detailBuild.options = defaultTempoOptions(product, i);
            fixTempoSubChoices(product, i, detailBuild.options);
        } else detailBuild.options = carryTempoOptions(product, i, detailBuild.options || {});
        const pickers = document.getElementById('detail-color-pickers');
        if (pickers) pickers.innerHTML = renderDetailColorPickers(product);
        if (detailBuild.seat) updateSeatPhoto(detailBuild.seat);
        selectDetailColor(bodyIdx);
        refreshTempoOptions();
    }
    if (product) updateDetailBuildText(product);
    updateBuildSummaryLine();
    // The cards show which is chosen (raised, its Confirm button filled): redraw them
    redrawBuildSection();
}

// The colors of the current build's photo, so the color preview starts out looking like that build. Once the
// visitor picks a color themselves, their choices stay.
function applyBuildLook(product) {
    const look = product.buildLooks && product.buildLooks[detailBuild.level];
    if (!look || detailBuild.colorsPicked) return;
    const i = detailLevelIndex(product);
    // The build's look is written in the code's names: the bundle option showing that picture
    const pick = (slot, list, name) => list.find(n => n === name || visualName(slot, n) === name);
    if (look.body) detailBuild.body = pick('body', tempoBodyNames(product, i), look.body) || detailBuild.body;
    if (look.seat) detailBuild.seat = pick('seat', tempoSeatNames(product, i), look.seat) || detailBuild.seat;
    if (look.canopy) detailBuild.canopy = pick('canopy', getDetailCanopyOptions(product), look.canopy) || detailBuild.canopy;
}

// --- Equipment and upgrades (Tempo builds) ---

function findTempoGroup(product, i, id) {
    const o = detailBuild.options;
    return [...getTempoOptionGroups(product, i), ...getTempoSubGroups(product, i, o)].find(g => g.id === id) || null;
}

// Pick-one groups; picking an optional group's chosen option again clears it
// What a locked option's message asks for
const lockToast = note => /tail lights/.test(note) ? `${note}: choose a headlight kit with tail lights first.`
    : /seat$/.test(note) ? `${note}: change the seat color first.` : /Alpha/.test(note) ? `${note}: turn off Upgrade to Alpha first.` : `${note}: remove that one first.`;
function pickTempoOption(id, index) {
    const product = currentDetailProduct();
    const i = detailLevelIndex(product);
    const group = findTempoGroup(product, i, id);
    if (!group) return;
    if (group.locked) { showToast('Upgrade to lift first: these parts only fit a lifted cart.'); return; }
    if (group.upgradeFrom && index >= group.upgradeFrom && !detailBuild.options.wheelUpgrade) {
        openWheelUpgrade(index);
        return;
    }
    const value = group.options[index];
    const lockNote = group.optionLock && group.optionLock(value, detailBuild.options);
    if (lockNote) { showToast(lockToast(lockNote)); return; }
    detailBuild.options[id] = group.type === 'optional' && detailBuild.options[id] === value ? '' : value;
    fixTempoSubChoices(product, i, detailBuild.options);
    refreshTempoOptions();
}

// An upgrade group back to the build's included item (the windshield's Clear Hinged)
function clearTempoOption(id) {
    detailBuild.options[id] = '';
    refreshTempoOptions();
}

// Multi-choice groups (by option index) and on / off groups (no index)
function toggleTempoOption(id, index) {
    // The lift moves the wheels from above its box to under it: the box stays where it was pressed (2026-12-07)
    const liftBox = id === 'lift' && document.querySelector('.lift-cta');
    const liftTop = liftBox ? liftBox.getBoundingClientRect().top : 0;
    const product = currentDetailProduct();
    const i = detailLevelIndex(product);
    const group = findTempoGroup(product, i, id);
    if (!group) return;
    const o = detailBuild.options;
    if (group.locked) { showToast('Upgrade to lift first: these parts only fit a lifted cart.'); return; }
    if (group.type === 'flag') {
        if (group.requires && !o[group.requires]) return;
        o[id] = !o[id];
        if (group.unlocks === 'wheels') syncLiftWheels(product, i, o);
        // (the Alpha body: no Precedent light while it's on, the first one back when it's off)
        if (group.clears) o[group.clears] = o[id] ? '' : findTempoGroup(product, i, group.clears).options[0];
    } else {
        const value = group.options[index];
        const lockNote = group.optionLock && group.optionLock(value, o);
        if (lockNote && !o[id].includes(value)) { showToast(lockToast(lockNote)); return; }
        const same = (group.exclusive || []).find(set => set.includes(value)) || [];
        o[id] = o[id].includes(value) ? o[id].filter(x => x !== value) : [...o[id].filter(x => !same.includes(x)), value];
    }
    fixTempoSubChoices(product, i, o);
    refreshTempoOptions();
    const moved = liftBox && document.querySelector('.lift-cta');
    if (moved) scrollBy({ top: moved.getBoundingClientRect().top - liftTop, behavior: 'instant' });
}

// The upgrades a build card's checkbox adds (the ones its note lists), by level: Equipment groups switched on
const TEMPO_UPGRADE_PACKAGE = [
    [],
    ['batteryUpgrade', 'lift', 'wheels', 'audio', 'floorMat', 'speedCode'],
    ['batteryUpgrade', 'lift', 'wheels', 'addOns', 'charging', 'floorMat', 'speedCode']
];
// Lifestyle 2 and 4: their previous packages
const TEMPO_UPGRADE_PACKAGE_LEGACY = [
    [],
    ['batteryUpgrade', 'lift', 'wheels', 'storage', 'enclosure', 'cooling'],
    ['lift', 'wheels', 'mirrors', 'audio', 'charging', 'storage', 'enclosure', 'cooling']
];

// The package's groups on this model and level, each with the value it gets: the group's first choice (wheels:
// the first upgrade past the included wheels; audio: the Club Car Premium Sound Bar)
function tempoPackageValues(product, i) {
    const ids = (isLegacyTempo(product) ? TEMPO_UPGRADE_PACKAGE_LEGACY : TEMPO_UPGRADE_PACKAGE)[i];
    // An included group shares its id with the upgrade it replaces (the mirror package), and isn't switched
    return getTempoOptionGroups(product, i).filter(g => ids.includes(g.id) && g.type !== 'fixed' && !g.included).map(g => {
        let value = [g.options && g.options[0]];
        if (g.type === 'flag') value = true;
        if (g.type === 'optional') value = g.options[0];
        if (g.type === 'single') value = g.options[g.upgradeFrom || 0];
        return { g, value };
    });
}

// Ticked when every upgrade in the level's package is on, however the visitor then set it in Equipment
function tempoPackageOn(product, i) {
    const o = detailBuild.options || {};
    const items = tempoPackageValues(product, i);
    return items.length > 0 && items.every(({ g }) => {
        const v = o[g.id];
        if (g.type === 'single') return g.options.indexOf(v) >= (g.upgradeFrom || 0);
        if (g.type === 'multi') return !!(v && v.length);
        return !!v;
    });
}

// Build card checkbox: picks that build, then switches its upgrades on (or back off) in Equipment
function toggleTempoPackage(levelId, on) {
    if (detailBuild.level !== levelId) selectBuildLevel(levelId);
    const product = currentDetailProduct();
    const i = detailLevelIndex(product);
    const defaults = defaultTempoOptions(product, i);
    tempoPackageValues(product, i).forEach(({ g, value }) => {
        detailBuild.options[g.id] = on ? value : defaults[g.id];
        if (g.id === 'wheels') detailBuild.options.wheelUpgrade = on && !!g.upgradeFrom;
    });
    fixTempoSubChoices(product, i, detailBuild.options);
    refreshTempoOptions();
}

// With a lift kit on the build, the 14" wheels follow it: lifted, they can be picked; not, a 14" choice goes back to
// the standard wheel
function syncLiftWheels(product, i, o) {
    const wheels = findTempoGroup(product, i, 'wheels');
    // The Golfer line: lifted, the first upgrade wheel (if it has any); not lifted, back to a standard wheel
    if (wheels && wheels.allowed) {
        const { std, up } = wheels.allowed;
        o.wheelUpgrade = !!o.lift && up.length > 0;
        // lifted: no wheel picked until the visitor chooses one (2026-12-02, the user's choice; was the first upgrade wheel)
        if (o.lift && up.length && !up.includes(o.wheels)) o.wheels = '';
        if ((!o.lift || !up.length) && !std.includes(o.wheels)) o.wheels = std[0];
        return;
    }
    if (!wheels || !wheels.liftUnlocks) return;
    o.wheelUpgrade = !!o.lift;
    const cur = parseWheel(o.wheels);
    // Not lifted: no 14", and no 12" on off-road tires
    if (!o.lift && (wheels.options.indexOf(o.wheels) >= wheels.upgradeFrom || (cur && cur.size === 12 && isOffroad12(cur.tire)))) o.wheels = wheels.options[0];
    // Lifted: a 12" on off-road tires or any 14" stays; anything else is cleared, for the visitor to choose (2026-12-02, the
    // user's choice; it started on the first 14" Kraken wheel)
    if (o.lift && !(cur && (cur.size === 14 || (cur.size === 12 && isOffroad12(cur.tire))))) o.wheels = '';
}

// The 14" wheel upgrade: on, the 14" wheels can be picked; off, they lock again and a 14" choice goes back to
// the standard wheel. Where a lift kit opens them, this turns the lift kit on or off
function setWheelUpgrade(on) {
    const product = currentDetailProduct();
    const group = findTempoGroup(product, detailLevelIndex(product), 'wheels');
    if (!group || !group.upgradeFrom) return;
    const o = detailBuild.options;
    if (group.liftUnlocks) o.lift = on;
    o.wheelUpgrade = on;
    if (!on && group.options.indexOf(o.wheels) >= group.upgradeFrom) o.wheels = group.options[0];
    refreshTempoOptions();
}

// Pop-up for a locked 14" wheel: says it's an upgrade, and can turn the upgrade on with that wheel picked
let wheelUpgradePick = -1;
let wheelUpgradeReturnFocus = null;

function openWheelUpgrade(index) {
    const product = currentDetailProduct();
    const group = findTempoGroup(product, detailLevelIndex(product), 'wheels');
    if (!group) return;
    wheelUpgradePick = index;
    let modal = document.getElementById('wheel-upgrade-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'wheel-upgrade-modal';
        modal.className = 'fixed inset-0 z-50 hidden overflow-y-auto bg-[rgba(21,23,20,0.6)] p-5 sm:p-6 flex items-center justify-center';
        modal.onclick = e => { if (e.target === modal) closeWheelUpgrade(); };
        document.body.appendChild(modal);
    }
    const [name, detail] = splitOptionName((group.labels && group.labels[group.options[index]]) || group.options[index]);
    const photo = optionPhoto(group.options[index]);
    const viaLift = !!group.liftUnlocks;
    modal.innerHTML = `
        <div role="dialog" aria-modal="true" aria-labelledby="wheel-upgrade-title" class="w-full max-w-md bg-paper border border-line">
            ${photo ? `<div class="bg-stone aspect-[4/3] flex items-center justify-center p-6"><img src="${photo}" alt="" class="max-h-full object-contain mix-blend-multiply"></div>` : ''}
            <div class="p-6 space-y-3">
                <p class="text-sm text-mute">${viaLift ? '14" wheels' : 'Rims upgrade'}</p>
                <h2 id="wheel-upgrade-title" class="type-md text-ink">${name}</h2>
                ${detail ? `<p class="text-sm text-ink-2">${detail}</p>` : ''}
                <p class="text-ink-2">${viaLift ? 'The 14" wheels and tires come with the lift kit, priced on top of the build. Add the lift kit to choose this wheel.' : 'These rims are an upgrade over the build\'s standard rims, priced on top of the build. Add the rims upgrade to choose this wheel.'}</p>
                <div class="flex flex-wrap gap-3 pt-3">
                    <button type="button" onclick="confirmWheelUpgrade()" class="btn btn-primary">${viaLift ? 'Add the lift kit' : 'Add rims upgrade'}</button>
                    <button type="button" onclick="closeWheelUpgrade()" class="btn btn-outline">Not now</button>
                </div>
            </div>
        </div>`;
    wheelUpgradeReturnFocus = document.activeElement;
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    const first = modal.querySelector('.btn-primary');
    if (first) first.focus();
}

function closeWheelUpgrade() {
    const modal = document.getElementById('wheel-upgrade-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    if (wheelUpgradeReturnFocus && wheelUpgradeReturnFocus.focus) wheelUpgradeReturnFocus.focus();
}

function confirmWheelUpgrade() {
    const index = wheelUpgradePick;
    closeWheelUpgrade();
    detailBuild.options.wheelUpgrade = true;
    const product = currentDetailProduct();
    const group = product && findTempoGroup(product, detailLevelIndex(product), 'wheels');
    if (group && group.liftUnlocks) detailBuild.options.lift = true;
    pickTempoOption('wheels', index);
}

function setTempoQty(id, n) {
    detailBuild.options[id] = detailBuild.options[id] === n ? 0 : n;
    refreshTempoOptions();
}

// Redraws the equipment list (keeping keyboard focus on the button that was pressed) and the summary
function refreshTempoOptions() {
    const box = document.getElementById('detail-options');
    const product = currentDetailProduct();
    if (box && product && isTempoVersion(product)) {
        const focused = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.optKey : null;
        box.innerHTML = renderTempoOptions(product);
        applyOptionTab();
        if (focused) {
            const again = box.querySelector(`[data-opt-key="${focused}"]`);
            if (again) again.focus({ preventScroll: isPhoneView() });
        }
    }
    if (product && isTempoVersion(product)) {
        const on = tempoPackageOn(product, detailLevelIndex(product));
        document.querySelectorAll('.build-package-check').forEach(c => { c.checked = on && c.dataset.build === detailBuild.level; });
    }
    updateBuildSummaryLine();
    if (typeof pageTextRedrawn === 'function') pageTextRedrawn(); // its new texts get their page edits again (2026-11-30)
}

// Photos for the equipment cards (image/Options), from the sales team's Drive library ("Step 3 Power,
// Drivetrain & Suspension" and "Step 4 Accessories"). scripts/import-option-photos.mjs copies them in from a
// downloaded copy of those folders. Options without a photo here show a plain tile.
const OPTION_PHOTOS = {
    'Precedent LED light bar': 'light-precedent-bar',
    'Precedent split LED headlights': 'light-precedent-split',
    'Precedent LED light kit with running lights': 'light-precedent-led',
    // Battery
    'Trojan FLA lead-acid': 'battery-trojan-8v',
    batteryUpgrade: 'battery-battlite',
    // Lighting
    'GC Apex Tempo LED Headlights & Tail Lights': 'light-gc-apex',
    'Club Car Tempo Deluxe Light Kit': 'light-cc-deluxe',
    // Fitted on the cart, like the Apex photo (2026-11-26, from the Drive's "gc TEMPO LIGHT KIT" photos); the loose
    // kits (light-gc-tempo, light-gc-tempo-full) are kept for the accessory pages
    'GC Tempo LED Headlights': 'light-gc-tempo-head-fitted',
    'GC Tempo LED Headlights & Tail Lights': 'light-gc-tempo-full-fitted',
    'No headlight': 'light-none',
    // The Bundles' Scratch kits: the Club Car deluxe kit is the Deluxe photo. The 12V Basic and SRLLK-21 kits have no photo yet
    '12v Deluxe Club Car Tempo Light Kit': 'light-cc-deluxe',
    floorMat: 'floor-mat-gc',
    // Wheels and tires
    '8" steel rims with cover': 'wheel-8-steel-swatch',
    '12" Triton Machined Black, 215/35-12 tires': 'wheel-12-triton-215',
    '12" Hela Bright Chrome, 215/35-12 tires': 'wheel-12-hela-215',
    '10" Club Car premium wheels': 'wheel-10-5spoke-gunmetal',
    '14" Gridlock Machined Black, 225/30-14 tires': 'wheel-14-gridlock-machined-225',
    '14" Gridlock Gloss Black, 225/30-14 tires': 'wheel-14-gridlock-gloss-225',
    '14" Talon, 225/30-14 tires': 'wheel-14-talon-225',
    '12" Triton Machined Black, 23x10.5-12 tires': 'wheel-12-triton-23105',
    '14" Aerion Gloss Black, 225/30-14 tires': 'wheel-14-aerion-gloss-225',
    '14" Aerion Gloss Black, Kraken 23x10-14 tires': 'wheel-14-aerion-gloss-kraken',
    '14" Aerion Black Chrome, Kraken 23x10-14 tires': 'wheel-14-aerion-chrome-kraken',
    '14" Athena Solid Gloss Black, Kraken 23x10-14 tires': 'wheel-14-athena-gloss-kraken',
    '14" Atlas Gunmetal, Kraken 23x10-14 tires': 'wheel-14-atlas-gunmetal-kraken',
    '14" Zeus Gloss Black and Machined, Kraken 23x10-14 tires': 'wheel-14-zeus-kraken',
    '14" Mercury, Kraken 23x10-14 tires': 'wheel-14-mercury-kraken',
    '12" Hela Bright Chrome, 23x10.5-12 tires': 'wheel-12-hela-23105',
    // The bundle names (TEMPO_MATRIX)
    '8" steel rims with wheel cover': 'wheel-8-steel-swatch',
    '8" steel rims': 'wheel-8-steel-swatch',
    '14" Aerion Gloss Black, Kraken tires': 'wheel-14-aerion-gloss-kraken',
    '14" Aerion PVD Black, Kraken tires': 'wheel-14-aerion-chrome-kraken',
    '14" Zeus Gloss Black, Kraken tires': 'wheel-14-zeus-kraken',
    '14" Athena Solid Gloss Black, Kraken tires': 'wheel-14-athena-gloss-kraken',
    'Clear windshield': 'windshield-clear',
    'Tinted windshield': 'windshield-tinted',
    'Premium Tinted Hinged Windshield': 'windshield-tinted', // (the tinted one's photo until it has its own, 2026-12-04)
    'Premium Hinged Windshield': 'windshield-folding',
    'Clear Hinged Windshield': 'windshield-clear',
    'Golf Bag Attachment Combo': 'bag-attachment',
    'Battlite lithium battery': 'battery-battlite',
    'Side mirrors': 'mirror-side',
    'Side mirrors and 5 panel rear mirror': 'mirror-5-panel',
    'Premium steering wheel': 'steering-premium',
    'Premium steering wheel with scorecard': 'steering-scorecard',
    'Premium Steering Wheel with Scorecard Holder': 'steering-scorecard',
    'GC Bag Cover, Beige': 'bag-cover-beige',
    'GC Bag Cover, White': 'bag-cover-white',
    'Magnetic Bag Cover, Black': 'bag-cover-magnetic-black',
    'Magnetic Bag Cover, Beige': 'bag-cover-magnetic-beige',
    'Sand bottle': 'sand-bottle',
    'Two sand bottles (2pcs)': 'sand-bottle',
    'GC Bluetooth speaker': 'audio-gc-soundbar-27',
    'Club Car Premium Sound Bar': 'audio-cc-soundbar',
    'Mirror package': 'mirror-kit',
    'Wireless charging': 'charge-wireless',
    'GC Premium floor mat': 'floor-mat-gc',
    'GC Premium lift kit': 'lift-gc-35',
    // Golf accessories
    'GC Bag Cover, Black': 'bag-cover-black',
    'Bag Cover, Beige': 'bag-cover-beige',
    'Bag Cover, White': 'bag-cover-white',
    'Club Car Magnetic Bag Cover, Black': 'bag-cover-magnetic-black',
    'Club Car Magnetic Bag Cover, Beige': 'bag-cover-magnetic-beige',
    sandBottle: 'sand-bottle',
    'Ball and club cleaner': 'ball-washer',
    'Ball and club cleaner and a cooler': 'ball-washer',
    'Ball washer left, Caddy Master cooler right': 'ball-washer',
    'Caddy Master cooler left, ball washer right': 'ball-washer',
    'Two Caddy Master coolers': 'caddy-cooler',
    'Caddy Master cooler': 'caddy-cooler',
    cooler: 'caddy-cooler',
    caddyStand: 'caddy-stand',
    // Lift
    lift: 'lift-gc-35',
    'Tempo Fenders 3"': 'fender-tempo-3',
    'Tempo Fenders': 'fender-tempo-3',
    'GC Brush Guard': 'brush-guard',
    'Nerf Bar': 'nerf-bar',
    // Rear flip seats
    'Rear Flip Seat': 'flip-genesis',
    'Club Car Premium Flip Seat': 'flip-onward',
    // Audio and charging
    'GC Sound Bar 27" RGB': 'audio-gc-soundbar-27',
    'GC Bluetooth speakers': 'audio-gc-soundbar-27',
    'Wireless Charging': 'charge-wireless',
    'GC USB-C Charging Port QC3.0 with Volt Meter': 'charge-usb-c-voltmeter',
    steering: 'steering-premium',
    // Mirrors and storage
    'Side Mirrors': 'mirror-side',
    'Side Mirrors with Turn Signal': 'mirror-side-signal',
    '5 Panel Mirror': 'mirror-5-panel',
    'Convex Inner Mirror (short)': 'mirror-convex-short',
    'Convex Inner Mirror (long)': 'mirror-convex-long',
    'Under Seat Storage Tray': 'storage-under-seat',
    // Rain enclosures
    '2+2 Three-Sided Rain Enclosure (Beige)': 'enclosure-22-beige',
    '2+2 Three-Sided Rain Enclosure (White)': 'enclosure-22-white',
    '2+2 Three-Sided Rain Enclosure (Black)': 'enclosure-22-black',
    'Three-sided rain enclosure, Beige': 'enclosure-3-beige',
    'Three-sided rain enclosure, White': 'enclosure-3-white',
    'Three-sided rain enclosure, Black': 'enclosure-3-black',
    'Two-sided rain enclosure, Black (Club Car)': 'enclosure-2-black-cc',
    // The Bundles' names for items above
    'Magnetic Beige': 'bag-cover-magnetic-beige',
    'Magnetic Black': 'bag-cover-magnetic-black',
    'Battlite lithium': 'battery-battlite',
    'GC Bluetooth Speaker': 'audio-gc-soundbar-27',
    'Sand bottle 2pcs': 'sand-bottle',
    'Side Mirror + 5 pannel': 'mirror-5-panel',
    'Premium USB-C Charging Port': 'charge-usb-c-voltmeter',
    'Overhead Storage Console': 'overhead-storage-console',
    'Select Overhead Storage Console': 'overhead-storage-console',
    // From the Drive (2026-11-26)
    'Tempo Fenders 1.5"': 'fender-tempo-15',
    'Onward Fender Flare Kit': 'fender-flare-onward',
    'Club Car Flip Seat': 'flip-club-car'
    // A name here must have its file in image/Options, or its eye opens a broken image
};

// A photo for an option (by option name, or by the group's id for single-item groups such as the ball washer)
// An option's name as the page shows it (the website audit, 2026-11-30): the GC light kits without "Tempo" ("GC LED
// Headlights and Taillights"), and the 4-seater and Onward canopies by their colour alone ("Black"). The quotation keeps
// the full names it prices by
function shownName(name) {
    return String(name == null ? '' : name)
        .replace(/^GC (Apex )?Tempo LED /, 'GC $1LED ').replace(/Headlights & Tail Lights/, 'Headlights and Taillights')
        .replace(/^(?:88" Canopy|4 Pass Onward Canopy|2\+2) (Black|White|Beige)$/, '$1')
        // The Bundles sheet's Website Names (2026-12-01, the user's choice; not the colours, nor the lights, the Hela or
        // "5 Pannel", where the sheet conflicts with the audit or its own parts rows)
        .replace(/^GC Premium Floormat$/, 'Premium Floormat')
        .replace(/^GC Sound Bar 27" RGB$/, 'Sound Bar 27" RGB')
        .replace(/^GC Brush Guard$/, 'Brush Guard')
        .replace(/^(?:Tempo )?Fenders?$/, 'Fender').replace(/\(Tempo Fenders?\)/, '(Fender)')
        .replace(/^Nerf Bar$/, 'Side Step')
        .replace(/Caddy Master cooler/g, 'Caddy Master Cooler')
        // The battery without its brand (2026-12-01, the user's choice)
        .replace(/Trojan FLA lead-acid|Trojan FLA/g, 'Lead-acid').replace(/Battlite lithium/g, 'Lithium')
        // The tyres without their brand, the size kept: 'Kraken 23x10-14 tires' as '23x10-14 tires' (2026-12-02, the user's choice)
        .replace(/\b(?:Kraken|Kruizer|Morpheus) (?=\d)/gi, '').replace(/,? ?\bKraken tires\b/gi, ' tires');
}

function optionPhoto(key) {
    const file = OPTION_PHOTOS[key] || OPTION_PHOTOS[BUNDLE_VISUAL.option[key]];
    return file ? `image/Options/${file}.jpg` : null;
}

// "12" Triton Machined Black, 215/35-12 tires" -> name and detail lines for a card
function splitOptionName(text) {
    const at = text.indexOf(', ');
    return at > 0 ? [text.slice(0, at), text.slice(at + 2)] : [text, ''];
}

// The picture area of a card: the photo, or a plain tile with a picture glyph when there's none; the photo
// covers the glyph, which shows again if the photo fails to load
const OPTION_PLACEHOLDER = '<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.25"><rect x="3.5" y="5" width="17" height="14" rx="1"/><circle cx="9" cy="10" r="1.75"/><path d="M4 17.5l5-4.5 3.5 3 3-2.5 4.5 4"/></svg>';

// The builder's option cards show their photo on the card (the user's choice, 2026-11-10; text-only cards with an
// eye button to open the photo were used from 2026-11-06). false brings the eye buttons back (optionEye)
const OPTION_CARD_PHOTOS = true;

// `inline`: show the photo on the card anyway (wheels and tires)
function optionMedia(photo, inline = false) {
    if (!OPTION_CARD_PHOTOS && !inline) return '';
    return `
        <span class="opt-card-media">
            ${photo ? `<img src="${photo}" alt="" loading="lazy" decoding="async" onerror="this.nextElementSibling.hidden=false;this.remove()">` : ''}
            <span class="opt-card-initials" aria-hidden="true" ${photo ? 'hidden' : ''}>${OPTION_PLACEHOLDER}</span>
        </span>`;
}

// The eye button on a text-only card: opens the option's photo (showOptionPhoto). Nothing when there's no photo
const OPTION_EYE_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
function optionEye(photo, name) {
    // Cards that show their photo don't need one
    if (!photo || OPTION_CARD_PHOTOS) return '';
    return `<button type="button" class="opt-eye" onclick="event.preventDefault();event.stopPropagation();showOptionPhoto(this)" data-photo="${attrText(photo)}" data-name="${attrText(name)}" aria-label="See a photo of ${attrText(name)}" title="See photo">${OPTION_EYE_ICON}</button>`;
}

function showOptionPhoto(button) {
    let modal = document.getElementById('option-photo-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'option-photo-modal';
        modal.className = 'fixed inset-0 z-50 hidden overflow-y-auto bg-[rgba(21,23,20,0.6)] p-5 sm:p-6 flex items-center justify-center';
        modal.onclick = e => { if (e.target === modal) closeOptionPhoto(); };
        modal.onkeydown = e => { if (e.key === 'Escape') closeOptionPhoto(); };
        document.body.appendChild(modal);
    }
    modal.returnFocus = button;
    const name = button.dataset.name;
    modal.innerHTML = `
        <div role="dialog" aria-modal="true" aria-labelledby="option-photo-title" class="w-full ${button.dataset.wide ? 'max-w-5xl story-photo-modal' : button.matches('.home-stage-feat') ? 'max-w-sm story-photo-modal' : button.matches('.opt-card-zoom') ? 'max-w-2xl wheel-photo-modal' : 'max-w-lg'} bg-paper border border-line">
            <div class="opt-photo-frame"><img src="${attrText(button.dataset.photo)}" alt="${attrText(name)}"></div>
            <div class="p-5 flex items-center justify-between gap-4">
                <h2 id="option-photo-title" class="text-ink font-medium">${attrText(name)}</h2>
                <div class="opt-photo-actions">
                    ${button.dataset.choose ? `<button type="button" onclick="chooseOptionPhoto()" class="btn btn-primary">${button.dataset.choose}</button>` : ''}
                    <button type="button" onclick="closeOptionPhoto()" class="btn btn-outline">Close</button>
                </div>
            </div>
        </div>`;
    modal.classList.remove('hidden');
    modal.querySelector('button').focus();
}

function closeOptionPhoto() {
    const modal = document.getElementById('option-photo-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    if (modal.returnFocus && document.contains(modal.returnFocus)) modal.returnFocus.focus();
}

// A wheel card's photo opens large (2026-12-07, the user's choice), and on a phone every card's: a button over the photo,
// beside the card's own, so looking doesn't choose it. `choose`: the popup's button that does, '' for none
function cardZoom(photo, name, choose) {
    return `<button type="button" class="opt-card-zoom" onclick="showOptionPhoto(this)" data-photo="${attrText(photo)}" data-name="${attrText(name)}"${choose ? ` data-choose="${choose}"` : ''} aria-label="See a large photo of ${attrText(name)}" title="See a large photo"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M11 8v6M8 11h6"/></svg></button>`;
}
function chooseOptionPhoto() {
    const card = document.getElementById('option-photo-modal').returnFocus.previousElementSibling;
    closeOptionPhoto();
    card.focus({ preventScroll: true });
    card.click();
}

// One selectable card. `extra` holds attributes such as disabled. `inline`: the photo shows on the card (wheels);
// otherwise a card with a photo gets the eye button beside it (a button can't hold another button, so both sit in
// a wrapper)
// The Lifestyle line shows no notes under the options (2026-11-27, the user's choice)
const lifestyleBuild = () => (currentDetailProduct() || {}).version === 'lifestyle';
// A short line under an option's name: what sets it apart (2026-11-27)
const OPTION_NOTES = {
    'GC Tempo LED Headlights': 'For early and twilight tee times on the course',
    'GC Tempo LED Headlights & Tail Lights': 'Adds turn signals and tail lights, for carts driven on roads'
};

function optionCard({ key, label, photo, active, onclick, kind, note = '', extra = '', inline = false }) {
    const [name, detail] = splitOptionName(shownName(label));
    const choose = active || /disabled/.test(extra) ? '' : inline ? 'Choose this wheel' : kind === 'check' ? 'Add to build' : 'Choose this';
    const eye = inline || isPhoneView() ? (photo ? cardZoom(photo, shownName(label), choose) : '') : optionEye(photo, name);
    const card = `
        <button type="button" onclick="${onclick}" data-opt-key="${key}" aria-pressed="${active}" class="opt-card ${active ? 'opt-card-active' : ''}" ${extra}>
            ${optionMedia(photo, inline)}
            <span class="opt-card-check ${kind === 'check' ? 'opt-card-check-check' : 'opt-card-check-radio'}" aria-hidden="true"></span>
            <span class="opt-card-body">
                <span class="opt-card-name">${name}</span>
                ${detail ? `<span class="opt-card-detail">${detail}</span>` : ''}
                ${note ? `<span class="opt-card-note">${note}</span>` : ''}
            </span>
        </button>`;
    return eye ? `<div class="opt-card-wrap">${card}${eye}</div>` : card;
}

// A small segmented control (1 / 2, or Both / Left / Right) under a single-item card
function optionSegments(items) {
    return `<span class="opt-seg" role="group">${items.map(it => `
        <button type="button" onclick="${it.onclick}" data-opt-key="${it.key}" aria-pressed="${it.active}" class="opt-seg-btn ${it.active ? 'opt-seg-active' : ''}" ${it.disabled ? 'disabled' : ''}>${it.label}</button>`).join('')}
    </span>`;
}

// What the visitor can do in a group, shown under its title
function optionGroupHint(g) {
    if (g.id === 'flipSeatColor') return 'Same as your seat';
    if (g.locked) return 'Available with the lift kit';
    if (g.hint) return g.hint;
    if (g.included || g.baseOption) return g.options.length > 1 || g.baseOption ? 'Included, choose one' : 'Included';
    if (g.type === 'single') return g.upgradeFrom ? 'Choose one; upgrade rims are priced on top' : 'Choose one';
    if (g.type === 'optional') return 'Optional, choose one (tap again to remove)';
    if (g.type === 'multi') return 'Optional, add any';
    if (g.type === 'qty') return 'Optional, one or two (tap again to remove)';
    if (g.type === 'flag') return 'Optional';
    return '';
}

// `cell`: a one-card group in a row of four (renderTempoSection): its title above the card, no hint
// Wheels as rims and tires (VERSIONS_WHEELS): the standard wheels, then 12" and 14" rims; under the chosen rim, its
// tires. 14" rims need the lift kit
const WHEEL_PHOTO_BY_RIM = [
    [/^8"/, 'wheel-8-steel-swatch'], [/^10"/, 'wheel-10-5spoke-gunmetal'],
    // The Triton on street tires has its own photo (2026-11-27): the rim alone showed the off-road tire
    [/^12" Triton.*215\/35/, 'wheel-12-triton-215'],
    [/^12" Triton/, 'wheel-12-triton-23105'], [/^12" Hela/, 'wheel-12-hela-215'],
    [/^12" Athena Bright Chrome/, 'wheel-12-athena-chrome-23105'], [/^12" Athena Gloss Machined/, 'wheel-12-athena-machined-23105'],
    [/^12" Athena Gloss Black/, 'wheel-12-athena-gloss-23105'], [/^12" Gridlock Gloss/, 'wheel-12-gridlock-gloss-23105'],
    [/^12" Gridlock Machined/, 'wheel-12-gridlock-machined-23105'], [/^12" Mercury/, 'wheel-12-mercury-23105'],
    [/^12" Talon/, 'wheel-12-talon-23105'], [/^14" Triton/, 'wheel-14-triton-225'], [/^14" Aerion PVD/, 'wheel-14-aerion-chrome-kraken'],
    [/^14" Aerion Gloss/, 'wheel-14-aerion-gloss-kraken'], [/^14" Aerion Black Chrome/, 'wheel-14-aerion-chrome-kraken'],
    [/^14" Athena/, 'wheel-14-athena-gloss-kraken'], [/^14" Atlas/, 'wheel-14-atlas-gunmetal-kraken'], [/^14" Zeus/, 'wheel-14-zeus-kraken'],
    [/^14" Mercury/, 'wheel-14-mercury-kraken'], [/^14" Nokken/, 'wheel-14-nokken-chrome'], [/^14" Gridlock Machined/, 'wheel-14-gridlock-machined-225'],
    [/^14" Gridlock Gloss/, 'wheel-14-gridlock-gloss-225'], [/^14" Talon/, 'wheel-14-talon-225']
];
// A photo of the rim on its own tire, where there is one (2026-11-27, the user's photos): image/Options/wheel-<size>-<rim>-<tire>.jpg
const WHEEL_RIM_KEYS = [[/^Hela/, 'hela'], [/^Triton/, 'triton'], [/^Athena (Gloss )?Machined/, 'athena-machined'], [/^Athena (Solid )?Gloss Black/, 'athena-gloss'],
    [/^Athena (Solid )?Bright Chrome/, 'athena-chrome'], [/^Mercury/, 'mercury'], [/^Gridlock Machined/, 'gridlock-machined'], [/^Gridlock Gloss/, 'gridlock-gloss'],
    [/^Talon/, 'talon'], [/^Aerion Gloss/, 'aerion-gloss'], [/^Aerion (Black Chrome|PVD)/, 'aerion-chrome'], [/^Atlas Gunmetal/, 'atlas-gunmetal'], [/^Atlas Solid/, 'atlas-gloss'],
    [/^Zeus/, 'zeus'], [/^Nokken Gloss/, 'nokken-gloss'], [/^Nokken Carbon/, 'nokken-carbon']];
const WHEEL_TIRE_KEYS = [[/215\/35/, '215'], [/Kruizer/, 'kruizer'], [/^Kraken/i, 'kraken'], [/^23x10\.5-12$/, '23105'], [/225\/30/, '225'], [/Morpheus/, 'morpheus']];
const WHEEL_COMBO_PHOTOS = new Set([
    ...['triton', 'hela', 'athena-chrome', 'athena-gloss', 'athena-machined', 'gridlock-gloss', 'gridlock-machined', 'mercury', 'talon'].flatMap(r => ['kraken', 'kruizer', '23105'].map(t => `12-${r}-${t}`)),
    ...['triton', 'hela', 'athena-chrome', 'athena-gloss', 'athena-machined', 'gridlock-gloss', 'gridlock-machined', 'mercury', 'talon'].map(r => `12-${r}-215`),
    ...['aerion-gloss', 'aerion-chrome', 'athena-gloss', 'athena-chrome', 'atlas-gunmetal', 'atlas-gloss', 'gridlock-gloss', 'gridlock-machined', 'talon', 'triton', 'mercury', 'zeus', 'nokken-gloss', 'nokken-carbon'].map(r => `14-${r}-225`),
    ...['aerion-gloss', 'aerion-chrome', 'athena-gloss', 'athena-chrome', 'atlas-gunmetal', 'gridlock-gloss', 'gridlock-machined', 'talon', 'triton', 'mercury', 'zeus', 'nokken-carbon'].map(r => `14-${r}-kraken`),
    ...['aerion-gloss', 'aerion-chrome', 'athena-gloss', 'athena-chrome', 'atlas-gunmetal', 'atlas-gloss', 'gridlock-machined', 'talon', 'triton', 'mercury', 'zeus', 'nokken-carbon'].map(r => `14-${r}-morpheus`)
]);
function wheelPhoto(text) {
    const p = parseWheel(text);
    const rim = p && (WHEEL_RIM_KEYS.find(([re]) => re.test(p.rim)) || [])[1], tire = p && (WHEEL_TIRE_KEYS.find(([re]) => re.test(p.tire)) || [])[1];
    if (rim && tire && WHEEL_COMBO_PHOTOS.has(`${p.size}-${rim}-${tire}`)) return `image/Options/wheel-${p.size}-${rim}-${tire}.jpg`;
    const hit = WHEEL_PHOTO_BY_RIM.find(([re]) => re.test(text));
    return hit ? `image/Options/${hit[1]}.jpg` : null;
}

// The chosen rims on the build panel's cart photo (2026-12-03, the user's choice; the panel only, not the colour preview).
// WHEEL_SPOTS: per build photo (1600 x 1200, keyed by its name: the build gives image paths a .webp ending), the rim it
// shows (`stock`), the outer lip of its two near wheels' rims [cx, cy, rx, ry] (front, rear), how much of the tire's height
// that rim fills (`fill`, measured: rim height over tire height) and the tire's colour. A rim other than the photo's is
// drawn over each near wheel, sized for its own fill of the tire, on a patch of the tire's colour that hides the photo's
// rim when the new one is smaller. The far wheels show their inner sides, so they stay as photographed (a whole wheel's
// far front aside: `farFront`, below)
const WHEEL_SPOTS = {
    'golfer-2-golfer': { stock: 'steel', fill: 0.57, tire: '#262521', wheels: [[798, 982, 39, 70], [378, 863, 21, 52]] },
    'golfer-2-scratch-right': { stock: 'steel', fill: 0.53, tire: '#26221f', wheels: [[903, 1037, 43, 67], [333, 925, 32, 63]] },
    'golfer-2-pro': { stock: 'gunmetal', fill: 0.6, tire: '#232526', wheels: [[853, 978, 54, 80], [317, 886, 37, 79]] },
    'golfer-2-2-golfer': { stock: 'steel', fill: 0.59, tire: '#272622', wheels: [[803, 977, 43, 76], [345, 863, 23, 70]] },
    'golfer-2-2-scratch': { stock: 'steel', fill: 0.59, tire: '#262521', wheels: [[802, 977, 43, 75], [345, 848, 20, 57]] },
    'golfer-2-2-pro': { stock: 'gunmetal', fill: 0.61, tire: '#2a2a27', wheels: [[912, 1009, 55, 81], [368, 895, 31, 72]] },
    'lifestyle-2-essential': { stock: 'steel', fill: 0.58, tire: '#22231d', wheels: [[753, 998, 50, 75], [183, 899, 31, 56]] },
    'lifestyle-2-2-essential': { stock: 'steel', fill: 0.58, tire: '#272623', wheels: [[797, 984, 41, 69], [377, 864, 23, 52]] },
    'lifestyle-4-essential-cream': { stock: 'steel', fill: 0.58, tire: '#36353a', wheels: [[949, 910, 43, 70], [317, 838, 23, 57]] },
    'lifestyle-4-signature-green': { stock: 'steel', fill: 0.58, tire: '#302929', wheels: [[985, 976, 55, 79], [222, 868, 30, 59]] },
    'lifestyle-4-elite': { fill: 0.79, tire: '#2d2b2b', wheels: [[967, 973, 79, 117], [157, 862, 43, 81]] },
    'golfer-4-golf-cream': { stock: 'steel', fill: 0.58, tire: '#363539', wheels: [[949, 910, 43, 70], [317, 838, 23, 55]] },
    'golfer-4-scratch-green': { stock: 'steel', fill: 0.61, tire: '#342f2c', wheels: [[980, 968, 50, 87], [221, 859, 29, 68]] },
    'golfer-4-pro-orange': { fill: 0.64, tire: '#282422', wheels: [[980, 982, 64, 86], [213, 868, 37, 65]] },
    'golfer-4-pro-aligned': { fill: 0.69, tire: '#282523', wheels: [[991, 986, 64, 94], [180, 888, 40, 88]] },
    'lifestyle-4-essential': { fill: 0.65, tire: '#272625', wheels: [[965, 985, 65, 91], [159, 868, 34, 67]] },
    'golfer-4-pro-striped': { fill: 0.72, tire: '#2c2625', wheels: [[982, 983, 62, 92], [220, 867, 31, 64]] },
    'lifestyle-4-signature-plain': { stock: 'steel', fill: 0.58, tire: '#312c29', wheels: [[985, 977, 55, 78], [222, 867, 28, 59]] },
    'lifestyle-4-2-essential': { stock: 'steel', fill: 0.6, tire: '#302c2b', wheels: [[997, 982, 60, 85], [221, 873, 33, 72]] },
    'lifestyle-4-2-signature': { stock: 'steel', fill: 0.59, tire: '#322e30', wheels: [[992, 978, 55, 80], [222, 868, 28, 57]] },
    'lifestyle-4-2-elite': { fill: 0.72, tire: '#302e2f', wheels: [[983, 978, 67, 95], [219, 868, 36, 72]] }
};
// How far the rear tire reaches left of its rim's centre (px, measured to the backdrop, 2026-12-09): a rear wheel is
// seen nearly edge-on, so its tire is wider than its rim's shape says, and a whole wheel drawn over it (buildPanelWheels)
// is made at least this wide, or the old tire showed past it
Object.entries({ 'golfer-2-golfer': 37, 'golfer-2-scratch-right': 54, 'golfer-2-pro': 52, 'golfer-2-2-golfer': 33, 'golfer-2-2-scratch': 34,
    'golfer-2-2-pro': 52, 'lifestyle-2-essential': 50, 'lifestyle-2-2-essential': 35, 'lifestyle-4-essential-cream': 38, 'lifestyle-4-signature-green': 50,
    'lifestyle-4-elite': 46, 'golfer-4-golf-cream': 38, 'golfer-4-scratch-green': 50, 'golfer-4-pro-orange': 40, 'golfer-4-pro-aligned': 43,
    'lifestyle-4-essential': 49, 'golfer-4-pro-striped': 47, 'lifestyle-4-signature-plain': 51, 'lifestyle-4-2-essential': 50, 'lifestyle-4-2-signature': 49,
    'lifestyle-4-2-elite': 46 }).forEach(([photo, reach]) => { if (WHEEL_SPOTS[photo]) WHEEL_SPOTS[photo].rearTire = reach; });
// The far front wheel (2026-12-09, the user's choice: a whole wheel changes all three wheels in view, as lifted): the lip
// of its rim's inner side [cx, cy, rx, ry], and what hides it (measured): the bumper's right edge and bottom [x, y], where
// that edge starts [y], where the body meets the tire's top [x, y], and the tire's bottom [y]. buildPanelWheels draws the
// wheel there, behind them
Object.entries({ 'golfer-2-golfer': [[1169, 932, 39, 55], [1163, 962, 852, 1213, 811, 1036]],
    'golfer-2-scratch-right': [[1281, 968, 51, 66], [1298, 1005, 882, 1338, 842, 1090]], 'golfer-2-pro': [[1201, 912, 46, 64], [1208, 945, 830, 1250, 785, 1030]],
    'golfer-2-2-golfer': [[1207, 920, 43, 65], [1204, 948, 837, 1257, 795, 1035]], 'golfer-2-2-scratch': [[1206, 917, 44, 65], [1202, 950, 840, 1257, 795, 1034]],
    'golfer-2-2-pro': [[1268, 950, 49, 66], [1280, 991, 869, 1322, 829, 1070]], 'lifestyle-2-essential': [[1086, 950, 46, 54], [1103, 983, 868, 1148, 828, 1054]],
    'lifestyle-2-2-essential': [[1170, 926, 40, 60], [1167, 964, 851, 1217, 811, 1036]],
    'lifestyle-4-essential-cream': [[1241, 880, 40, 50], [1251, 902, 802, 1299, 775, 973]], 'golfer-4-golf-cream': [[1241, 880, 40, 50], [1251, 902, 802, 1299, 775, 973]],
    'lifestyle-4-signature-green': [[1334, 935, 52, 62], [1350, 966, 848, 1395, 801, 1049]], 'lifestyle-4-elite': [[1335, 930, 70, 78], [1352, 980, 848, 1397, 798, 1058]],
    'golfer-4-scratch-green': [[1334, 934, 52, 64], [1350, 970, 850, 1397, 800, 1050]], 'golfer-4-pro-orange': [[1337, 932, 48, 70], [1350, 972, 852, 1397, 802, 1049]],
    'golfer-4-pro-aligned': [[1367, 940, 51, 76], [1381, 973, 851, 1426, 804, 1061]], 'lifestyle-4-essential': [[1337, 937, 52, 72], [1355, 967, 850, 1397, 805, 1061]],
    'golfer-4-pro-striped': [[1337, 935, 48, 69], [1350, 968, 850, 1397, 803, 1049]], 'lifestyle-4-signature-plain': [[1335, 936, 53, 61], [1350, 967, 850, 1397, 800, 1050]],
    'lifestyle-4-2-essential': [[1338, 930, 54, 70], [1350, 965, 850, 1400, 802, 1054]], 'lifestyle-4-2-signature': [[1333, 935, 52, 62], [1352, 970, 855, 1397, 805, 1049]],
    'lifestyle-4-2-elite': [[1334, 933, 56, 72], [1350, 975, 848, 1398, 800, 1049]] }).forEach(([photo, [far, hid]]) => {
    if (WHEEL_SPOTS[photo]) Object.assign(WHEEL_SPOTS[photo], { farFront: far, farHid: hid });
});
// Each build photo's own tires (2026-12-26, measured by scripts/measure-tires.mjs): their outlines [left, top, right,
// bottom], near front, near rear, far front. A whole new wheel is drawn at least that big (buildPanelWheels), so none of
// the old tire shows past it
const WHEEL_TIRE_BOXES = {
    'golfer-2-golfer': [[730, 851, 975, 1110], [342, 763, 511, 958], [1094, 805, 1303, 1038]],
    'golfer-2-scratch-right': [[831, 902, 1085, 1172], [280, 804, 479, 1038], [1189, 836, 1431, 1091]],
    'golfer-2-pro': [[769, 836, 1045, 1114], [264, 746, 454, 980], [1116, 779, 1339, 1033]],
    'golfer-2-2-golfer': [[730, 840, 989, 1116], [312, 736, 517, 951], [1126, 789, 1353, 1037]],
    'golfer-2-2-scratch': [[730, 841, 985, 1115], [312, 743, 486, 950], [1124, 791, 1351, 1036]],
    'golfer-2-2-pro': [[827, 868, 1103, 1145], [317, 783, 539, 1015], [1179, 823, 1412, 1071]],
    'lifestyle-2-essential': [[673, 860, 940, 1132], [134, 794, 315, 1001], [1001, 823, 1222, 1055]],
    'lifestyle-2-2-essential': [[728, 857, 969, 1111], [342, 766, 508, 959], [1094, 805, 1303, 1038]],
    'lifestyle-4-essential-cream': [[878, 781, 1123, 1032], [279, 731, 460, 914], [1165, 769, 1362, 974]],
    'lifestyle-4-signature-green': [[899, 831, 1181, 1116], [173, 758, 370, 970], [1241, 806, 1481, 1052]],
    'lifestyle-4-elite': [[855, 817, 1180, 1127], [110, 751, 305, 976], [1217, 801, 1489, 1061]],
    'golfer-4-golf-cream': [[878, 781, 1123, 1032], [279, 735, 455, 914], [1165, 769, 1362, 975]],
    'golfer-4-scratch-green': [[898, 824, 1185, 1116], [172, 753, 381, 970], [1241, 806, 1481, 1052]],
    'golfer-4-pro-orange': [[885, 839, 1174, 1115], [172, 758, 361, 970], [1249, 806, 1479, 1052]],
    'golfer-4-pro-aligned': [[896, 841, 1187, 1129], [138, 752, 364, 981], [1276, 802, 1519, 1063]],
    'lifestyle-4-essential': [[868, 837, 1166, 1129], [111, 756, 309, 977], [1244, 802, 1492, 1064]],
    'golfer-4-pro-striped': [[891, 847, 1166, 1114], [175, 770, 350, 967], [1249, 806, 1479, 1052]],
    'lifestyle-4-signature-plain': [[899, 834, 1179, 1116], [172, 757, 370, 970], [1240, 805, 1481, 1052]],
    'lifestyle-4-2-essential': [[905, 832, 1201, 1128], [172, 745, 394, 977], [1242, 796, 1483, 1056]],
    'lifestyle-4-2-signature': [[906, 834, 1187, 1118], [174, 763, 363, 971], [1240, 805, 1480, 1052]],
    'lifestyle-4-2-elite': [[886, 838, 1173, 1115], [174, 760, 364, 971], [1235, 806, 1480, 1052]],
    'golfer-2-2-pro-golfer': [[827, 868, 1103, 1145], [317, 783, 539, 1015], [1179, 823, 1412, 1071]],
    'golfer-2-2-pro-striped': [[827, 868, 1103, 1145], [317, 783, 539, 1015], [1179, 823, 1412, 1071]],
    'golfer-2-2-pro-golfer-striped': [[827, 868, 1103, 1145], [317, 783, 539, 1015], [1179, 823, 1412, 1071]],
    'lifestyle-4-2-signature-plain': [[906, 834, 1187, 1117], [175, 763, 363, 971], [1240, 805, 1480, 1052]],
    'lifestyle-4-2-elite-striped': [[886, 838, 1173, 1115], [174, 760, 364, 972], [1235, 806, 1480, 1052]]
};
// The same carts and cameras (to the pixel)
['golfer-2-2-pro-golfer', 'golfer-2-2-pro-striped', 'golfer-2-2-pro-golfer-striped'].forEach(n => { WHEEL_SPOTS[n] = WHEEL_SPOTS['golfer-2-2-pro']; });
WHEEL_SPOTS['lifestyle-4-2-signature-plain'] = WHEEL_SPOTS['lifestyle-4-2-signature'];
WHEEL_SPOTS['lifestyle-4-2-elite-striped'] = WHEEL_SPOTS['lifestyle-4-2-elite'];

// Lifted, on the build panel's cart photo (2026-12-03, the user's choice: the stock wheels and fenders off, the lift on):
// the lifted chassis (scripts/build-lift.mjs) under the photo, and the cart, without its wheels or what is below it
// (`cut`), raised over it by `lift` (px of the 1200 px photo); on it, the lift add-ons ticked: the brush guard (`guard`)
// and the side step (`step`, the Nerf Bar). The Golfer 2+2 Scratch and Pro photos first (Golf isn't offered a lift; the Lifestyle 2+2 Elite shares the Pro's)
const LIFT_SPOTS = {
    'golfer-2-2-scratch': { chassis: 'image/Products/builds/lifted/golfer-2-2-chassis.png', cut: 'image/Products/builds/lifted/golfer-2-2-scratch-cut.png', lift: 45,
        guard: 'image/Products/builds/lifted/golfer-2-2-guard.png', step: 'image/Products/builds/lifted/golfer-2-2-step.png' },
    'golfer-2-2-pro': { chassis: 'image/Products/builds/lifted/golfer-2-2-pro-chassis.png', cut: 'image/Products/builds/lifted/golfer-2-2-pro-cut.png', lift: 70,
        guard: 'image/Products/builds/lifted/golfer-2-2-pro-guard.png', step: 'image/Products/builds/lifted/golfer-2-2-pro-step.png' },
    'golfer-2-2-pro-striped': { chassis: 'image/Products/builds/lifted/golfer-2-2-pro-chassis.png', cut: 'image/Products/builds/lifted/golfer-2-2-pro-striped-cut.png', lift: 70,
        guard: 'image/Products/builds/lifted/golfer-2-2-pro-guard.png', step: 'image/Products/builds/lifted/golfer-2-2-pro-step.png' },
    'golfer-2-2-pro-golfer': { chassis: 'image/Products/builds/lifted/golfer-2-2-pro-chassis.png', cut: 'image/Products/builds/lifted/golfer-2-2-pro-golfer-cut.png', lift: 70,
        guard: 'image/Products/builds/lifted/golfer-2-2-pro-guard.png', step: 'image/Products/builds/lifted/golfer-2-2-pro-step.png' },
    'golfer-2-2-pro-golfer-striped': { chassis: 'image/Products/builds/lifted/golfer-2-2-pro-chassis.png', cut: 'image/Products/builds/lifted/golfer-2-2-pro-golfer-striped-cut.png', lift: 70,
        guard: 'image/Products/builds/lifted/golfer-2-2-pro-guard.png', step: 'image/Products/builds/lifted/golfer-2-2-pro-step.png' },
    // The roll-out (2026-12-03): Golfer 2 and Lifestyle 2 (whose Signature and Elite are shown on the Essential photo)
    'golfer-2-pro': { chassis: 'image/Products/builds/lifted/golfer-2-pro-chassis.png', cut: 'image/Products/builds/lifted/golfer-2-pro-cut.png', lift: 66,
        guard: 'image/Products/builds/lifted/golfer-2-pro-guard.png', step: 'image/Products/builds/lifted/golfer-2-pro-step.png' },
    'golfer-2-scratch-right': { chassis: 'image/Products/builds/lifted/golfer-2-scratch-chassis.png', cut: 'image/Products/builds/lifted/golfer-2-scratch-right-cut.png', lift: 71,
        guard: 'image/Products/builds/lifted/golfer-2-scratch-guard.png', step: 'image/Products/builds/lifted/golfer-2-scratch-step.png' },
    'lifestyle-2-essential': { chassis: 'image/Products/builds/lifted/lifestyle-2-chassis.png', cut: 'image/Products/builds/lifted/lifestyle-2-essential-cut.png', lift: 66,
        guard: 'image/Products/builds/lifted/lifestyle-2-guard.png', step: 'image/Products/builds/lifted/lifestyle-2-step.png' }
};
// The 4-seaters (2026-12-03): Golfer 4 (its Pro photo and the Pro's lined-up copy) and Lifestyle 4 (one camera for its three
// photos); by camera, as scripts/build-lift.mjs names their layers
[['golfer-4-scratch', 'golfer-4-scratch'], ['golfer-4-pro-aligned', 'golfer-4-scratch'], ['golfer-4-pro', 'golfer-4-pro'],
    ['lifestyle-4-essential', 'lifestyle-4'], ['lifestyle-4-signature', 'lifestyle-4'], ['lifestyle-4-elite', 'lifestyle-4'],
    // (the sales team's photos the builds show now: one camera, the cart a little smaller, so a little less lift)
    ['golfer-4-scratch-green', 'images-4', 67], ['golfer-4-pro-orange', 'images-4', 67], ['golfer-4-pro-striped', 'images-4', 67],
    ['lifestyle-4-signature-green', 'images-4', 67], ['lifestyle-4-signature-plain', 'images-4', 67],
    // (and the Lifestyle 4+2, on the same camera)
    ['lifestyle-4-2-signature', 'lifestyle-4-2', 67], ['lifestyle-4-2-signature-plain', 'lifestyle-4-2', 67],
    ['lifestyle-4-2-elite', 'lifestyle-4-2', 67], ['lifestyle-4-2-elite-striped', 'lifestyle-4-2', 67]
].forEach(([photo, camera, lift = 71]) => {
    const at = 'image/Products/builds/lifted/';
    LIFT_SPOTS[photo] = { chassis: `${at}${camera}-chassis.png`, cut: `${at}${photo}-cut.png`, lift, guard: `${at}${camera}-guard.png`, step: `${at}${camera}-step.png` };
});

// Lifted, the chosen rims on the chassis's near wheels (2026-12-03, the user's choice), by camera (as its chassis layer is
// named): as WHEEL_SPOTS, printed by scripts/build-lift.mjs. The chassis's own rims are Mercurys; for the rims rendered on
// the chassis (LIFT_RIM_RENDERS) its near wheels are swapped for the render's instead
// (<rim> on the off-road Kendas; <rim>-morpheus and <rim>-225 on the Kenda Morpheus and 225/30-14 street tires: the chosen
// rim and tire's render, else the rim's off-road one)
const LIFT_STREET_RIMS = ['aerion-chrome', 'aerion-gloss', 'athena-chrome', 'athena-gloss', 'atlas-gloss', 'atlas-gunmetal', 'gridlock-machined', 'mercury', 'nokken-carbon', 'nokken-gloss', 'talon', 'triton', 'zeus'];
const LIFT_RIM_RENDERS = new Set(['athena-chrome', 'athena-gloss', 'gridlock-gloss', 'gridlock-machined', 'hela', 'mercury', 'talon', 'triton',
    ...LIFT_STREET_RIMS.map(r => `${r}-morpheus`), ...[...LIFT_STREET_RIMS, 'gridlock-gloss'].map(r => `${r}-225`)]);
function liftRimLayer(lift) {
    const o = detailBuild.options || {};
    const face = o.wheels && rimFace(o.wheels), rim = face && face.key.replace(/^\d+-/, '');
    const tire = (WHEEL_TIRE_KEYS.find(([re]) => re.test(String(o.wheels).replace(/^.+? with /, ''))) || [])[1];
    // (a street tire on a 12" rim is drawn whole instead: the renders are on the off-road tires)
    // (a Morpheus with no render of its own, the Gridlock Gloss: its 225/30 one, a street tire too, 2026-12-10)
    // (the off-road renders, <rim>.jpg, are of 12" rims: a 14" one on an off-road tire isn't shown as its 12" render,
    // 2026-12-17, the user's check: the rim looked small; it's drawn on the chassis's tire instead, buildPanelWheels)
    const pick = !(face && face.whole) && [`${rim}-${tire}`, tire === 'morpheus' && `${rim}-225`, /^12-/.test(face.key) && rim].find(k => rim && k && LIFT_RIM_RENDERS.has(k));
    return pick ? lift.chassis.replace(/-chassis\..*$/, `-rim-${pick}.png`) : null;
}
const LIFT_RIMS = {
    'golfer-2-2-pro': { wheels: [[877, 1007, 74, 106], [340, 913, 41, 79]], tire: '#313130' },
    'golfer-2-2': { wheels: [[785, 975, 63, 100], [333, 886, 35, 75]], tire: '#30302f' },
    'golfer-2-pro': { wheels: [[814, 970, 70, 100], [308, 881, 39, 75]], tire: '#313130' },
    'golfer-2-scratch': { wheels: [[883, 1024, 76, 104], [337, 932, 42, 78]], tire: '#313030' },
    'lifestyle-2': { wheels: [[709, 1003, 72, 100], [189, 914, 40, 75]], tire: '#313030' },
    'golfer-4-scratch': { wheels: [[956, 977, 76, 104], [191, 870, 42, 78]], tire: '#313130' },
    'images-4': { wheels: [[947, 975, 72, 99], [222, 871, 40, 74]], tire: '#313030' },
    'golfer-4-pro': { wheels: [[950, 976, 76, 104], [185, 869, 42, 78]], tire: '#313130' },
    'lifestyle-4-2': { wheels: [[947, 975, 72, 99], [222, 871, 40, 74]], tire: '#313030' },
    'lifestyle-4': { wheels: [[931, 977, 76, 104], [166, 870, 42, 78]], tire: '#313130' }
};
// The far front tire, seen from its inner side [cx, cy, rx, ry of its face; its tread shows to the right], by camera:
// the chassis photo's (921, 606, 75, 128) placed as scripts/build-lift.mjs places each camera's chassis. A whole wheel
// (a street tire) is drawn over it too, so it doesn't stay the off-road tire (2026-12-09)
const LIFT_FAR_TIRES = {
    'golfer-2-2-pro': [1285, 935, 92, 156], 'golfer-2-2': [1218, 887, 77, 147], 'golfer-2-pro': [1198, 902, 86, 147], 'golfer-2-scratch': [1297, 953, 93, 154],
    'lifestyle-2': [1103, 935, 89, 147], 'golfer-4-scratch': [1370, 906, 93, 154], 'images-4': [1338, 908, 88, 145], 'golfer-4-pro': [1364, 905, 93, 154],
    'lifestyle-4-2': [1338, 908, 88, 145], 'lifestyle-4': [1345, 906, 93, 154]
};
function liftWheelSpot(lift) {
    const camera = lift.chassis.split('/').pop().replace(/-chassis\..*$/, ''); // (the build gives some a .png.webp ending)
    const rims = LIFT_RIMS[camera];
    return rims && { fill: 0.55, ...rims, far: LIFT_FAR_TIRES[camera] };
}

// Lifted, a round close-up of the cart's front (where the brush guard goes) in the top corner of Your build's photo
// (2026-12-09, the user's choice). LIFT_FRONTS: the middle of each camera's front (its guard layer's middle, as
// scripts/build-lift.mjs places it), in px of the 1600 x 1200 photo
const LIFT_FRONTS = {
    'golfer-2-2': [1095, 792], 'golfer-2-2-pro': [1183, 830], 'golfer-2-pro': [1074, 801], 'golfer-2-scratch': [1152, 849],
    'golfer-4-pro': [1226, 810], 'golfer-4-scratch': [1232, 811], 'images-4': [1208, 816], 'lifestyle-2': [972, 836],
    'lifestyle-4-2': [1208, 816], 'lifestyle-4': [1207, 811]
};

function buildPanelLift(product) {
    const cfg = (detailBuild.options || {}).lift && COLOR_PREVIEW[detailPreviewKey(product)];
    return cfg ? LIFT_SPOTS[cfg.base.split('/').pop().split('.')[0]] || null : null;
}

// The panel's photo: the cart in its chosen colours (and rims), or lifted. The cart's img comes first (syncBuildPanelPhoto
// updates the first img's src)
function buildPanelPhoto(product, photo) {
    // A pre-owned builder shows its own cart, the Certified Pre-Owned card's photo, as it is (2026-12-03, the user's choice)
    if (product.allBuilds) return `<div class="build-panel-photo"><img src="${attrText(product.image)}" alt="${attrText(product.name)}" onload="placeBuildPanel()"></div>`;
    const alt = `${attrText(product.name)} in the chosen colors`;
    const lift = buildPanelLift(product);
    if (!lift) return `<div class="build-panel-photo"><img src="${attrText(photo)}" alt="${alt}" onload="placeBuildPanel()">${buildPanelWheels(product)}</div>`;
    const addOns = (detailBuild.options || {}).liftAddOns || [];
    // (half the lift up for the cart, half down for the chassis, so the canopy stays in the frame)
    // (a whole wheel on a street tire: the chassis whose far rear tire is a street tire too; scripts/build-lift.mjs)
    const wheels = (detailBuild.options || {}).wheels, face = wheels && rimFace(wheels);
    const chassis = face && face.whole && !face.offroad ? lift.chassis.replace(/-chassis\./, '-chassis-street.') : lift.chassis;
    const layers = (img) => `
        <img src="${attrText(photo)}" ${img} style="-webkit-mask-image:url('${lift.cut}'); mask-image:url('${lift.cut}')">
        <img class="build-panel-chassis" src="${chassis}" alt="">${liftRimLayer(lift) ? `<img class="build-panel-chassis build-panel-rims" src="${liftRimLayer(lift)}" alt="">` : buildPanelWheels(product)}${liftFarInner(lift)}
        ${addOns.includes('GC Brush Guard') ? `<img class="build-panel-add-on" src="${lift.guard}" alt="">` : ''}
        ${addOns.includes('Nerf Bar') ? `<img class="build-panel-add-on" src="${lift.step}" alt="">` : ''}`;
    const style = `--lift:${(lift.lift / 24).toFixed(3)}%`;
    // the close-up: the same layers, the front (less the cart's raise: the guard is drawn with the cart) in its middle
    const front = LIFT_FRONTS[lift.guard.split('/').pop().replace(/-guard\..*$/, '')];
    const lens = front ? `<div class="build-panel-lens" aria-hidden="true" style="--fx:${(front[0] / 1600).toFixed(4)}; --fy:${(front[1] / 1200 - lift.lift / 2400).toFixed(4)}">
        <div class="build-panel-photo build-panel-lifted" style="${style}">${layers('alt=""')}</div></div>` : '';
    return `<div class="build-panel-photo build-panel-lifted" style="${style}">${layers(`alt="${alt}, lifted" onload="placeBuildPanel()"`)}${lens}
    </div>`;
}

// A wheel's height in inches, from its tire's name (205/40-R12, 23x10.5-12, Kraken 23X10-12)
function tireInches(tire, size) {
    const metric = String(tire).match(/(\d{3})\/(\d{2})-?R?(\d{2})/);
    if (metric) return +metric[3] + 2 * metric[1] * metric[2] / 100 / 25.4;
    const flot = String(tire).match(/(\d{2}(?:\.\d)?)\s*x/i);
    if (flot) return +flot[1];
    return /kra?ken/i.test(tire) ? 23 : size + 6;
}
// The chosen rim's photo, the rim's outer lip in it [cx, cy, rx, ry], the photo's size, and how much of the tire's height
// the rim fills. The product photos show the wheel's face to the right; the cart's near wheels face left, so it is mirrored
// The Kruizer and Kraken photos' turned wheel (by photo, wheel-<key>.jpg): its tire's face [cx, cy, rx, ry], the photo's
// size and the wheel's outline box [left, top, right, bottom] (printed by scripts/cut-wheels.mjs, as the 215/35 photos'
// box in rimFace is)
const PAIR_FACES = {
    '12-athena-chrome-kraken': [579, 231, 117, 202, 725, 470, [368, 29, 696, 432]], '12-athena-chrome-kruizer': [594, 212, 106, 184, 728, 433, [440, 28, 700, 395]], '12-athena-gloss-kraken': [579, 230, 117, 201, 725, 470, [354, 29, 696, 431]],
    '12-athena-gloss-kruizer': [594, 213, 107, 185, 729, 435, [445, 28, 701, 397]], '12-athena-machined-kraken': [579, 230, 117, 201, 725, 470, [354, 29, 696, 431]], '12-athena-machined-kruizer': [592, 213, 108, 186, 728, 437, [458, 27, 700, 399]],
    '12-gridlock-gloss-kraken': [582, 230, 117, 202, 729, 470, [387, 28, 699, 432]], '12-gridlock-gloss-kruizer': [594, 213, 107, 185, 729, 436, [445, 28, 701, 398]], '12-gridlock-machined-kraken': [582, 230, 117, 202, 729, 470, [385, 28, 699, 432]],
    '12-gridlock-machined-kruizer': [594, 213, 107, 185, 729, 435, [445, 28, 701, 397]], '12-hela-kraken': [582, 230, 117, 202, 729, 470, [385, 28, 699, 432]], '12-hela-kruizer': [566, 206, 104, 179, 698, 427, [394, 27, 670, 385]],
    '12-mercury-kraken': [579, 230, 117, 201, 725, 470, [384, 29, 696, 431]], '12-mercury-kruizer': [593, 211, 107, 184, 728, 433, [446, 27, 700, 395]], '12-talon-kraken': [579, 229, 117, 201, 725, 470, [384, 28, 696, 430]],
    '12-talon-kruizer': [593, 212, 106, 184, 727, 433, [445, 28, 699, 395]], '12-triton-kraken': [580, 230, 116, 201, 725, 470, [396, 29, 696, 430]], '12-triton-kruizer': [590, 211, 106, 183, 724, 432, [434, 28, 696, 394]],
    '14-aerion-chrome-kraken': [753, 301, 154, 266, 943, 622, [523, 35, 907, 566]], '14-aerion-gloss-kraken': [435, 158, 92, 158, 533, 333, [293, 0, 527, 316]], '14-athena-chrome-kraken': [564, 225, 115, 198, 707, 467, [399, 27, 679, 423]],
    '14-athena-gloss-kraken': [442, 154, 86, 149, 532, 320, [274, 5, 528, 303]], '14-atlas-gunmetal-kraken': [394, 147, 73, 127, 486, 303, [249, 20, 467, 273]], '14-gridlock-gloss-kraken': [512, 204, 104, 179, 641, 425, [364, 25, 616, 383]],
    '14-gridlock-machined-kraken': [512, 204, 104, 179, 642, 425, [364, 25, 616, 383]], '14-mercury-kraken': [450, 157, 89, 153, 544, 322, [283, 4, 539, 310]], '14-nokken-carbon-kraken': [570, 208, 105, 181, 703, 436, [377, 27, 675, 389]],
    '14-nokken-chrome': [488, 162, 93, 160, 586, 335, [317, 2, 581, 321]], '14-talon-kraken': [551, 226, 115, 199, 694, 468, [380, 27, 666, 424]], '14-triton-kraken': [577, 229, 117, 202, 723, 476, [396, 27, 694, 430]],
    '14-zeus-kraken': [472, 159, 92, 159, 565, 332, [286, 0, 564, 317]] };
function rimFace(name) {
    if (/^8/.test(name)) return { key: 'steel', src: 'image/Options/wheel-8-steel.jpg', at: [277, 307, 54, 56], w: 500, h: 448, fill: 0.58 };
    if (/^10"/.test(name)) return { key: 'gunmetal', src: 'image/Options/wheel-10-5spoke-gunmetal.jpg', at: [403, 363, 148, 208], w: 653, h: 722, fill: 0.61 };
    // (the Golf build's lifted wheels are named without a size: 14" rims)
    const loose = String(name).match(/^(.+?) with (.+)$/);
    const p = parseWheel(name) || (loose && { size: 14, rim: loose[1], tire: loose[2] });
    if (!p) return null;
    const rim = /^Nokken(?! (Gloss|Carbon))/.test(p.rim) ? 'nokken-chrome' : (WHEEL_RIM_KEYS.find(([re]) => re.test(p.rim)) || [])[1];
    if (!rim) return null;
    const fill = Math.min(0.82, (p.size + 0.7) / tireInches(p.tire, p.size));
    // (a Kraken, 2026-12-10, the user's report: changing the tire changed nothing: lifted, the chassis's own off-road
    // tires showed: its own photo's turned wheel, whole, as a Kruizer's is below; `offroad`: the far rear stays knobby)
    const kr = /^Kraken/i.test(p.tire) && PAIR_FACES[rim === 'nokken-chrome' ? '14-nokken-chrome' : `${p.size}-${rim}-kraken`];
    if (kr) return { key: `${p.size}-${rim}-kraken`, src: `image/Options/wheel-${rim === 'nokken-chrome' ? '14-nokken-chrome' : `${p.size}-${rim}-kraken`}.jpg`,
        at: [kr[0], kr[1], kr[2] * 155 / 249 / (191 / 335), kr[3]], w: kr[4], h: kr[5], fill, whole: kr.slice(0, 4), box: kr[6], offroad: true };
    if (rim === 'nokken-chrome') return { key: rim, src: 'image/Options/wheel-14-nokken-chrome.jpg', at: [160, 162, 110, 110], w: 586, h: 335, fill };
    const src = `image/Options/wheel-${p.size}-${rim}-${p.size === 12 ? '215' : '225'}.jpg`;
    // Each size's photos are shot alike; the 14" Gridlock and Triton ones are framed differently
    const shot = p.size === 12 ? { at: [407, 365, 155, 249], w: 626, h: 725 }
        : /gridlock/.test(rim) ? { at: [413, 368, 190, 262], w: 677, h: 725 }
        : rim === 'triton' ? { at: [554, 478, 216, 338], w: 835, h: 965 }
        : { at: [410, 370, 159, 260], w: 626, h: 724 };
    // A 12" rim on a street tire (215/35-12, Kruizer 205/40-R12) is drawn whole, tire and all, from its 215/35 photo
    // (2026-12-09, the user's report: the tire never changed, only the rim). `whole`: the tire's face in that photo
    // [cx, cy, rx, ry]; its tread shows to the left of it; `box`: the whole wheel's outline [left, top, right, bottom]
    const whole = p.size === 12 && !isOffroad12(p.tire) ? { whole: [407, 362, 191, 335], box: [27, 28, 597, 697] } : {};
    // (a Kruizer, 2026-12-10, the user's report: changing the tire changed nothing: its own photo's turned wheel, cut out
    // by scripts/cut-wheels.mjs; its rim is shaped as the 215/35 photos' is, to the tire's face)
    const kz = whole.whole && /Kruizer/.test(p.tire) && PAIR_FACES[`12-${rim}-kruizer`];
    if (kz) return { key: `${p.size}-${rim}-kruizer`, src: `image/Options/wheel-12-${rim}-kruizer.jpg`, at: [kz[0], kz[1], kz[2] * 155 / 249 / (191 / 335), kz[3]],
        w: kz[4], h: kz[5], fill, whole: kz.slice(0, 4), box: kz[6], under: { src, w: 626, h: 725, ...whole } };
    return { key: `${p.size}-${rim}`, src, ...shot, fill, ...whole };
}
let buildPanelWheelsDrawn = 0;
// A far wheel's inner side, as it is seen from the cart's near side (2026-12-26, the user's report: lifted, the far front
// wheel showed its rim's design, as if facing the camera): no spokes, the rim's dark barrel [cx, cy, rx, ry] and in it a
// plain hub, its mounting face
// (ring: only the barrel's ring, from the hub out, so the hub and the suspension in front of it stay as photographed)
function wheelInnerSide(id, cx, cy, rx, ry, ring) {
    const e = (k, fill, more = '') => `<ellipse cx="${(+cx).toFixed(1)}" cy="${(+cy).toFixed(1)}" rx="${(rx * k).toFixed(1)}" ry="${(ry * k).toFixed(1)}" fill="${fill}"${more}/>`;
    if (ring) {
        const arc = k => `M${(cx - rx * k).toFixed(1)} ${(+cy).toFixed(1)}a${(rx * k).toFixed(1)} ${(ry * k).toFixed(1)} 0 1 0 ${(2 * rx * k).toFixed(1)} 0a${(rx * k).toFixed(1)} ${(ry * k).toFixed(1)} 0 1 0 ${(-2 * rx * k).toFixed(1)} 0Z`;
        return `
            <radialGradient id="${id}-barrel"><stop offset="0" stop-color="#2b2b29"/><stop offset="0.78" stop-color="#181817"/><stop offset="0.93" stop-color="#2f2f2d"/><stop offset="1" stop-color="#4a4a46"/></radialGradient>
            <path d="${arc(1)}${arc(0.36)}" fill="url(#${id}-barrel)" fill-rule="evenodd"/>`;
    }
    return `
            <radialGradient id="${id}-barrel"><stop offset="0" stop-color="#2b2b29"/><stop offset="0.78" stop-color="#181817"/><stop offset="0.93" stop-color="#2f2f2d"/><stop offset="1" stop-color="#4a4a46"/></radialGradient>
            <radialGradient id="${id}-hub" cx="0.42" cy="0.4"><stop offset="0" stop-color="#5b5b57"/><stop offset="0.7" stop-color="#363634"/><stop offset="1" stop-color="#242423"/></radialGradient>
            ${e(1, `url(#${id}-barrel)`)}
            ${e(0.5, 'none', ' stroke="#3a3a37" stroke-width="2"')}
            ${e(0.3, `url(#${id}-hub)`)}`;
}
// Lifted, the far front wheel's inner side over the chassis's own, a rim render's, or what of the chassis's shows past a
// whole wheel's: on the chassis's far rim (where a whole wheel's rim shows too), measured in its photo: right of its tire's face (LIFT_FAR_TIRES) by a third
// of the face's width, 0.61 of the face's size (the chassis's 12" rims on 23" tires); a ring, the hub and the suspension
// arm in front of it as photographed
function liftFarInner(lift) {
    const camera = lift.chassis.split('/').pop().replace(/-chassis\..*$/, '');
    const far = LIFT_FAR_TIRES[camera];
    if (!far) return '';
    // (a whole wheel, drawn there over the chassis's: its rim sits a little left of the chassis's and is bigger: the whole
    // barrel there, with a hub, as its own rim's face would show otherwise)
    // (an off-road whole wheel, a Kraken, isn't drawn there: the chassis's own off-road tire stays, seen from behind it's
    // the same; only a street tire's whole wheel is, buildPanelWheels)
    const o = detailBuild.options || {}, face = o.wheels && rimFace(o.wheels), fill = face ? face.fill : 0.55;
    const drawn = !liftRimLayer(lift) && face && face.whole && !face.offroad;
    const [cx, cy, rx, ry] = far, id = `build-panel-f${++buildPanelWheelsDrawn}`;
    // (bigger for a bigger rim: a 14" fills more of its tire than a 12")
    const [dx, k] = drawn ? [0.13 - (fill - 0.55) * 0.6, 0.76 * Math.sqrt(fill / 0.55)] : [0.32, 0.61];
    return `<svg class="build-panel-wheels build-panel-far" viewBox="0 0 1600 1200" aria-hidden="true">${wheelInnerSide(id, cx + rx * dx, cy + ry * 0.05, rx * k, ry * k, !drawn)}</svg>`;
}
function buildPanelWheels(product) {
    const o = detailBuild.options || {};
    const cfg = o.wheels && COLOR_PREVIEW[detailPreviewKey(product)];
    // (lifted, on the chassis layer's wheels: it is also what tells the wheel from the backdrop)
    const lift = cfg && buildPanelLift(product);
    const spot = cfg && (lift ? liftWheelSpot(lift) : WHEEL_SPOTS[cfg.base.split('/').pop().split('.')[0]]);
    const face = spot && rimFace(o.wheels);
    if (!face || face.key === spot.stock || (lift && liftRimLayer(lift))) return '';
    const [fx, fy, frx, fry] = face.at;
    const k = face.fill / spot.fill;
    const id = `build-panel-w${++buildPanelWheelsDrawn}`; // ids of its own, each time it is drawn
    // A whole wheel (`face.whole`): the photo's wheel, cut from its white backdrop (scripts/cut-wheels.mjs), over each
    // near wheel, mirrored: its tire's height on the old tire's (the old rim's lip over how much of the tire it fills, a
    // build photo's `fill`), and as wide as that, as the old rim is to the photo's rim (a tire's face is the shape of its
    // rim's); a rear tire at least as wide as it reaches (`rearTire`). Lifted, on the chassis's tires' outlines (below)
    if (face.whole) {
        const [, , wrx, wry] = face.whole, [, , prx, pry] = face.at;
        // each wheel: its face's centre on the cart and its half width and height there. (A Kruizer's turned wheel shows
        // less tread than the cart's old tires, the lifted chassis's knobby ones most: the same rim's 215/35 wheel goes
        // under it, face on face, and only its street tread shows past it)
        const layers = [face.under, face].filter(Boolean).map(g => ({ g, cut: g.src.replace('image/Options/', 'image/Options/cut/').replace(/\.jpg$/, '.png') }));
        const put = (x, y, hw, hh) => layers.map(({ g, cut }) => `
        <image href="${cut}" width="${g.w}" height="${g.h}" transform="translate(${x} ${(+y).toFixed(1)}) scale(${(-hw / g.whole[2]).toFixed(4)} ${(hh / g.whole[3]).toFixed(4)}) translate(${-g.whole[0]} ${-g.whole[1]})"/>`).join('');
        // (lifted, 2026-12-10, the user's report: the chassis's knobby tires showed around the new ones, and the backdrop
        // through a gap above the rear one: each near wheel's outline on the knobby tire's whole outline, measured in the
        // chassis photo (scripts/build-lift.mjs chassis-source.jpg) from its rim's centre, in rim heights (CHASSIS_RIMS):
        // [left, top, right, bottom], front and rear, a little past the edge)
        const fit = box => layers.map(({ g, cut }) => {
            const [x0, y0, x1, y1] = box, [gx0, gy0, gx1, gy1] = g.box;
            return `
        <image href="${cut}" width="${g.w}" height="${g.h}" transform="translate(${x1.toFixed(1)} ${y0.toFixed(1)}) scale(${(-(x1 - x0) / (gx1 - gx0)).toFixed(4)} ${((y1 - y0) / (gy1 - gy0)).toFixed(4)}) translate(${-gx0} ${-gy0})"/>`;
        }).join('');
        const LIFT_TIRES = [[-1.08, -1.81, 1.94, 1.67], [-0.88, -2.12, 1.86, 1.38]];
        // (2026-12-17, the user's ask: tires that look real) each wheel's outline on the cart, from where put() places the
        // photo's wheel: the layers' outlines together
        const putBox = (x, y, hw, hh) => {
            const bs = layers.map(({ g }) => [x - hw / g.whole[2] * (g.box[2] - g.whole[0]), y + hh / g.whole[3] * (g.box[1] - g.whole[1]),
                x - hw / g.whole[2] * (g.box[0] - g.whole[0]), y + hh / g.whole[3] * (g.box[3] - g.whole[1])]);
            return [Math.min(...bs.map(b => b[0])), Math.min(...bs.map(b => b[1])), Math.max(...bs.map(b => b[2])), Math.max(...bs.map(b => b[3]))];
        };
        // A wheel as it sits on the cart: a soft shadow where its tire meets the floor, the photo's wheel a little softer and
        // flatter in contrast (product photos are crisper than the cart's), and its top shaded where the fender hides the light;
        // the far wheel darker still, in the cart's shade (`far`)
        let wheelN = 0;
        const seat = (wheel, [x0, y0, x1, y1], far) => {
            const n = wheelN++, w = x1 - x0, h = y1 - y0;
            return `
        <ellipse cx="${((x0 + x1) / 2).toFixed(1)}" cy="${(y1 - h * 0.015).toFixed(1)}" rx="${(w * 0.4).toFixed(1)}" ry="${(h * 0.04).toFixed(1)}" fill="#000" opacity="0.5" filter="url(#${id}-shadow)"/>
        <g filter="url(#${id}-${far ? 'shade' : 'match'})">${wheel}</g>
        <mask id="${id}-m${n}" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="1200"><g filter="url(#${id}-white)">${wheel}</g></mask>
        <rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="url(#${id}-arch)" mask="url(#${id}-m${n})"/>`;
        };
        const putSeated = (x, y, hw, hh, far, over = '') => seat(put(x, y, hw, hh) + over, putBox(x, y, hw, hh), far);
        // (2026-12-26, the user's report: the old tire showed past the new one, layered) a wheel grown, wider or taller,
        // to the old tire's outline (WHEEL_TIRE_BOXES) wherever the old one reaches past it; never made smaller
        const oldTires = WHEEL_TIRE_BOXES[cfg.base.split('/').pop().split('.')[0]] || [];
        const cover = (x, y, hw, hh, old) => {
            if (!old) return [x, y, hw, hh];
            const [l, t, r, b] = putBox(x, y, hw, hh), [ol, ot, or, ob] = old;
            const L = Math.min(l, ol + 2), R = Math.max(r, or - 2), T = Math.min(t, ot + 2), B = Math.max(b, ob - 2);
            const kx = (R - L) / (r - l), ky = (B - T) / (b - t);
            return [L + (x - l) * kx, T + (y - t) * ky, hw * kx, hh * ky];
        };
        // (not lifted, 2026-12-25, the user's ask: the new wheels looked laid over the cart) the cart itself over the new
        // wheels (its cut-out, as lifted), so the fenders and bumper come in front of the new tires as they would; tinted as
        // the photo is (it's multiplied onto the panel's #ECECE6, site.css; this layer isn't)
        const photoKey = cfg.base.split('/').pop().split('.')[0];
        const cut = !lift && LIFT_SPOTS[photoKey] && LIFT_SPOTS[photoKey].cut;
        const shownEl = document.getElementById('detail-color-img');
        const shown = (shownEl && shownEl.getAttribute('src')) || cfg.base;
        return `<svg class="build-panel-wheels" viewBox="0 0 1600 1200" aria-hidden="true">
        ${cut ? `<filter id="${id}-paper" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.925 0 0 0 0 0 0.925 0 0 0 0 0 0.902 0 0 0 0 0 1 0"/></filter>` : ''}
        <filter id="${id}-match" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="0.8"/>
            <feComponentTransfer><feFuncR type="linear" slope="0.86" intercept="0.05"/><feFuncG type="linear" slope="0.86" intercept="0.05"/><feFuncB type="linear" slope="0.86" intercept="0.05"/></feComponentTransfer></filter>
        <filter id="${id}-shade" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="0.8"/>
            <feComponentTransfer><feFuncR type="linear" slope="0.66" intercept="0.03"/><feFuncG type="linear" slope="0.66" intercept="0.03"/><feFuncB type="linear" slope="0.66" intercept="0.03"/></feComponentTransfer></filter>
        <filter id="${id}-white"><feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/></filter>
        <filter id="${id}-shadow" x="-50%" y="-300%" width="200%" height="700%"><feGaussianBlur stdDeviation="7"/></filter>
        <linearGradient id="${id}-arch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="0.42" stop-color="#000" stop-opacity="0"/></linearGradient>
        ${spot.wheels.map(([cx, cy, rx, ry], n) => {
            if (lift) { const box = LIFT_TIRES[n].map((v, k) => (k % 2 ? cy : cx) + v * ry); return seat(fit(box), box); }
            const sy = ry / spot.fill / wry;
            const reach = n ? spot.rearTire || 0 : 0;
            const sx = Math.max(sy * (rx / ry) / (prx / pry), reach / wrx);
            const [x, y, hw, hh] = lift ? [cx, cy, sx * wrx, sy * wry] : cover(cx, cy, sx * wrx, sy * wry, oldTires[n]);
            return putSeated(x, y, hw, hh);
        }).join('')}${lift && spot.far && !face.offroad ? putSeated(spot.far[0], spot.far[1], spot.far[2], spot.far[3], true) : ''}${!lift && spot.farFront ? (() => {
            // (not lifted: the far front wheel on its rim's lip, as tall as the old tire, top to bottom, so none of it shows
            // above the new one, as wide as its rim's shape says, and clipped where the bumper and body hide it; the cut's
            // corner rounded as the bumper's is, 2026-12-17: a square one left a dark notch beside the wheel)
            const [cx, cy, rx, ry] = spot.farFront, [bx, by, bt, tx, ty, bottom] = spot.farHid;
            const hh = (bottom - ty + 4) / 2, hw = hh * (rx / ry) / (prx / pry) * (wrx / wry), y = (ty - 4 + bottom) / 2;
            // (2026-12-18, the user's report: its spokes showed, a wheel pasted on) this wheel is seen from its inner side:
            // no spokes, the rim's dark barrel, as big as the new rim, and in it a plain hub (2026-12-26: the photo's own
            // hub and lip showed the old rim's face)
            const f = face.fill, inner = wheelInnerSide(id, cx, y, hw * f, hh * f);
            return `
        <clipPath id="${id}-far"><path d="M0 1200V${by}H${bx - 24}Q${bx} ${by - 6} ${bx} ${by - 30}V${bt}L${tx} ${ty}H1600V1200Z"/></clipPath>
        <g clip-path="url(#${id}-far)">${putSeated(...cover(cx, y, hw, hh, oldTires[2]), true, inner)}</g>`;
        })() : ''}${cut ? `
        <mask id="${id}-body" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="1200" style="mask-type:alpha"><image href="${cut}" width="1600" height="1200"/></mask>
        <image href="${shown}" width="1600" height="1200" mask="url(#${id}-body)" filter="url(#${id}-paper)"/>` : ''}
    </svg>`;
    }
    // All of it stays on the photo's wheel: inside the old rim, or on a pixel of the photo that isn't the white backdrop
    // (a rear wheel is seen nearly edge-on, and a few pixels off there showed rim on the backdrop). The tire-coloured patch
    // reaches past the old rim's lip, with a soft edge, for a new rim smaller than it
    return `<svg class="build-panel-wheels" viewBox="0 0 1600 1200" aria-hidden="true">
        <filter id="${id}-dark" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="-.333 -.333 -.333 0 1 -.333 -.333 -.333 0 1 -.333 -.333 -.333 0 1 0 0 0 1 0"/>
            <feComponentTransfer><feFuncR type="discrete" tableValues="0 1 1 1 1 1 1 1"/><feFuncG type="discrete" tableValues="0 1 1 1 1 1 1 1"/><feFuncB type="discrete" tableValues="0 1 1 1 1 1 1 1"/></feComponentTransfer></filter>
        <filter id="${id}-soft"><feGaussianBlur stdDeviation="3"/></filter>
        <filter id="${id}-match" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="0.8"/>
            <feComponentTransfer><feFuncR type="linear" slope="0.86" intercept="0.05"/><feFuncG type="linear" slope="0.86" intercept="0.05"/><feFuncB type="linear" slope="0.86" intercept="0.05"/></feComponentTransfer></filter>
        <mask id="${id}-wheel" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="1200">
            <image href="${lift ? lift.chassis : cfg.base}" width="1600" height="1200" filter="url(#${id}-dark)"/>
            ${spot.wheels.map(([cx, cy, rx, ry]) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff"/>`).join('')}
        </mask>
        <clipPath id="${id}-rim"><ellipse cx="${fx}" cy="${fy}" rx="${frx}" ry="${fry}"/></clipPath>
        <g mask="url(#${id}-wheel)">${spot.wheels.map(([cx, cy, rx, ry]) => `
            <ellipse cx="${cx}" cy="${cy}" rx="${rx * 1.12}" ry="${ry * 1.1}" fill="${spot.tire}" filter="url(#${id}-soft)"/>
            <g filter="url(#${id}-match)"><image href="${face.src}" width="${face.w}" height="${face.h}" clip-path="url(#${id}-rim)"
                transform="translate(${cx} ${cy}) scale(${(-rx * k / frx).toFixed(4)} ${(ry * k / fry).toFixed(4)}) translate(${-fx} ${-fy})"/></g>`).join('')}
        </g>
    </svg>`;
}

// Four wheels to a group, then "Browse more wheels" (2026-12-04, the user's choice); a group opens whole once asked, or
// when its chosen wheel is past the first four
let wheelsShownAll = new Set();
function showMoreWheels(key) {
    wheelsShownAll.add(key);
    refreshTempoOptions();
}
function limitWheelCards(key, cards, activeIndex) {
    if (isPhoneView() || cards.length <= 4 || wheelsShownAll.has(key) || activeIndex >= 4) return `<div class="opt-grid">${cards.join('')}</div>`;
    return `<div class="opt-grid">${cards.slice(0, 4).join('')}</div>
        <button type="button" class="btn btn-primary wheel-more" onclick="showMoreWheels('${key}')">Browse more wheels (${cards.length - 4})</button>`;
}

function renderWheelPicker(g, o) {
    const cur = parseWheel(o.wheels);
    const card = (n, label, photoText) => optionCard({ key: `wheels:${g.options.indexOf(n)}`, label, photo: wheelPhoto(photoText || n), active: o.wheels === n,
        onclick: `pickTempoOption('wheels', ${g.options.indexOf(n)})`, kind: 'radio', inline: true });
    // Not lifted (2026-12-04, the user's choice): Standard wheels (the build's own), Upgraded 10", Upgraded 12" (rims, then
    // the chosen rim's tire)
    if (g.allowed && g.standard && !(o.lift && g.allowed.up.length)) {
        const std = g.allowed.std;
        const ten = std.filter(n => n !== g.standard && /^10"/.test(n));
        // Upgraded 12" as the lifted wheels go (2026-12-04, the user's choice): the tire first, then the rims on it. Unlifted,
        // the street tires only (215/35-12, Kruizer 205/40-R12); the off-road 12" tires and the 14" wheels stay hidden until
        // the cart is lifted
        const street12 = std.map(n => ({ n, p: parseWheel(n) })).filter(x => x.p && x.p.size === 12 && !isOffroad12(x.p.tire));
        const tires12 = [...new Set(street12.map(x => x.p.tire))];
        const tire12 = cur && cur.size === 12 && tires12.includes(cur.tire) ? cur.tire : tires12.includes(wheelsTire12) ? wheelsTire12 : tires12[0];
        const onTire12 = street12.filter(x => x.p.tire === tire12);
        const cards12 = onTire12.map(x => optionCard({ key: `wheels:12:${x.p.rim}`, label: `12" ${x.p.rim} rims, ${shownName(x.p.tire)} tires`, photo: wheelPhoto(x.n),
            active: x.n === o.wheels, onclick: `pickTempoOption('wheels', ${g.options.indexOf(x.n)})`, kind: 'radio', inline: true }));
        const tireSegs12 = optionSegments(tires12.map(t => ({ key: `wheels:tire:${t}`, label: shownName(t), active: t === tire12, onclick: `pickWheelTire12('${t}')` })));
        // On a phone, the 12" ones' tire, then all of them together (2026-12-07, the user's choice)
        if (isPhoneView()) return `
        <div class="opt-group" role="group" aria-label="${g.title}">
            <div class="opt-group-head"><p class="opt-group-title">${g.title}</p><p class="opt-group-hint">Choose one</p></div>
            ${tires12.length > 1 ? `<div class="wheel-tire-row"><p class="opt-group-title">Tire for 12"</p>${tireSegs12}</div>` : ''}
            <div class="opt-grid">${card(g.standard, g.labels[g.standard] || g.standard)}${ten.map(n => card(n, g.labels[n] || n)).join('')}${cards12.join('')}</div>
        </div>`;
        const section = (title, body) => `<p class="opt-grid-label opt-upgrade-head"><span>${title}</span></p>${body}`;
        return `
        <div class="opt-group" role="group" aria-label="${g.title}">
            <div class="opt-group-head"><p class="opt-group-title">${g.title}</p><p class="opt-group-hint">Choose one</p></div>
            ${section('Standard wheels', `<div class="opt-grid">${card(g.standard, g.labels[g.standard] || g.standard)}</div>`)}
            ${ten.length ? section('Upgraded 10"', limitWheelCards('10', ten.map(n => card(n, g.labels[n] || n)), ten.indexOf(o.wheels))) : ''}
            ${cards12.length ? section('Upgraded 12"', `<p class="opt-group-title">Tire for 12"</p>${tireSegs12}
                <div class="mt-3">${limitWheelCards(`12:${tire12}`, cards12, onTire12.findIndex(x => x.n === o.wheels))}</div>`) : ''}
        </div>`;
    }
    // The Golfer line (2026-11-26): only the document's wheels, the Rims Upgrade ones once lifted
    if (g.allowed) {
        const list = o.lift && g.allowed.up.length ? g.allowed.up : g.allowed.std;
        // One wheel (Golf's 8" steel rims) isn't a choice: it's in the Included list (2026-11-26)
        if (list.length < 2) return '';
        // (and any lifted list with more than one size or tire, the Pro / Elite ones too: 2026-12-02, the user's check, they
        // showed the 12" and 14" wheels on four tires as one row of cards, with no size or tire to choose)
        const parsed = list.map(parseWheel).filter(Boolean);
        const mixed = new Set(parsed.map(p => p.size)).size > 1 || new Set(parsed.map(p => p.tire)).size > 1;
        if (list.length > 16 || (o.lift && (g.groupedLift || mixed))) return renderWheelGroups(g, o, list);
        return `
        <div class="opt-group" role="group" aria-label="${g.title}">
            <div class="opt-group-head"><p class="opt-group-title">${g.title}</p><p class="opt-group-hint">${o.lift && g.allowed.up.length ? 'Lifted wheels' : list.length > 1 ? 'Choose one' : 'Included'}</p></div>
            <div class="opt-grid">${list.map(n => card(n, g.labels[n] || n)).join('')}</div>
        </div>`;
    }
    // Rims of one size as cards, and the chosen rim's tires underneath (only the tires `allow` lets through)
    const rimCards = (size, allow, mode) => {
        const rims = g.rims[size].filter(r => r.tires.some(allow));
        const cards = rims.map(r => optionCard({ key: `wheels:${size}:${r.rim}`, label: `${size}" ${r.rim}`, photo: wheelPhoto(`${size}" ${r.rim}`),
            active: !!cur && cur.size === size && cur.rim === r.rim && allow(cur.tire), onclick: `pickWheelRim(${size}, '${attrText(r.rim).replace(/'/g, "\\'")}', '${mode}')`, kind: 'radio', inline: true }));
        const chosen = cur && cur.size === size && allow(cur.tire) && rims.find(r => r.rim === cur.rim);
        const tires = chosen ? chosen.tires.filter(allow) : [];
        return `<div class="opt-grid">${cards.join('')}</div>${tires.length > 1 ? `<div class="wheel-tires"><p class="opt-group-title">Tire for the ${size}" ${chosen.rim}</p>${optionSegments(tires.map(t => ({ key: `wheels:tire:${t}`, label: shownName(t), active: cur.tire === t, onclick: `pickWheelTire('${t}', '${mode}')` })))}</div>` : ''}`;
    };
    let body;
    if (!o.lift) {
        const std = g.options.slice(0, g.options.findIndex(n => parseWheel(n)));
        body = `<div class="opt-grid">${std.map(n => card(n, g.labels[n])).join('')}</div>
            <p class="opt-grid-label opt-upgrade-head"><span>12" rims</span></p>${rimCards(12, t => !isOffroad12(t), 'street')}`;
    } else {
        const size = cur ? cur.size : 14;
        const kraken = size === 14 && cur && isKrakenTire(cur.tire);
        body = `<p class="opt-group-title">Wheel size</p>${optionSegments([12, 14].map(s => ({ key: `wheels:size:${s}`, label: `${s}"`, active: size === s, onclick: `pickLiftedWheelSize(${s})` })))}`;
        if (size === 12) {
            body += `<div class="mt-3">${rimCards(12, isOffroad12, 'offroad')}</div>`;
        } else {
            body += `<p class="opt-group-title mt-4">Tire type</p>${optionSegments([['kraken', shownName(LIFT_KRAKEN_TIRE)], ['standard', 'Standard']].map(([k, label]) => ({ key: `wheels:type:${k}`, label, active: (k === 'kraken') === kraken, onclick: `pickLiftedTireType('${k}')` })))}`;
            body += kraken
                ? `<div class="opt-grid mt-3">${LIFT_KRAKEN_RIMS.map(r => { const n = wheelCombo(14, r, LIFT_KRAKEN_TIRE); return card(n, `14" ${r.replace('Nokken with Chrome inserts', 'Nokken Chrome')} rims, ${LIFT_KRAKEN_TIRE} tires`); }).join('')}</div>`
                : `<div class="mt-3">${rimCards(14, t => !isKrakenTire(t), 'standard')}</div>`;
        }
    }
    return `
        <div class="opt-group" role="group" aria-label="${g.title}">
            <div class="opt-group-head"><p class="opt-group-title">${g.title}</p><p class="opt-group-hint">${o.lift ? 'Lifted: choose 12" or 14"' : 'Choose a wheel, or a 12" rim and its tire'}</p></div>
            ${body}
        </div>`;
}

// A long wheel list (Golfer Pro lifted, 2026-11-27): the size, then the tire, then the rims on that tire
function renderWheelGroups(g, o, list) {
    const all = list.map(n => ({ n, p: parseWheel(n) })).filter(x => x.p);
    const cur = all.find(x => x.n === o.wheels) || all[0];
    const pick = n => `pickTempoOption('wheels', ${g.options.indexOf(n)})`;
    // Another size or tire keeps the chosen rim where it comes on it, otherwise the first rim
    const keepRim = xs => xs.find(x => x.p.rim === cur.p.rim) || xs[0];
    const sizes = [...new Set(all.map(x => x.p.size))].sort((a, b) => a - b);
    const inSize = all.filter(x => x.p.size === cur.p.size);
    const tires = [...new Set(inSize.map(x => x.p.tire))];
    const onTire = inSize.filter(x => x.p.tire === cur.p.tire);
    const cards = onTire.map(x => optionCard({ key: `wheels:${x.p.size}:${x.p.rim}`, label: `${x.p.size}" ${x.p.rim} rims, ${x.p.tire} tires`, photo: wheelPhoto(x.n),
        active: x.n === o.wheels, onclick: pick(x.n), kind: 'radio', inline: true }));
    // On a phone the tires are a dropdown: their buttons broke onto two lines (2026-12-07, the user's choice)
    const onTireOf = t => keepRim(inSize.filter(x => x.p.tire === t)).n;
    const tirePicker = isPhoneView() && tires.length > 1
        ? `<select class="tire-select" data-opt-key="wheels:tire" aria-label="Tire" onchange="pickTempoOption('wheels', +this.value)">${tires.map(t => `<option value="${g.options.indexOf(onTireOf(t))}"${t === cur.p.tire ? ' selected' : ''}>${shownName(t)}</option>`).join('')}</select>`
        : optionSegments(tires.map(t => ({ key: `wheels:tire:${t}`, label: shownName(t), active: t === cur.p.tire, onclick: pick(onTireOf(t)) })));
    return `
        <div class="opt-group" role="group" aria-label="${g.title}">
            <div class="opt-group-head"><p class="opt-group-title">${g.title}</p><p class="opt-group-hint">Lifted wheels</p></div>
            <p class="opt-group-title">Wheel size</p>${optionSegments(sizes.map(s => ({ key: `wheels:size:${s}`, label: `${s}"`, active: s === cur.p.size,
                onclick: pick((all.filter(x => x.p.size === s && x.p.tire === cur.p.tire && x.p.rim === cur.p.rim)[0] || keepRim(all.filter(x => x.p.size === s))).n) })))}
            <p class="opt-group-title mt-4">Tires & Rims</p>${tirePicker}
            <div class="mt-3">${limitWheelCards(`lift:${cur.p.size}:${cur.p.tire}`, cards, onTire.findIndex(x => x.n === o.wheels))}</div>
        </div>`;
}

// A rim, keeping the tire when it fits; `mode` 'standard' (lifted 14") keeps to the non-Kraken tires
function pickWheelRim(size, rim, mode) {
    const product = currentDetailProduct(), i = detailLevelIndex(product);
    const g = findTempoGroup(product, i, 'wheels'), o = detailBuild.options;
    const r = g && g.rims[size].find(x => x.rim === rim);
    if (!r) return;
    const allow = mode === 'standard' ? t => !isKrakenTire(t) : mode === 'offroad' ? isOffroad12 : mode === 'street' ? t => !isOffroad12(t) : () => true;
    const tires = r.tires.filter(allow), cur = parseWheel(o.wheels);
    o.wheels = wheelCombo(size, rim, cur && cur.size === size && tires.includes(cur.tire) ? cur.tire : tires[0]);
    refreshTempoOptions();
}

// Upgraded 12" (unlifted): a tire shows its rims; on a 12" wheel already, it changes the tire and keeps the rim
let wheelsTire12 = '';
function pickWheelTire12(tire) {
    wheelsTire12 = tire;
    const o = detailBuild.options, cur = parseWheel(o.wheels);
    if (cur && cur.size === 12) o.wheels = wheelCombo(12, cur.rim, tire);
    refreshTempoOptions();
}

function pickWheelTire(tire) {
    const o = detailBuild.options, cur = parseWheel(o.wheels);
    if (!cur) return;
    o.wheels = wheelCombo(cur.size, cur.rim, tire);
    refreshTempoOptions();
}

// Lifted: 12" starts on the first 12" rim on Kraken 23X10-12; 14" on the first Kraken wheel
function pickLiftedWheelSize(size) {
    const o = detailBuild.options, cur = parseWheel(o.wheels);
    if (cur && cur.size === size) return;
    o.wheels = size === 12 ? wheelCombo(12, VERSIONS_WHEELS[12].rims[0], OFFROAD_12_TIRES[0]) : wheelCombo(14, LIFT_KRAKEN_RIMS[0], LIFT_KRAKEN_TIRE);
    refreshTempoOptions();
}

function pickLiftedTireType(type) {
    const o = detailBuild.options, cur = parseWheel(o.wheels);
    if (type === 'kraken') o.wheels = cur && cur.size === 14 && LIFT_KRAKEN_RIMS.includes(cur.rim) ? wheelCombo(14, cur.rim, LIFT_KRAKEN_TIRE) : wheelCombo(14, LIFT_KRAKEN_RIMS[0], LIFT_KRAKEN_TIRE);
    else o.wheels = wheelCombo(14, cur && cur.size === 14 && VERSIONS_WHEELS[14].rims.includes(cur.rim) ? cur.rim : VERSIONS_WHEELS[14].rims[0], VERSIONS_WHEELS[14].tires.find(t => !isKrakenTire(t)));
    refreshTempoOptions();
}

function renderTempoGroup(g, ...rest) {
    return tagOptionTab(tempoGroupHtml(g, ...rest), optionTabOf(g));
}
function tempoGroupHtml(g, o, nested, cell = false, forceOpen = false) {
    if (g.id === 'flipSeatColor') return ''; // follows the seat; its section taken out (2026-11-27, the user's choice)
    const open = forceOpen || g.open || (detailBuild.openIncluded || []).includes(g.id);
    if (!open && g.included && g.type === 'single' && g.options && g.options.length > 1) {
        const product = currentDetailProduct();
        return renderIncludedClosed(g, describeTempoChoice(product, detailLevelIndex(product), g, o) || g.options[0]);
    }
    if (g.id === 'wheels' && g.rims) {
        if (!open && isIncludedNow(g, o)) return renderIncludedClosed(g, g.labels[o.wheels] || o.wheels);
        return renderWheelPicker(g, o);
    }
    let body = '';
    if (g.type === 'single' || g.type === 'optional' || g.type === 'multi') {
        const cards = [];
        // (an upgrade group's included item as its first card: picking it takes the upgrade off, 2026-12-04)
        if (g.baseOption) cards.push(optionCard({ key: `${g.id}:base`, label: g.baseOption, photo: optionPhoto(g.baseOption), active: !o[g.id],
            onclick: `clearTempoOption('${g.id}')`, kind: 'radio', note: 'Included' }));
        g.options.forEach((opt, k) => {
            if (g.upgradeFrom && k === g.upgradeFrom) {
                cards.push(`
                    <div class="opt-grid-label opt-upgrade-head">
                        ${g.liftUnlocks
                            ? `<span>14" wheels and tires: ${o.wheelUpgrade ? 'open with the lift kit' : 'turn on the lift kit to choose these'}</span>`
                            : `<span>Rims upgrade</span>
                        ${optionSegments([false, true].map(on => ({ key: `wheelUpgrade:${on}`, label: on ? 'On' : 'Off', active: !!o.wheelUpgrade === on, onclick: `setWheelUpgrade(${on})` })))}`}
                    </div>`);
            }
            const multi = g.type === 'multi';
            const ruleLock = g.optionLock ? g.optionLock(opt, o) : '';
            const active = !g.locked && (multi ? (o[g.id] || []).includes(opt) : o[g.id] === opt);
            const locked = g.locked || ruleLock || (g.upgradeFrom && k >= g.upgradeFrom && !o.wheelUpgrade);
            cards.push(optionCard({
                key: `${g.id}:${k}`, label: shownName((g.labels && g.labels[opt]) || opt), photo: optionPhoto(opt) || (g.options.length === 1 ? optionPhoto(g.id) : null), active,
                onclick: multi ? `toggleTempoOption('${g.id}', ${k})` : `pickTempoOption('${g.id}', ${k})`,
                kind: multi ? 'check' : 'radio',
                note: g.locked ? 'Needs the lift kit' : ruleLock || (locked ? 'Upgrade' : '') || (lifestyleBuild() ? '' : OPTION_NOTES[opt]) || '',
                extra: g.locked || ruleLock ? 'data-locked="true" aria-disabled="true"' : locked ? 'data-locked="true"' : '',
                inline: g.id === 'wheels'
            }));
        });
        // The flip seat's colour follows the seat chosen: shown, not chosen
        if (g.id === 'flipSeatColor') {
            body = `<p class="flex items-center gap-2 text-sm text-ink-2"><span class="detail-trim-dot" style="background:${getTrimHex('seat', o[g.id]) || '#D6D6CE'}"></span>Matches your seat: <span class="text-ink font-medium">${o[g.id] || 'Standard'}</span> <button type="button" onclick="scrollToDetailSection('colors')" class="link">Change seat color</button></p>`;
        } else {
            body = `<div class="opt-grid">${cards.join('')}</div>`;
        }
    } else if (g.type === 'qty') {
        const segs = [1, 2].map(n => ({ key: `${g.id}:${n}`, label: String(n), active: o[g.id] === n, onclick: `setTempoQty('${g.id}', ${n})` }));
        body = `
            <div class="opt-item ${o[g.id] > 0 ? 'opt-card-active' : ''}">
                ${optionMedia(optionPhoto(g.id))}
                ${optionEye(optionPhoto(g.id), g.title)}
                <span class="opt-item-body">
                    ${optionSegments(segs)}
                </span>
            </div>`;
    } else if (g.type === 'flag') {
        const blocked = g.requires && !o[g.requires];
        const card = optionCard({
            key: `${g.id}:on`, label: g.label, photo: optionPhoto(g.id) || optionPhoto(g.label), active: !!o[g.id],
            onclick: `toggleTempoOption('${g.id}')`, kind: 'check',
            note: blocked && g.requiresNote ? g.requiresNote : (o[g.id] ? 'Added' : 'Add to build'),
            extra: blocked ? 'disabled' : ''
        });
        if (cell) return `<div class="opt-cell" role="group" aria-label="${g.title}"><p class="opt-cell-title">${g.title}</p>${card}</div>`;
        body = `<div class="opt-grid">${card}</div>`;
    }
    const hint = optionGroupHint(g);
    return `
        <div class="opt-group ${nested ? 'opt-group-nested' : ''}" role="group" aria-label="${g.title}">
            <div class="opt-group-head">
                <p class="opt-group-title">${g.title}</p>
                ${hint ? `<p class="opt-group-hint">${hint}</p>` : ''}
            </div>
            ${body}
        </div>`;
}

// What the build comes with: small cards, nothing to choose
function renderTempoIncluded(groups) {
    return `
        <div class="opt-included">
            ${groups.map(g => {
                const [name, detail] = splitOptionName(shownName(g.value));
                return `
                    <div class="opt-included-item">
                        ${optionMedia(optionPhoto(g.value) || optionPhoto(g.id))}
                        ${optionEye(optionPhoto(g.value) || optionPhoto(g.id), name)}
                        <span class="opt-card-body">
                            <span class="opt-card-detail">${g.title}</span>
                            <span class="opt-card-name">${name}</span>
                            ${detail ? `<span class="opt-card-detail">${detail}</span>` : ''}
                        </span>
                    </div>`;
            }).join('')}
        </div>`;
}

// A section's groups in order. One-card groups (an add-on to tick, with no sub-choices) that follow each other sit
// side by side, four to a row, each under its own title, instead of one card per row
function renderTempoSection(groups, subs, o) {
    const html = [];
    let cells = [];
    const flush = () => { if (cells.length) html.push(`<div class="opt-cells">${cells.join('')}</div>`); cells = []; };
    groups.forEach(g => {
        const children = subs.filter(s => s.parent === g.id);
        // The lift kit's own card is the panel at the top (renderLiftUpgrade, 2026-11-20): only its parts show here
        if (g.id === 'lift') { flush(); if (children.length) html.push(`<div class="opt-subpanel">${children.map(s => renderTempoGroup(s, o, true)).join('')}</div>`); return; }
        if (g.type === 'flag' && !children.length) { cells.push(renderTempoGroup(g, o, false, true)); return; }
        flush();
        html.push(renderTempoGroup(g, o, false)
            + (children.length ? `<div class="opt-subpanel">${children.map(s => renderTempoGroup(s, o, true)).join('')}</div>` : ''));
    });
    flush();
    return html.join('');
}

// The build's equipment (2026-11-26, the user's brief): Upgrade to lift at the top, its parts and lifted wheels only
// once it's on; what's included, with "Customize package" to change the included choices; Upgrades; and Accessories
// as Side, Overhead and Driver attachments and Mirrors
function renderTempoOptions(product) {
    const i = detailLevelIndex(product);
    const o = detailBuild.options;
    const level = TEMPO_LINES[product.version].levels[i];
    const groups = getTempoOptionGroups(product, i);
    const subs = getTempoSubGroups(product, i, o);
    const part = p => groups.filter(g => g.part === p);
    const wheels = groups.find(g => g.id === 'wheels');
    const section = (title, body) => body ? `<div class="opt-section"><h3 class="opt-section-title">${title}</h3>${body}</div>` : '';
    const sub = (title, body) => body ? `<div class="opt-subsection"><h4 class="opt-subsection-title">${title}</h4>${body}</div>` : '';
    const withSubs = g => renderTempoGroup(g, o, false) + (subs.some(s => s.parent === g.id) ? `<div class="opt-subpanel">${subs.filter(s => s.parent === g.id).map(s => renderTempoGroup(s, o, true)).join('')}</div>` : '');

    // Lift: its fenders and add-ons, and the lifted wheels, under the button once it's on
    const lift = groups.find(g => g.id === 'lift');
    // (a single fender isn't a choice: it's named under "Lifted" instead)
    const liftParts = lift && o.lift ? `<div class="opt-subpanel opt-lift-parts">${subs.filter(s => s.parent === 'lift').map(s => renderTempoGroup(s, o, true)).join('')}${wheels ? renderTempoGroup(wheels, o, true, false, true) : ''}</div>` : '';

    // Included: the list, then the included choices behind "Customize package"
    // Golf / Essential have no customization (2026-11-26, the user's rule): no "Customize package" there
    const canCustomize = i > 0;
    const customize = canCustomize;
    // Only what isn't shown again below (2026-11-26, the user's rule): the headlight, side attachments and driver
    // attachment are in their own sections, so they're left out of this list
    const ownSection = new Set(groups.filter(g => g.part && g.part !== 'included' && isIncludedNow(g, o)).map(g => g.title));
    const included = buildIncludedItems(product, i, o).filter(([t]) => !ownSection.has(t));
    // and the upgrades chosen (2026-12-02, the user's choice): listed with what's included, tagged Upgrade
    const listed = new Set(included.map(([t]) => t));
    getTempoOptionGroups(product, i).filter(g => !isIncludedNow(g, o))
        .map(g => [g.title, describeTempoChoice(product, i, g, o)])
        .filter(([t, v]) => v && !listed.has(t))
        .forEach(([t, v]) => included.push([t, shownName(v), true]));
    // (an included item with one option, like the rear flip seat on Golf and Scratch, isn't a choice: it's in the
    // list above, 2026-11-26)
    const choices = part('included').filter(g => g.type !== 'fixed' && g.id !== 'lighting' && !(g.id === 'wheels' && o.lift)
        && !(g.type === 'single' && g.id !== 'wheels' && (g.options || []).length < 2));
    // The battery first (the colours line was taken out, 2026-11-26, the user's choice), then the other included choices
    const batteryChoice = choices.find(g => g.id === 'batteryUpgrade');
    const battery = batteryChoice ? tagOptionTab(renderBatteryChoice(product, i, batteryChoice, o), 'upgrades') : '';
    const otherChoices = choices.filter(g => g !== batteryChoice).map(g => renderTempoGroup(g, o, true, false, true) + (subs.some(s => s.parent === g.id) ? subs.filter(s => s.parent === g.id).map(s => renderTempoGroup(s, o, true)).join('') : '')).join('');
    const includedSection = body => customize && body ? `<div class="opt-section"><div class="opt-subpanel">${body}</div></div>` : '';
    const liftSection = `<div class="opt-section" data-opt-tab="wheels">${renderLiftUpgrade(groups, subs, o)}${liftParts}</div>`;
    // On a phone or tablet (one column) the lift comes before the wheels, since it changes which wheels fit (2026-12-07)
    const oneColumn = window.matchMedia && window.matchMedia('(max-width: 1023px)').matches;

    // Upgrades: battery, headlight, tinted windshield, caddy stand, then the rest
    const upgrades = part('upgrades').sort((a, b) => a.order - b.order);
    // Accessories
    const side = part('side').length ? renderSideAttachment(product, i, o) : '';
    const driver = part('driver');
    const extras = part('extras').sort((a, b) => a.order - b.order);
    const accessories = [
        // Up to storage, then the side attachment, then the rain enclosure and the rest (2026-11-26, the user's choice)
        sub('Overhead attachment', part('overhead').map(withSubs).join('')),
        renderTempoSection(extras.filter(g => g.order <= EXTRA_ORDER.indexOf('storage')), subs, o),
        tagOptionTab(sub('Side attachment', side), 'accessories'),
        renderTempoSection(extras.filter(g => g.order > EXTRA_ORDER.indexOf('storage')), subs, o),
        tagOptionTab(sub('Driver attachment', driver.length ? `<p class="opt-group-hint mb-2">Included</p>${renderTempoIncluded(driver)}` : ''), 'accessories'),
        sub('Mirrors', part('mirrors').map(withSubs).join('')),
        sub('More for this build', part('accessories').map(withSubs).join(''))
    ].join('');
    return `
        ${product.allBuilds ? renderPreOwnedBody(product, o) : ''}
        ${oneColumn ? includedSection(battery) + liftSection + includedSection(otherChoices) : includedSection(battery + otherChoices) + liftSection}
        ${!customize && wheels && wheels.standard && !o.lift ? `<div class="opt-section" data-opt-tab="wheels">${renderWheelPicker(wheels, o)}</div>` : ''}
        ${section('Upgrades', renderTempoSection(upgrades, subs, o))}
        ${section('Accessories', accessories)}`;
}

// A Certified Pre-Owned cart's first choices (2026-12-04, the user's flow): keep the Precedent body, in the body,
// seat and canopy colours chosen here, or upgrade to the Alpha body, which comes in its own finish (no colours)
function renderPreOwnedBody(product, o) {
    const items = [[false, 'Keep the Precedent body'], [true, 'Upgrade to Alpha']].map(([on, label]) => ({
        key: `alpha:${on}`, label, active: !!o.alpha === on, onclick: `setAlphaBody(${on})`
    }));
    return `
        <div class="opt-section" data-opt-tab="body">
            <h3 class="opt-section-title">Body</h3>
            ${optionSegments(items)}
            <div class="opt-subsection mt-6">
                <h4 class="opt-subsection-title">Colors</h4>
                ${o.alpha
                    ? '<p class="measure text-ink-2">The Alpha body comes in its own finish, with its own lights, so there are no colors to choose here. We confirm its color in your quote.</p>'
                    : `<div class="space-y-8">${renderDetailColorPickers(product)}</div>`}
            </div>
        </div>`;
}

function setAlphaBody(on) {
    if (!!(detailBuild.options || {}).alpha === !!on) return;
    toggleTempoOption('alpha');
}

// The battery: the included lead-acid, or the lithium upgrade, as photo cards (2026-12-07, the user's choice; text
// buttons from 2026-11-26)
function renderBatteryChoice(product, i, g, o) {
    const base = (getTempoOptionGroups(product, i).find(x => x.id === 'battery') || {}).value || 'Lead-acid';
    const cards = [[false, shownName(base), optionPhoto(base)], [true, 'Lithium', optionPhoto('batteryUpgrade')]].map(([on, label, photo]) => optionCard({
        key: `batteryUpgrade:${on}`, label, photo, active: !!o.batteryUpgrade === on, onclick: `setBatteryUpgrade(${on})`, kind: 'radio'
    }));
    return `
        <div class="opt-group opt-group-nested" role="group" aria-label="Battery">
            <div class="opt-group-head"><p class="opt-group-title">Battery</p></div>
            <div class="opt-grid">${cards.join('')}</div>
        </div>`;
}

function setBatteryUpgrade(on) {
    if (!!detailBuild.options.batteryUpgrade === !!on) return;
    toggleTempoOption('batteryUpgrade');
}

// Side attachment (2026-11-26, the user's rule): a left and a right column. A Caddy Master cooler ticks both sides;
// a ball washer goes on one side; sand bottles on none, either or both
function renderSideAttachment(product, i, o) {
    const groups = getTempoOptionGroups(product, i);
    const sides = groups.find(g => g.id === 'ballWasher'), sand = groups.find(g => g.id === 'sandBottle');
    const items = sides && sides.sides && sides.sides[o.ballWasher] || [null, null];
    const sandOne = sand && sand.options.find(n => !/two|2/i.test(n)), sandTwo = sand && sand.options.find(n => /two|2/i.test(n));
    const sandOn = s => !!o.sandBottle && (o.sandBottle === sandTwo || (o.sandSide || 'left') === s);
    const rows = [
        sides && ['cooler', 'Caddy Master cooler', s => items[s === 'left' ? 0 : 1] === 'cooler', sides.included ? "Included. Driver's side, passenger's side or both" : "Driver's side, passenger's side or both"],
        sides && ['premium', 'Premium Caddie Cooler', s => items[s === 'left' ? 0 : 1] === 'premium', "Upgrade (SJK-1363). Driver's side, passenger's side or both"],
        sides && ['washer', 'Ball washer', s => items[s === 'left' ? 0 : 1] === 'washer', "Driver's side or passenger's side"],
        sand && sandOne && ['sand', 'Sand bottle', sandOn, 'Up to two']
    ].filter(Boolean);
    const photo = { cooler: 'image/Options/caddy-cooler.jpg', premium: 'image/Options/cooler-premium.jpg', washer: 'image/Options/ball-washer.jpg', sand: 'image/Options/sand-bottle.jpg' };
    return `
        <div class="side-attach" role="group" aria-label="Side attachment">
            <!-- Driver's and passenger's side, not left and right (2026-12-04, the user's choice; the driver sits on the left) -->
            <div class="side-attach-head"><span></span><span>Driver's Side</span><span>Passenger's Side</span></div>
            ${rows.map(([key, label, on, note]) => `
                <div class="side-attach-row">
                    <span class="side-attach-item">${photo[key] ? `<img src="${photo[key]}" alt="" loading="lazy">` : ''}<span><span class="text-ink font-medium">${label}</span><span class="block text-xs text-ink-2">${note}</span></span></span>
                    ${['left', 'right'].map(s => `<label class="side-attach-check"><input type="checkbox" ${on(s) ? 'checked' : ''} onchange="setSideItem('${key}', '${s}', this.checked)" aria-label="${label}, ${s === 'left' ? 'driver' : 'passenger'}'s side"></label>`).join('')}
                </div>`).join('')}
            <p class="text-xs text-ink-2 mt-2">Each side holds one: a cooler or the ball washer. Untick to leave a side empty.</p>
        </div>`;
}

function setSideItem(key, side, on) {
    const product = currentDetailProduct(), i = detailLevelIndex(product), o = detailBuild.options;
    const groups = getTempoOptionGroups(product, i);
    const sides = groups.find(g => g.id === 'ballWasher'), sand = groups.find(g => g.id === 'sandBottle');
    const nameFor = (l, r) => Object.keys((sides && sides.sides) || {}).find(n => sides.sides[n][0] === l && sides.sides[n][1] === r) || '';
    // A side holds one item: ticking one puts it there; one ball washer per cart, so ticking it on a side takes it off
    // the other; unticking leaves the side empty
    if (sides && ['cooler', 'premium', 'washer'].includes(key)) {
        const pair = [...((sides.sides && sides.sides[o.ballWasher]) || [null, null])];
        const k = side === 'left' ? 0 : 1;
        pair[k] = on ? key : null;
        if (on && key === 'washer' && pair[1 - k] === 'washer') pair[1 - k] = null;
        o.ballWasher = nameFor(pair[0], pair[1]);
    }
    if (key === 'sand' && sand) {
        const one = sand.options.find(n => !/two|2/i.test(n)), two = sand.options.find(n => /two|2/i.test(n));
        const has = s => !!o.sandBottle && (o.sandBottle === two || (o.sandSide || 'left') === s);
        const left = side === 'left' ? on : has('left'), right = side === 'right' ? on : has('right');
        o.sandBottle = left && right ? (two || one) : left || right ? one : '';
        o.sandSide = right && !left ? 'right' : 'left';
    }
    refreshTempoOptions();
}

// The lift upgrade (2026-11-19), before the equipment: what lifting opens, and the button that does it. The same
// switch as the Lift kit card further down
function renderLiftUpgrade(groups, subs, o) {
    const lift = groups.find(g => g.id === 'lift');
    if (!lift) return '';
    const wheels = groups.find(g => g.id === 'wheels' && g.liftUnlocks);
    const opens = [
        ...subs.filter(s => s.parent === 'lift').flatMap(s => s.options.map(x => shownName(x))),
        ...(wheels ? ['14" wheels and tires'] : [])
    ];
    const on = !!o.lift;
    const photo = optionPhoto('lift') || optionPhoto(lift.label);
    return `
        <div class="lift-cta ${on ? 'is-on' : ''}">
            ${photo && !on ? `<img src="${photo}" alt="" loading="lazy" decoding="async">` : ''}
            <div class="lift-cta-body">
                <p class="lift-cta-kicker">${on ? 'Lifted' : 'Upgrade to lift'}</p>
                ${on ? `<p class="text-sm text-ink mt-1">3.5" Lift Kit</p>` : ''}
            </div>
            <button type="button" onclick="toggleTempoOption('lift')" class="btn ${on ? 'btn-outline' : 'btn-primary'}" aria-pressed="${on}">${on ? 'Remove the lift' : 'Upgrade to lift'}</button>
        </div>`;
}

// Splits a spec like "100 km per charge" into a big number, a unit, and a small trailing note
// for the Apple-style stat strip. Values that don't start with a number are shown whole.
function splitStatValue(value) {
    const match = String(value).match(/^([\d.]+(?:\s*[–-]\s*[\d.]+)?)\s*([A-Za-z\/]+)?\s*(.*)$/);
    if (!match) return { number: value, unit: '', note: '' };
    return { number: match[1], unit: (match[2] || '').toLowerCase(), note: match[3] || '' };
}

// Model tile: studio cutout on stone, the name set large, one line of specs. Used by the homepage range,
// related models and the cart list.
function renderModelTile(p, { eager = false } = {}) {
    const isVehicle = p.category !== 'Accessories';
    return `
        <a href="${routeHref('product-details', p.slug)}" data-route="product-details" data-slug="${p.slug}" class="group block h-full">
            <div class="media-zoom edge-light bg-stone aspect-[4/3] flex items-center justify-center p-6 lg:p-10">
                <img src="${p.image}" alt="${p.name}${isVehicle ? `, ${categoryLabel(p.category)}` : ''}" loading="${eager ? 'eager' : 'lazy'}" decoding="async" class="max-h-full w-auto object-contain mix-blend-multiply">
            </div>
            <div class="pt-5 pb-2 pr-4">
                <p class="${isVehicle ? 'type-lg' : 'type-md'} text-ink">${p.name}</p>
                <p class="text-sm text-mute mt-2">${isVehicle ? homeSpecLine(p) : (p.tagline || categoryLabel(p.category))}</p>
            </div>
        </a>`;
}

// Build comparison table (pillar pages): one column per build, inclusions as rows
function renderBuildCompareTable(buildSet) {
    const rowsMax = Math.max(...buildSet.builds.map(b => b.includes.length));
    return `
        <div class="overflow-x-auto border-y border-line">
            <table class="w-full min-w-[560px] text-left">
                <thead>
                    <tr class="border-b border-line">
                        ${buildSet.builds.map(b => `
                            <th scope="col" class="py-6 pr-6 align-top font-normal">
                                <p class="type-md text-ink">${buildLabelHtml(b)}</p>
                                <p class="text-sm text-mute mt-1">${b.tagline}</p>
                            </th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    ${Array.from({ length: rowsMax }, (_, r) => `
                        <tr class="border-b border-line">
                            ${buildSet.builds.map(b => `<td class="py-3 pr-6 text-[0.9375rem]">${b.includes[r] || ''}</td>`).join('')}
                        </tr>`).join('')}
                    <tr>
                        ${buildSet.builds.map(b => `<td class="py-4 pr-6 text-sm text-mute align-top">${b.note || ''}</td>`).join('')}
                    </tr>
                </tbody>
            </table>
        </div>`;
}

// A Tempo build's extra features: 3 lines on Scratch / Signature, 5 on Pro / Elite, none on Golfer / Essential, straight
// after its included list. "Text" for now, so marketing can type over each in Edit this page, or set them here by build id
// (2026-12-04, the user's choice)
// Scratch and Pro: marketing's lines from their Golfer 2 and 2+2 edits, for every Golfer seater (2026-12-04). Scratch has
// no Electronics Upgrade: its builder offers no speaker or charging
const BUILD_EXTRA_FEATURES = {
    scratch: ['Clear hinged windshield', 'Lift Upgrade', 'Overhead attachment'],
    pro: ['Premium custom paint', 'Premium seats', 'Clear hinged windshield', 'Lift Upgrade', 'Electronics Upgrade', 'Overhead attachment']
};
function buildCardExtras(product, b, k) {
    const text = BUILD_EXTRA_FEATURES[b.id] || [];
    const n = isTempoVersion(product) ? (text.length || [0, 3, 5][k]) : 0;
    if (!n) return '';
    return Array.from({ length: n }, (_, j) => `<li>${text[j] || 'Text'}</li>`).join('');
}

// One build card. focus: the chosen build drawn large (see renderFocusedBuilds)
function renderBuildCard(product, b, k, focus) {
    // Tempo Scratch / Pro: the note's upgrades are a checkbox, kept outside the card's select button
    const pkg = false; // the upgrade package checkbox was taken out (2026-11-26, the user's choice)
    const pkgOn = pkg && b.id === detailBuild.level && tempoPackageOn(product, k);
    // A click anywhere on a Tempo's card confirms that build (2026-12-07, the user's choice); its buttons' clicks land here too
    const choose = `${isTempoVersion(product) ? 'confirmBuildLevel' : 'selectBuildLevel'}('${b.id}')`;
    return `
                    <div data-build="${b.id}" onclick="${choose}" class="build-card edge-light cursor-pointer ${b.id === detailBuild.level ? 'build-card-active' : ''} ${focus ? 'build-card-focus' : ''} flex flex-col">
                    <button type="button" role="radio" aria-checked="${b.id === detailBuild.level}" class="text-left p-5 lg:p-6 ${pkg ? 'pb-4 lg:pb-4' : ''} flex flex-col gap-4 flex-1 ${focus ? 'md:grid md:grid-cols-2 md:gap-x-8 md:content-start' : ''}">
                        ${(product.buildPhotos && product.buildPhotos[b.id]) || product.image ? `
                            <span class="build-card-photo ${focus ? 'md:row-span-4' : ''}"><img src="${(product.buildPhotos && product.buildPhotos[b.id]) || product.image}" alt="${product.name} ${buildLabel(b)} build" loading="lazy" decoding="async"></span>` : ''}
                        <span>
                            <span class="block type-md text-ink">${buildLabelHtml(b)}</span>
                            <span class="block text-sm text-mute mt-1">${b.tagline}</span>
                        </span>
                        <ul class="home-list build-card-list text-sm">
                            ${b.includes.map(x => `<li>${x}</li>`).join('')}${buildCardExtras(product, b, k)}
                        </ul>
                        ${b.note && !pkg ? `<span class="block text-sm text-mute mt-auto">${b.note}</span>` : ''}
                        ${b.proposed ? '<span class="block text-sm text-green-text font-medium">Proposed package, confirmed in your quote</span>' : ''}
                    </button>
                    ${pkg ? `
                        <label class="flex items-start gap-3 px-5 lg:px-6 pb-4 text-sm text-ink-2 cursor-pointer">
                            <input type="checkbox" data-build="${b.id}" ${pkgOn ? 'checked' : ''} onchange="toggleTempoPackage('${b.id}', this.checked)" class="build-package-check w-4 h-4 mt-0.5 accent-[#151714] flex-shrink-0">
                            <span>${b.note}</span>
                        </label>` : ''}
                    ${isTempoVersion(product) ? `<div class="build-card-confirm px-5 lg:px-6 pb-5 lg:pb-6">
                        <button type="button" class="btn ${b.id === detailBuild.level ? 'btn-primary' : 'btn-outline'} w-full">${b.id === detailBuild.level && detailBuild.confirmed ? 'Confirmed: choose colors' : `<span>Confirm ${buildLabelHtml(b)} Build</span>`}</button>
                    </div>` : ''}
                    </div>`;
}

// After a visitor has chosen a build (the Private Golf Carts finder, or the homepage's Build button): that build
// large, the others as small cards under "Looking for something else?", and a way back to all of them side by side
let detailBuildFocus = false;

function renderFocusedBuilds(product, buildSet) {
    const k = Math.max(0, buildSet.builds.findIndex(b => b.id === detailBuild.level));
    const photo = b => (product.buildPhotos && product.buildPhotos[b.id]) || product.image;
    return `
        <div class="build-focus" role="radiogroup" aria-label="Build level">
            ${renderBuildCard(product, buildSet.builds[k], k, true)}
            <div class="build-focus-side">
            <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h3 class="text-base font-semibold text-ink">Looking for something else? Explore other setups</h3>
                <button type="button" class="link text-sm" onclick="setBuildFocus(false)">Compare all builds</button>
            </div>
            <div class="build-minis mt-3">
                ${buildSet.builds.filter((_, i) => i !== k).map(b => `
                    <button type="button" role="radio" aria-checked="false" class="build-mini" onclick="selectBuildLevel('${b.id}')">
                        ${photo(b) ? `<span class="build-mini-photo"><img src="${photo(b)}" alt="" loading="lazy" decoding="async"></span>` : ''}
                        <span class="build-mini-text">
                            <span class="build-mini-name">${buildLabelHtml(b)}</span>
                            <span class="build-mini-tagline">${b.tagline}</span>
                            <span class="build-mini-cta">Choose ${buildLabelHtml(b)}</span>
                        </span>
                    </button>`).join('')}
            </div>
            </div>
        </div>`;
}

// Redraws the build section in place (the chosen build changed, or the view switched)
function redrawBuildSection() {
    const product = currentDetailProduct();
    const buildSet = product && getProductBuildSet(product);
    const section = document.getElementById('build');
    if (!section || !buildSet) return;
    section.outerHTML = renderBuildSection(product, buildSet);
    // Already faded in (see .rise): the new copy shows at once
    document.getElementById('build').classList.add('is-visible');
}

function setBuildFocus(on) {
    detailBuildFocus = on;
    redrawBuildSection();
}

// Opens a build chosen elsewhere: that build, shown large
function focusBuildLevel(id) {
    detailBuildFocus = true;
    selectBuildLevel(id); // redraws the section, now focused
}

function renderBuildSection(product, buildSet) {
    return `
        <section id="build" class="detail-section rise scroll-mt-32 home-section max-w-site mx-auto px-5 sm:px-8 lg:px-12">
            <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-4">
                <div class="lg:col-span-7">
                    ${isTempoVersion(product) ? '<h2 class="build-phone-title">Select Your Build</h2><p class="detail-step">Choose your build</p>' : ''}
                    ${isTempoVersion(product) ? '' : `<h2 class="type-lg text-ink">${buildSet.title}</h2>`}
                </div>
                ${buildSet.note ? `<p class="measure lg:col-span-5">${buildSet.note}</p>` : ''}
            </div>

            <!-- Phones: a tab per build, and the chosen build's card under them (2026-12-07, the user's design) -->
            <div class="build-tabs" role="group" aria-label="Build level">
                ${buildSet.builds.map(b => `<button type="button" class="build-tab" data-build="${b.id}" aria-pressed="${b.id === detailBuild.level}" onclick="selectBuildLevel('${b.id}')"><span>${buildLabelHtml(b)}</span></button>`).join('')}
            </div>
            ${`
            <div class="build-tiers grid ${{ 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-4' }[buildSet.builds.length] || 'md:grid-cols-3'} gap-4" role="radiogroup" aria-label="Build level">
                ${buildSet.builds.map((b, k) => renderBuildCard(product, b, k, false)).join('')}
            </div>`}

            ${isTempoVersion(product) ? `
                <!-- Tempo builds: the running summary is the side panel beside Equipment and upgrades -->
                <div class="mt-10 flex flex-wrap items-center justify-between gap-4">
                    <p class="text-sm text-ink-2 measure">Choose a build to lock it in and go on to its colors, then equipment and upgrades. Your build stays beside you as you go.</p>
                </div>
            ` : `
                <div class="mt-16 bg-band text-on-band p-6 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <p class="text-sm text-on-band-mute">Your build</p>
                        <p id="build-summary-line" class="type-md mt-2" aria-live="polite"></p>
                        <p class="text-sm text-on-band-mute mt-3 measure">Choose colors next, then send it to us. We confirm inclusions, pricing and availability in the quote.</p>
                    </div>
                    <div class="flex flex-wrap gap-3 flex-shrink-0">
                        <button type="button" onclick="scrollToDetailSection('colors')" class="btn btn-primary">Choose colors</button>
                        <button type="button" onclick="requestQuoteInColor()" class="btn btn-on-dark">Get a quote</button>
                    </div>
                </div>
            `}
            ${buildSet.confirmed ? '' : '<p class="text-sm text-mute mt-4">Build names and package contents are proposed and may change.</p>'}
        </section>
    `;
}

// "Scratch 2", "Signature 4+2": a build named with its model's seat layout
// "Scratch Golfer 4": a build named with its model's seats
function buildViewName(product, level) {
    return `${buildLabel(level)} ${product.layout}`;
}

function buildViewNameHtml(product, level) {
    return `${buildLabelHtml(level)} ${product.layout}`;
}

// The page's words for the chosen build: header name, tagline and button, the overview paragraph and the
// battery. The first build is the model's own view, so it keeps the model's name and description.
function updateDetailBuildText(product) {
    const buildSet = getProductBuildSet(product);
    const levels = buildSet ? buildSet.builds : [];
    const i = levels.findIndex(b => b.id === detailBuild.level);
    // (a pre-owned builder keeps its own name: it is every build)
    if (i < 0 || product.allBuilds) return;
    const level = levels[i];
    const base = i === 0;
    const name = base ? product.name : buildViewNameHtml(product, level);
    const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
    const setHtml = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
    setHtml('detail-title', name);
    set('detail-tagline', base ? product.tagline : (level.blurb || level.tagline));
    setHtml('detail-build-cta', `Build your ${name}`);
    setHtml('detail-description-name', `${name}.`);
    // A build's overview: the model's layout sentence, then what the build adds
    const layout = (product.description.match(/^[^.]*\./) || [product.description])[0];
    set('detail-description', base || !level.about ? product.description : `${layout} ${level.about}`);
    if (isTempoVersion(product)) set('detail-battery', shownName(base ? product.battery : TEMPO_MATRIX.battery[i]));
    // The header photo follows the build when the model has one for it
    const photo = product.galleryLevels ? product.galleryLevels.indexOf(level.id) : -1;
    if (photo >= 0) {
        const thumb = document.querySelectorAll('.gallery-thumb')[photo];
        if (thumb) showDetailImage(thumb, product.gallery[photo]);
        const img = document.getElementById('detail-main-img');
        if (img) img.alt = `${name} build`;
    }
}

// Header thumbnail for a build: its photo, name and description, and the builder below starts on that build
function showDetailBuildView(button, index) {
    const product = currentDetailProduct();
    const buildSet = product && getProductBuildSet(product);
    const level = buildSet && buildSet.builds.find(b => b.id === product.galleryLevels[index]);
    if (!level) return;
    showDetailImage(button, product.gallery[index]);
    if (detailBuild.level !== level.id) selectBuildLevel(level.id);
}

function showDetailImage(button, src) {
    const img = document.getElementById('detail-main-img');
    if (img) img.src = src;
    document.querySelectorAll('.gallery-thumb').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
}

// Text for an HTML attribute value (option names can contain quotes, e.g. 80" GC Canopy)
function attrText(value) {
    return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

// Body, seat and canopy pickers on the model page, for the current choices (and, on a Tempo, its build)
// On a phone the colour step shows one part at a time: Body, Seats or Canopy (2026-12-07, the user's mockup)
let colorPartOpen = { slug: null, part: 'body' };
function showColorPart(part) {
    colorPartOpen = { slug: currentSlug, part };
    document.querySelectorAll('.color-tab').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.part === part)));
    document.querySelectorAll('[data-color-part]').forEach(el => el.classList.toggle('color-part-off', el.dataset.colorPart !== part));
}

function renderDetailColorPickers(product) {
    const groups = getProductBodyGroups(product, detailLevelArg(product));
    const bodyColors = groups.flatMap(g => g.colors);
    const activeIdx = bodyColors.findIndex(c => c.name === detailBuild.body);
    const family = COLOR_FAMILIES[product.colorFamily];
    const seatGroups = getDetailSeatGroups(product);
    const canopyOptions = getDetailCanopyOptions(product);
    let idx = 0;
    const parts = [['body', 'Body'], ...(seatGroups.length ? [['seat', 'Seats']] : []), ...(canopyOptions.length ? [['canopy', 'Canopy']] : [])];
    const openPart = colorPartOpen.slug === product.slug && parts.some(([p]) => p === colorPartOpen.part) ? colorPartOpen.part : 'body';
    const partAttrs = p => `data-color-part="${p}" class="${p === openPart ? '' : 'color-part-off '}`; // (the class list goes on after it)
    return `
        ${parts.length > 1 ? `<div class="color-tabs" role="group" aria-label="Part to color">${parts.map(([p, label]) =>
            `<button type="button" class="color-tab" data-part="${p}" aria-pressed="${p === openPart}" onclick="showColorPart('${p}')">${label}</button>`).join('')}</div>` : ''}
        <div ${partAttrs('body')}space-y-5">
            ${bodyColors.length ? `
                <p class="text-lg text-ink color-body-line">Body color: <span id="detail-color-name" class="font-semibold">${detailBuild.body || ''}</span></p>
                <div id="detail-paint-photo">${paintPhotoHtml(detailBuild.body)}</div>
                ${groups.map(group => `
                    <div class="space-y-3">
                        <p class="text-sm text-mute" data-color-tier data-pick="${group.colors.some(c => c.name === detailBuild.body) ? attrText(detailBuild.body) : ''}">${group.tier}</p>
                        <div class="flex flex-wrap gap-3" role="radiogroup" aria-label="${group.tier}">
                            ${group.colors.map(c => {
                                const i = idx++;
                                return `<button type="button" role="radio" aria-checked="${i === activeIdx}" onclick="selectDetailColor(${i}, true)" data-tip="${attrText(c.name)}" aria-label="${attrText(c.name)}" class="detail-swatch ${i === activeIdx ? 'detail-swatch-active' : ''}" style="background:${swatchBackground(c)}"></button>`;
                            }).join('')}
                        </div>
                    </div>
                `).join('')}
                <p class="text-sm text-mute">Swatches are approximate screen colors. We confirm the final finish with you.</p>
            ` : `
                <p class="text-lg text-ink">Body color</p>
                <p class="measure">Body colors for the ${product.name} are confirmed per order. Ask for a quote and we'll send the current options.</p>
            `}
        </div>

        ${[
            { type: 'seat', title: 'Seat color', groups: seatGroups },
            { type: 'canopy', title: 'Canopy', groups: canopyOptions.length ? [{ tier: null, options: canopyOptions }] : [] }
        ].filter(t => t.groups.length).map(t => `
            <div ${partAttrs(t.type)}space-y-4 border-t border-line pt-8">
                <p class="text-lg text-ink">${t.title}: <span id="detail-${t.type}-name" class="font-semibold">${shownName(detailBuild[t.type]) || 'Standard'}</span></p>
                ${t.groups.map(group => `
                    <div class="space-y-3">
                        ${group.tier && t.groups.length > 1 ? `<p class="text-sm text-mute">${group.tier}</p>` : ''}
                        <div class="flex flex-wrap gap-2" role="group" aria-label="${group.tier || t.title}">
                            ${group.options.map(opt => {
                                const active = detailBuild[t.type] === opt;
                                return `
                                <button type="button" onclick="selectDetailTrim(this.dataset.type, this.dataset.value, true)" data-type="${t.type}" data-value="${attrText(opt)}" aria-pressed="${active}" aria-label="${attrText(shownName(opt))}" data-tip="${attrText(shownName(opt))}" class="detail-trim trim-swatch ${active ? 'detail-trim-active' : ''}" style="background:${getTrimHex(t.type, opt) || '#D6D6CE'}"></button>`;
                            }).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
        `).join('')}

        ${seatGroups.length && family && family.seatGroups === CLUB_CAR_SEAT_GROUPS ? `
            <!-- Below the canopy, so body, seat and canopy all fit on one screen -->
            <div id="detail-seat-photo" ${partAttrs('seat')}seat-photo-panel hidden" aria-live="polite">
                <p class="text-sm text-mute">Seat photo: <span class="seat-photo-name text-ink"></span></p>
                <div class="seat-photo-grid"></div>
            </div>
        ` : ''}

        ${seatGroups.length || canopyOptions.length ? `
            <p class="text-sm text-ink-2 border-l-2 border-green pl-4">${isTempoVersion(product)
                ? 'Colors shown are the ones offered with the build you chose. We confirm them in your quote.'
                : "Seat and canopy combinations vary by model. Choose your preferred options and we'll confirm them in your quote."}</p>
        ` : ''}`;
}

// Custom carts (2026-11-18): the menu's Custom Carts page (custom-carts/), the carts we've rebuilt and customised.
// Its hero is a flat strip of photo cards gliding left without end, like the Service page's photo strips without
// the turning ring in the middle. The strip pauses under the pointer; with reduced motion it stands still and
// scrolls by hand. The photos are web copies (image/custom-carts) of the originals in image/carousel
const CUSTOM_CART_PHOTOS = [
    { src: 'image/custom-carts/custom-01.jpg', alt: 'A lifted four-seat Tempo in grey and black on a lawn' },
    { src: 'image/custom-carts/custom-02.jpg', alt: 'A lifted black Tempo with a brush guard and off-road wheels' },
    { src: 'image/custom-carts/custom-03.jpg', alt: 'A white Tempo with a beige roof and beige seats' },
    { src: 'image/custom-carts/custom-04.jpg', alt: 'A white Tempo with a black roof, black seats and LED lights' },
    { src: 'image/custom-carts/custom-05.jpg', alt: 'A blue Tempo with caramel seats and a black roof' },
    { src: 'image/custom-carts/custom-06.jpg', alt: 'A lifted white Tempo with a brush guard, red wheels and caramel seats' },
    { src: 'image/custom-carts/custom-07.jpg', alt: 'A white Tempo with a beige roof among trees' },
    { src: 'image/custom-carts/custom-08.jpg', alt: 'A two-tone black and teal Tempo in the Club Car showroom' },
    { src: 'image/custom-carts/custom-09.jpg', alt: 'A dark blue Tempo with caramel seats and a black roof' },
    { src: 'image/custom-carts/custom-10.jpg', alt: 'A champagne Tempo with caramel seats and a black roof' },
    { src: 'image/custom-carts/custom-11.jpg', alt: 'A cream Tempo with caramel seats and a beige roof' },
    { src: 'image/custom-carts/custom-12.jpg', alt: 'A red Tempo with caramel seats and a black roof' }
];

function renderCustomCartsStrip() {
    // Each card: the photo, the cart's name ("Cart" until it has one, 2026-11-18) and a Get a quote button that opens
    // the quote form on that cart (openCustomCartQuote). The copy run's buttons work when clicked but are skipped by Tab (it is hidden from
    // screen readers), so keyboard users meet each cart once
    const card = (ph, i, copy) => {
        const name = ph.name || 'Cart';
        return `<figure class="cc-strip-card"><img src="${ph.src}" alt="${copy ? '' : attrText(ph.alt)}" loading="lazy" decoding="async" draggable="false">
            <figcaption><span class="cc-strip-name">${attrText(name)}</span><button type="button" onclick="openCustomCartQuote(${i})" class="btn btn-primary btn-sm"${copy ? ' tabindex="-1"' : ''}>Get a quote<span class="sr-only"> for ${attrText(name)} ${i + 1}</span></button></figcaption></figure>`;
    };
    return `
        <div class="cc-strip" role="region" aria-label="Custom carts we've built">
            <div class="cc-strip-track">
                ${CUSTOM_CART_PHOTOS.map((ph, i) => card(ph, i, false)).join('')}
                <div class="cc-strip-copy" aria-hidden="true">${CUSTOM_CART_PHOTOS.map((ph, i) => card(ph, i, true)).join('')}</div>
            </div>
        </div>`;
}

function renderCustomCartsPage() {
    return `
        <section class="custom-carts-hero" aria-labelledby="custom-carts-title">
            ${renderCustomCartsStrip()}
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 pb-16 lg:pb-24 grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
                <div class="lg:col-span-7 space-y-4">
                    <p class="text-sm text-mute">Custom carts</p>
                    <h1 id="custom-carts-title" class="type-xl text-ink">Rebuilt, and made yours.</h1>
                </div>
                <div class="lg:col-span-5 space-y-6">
                    <p class="measure">Club Car carts we've rebuilt and customized for our customers: colors, seats, roofs, lift kits and wheels, built to order. Tell us what you have in mind.</p>
                    <div class="flex flex-wrap gap-4">
                        <button type="button" onclick="openQuoteModal('', 'Asking about: a custom cart')" class="btn btn-primary">Get a quote</button>
                        <a href="${routeHref('segment', 'remanufactured')}" data-route="segment" data-slug="remanufactured" class="btn btn-outline">See rebuilt carts</a>
                    </div>
                </div>
            </div>
        </section>
    `;
}

function renderProductDetailsPage() {
    const product = PRODUCTS_DATA.find(p => p.slug === currentSlug) || PRODUCTS_DATA[0];
    const isVehicle = product.category !== 'Accessories';
    const safeName = product.slug; // quote buttons pass the slug (names repeat across pillars)
    const buildSet = getProductBuildSet(product);
    const tempo = isTempoVersion(product);
    // A Tempo starts on its first build; a pre-owned builder stays on its base model's top build (for the photos)
    const levelIdx = product.allBuilds ? 2 : 0;
    const bodyColors = getProductBodyColors(product, tempo ? levelIdx : undefined);
    // Start on a color we have a photo for
    const bundleBody = tempo ? catalogDefault(product, levelIdx, 'body') : null;
    const startColorIdx = bundleBody && bodyColors.some(c => c.name === bundleBody)
        ? bodyColors.findIndex(c => c.name === bundleBody) : Math.max(0, bodyColors.findIndex(c => c.image));
    const startColor = bodyColors[startColorIdx];
    // Seat and canopy start as "Standard" (as photographed) until the visitor picks a color
    detailBuildFocus = false;
    colorFocusPart = null;
    detailBuild = {
        body: startColor ? startColor.name : null, seat: null, canopy: null,
        level: buildSet ? buildSet.builds[levelIdx].id : null,
        options: tempo ? defaultTempoOptions(product, levelIdx) : {},
        // (a pre-owned builder has no build to confirm)
        confirmed: !!product.allBuilds
    };
    if (tempo) fixTempoSubChoices(product, levelIdx, detailBuild.options);
    if (tempo) applyBuildLook(product);
    const canopyOptions = getDetailCanopyOptions(product);
    setTimeout(updateDetailBuildSummary, 0);
    setTimeout(updateBuildSummaryLine, 0);
    const specGroups = getDetailSpecGroups(product);
    const related = PRODUCTS_DATA.filter(p => p.category === product.category && p.slug !== product.slug).slice(0, 3);
    // Accessories picked on another model's page don't carry over
    if (quoteAccessoriesSlug !== product.slug) {
        quoteAccessories = new Set();
        quoteAccessoriesSlug = product.slug;
    }
    const accessoryCount = getCompatibleAccessoryGroups(product.slug, getBuildDetails()).reduce((n, g) => n + g.items.length, 0);

    // The four figures buyers compare first
    // (from the spec sheet when the model has one)
    const stats = (product.specSheet ? [
        { label: 'Seating', value: product.seating },
        { label: 'Top speed', value: product.speed },
        { label: 'Horsepower', value: specSheetValue(product, 'Horsepower') },
        { label: 'Curb weight', value: specSheetValue(product, 'Curb Weight') }
    ] : [
        { label: 'Seating', value: product.seating },
        { label: 'Range', value: product.range },
        { label: 'Top speed', value: product.speed },
        { label: 'Charging time', value: product.chargingTime }
    ]).filter(s => isVehicle && isMeaningful(s.value)).map(s => ({ ...s, ...splitStatValue(s.value) }));

    // Section bar from the website review: Overview, Build Yours, Specifications (Gallery to follow).
    // `covers` lists the sections that keep a tab marked while they're on screen.
    const buildStart = product.allBuilds ? 'options' : buildSet ? 'build' : isVehicle ? 'colors' : null;
    const tabs = [
        { id: 'overview', label: 'Overview' },
        ...(buildStart ? [{ id: buildStart, label: 'Build Yours', covers: ['build', 'colors', 'options'] }] : []),
        { id: 'specifications', label: 'Specifications', covers: ['features', 'specifications'] }
    ];

    setTimeout(initDetailTabs, 50);
    setTimeout(applyOptionTab, 0);

    return `
        <!-- Section bar: section links and the quote action (the model's name is in the header below) -->
        <nav class="model-subnav" aria-label="${product.name} sections">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
                <div class="flex items-center -ml-3 overflow-x-auto scrollbar-none">
                    ${tabs.map((t, i) => `<button type="button" onclick="scrollToDetailSection('${t.id}')" data-target="${t.id}" ${t.covers ? `data-covers="${t.covers.join(' ')}"` : ''} class="detail-tab ${i === 0 ? 'detail-tab-active' : ''}">${t.label}</button>`).join('')}
                </div>
            </div>
        </nav>

        <!-- Tempo models (Golfer, Lifestyle) open on the specs, then Step 3 (2026-11-19): no hero; the name stays for
             screen readers and search -->
        ${isTempoVersion(product) ? `
        <section id="overview" class="detail-section scroll-mt-32 pt-6 lg:pt-10">
            <!-- (a pre-owned builder has no build step to show its name: shown here) -->
            <div class="${product.allBuilds ? 'max-w-site mx-auto px-5 sm:px-8 lg:px-12 space-y-2' : 'sr-only'}">
                <h1 id="detail-title" class="${product.allBuilds ? 'type-xl text-ink' : ''}">${product.name}</h1>
                <p id="detail-tagline" class="${product.allBuilds ? 'measure text-ink-2' : ''}">${product.allBuilds ? `${product.description} Every option from every Golfer and Lifestyle build is open to it.` : product.tagline}</p>
            </div>
        </section>` : `
        <!-- Hero: the model name set large beside a big studio shot -->
        <section id="overview" class="detail-section scroll-mt-32 bg-stone">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 pt-8 pb-12 lg:pb-16 grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
                <div class="lg:col-span-5 lg:pb-10 space-y-6 order-2 lg:order-1">
                    <a href="${routeHref('products')}" data-route="products" class="text-sm text-ink-2 hover:text-ink">All carts</a>
                    <p class="text-sm text-ink-2">${categoryLabel(product.category)}${product.heroProduct ? ' · our bestseller' : ''}</p>
                    <h1 id="detail-title" class="type-hero text-ink">${product.name}</h1>
                    <p id="detail-tagline" class="text-xl text-ink-2 measure">${product.tagline}</p>
                    <div class="flex flex-wrap items-center gap-4 pt-2">
                        ${buildSet
                            ? `<button type="button" onclick="scrollToDetailSection('build')" class="btn btn-primary"><span id="detail-build-cta">Build your ${product.name}</span></button>
                               <button type="button" onclick="openQuoteModal('${safeName}')" class="btn btn-outline">Get a quote</button>`
                            : `<button type="button" onclick="openQuoteModal('${safeName}')" class="btn btn-primary">Get a quote</button>`}
                    </div>
                </div>
                <div class="lg:col-span-7 order-1 lg:order-2">
                    <div class="aspect-[4/3] overflow-hidden flex items-center justify-center">
                        <img id="detail-main-img" src="${product.image}" alt="${product.name}" fetchpriority="high" class="max-h-full w-auto object-contain mix-blend-multiply">
                    </div>
                    <!-- The build thumbnails (Golfer / Scratch / Pro) were removed from Tempo pages 2026-11-19: Step 3 chooses the build -->
                    ${product.gallery.length > 1 && !isTempoVersion(product) ? `
                        <div class="flex gap-2 justify-end" role="group" aria-label="Views">
                            ${product.gallery.map((img, i) => {
                                const level = product.galleryLevels && buildSet && buildSet.builds.find(b => b.id === product.galleryLevels[i]);
                                // The page opens on the first photo: for Golfer 2 / 2+2 that is the Golfer build, the default
                                const pressed = i === 0;
                                return `
                                <button type="button" onclick="${level ? `showDetailBuildView(this, ${i})` : `showDetailImage(this, '${img}')`}" aria-pressed="${pressed}" aria-label="${level ? `${buildViewName(product, level)} build` : `View ${i + 1} of ${product.gallery.length}`}" class="gallery-thumb">
                                    <img src="${img}" alt="" loading="lazy" class="w-full h-full object-contain mix-blend-multiply">
                                </button>`;
                            }).join('')}
                        </div>
                    ` : ''}
                </div>
            </div>
        </section>

        `}
        <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12" data-pre-options${detailOptionsOpen === product.slug ? ' hidden' : ''}>
            ${stats.length ? `
                <dl class="stat-strip" style="--stat-cols:${stats.length}">
                    ${stats.map(s => `
                        <div>
                            <dt class="text-xs text-mute">${s.label}</dt>
                            <dd class="mt-1 text-ink font-display leading-none"><span class="text-[clamp(1.25rem,1rem+0.6vw,1.625rem)] tracking-[-0.02em]">${s.number}</span>${s.unit ? `<span class="text-sm ml-1">${s.unit}</span>` : ''}</dd>
                            ${s.note ? `<dd class="text-xs text-mute mt-1">${s.note}</dd>` : ''}
                        </div>
                    `).join('')}
                </dl>
            ` : ''}

            ${isVehicle ? '' : `
            <!-- Carts open with the short statement and facts above (website review); parts keep their description -->
            <div class="rise home-section grid lg:grid-cols-12 gap-10 lg:gap-12">
                <p class="lg:col-span-8 type-lg text-mute"><span id="detail-description-name" class="text-ink">${product.name}.</span> <span id="detail-description">${product.description}</span></p>
                ${product.gallery[1] ? `
                    <div class="lg:col-span-4 bg-stone aspect-square flex items-center justify-center p-8">
                        <img src="${product.gallery[1]}" alt="${product.name}, another view" loading="lazy" class="max-h-full object-contain mix-blend-multiply">
                    </div>` : ''}
            </div>`}
        </div>

        ${buildSet && !product.allBuilds ? `<div class="border-t border-line" data-pre-options${detailOptionsOpen === product.slug ? ' hidden' : ''}>${renderBuildSection(product, buildSet)}</div>` : ''}

        ${isVehicle ? `
        <!-- Colors: the preview stays pinned on desktop while the pickers scroll past it -->
        <!-- (2026-12-03, the user's choice) a pre-owned builder has no colour step for now: the section stays, hidden, for its photo -->
        <section id="colors" class="detail-section colors-fit rise scroll-mt-32 home-section border-t border-line" ${product.allBuilds ? 'hidden' : `data-pre-options${detailOptionsOpen === product.slug ? ' hidden' : ''}`}>
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12">
                ${isTempoVersion(product) ? '<p class="detail-step">Choose your color</p>' : ''}
                <!-- Under the Choose your color pill, for screen readers only (2026-12-02, the user's choice) -->
                <h2 class="${isTempoVersion(product) ? 'sr-only' : 'colors-fit-title text-ink'}">${bodyColors.length ? 'Your color. Your seat.' : 'Make it yours.'}</h2>
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                    <div class="lg:col-span-6 lg:sticky lg:top-36">
                        <div class="relative bg-stone px-4 sm:px-6 py-5">
                            <div class="colors-fit-frame relative overflow-hidden flex items-center justify-center" onpointermove="moveColorLens(event)" onpointerdown="moveColorLens(event)" onpointerleave="hideColorLens()">
                                <img id="detail-color-img" src="${startColor && startColor.image ? startColor.image : (hasLiveColorPreview(detailPreviewKey(product)) ? COLOR_PREVIEW[detailPreviewKey(product)].base : product.image)}" alt="${product.name} color preview" class="w-full h-full object-contain mix-blend-multiply">
                                <div id="color-lens" class="color-lens hidden" aria-hidden="true"></div>
                            </div>
                            <button type="button" id="color-lens-toggle" class="color-lens-toggle" onclick="toggleColorLens()" aria-pressed="false" aria-label="Magnify the photo" title="Magnify: point at the photo (on a phone, tap here then drag on the photo)">
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M11 8v6M8 11h6"/></svg>
                            </button>
                            <p id="detail-color-photo-note" class="${startColor && !startColor.image ? '' : 'hidden'} text-sm text-ink-2 mt-2">Photo shows a standard finish</p>
                            <!-- Live summary of the selected body / seat / canopy colors -->
                            <div id="detail-build-summary" class="flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-4 mt-4" aria-live="polite"></div>
                        </div>
                    </div>

                    <div class="lg:col-span-6 space-y-8">
                        <div id="detail-color-pickers" class="space-y-8">${product.allBuilds ? '' : renderDetailColorPickers(product)}</div>

                        ${accessoryCount && !tempo ? `
                            <div>
                                <h3 class="type-md text-ink mb-4">Accessories <span id="detail-accessory-count" class="text-sm text-mute">(${accessoryCount})</span></h3>
                                <div id="detail-accessories" class="space-y-8"></div>
                            </div>` : ''}
                        <div class="flex flex-wrap gap-3 phone-bar">
                            ${tempo
                                ? `<button type="button" onclick="showDetailOptions()" class="btn btn-primary">Next section</button>`
                                : `<button type="button" id="detail-color-quote" onclick="requestQuoteInColor()" class="btn btn-primary">${bodyColors.length || canopyOptions.length ? 'Get a quote for this build' : 'Get a quote'}</button>
                                   <button type="button" onclick="addBuildToCart()" class="btn btn-outline" data-cart-add>${cartButtonLabel(product)}</button>`}
                        </div>
                    </div>
                </div>
            </div>
        </section>
        ` : ''}

        ${tempo ? `
        <!-- Equipment and upgrades: what the chosen build includes and what can be added (the "Versions" document) -->
        <section id="options" class="detail-section options-fit rise scroll-mt-32 home-section border-t border-line"${product.allBuilds ? '' : ` data-step${detailOptionsOpen === product.slug ? '' : ' hidden'}`}>
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-x-10 gap-y-4 items-start">
                <!-- Your build: at the top, across the page (2026-12-02, the user's choice; it was a column beside the choices) -->
                <!-- (2026-12-02, the user's choice) the panel full width and kept in view under the menu while the choices scroll;
                     the choices in the page's usual column -->
                <!-- Phones only: the cart pinned at the top, with its lift and wheels, while the choices scroll (2026-12-07) -->
                <div class="options-photo">
                    <div class="options-photo-frame" onpointermove="moveBuildZoom(event)" onpointerdown="moveBuildZoom(event)"><div id="options-photo"></div></div>
                    <button type="button" class="color-lens-toggle" onclick="toggleBuildZoom(this)" aria-pressed="false" aria-label="Magnify the photo"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M11 8v6M8 11h6"/></svg></button>
                    ${product.allBuilds ? '' : '<p class="phone-photo-note">Color preview · final finish may vary</p>'}
                </div>
                <div class="lg:col-span-12 flex flex-wrap items-baseline gap-x-6 gap-y-1 options-head">
                    <!-- (2026-12-03, the user's choice) the earlier steps are put away while this one is open; Back brings them back -->
                    ${product.allBuilds ? '' : `<button type="button" onclick="closeDetailOptions()" class="options-back" aria-label="Back to colors"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>Back</button>`}
                    <h2 class="colors-fit-title text-ink !mb-0">Equipment and upgrades.</h2>
                    <p class="text-sm text-ink-2">What your build includes, and what you can add to it.${product.allBuilds ? ' The choices of every Golfer and Lifestyle build are here.' : ' The choices change with the build level.'}</p>
                </div>
                <!-- (2026-12-02, the user's choice) Your build back as a column beside the choices, kept in view while they scroll;
                     a panel taller than the screen scrolls with the page until its buttons show (placeBuildPanel) -->
                <div class="lg:col-span-4 lg:self-stretch build-panel-column"><div id="detail-build-panel" class="build-panel build-panel-sticky" aria-label="Your build" aria-live="polite">${renderBuildPanel(product)}</div></div>
                <div class="lg:col-span-8 options-choices">
                    <div id="option-tabs" class="option-tabs" role="group" aria-label="Equipment sections"></div>
                    <div id="detail-options">${renderTempoOptions(product)}</div>
                    <!-- The "More accessories" list was taken out (2026-11-26, the user's choice): the builder's
                         Accessories section is the one place to choose them -->
                </div>
                <div class="lg:col-span-12 build-foot-bar">${renderBuildFoot(product)}</div>
                <div class="phone-bar options-bar">
                    <button type="button" onclick="optionsBarBack()" class="btn btn-outline options-bar-back${product.allBuilds ? ' options-bar-back-review' : ''}"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>Back</button>
                    <button type="button" onclick="reviewBuild(true)" class="btn btn-primary options-bar-review">Review build</button>
                    <button type="button" onclick="requestQuoteInColor()" class="btn btn-primary options-bar-quote">Get a quote</button>
                </div>
            </div>
        </section>
        ` : ''}

        <section id="features" class="detail-section rise scroll-mt-32 home-section border-t border-line">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-10 lg:gap-12">
                <h2 class="type-xl text-ink lg:col-span-4">Highlights.</h2>
                <ol class="lg:col-span-8 border-b border-line">
                    ${product.features.map((f, i) => `
                        <li class="grid grid-cols-[3rem_1fr] gap-4 py-6 border-t border-line">
                            <span class="text-sm text-mute pt-1.5">0${i + 1}</span>
                            <span class="type-md text-ink">${f}</span>
                        </li>
                    `).join('')}
                </ol>
            </div>
        </section>

        <section id="specifications" class="detail-section rise scroll-mt-32 home-section border-t border-line">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12">
                <h2 class="type-xl text-ink mb-12">Specifications.</h2>
                <div class="border-b border-line">
                    ${specGroups.map(g => `
                        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 py-8 border-t border-line">
                            <h3 class="lg:col-span-4 type-md text-ink">${g.title}</h3>
                            <dl class="lg:col-span-8">
                                ${g.rows.map(([k, v]) => `
                                    <div class="grid grid-cols-2 gap-6 py-3 border-b border-line last:border-0">
                                        <dt class="text-mute">${k}</dt>
                                        <dd class="text-ink">${v}</dd>
                                    </div>
                                `).join('')}
                            </dl>
                        </div>
                    `).join('')}
                </div>
                <p class="text-sm text-mute mt-6">Specifications may change without notice. Actual range varies with load, terrain and driving.</p>
            </div>
        </section>

        <section class="rise bg-band text-on-band">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-[4.5rem] grid lg:grid-cols-12 gap-8 items-end">
                <h2 class="type-xl lg:col-span-7">Make it yours.</h2>
                <div class="lg:col-span-5 space-y-6">
                    <p class="text-on-band-mute measure">Pricing, lead times and customization for the ${product.name}, from your nearest branch.</p>
                    <div class="flex flex-wrap gap-3">
                        <button type="button" onclick="openQuoteModal('${safeName}')" class="btn btn-primary">Get a quote</button>
                        <button type="button" onclick="goToHomeSection('home-branches')" class="btn btn-on-dark">Find a branch</button>
                    </div>
                </div>
            </div>
        </section>

        ${related.length ? `
        <section class="home-section">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12">
                <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <h2 class="type-lg text-ink">More from ${categoryLabel(product.category)}.</h2>
                    <a href="${routeHref('products')}" onclick="event.preventDefault(); setCategoryAndNavigate('${product.category}')" class="link self-start md:self-auto">See all</a>
                </div>
                <ul class="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
                    ${related.map(p => `<li>${renderModelTile(p)}</li>`).join('')}
                </ul>
            </div>
        </section>
        ` : ''}
    `;
}

// The utility carts' cards (2026-12-04, the user's text): a title, bullets and the button's text, all editable in the
// admin's Site content ("model-cards", applied by account.js). A bullet's words before its first colon are bold
const MODEL_CARD_KEYS = ['ca300', 'ca500', 'ca700'];
const MODEL_CARDS = {
    ca300: { title: '', button: '', bullets: [
        'Performance: Up to 27 km/h (17 mph) top speed.',
        'Powertrain & Battery: 48V DC motor (2.4 kW / 3.3 hp rated; 9.6 kW / 13 hp peak) powered by six 8-volt flooded lead-acid batteries (or optional 48V Lithium-Ion pack) with a 650W high-frequency charger.',
        'Capacity: 2-seat configuration with a 363 kg (800 lb) total payload capacity, 136 kg (300 lb) cargo bed capacity, and 363 kg (800 lb) towing capacity.',
        'Build & Controls: Rust-proof aircraft-grade aluminum frame with ArmorFlex® body panels, solid-state controller, rack-and-pinion steering, and rear mechanical drum brakes.'] },
    ca500: { title: '', button: '', bullets: [
        'Performance: Up to 27–31 km/h (17–19 mph) top speed depending on battery configuration.',
        'Powertrain & Battery: 48V DC motor (2.7 kW / 3.7 hp rated; 14.9 kW / 20 hp peak) or 48V 3-phase AC motor on Lithium-Ion models (5.5 kW / 7.4 hp rated; 16 kW / 21.4 hp peak), powered by eight 6-volt flooded lead-acid batteries or a 48V Vanguard Lithium-Ion pack.',
        'Capacity: 2-seat configuration with a 544 kg (1,200 lb) total payload capacity, 363 kg (800 lb) cargo bed capacity (112 cm / 44.2 in bed length), and 680 kg (1,500 lb) towing capacity.',
        'Build & Controls: Rust-proof aircraft-grade aluminum frame with ArmorFlex® body panels, 500A solid-state controller, rack-and-pinion steering, and 4-wheel mechanical drum brakes.'] },
    ca700: { title: '', button: '', bullets: [
        'Performance: Up to 27–31 km/h (17–19 mph) top speed depending on battery configuration.',
        'Powertrain & Battery: 48V DC motor (2.7 kW / 3.7 hp rated; 14.9 kW / 20 hp peak) or 48V 3-phase AC motor on Lithium-Ion models (5.5 kW / 7.4 hp rated; 16 kW / 21.4 hp peak), powered by eight 6-volt flooded lead-acid batteries or an extended-range 48V Lithium-Ion pack.',
        'Capacity: 2-seat configuration with a 680 kg (1,500 lb) total payload capacity, 454 kg (1,000 lb) extended cargo bed capacity (166 cm / 65.5 in bed length), and 680 kg (1,500 lb) towing capacity.',
        'Build & Controls: Extended-wheelbase rust-proof aircraft-grade aluminum frame with ArmorFlex® body panels, 500A solid-state controller, rack-and-pinion steering, and 4-wheel mechanical drum brakes.'] }
};
const modelCardBullet = t => { const m = /^([^:]{1,40}):\s*(.*)$/.exec(String(t)); return m ? `<strong class="text-ink">${attrText(m[1])}:</strong> ${attrText(m[2])}` : attrText(t); };

function renderSegmentModelCard(segmentId, subId, modelKey) {
    const model = VEHICLE_MODELS[modelKey];
    const card = MODEL_CARDS[modelKey] || {};
    const bullets = (card.bullets || []).map(b => String(b).trim()).filter(Boolean);
    const product = model.slug ? PRODUCTS_DATA.find(p => p.slug === model.slug) : null;
    const quoteRef = (product ? product.slug : model.name).replace(/'/g, "\\'");

    return `
        <div id="${modelAnchorId(segmentId, subId, modelKey)}" class="flex flex-col scroll-mt-40">
            <!-- One button per card (2026-12-03, the user's choice): the photo opens the detail page instead of a See details button -->
            <${product ? `a href="${routeHref('product-details', product.slug)}" data-route="product-details" data-slug="${product.slug}"` : 'div'} class="${product ? 'media-zoom edge-light' : ''} relative overflow-hidden bg-stone aspect-[4/3] flex items-center justify-center p-6">
                ${model.image
                    ? `<img src="${model.image}" alt="${model.name}" loading="lazy" decoding="async" class="max-h-full w-auto object-contain mix-blend-multiply">`
                    : '<span class="text-sm text-ink-2">Photo to follow</span>'}
            </${product ? 'a' : 'div'}>
            <div class="pt-5 flex flex-col gap-2 flex-1">
                <h3 class="type-md text-ink">${card.title ? attrText(card.title) : model.label || model.name}${model.badge ? ` <span class="font-sans text-sm text-green-text align-middle">${model.badge}</span>` : ''}</h3>
                ${model.label ? `<p class="text-sm text-mute -mt-1">${model.name}</p>` : ''}
                ${bullets.length ? `<ul class="model-card-bullets">${bullets.map(b => `<li>${modelCardBullet(b)}</li>`).join('')}</ul>` : product ? `<p class="text-[0.9375rem]">${product.tagline}</p>` : ''}
                ${product && getProductBuildSet(product) ? `<p class="text-sm text-mute">${getProductBuildSet(product).builds.map(buildLabelHtml).join(' · ')}</p>` : ''}
                <div class="mt-auto pt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <button type="button" onclick="openQuoteModal('${quoteRef}')" class="link text-sm">${card.button ? attrText(card.button) : 'Get a quote'}</button>
                </div>
            </div>
        </div>
    `;
}

// Business enquiry prompt (Guest Transportation, Fit-to-Task): leads to the fleet proposal form
function renderEnquiryPrompt(text) {
    return `
        <div class="bg-band text-on-band p-6 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <p class="type-md max-w-2xl">${text}</p>
            <a href="${routeHref('solutions')}" data-route="solutions" class="btn btn-primary flex-shrink-0">Request a fleet proposal</a>
        </div>`;
}

// Three photos side by side, the middle one larger and in front; a click on a side photo swaps it into the middle
// (photoTrioFront). Each card is a button, so it works by keyboard too
function renderPhotoTrio(photos) {
    const pos = ['is-left', 'is-front', 'is-right'];
    return `
        <div class="photo-trio mt-8 lg:mt-10" role="group" aria-label="Rebuilt carts">
            ${photos.slice(0, 3).map((ph, i) => `
                <button type="button" class="photo-trio-card ${pos[i]}" onclick="photoTrioFront(this)" aria-pressed="${i === 1}" aria-label="Show in front: ${attrText(ph.alt)}">
                    <img src="${ph.src}" alt="${attrText(ph.alt)}" ${i === 1 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" draggable="false">
                </button>`).join('')}
        </div>`;
}

function photoTrioFront(card) {
    const trio = card.closest('.photo-trio');
    const front = trio.querySelector('.is-front');
    if (!front || front === card) return;
    const side = card.classList.contains('is-left') ? 'is-left' : 'is-right';
    card.classList.replace(side, 'is-front');
    front.classList.replace('is-front', side);
    card.setAttribute('aria-pressed', 'true');
    front.setAttribute('aria-pressed', 'false');
}

// A segment's group of carts: its heading, its cards and its enquiry prompt
function renderSegmentSubBody(segment, sub) {
    return `
                ${sub.id === 'models' ? `<h2 class="sr-only">${sub.label}</h2>` : ''}
                <div class="${sub.id === 'models' ? 'hidden' : 'flex'} flex-col md:flex-row md:items-end justify-between gap-4 border-b border-line pb-6 mb-10">
                    <h2 class="type-lg text-ink">${sub.label}</h2>
                    ${sub.intro ? `<p class="measure md:text-right md:max-w-md">${sub.intro}</p>` : ''}
                    ${sub.page ? `<a href="${routeHref('segment', sub.page)}" data-route="segment" data-slug="${sub.page}" class="link text-sm self-start md:self-auto">Compare builds</a>` : ''}
                </div>
                ${sub.groups.map(group => {
                    // Carts without a photo yet are listed by name instead of showing an empty card
                    const shown = group.items.filter(key => VEHICLE_MODELS[key].image);
                    const onRequest = group.items.filter(key => !VEHICLE_MODELS[key].image);
                    return `
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
                        ${shown.map(key => renderSegmentModelCard(segment.id, sub.id, key)).join('')}
                    </div>
                    ${onRequest.length ? `
                        <div class="mt-10 border-t border-line pt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                            <p><span class="font-semibold text-ink">Also available on request:</span> ${onRequest.map(key => `<span id="${modelAnchorId(segment.id, sub.id, key)}" class="scroll-mt-40">${VEHICLE_MODELS[key].name}</span>`).join(' · ')}</p>
                            <button type="button" onclick="openQuoteModal('', 'Asking about: ${onRequest.map(key => VEHICLE_MODELS[key].name.replace(/'/g, "\\'")).join(', ')}')" class="link text-sm">Ask about these</button>
                        </div>` : ''}`;
                }).join('')}
                ${sub.enquiry ? `<div class="mt-14">${renderEnquiryPrompt(sub.enquiry)}</div>` : ''}
`;
}

// The side-menu layout (segment.sideMenu): the groups on the left, one shown at a time (segmentSub)
let segmentSub = '';
function renderSegmentSideMenu(segment) {
    const subs = segment.subcategories;
    if (!subs.some(s => s.id === segmentSub)) segmentSub = subs[0].id;
    return `
        <section id="${segment.id}-models" class="home-section scroll-mt-20 max-w-site mx-auto px-5 sm:px-8 lg:px-12">
            <div class="parts-shop">
                <nav class="parts-shop-side" aria-label="${attrText(segment.label)}">
                    <p class="parts-shop-side-title">Categories</p>
                    <ul>${subs.map(sub => `<li><button type="button" data-seg-sub="${sub.id}" aria-current="${sub.id === segmentSub}" onclick="showSegmentSub(this.dataset.segSub)">${sub.label}<span>${sub.groups.reduce((n, g) => n + g.items.length, 0)}</span></button></li>`).join('')}</ul>
                </nav>
                <div class="min-w-0">${subs.map(sub => `
                    <div id="${segment.id}-${sub.id}" data-seg-panel="${sub.id}" class="scroll-mt-20"${sub.id === segmentSub ? '' : ' hidden'}>
                        ${renderSegmentSubBody(segment, sub)}
                    </div>`).join('')}
                </div>
            </div>
        </section>`;
}
function showSegmentSub(id, scroll = true) {
    segmentSub = id;
    document.querySelectorAll('[data-seg-sub]').forEach(b => b.setAttribute('aria-current', String(b.dataset.segSub === id)));
    document.querySelectorAll('[data-seg-panel]').forEach(p => { p.hidden = p.dataset.segPanel !== id; });
    const top = document.querySelector('[data-seg-panel]:not([hidden])');
    if (scroll && top && top.getBoundingClientRect().top < 0) top.closest('section').scrollIntoView({ behavior: 'instant', block: 'start' });
}

// The Certified Pre-owned page (2026-12-03, the user's mockup): the intro, then a 2x2 grid of layouts whose
// button opens that layout's builder (PRE_OWNED_BASES)
function renderCpoPage(segment) {
    const sub = segment.subcategories[0];
    return `
        <section class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 pt-10 lg:pt-14 space-y-4">
            <h1 class="type-xl text-ink">Pre-Owned &amp; Rebuilt Carts</h1>
            <p class="measure">Professionally rebuilt golf, lifestyle, and utility carts tailored to your needs. Every quote includes the full seating layout, rebuild scope, battery type and condition, included accessories, warranty coverage, and upgrade options.</p>
            <h2 class="type-lg text-ink pt-8">Choose Your Build</h2>
            <p class="measure">Inventory updates regularly as new units are rebuilt. Contact us for current availability, actual photos, and full rebuild specs.</p>
        </section>
        <!-- Named cpo-builds, not by its group (2026-12-03): the page builder's order and edits saved for the old layout's group don't apply -->
        <section id="cpo-builds" class="max-w-site mx-auto px-5 sm:px-8 lg:px-12"><div id="${segment.id}-${sub.id}" class="cpo-grid scroll-mt-20">
            ${sub.groups[0].items.map(key => {
                const m = VEHICLE_MODELS[key];
                return `
                <div id="${modelAnchorId(segment.id, sub.id, key)}" class="cpo-card scroll-mt-40">
                    <img src="${m.image}" alt="${attrText(m.label)} rebuilt cart" loading="lazy" decoding="async">
                    <h3 class="type-md text-ink">${m.label}</h3>
                    <p>${m.blurb}</p>
                    <a href="${routeHref('product-details', m.slug)}" data-route="product-details" data-slug="${m.slug}" class="btn btn-primary">Build this cart</a>
                </div>`;
            }).join('')}
        </div></section>`;
}

// The Resorts & Hospitality page (2026-12-03, the user's mockup): the hero, the resorts we've delivered to, then the carts
// by type. Picking a type shows its panel (showSegmentSub, as the side menu did, so the menus' links to a card still open
// its panel); the Shuttle and Utility panels hold the page's Guest Transportation, Utility and Fit-to-Task groups
const RESORT_DELIVERIES = [
    // El Mar Resort and Spa in Anvaya Cove's place (2026-12-04, the user's photo; marketing's name and text)
    { name: 'El Mar Resort and Spa', image: 'image/Stories/resort-el-mar.jpg', alt: 'A white Club Car 6+2 shuttle parked by the beach at El Mar Resort and Spa.',
        text: 'We elevated guest mobility at El Mar Resort and Spa with versatile 6+2 shuttles, delivering smooth group transfers and adaptable rear seating for extra passengers or luggage across the seaside property.' },
    { name: 'Mount Camisong', image: 'image/Stories/resort-mount-camisong.jpg', alt: 'A row of dark green Club Car carts parked under the pines at Mount Camisong.',
        text: 'Golfcarts PH equipped Mt. Camisong with a versatile, low-emission fleet: Villager 6 and Villager 8 shuttles for group transfers, agile Tempo 4+2 and 2+2 Alpha carts for guests and luggage, and the Transporter 4 for daily resort logistics.' },
    { name: 'Crimson Resort and Spa Mactan', image: 'image/Stories/resort-crimson-mactan.jpg', alt: 'A guest beside a white Club Car cart with luggage on a garden path at Crimson Resort and Spa Mactan.',
        text: 'We elevated guest mobility at Crimson Resort and Spa Mactan with a tailored fleet of Villager 6 shuttles for seamless group transfers and agile Tempo 2+2 carts for versatile guest and luggage transport across the resort.' }
];
const RESORT_TYPES = [
    { id: 'standard', label: 'Standard Passenger', image: VEHICLE_MODELS['l-tempo-4'].image, seats: '2 or 4 seats (2+2 or 4 forward)', use: 'VIP couples, small families, or staff patrols.',
        text: ['Available as 2-seaters (single bench) or 4-seaters. Four-seaters come in either a 4-forward layout (two rows of forward-facing seats for elderly or VIP guests) or a 2+2 layout (two forward seats plus a rear-facing bench that folds flat into a light cargo deck).'],
        cards: ['l-tempo-2', 'l-tempo-2-2', 'l-tempo-4'] },
    { id: 'shuttle', label: 'Shuttle / Limo Cart', image: 'image/Products/Minibus 14 GC.png', seats: '6, 8, or 14 seats', use: 'Moving groups between reception, villas, pools, and beaches.',
        text: ['Ranges from 6- and 8-seater villagers and up to 14 to 23 seater open-air buses.', '<strong class="text-ink">Best resort uses:</strong> Scheduled loop routes connecting reception lobbies, distant villa clusters, beaches, waterparks, piers, and banquet halls.'],
        subs: ['guest-transportation'] },
    { id: 'utility', label: 'Utility / Maintenance', image: VEHICLE_MODELS['ca500'].image, seats: '2 seats + flatbed or dump bed', use: 'Housekeeping, landscaping, pool maintenance, and F&B restocking.',
        text: ['Heavy-duty work vehicles engineered to handle luggage transfers, housekeeping logistics, and grounds maintenance quietly without disrupting guests.', '<strong class="text-ink">Best resort uses:</strong> Essential for daily operations, handling bulk luggage transfers during check-in and check-out, housekeeping supply runs, food and beverage delivery, and landscaping or engineering maintenance.'],
        subs: ['utility-operations', 'fit-to-task'] }
];

// The Resorts page's hero photos (2026-12-04, the user's choice): set in the admin's Site content ("resort-hero",
// applied by account.js). None: the homepage's Resorts tile photo. More than one: they take turns (initResortHero)
const RESORT_HERO_PHOTOS = [];
const RESORT_HERO_MS = 4500;
let resortHeroTimer = 0;

function renderResortHeroMedia(tile) {
    const photos = RESORT_HERO_PHOTOS.length ? RESORT_HERO_PHOTOS : [{ image: tile.image, alt: tile.alt }];
    if (photos.length === 1) return `<img class="seg-hero-img" src="${attrText(photos[0].image)}" alt="${attrText(photos[0].alt || '')}" fetchpriority="high">`;
    setTimeout(initResortHero, 0);
    // the first photo sets the frame's size; the others lie over it, cropped to it
    return `<div class="resort-hero-frame" aria-roledescription="carousel" aria-label="Resort photos">
            ${photos.map((p, i) => `<img class="seg-hero-img resort-hero-slide${i === 0 ? ' is-active' : ''}" src="${attrText(p.image)}" alt="${attrText(p.alt || '')}"${i === 0 ? ' fetchpriority="high"' : ' loading="lazy"'}${i === 0 ? '' : ' aria-hidden="true"'}>`).join('')}
        </div>
        <div class="resort-hero-dots" role="group" aria-label="Choose a photo">${photos.map((_, i) => `<button type="button" aria-label="Photo ${i + 1} of ${photos.length}" aria-pressed="${i === 0}" onclick="showResortHero(${i}, true)"></button>`).join('')}</div>`;
}

function showResortHero(i, byHand) {
    const slides = [...document.querySelectorAll('.resort-hero-slide')];
    if (!slides.length) return;
    const n = ((i % slides.length) + slides.length) % slides.length;
    slides.forEach((s, k) => { s.classList.toggle('is-active', k === n); s.setAttribute('aria-hidden', String(k !== n)); });
    document.querySelectorAll('.resort-hero-dots button').forEach((b, k) => b.setAttribute('aria-pressed', String(k === n)));
    if (byHand) initResortHero(); // a photo chosen by hand stays its full time
}

// Turns every RESORT_HERO_MS, not while hovered or with motion turned down, and stops when the page changes
function initResortHero() {
    clearInterval(resortHeroTimer);
    const frame = document.querySelector('.resort-hero-frame');
    if (!frame || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    resortHeroTimer = setInterval(() => {
        if (!frame.isConnected) { clearInterval(resortHeroTimer); return; }
        if (frame.matches(':hover') || document.hidden) return;
        const slides = [...frame.querySelectorAll('.resort-hero-slide')];
        showResortHero(slides.findIndex(s => s.classList.contains('is-active')) + 1);
    }, RESORT_HERO_MS);
}

function renderResortPage(segment) {
    const tile = HOME_USE_TILES.find(t => t.route === 'segment' && t.slug === segment.id);
    // A menu link to a card opens its type (openSegment); otherwise the page starts on Standard Passenger
    if (!RESORT_TYPES.some(t => t.id === segmentSub)) segmentSub = RESORT_TYPES[0].id;
    // The mockup's colours (black title bar, olive bands, cream cards and panel, orange labels) in site.css .resort-page;
    // the site's own fonts and buttons
    const seatIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 2.5h4a1 1 0 0 1 1 1V8h1.5a1 1 0 0 1 1 1v1.5H11V13H9.5v-2.5h-4V13H4V9a1 1 0 0 1 1-1V3.5a1 1 0 0 1 0-1z" fill="currentColor"/></svg>';
    const personIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="5" r="2.75" fill="currentColor"/><path d="M2.75 14c0-3 2.35-5 5.25-5s5.25 2 5.25 5z" fill="currentColor"/></svg>';
    return `
        <div class="resort-page">
        <section class="seg-hero resort-hero max-w-site mx-auto px-5 sm:px-8 lg:px-12">
            <div class="seg-hero-text space-y-5">
                <p class="text-sm text-mute">${segment.label}</p>
                <h1 class="type-xl text-ink">${segment.tagline}</h1>
                <p class="measure">${segment.description}</p>
                <a href="${routeHref('segment', segment.id)}#resort-types" onclick="event.preventDefault(); document.getElementById('resort-types').scrollIntoView({ behavior: scrollBehavior() })" class="btn btn-primary">Explore</a>
            </div>
            <div class="resort-hero-media">
                ${renderResortHeroMedia(tile)}
                <button type="button" onclick="openQuoteModal()" class="btn btn-outline">Get a quote</button>
            </div>
        </section>

        <section aria-labelledby="resort-deliveries-title">
            <div class="resort-bar"><div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12"><h2 id="resort-deliveries-title" class="type-lg">Our resort deliveries.</h2></div></div>
            <ul class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-16 grid md:grid-cols-3 gap-x-10 gap-y-14">
                ${RESORT_DELIVERIES.map(d => `
                    <li class="flex flex-col">
                        <div class="overflow-hidden aspect-[339/291]"><img src="${d.image}" alt="${attrText(d.alt)}" loading="lazy" decoding="async" class="w-full h-full object-cover"></div>
                        <h3 class="type-md text-ink mt-5 text-center">${d.name}</h3>
                        <p class="mt-3">${d.text}</p>
                        <div class="mt-auto pt-6 text-center"><a href="${routeHref('solutions')}#fleet-proposal" onclick="event.preventDefault(); goToFleetProposal()" class="btn btn-primary btn-sm">Request a proposal</a></div>
                    </li>
                `).join('')}
            </ul>
        </section>

        <div class="resort-band" aria-hidden="true"></div>
        <section id="resort-types" class="scroll-mt-20 py-10 lg:py-12" aria-labelledby="resort-types-title">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12">
                <h2 id="resort-types-title" class="type-lg text-ink">Select types of golf carts for resorts.</h2>
                <p class="mt-2">By purpose and seating.</p>
                <div class="resort-types mt-8">
                    ${RESORT_TYPES.map(t => `
                        <button type="button" class="resort-type" data-seg-sub="${t.id}" aria-current="${t.id === segmentSub}" aria-controls="resort-type-${t.id}" onclick="showSegmentSub(this.dataset.segSub, false)">
                            <img src="${t.image}" alt="" loading="lazy" decoding="async">
                            <span class="resort-type-text">
                                <span class="resort-pill">${t.label}</span>
                                <span class="resort-fact">${seatIcon}<span>${t.seats}</span></span>
                                <span class="resort-fact">${personIcon}<span>${t.use}</span></span>
                            </span>
                        </button>
                    `).join('')}
                </div>
            </div>
        </section>
        <div class="resort-band" aria-hidden="true"></div>

        <section id="${segment.id}-models" class="scroll-mt-20">
            ${RESORT_TYPES.map(t => `
                <div id="resort-type-${t.id}" data-seg-panel="${t.id}"${t.id === segmentSub ? '' : ' hidden'}>
                    <div class="resort-panel">
                        <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
                            <h2 class="type-lg text-ink">${t.label}</h2>
                            <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center mt-10">
                                <div class="lg:col-span-5 flex items-center justify-center"><img src="${t.image}" alt="${attrText(t.label)}" loading="lazy" decoding="async" class="max-h-72 w-auto object-contain mix-blend-multiply"></div>
                                <div class="lg:col-span-7 space-y-5">${t.text.map(p => `<p class="measure text-lg text-ink">${p}</p>`).join('')}</div>
                            </div>
                        </div>
                    </div>
                    <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-16">
                        ${t.cards ? `
                            <h3 class="type-lg text-ink mb-10">Choose your transport solution.</h3>
                            <div class="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-12">${t.cards.map(key => {
                                const m = VEHICLE_MODELS[key];
                                return `
                                <div id="${modelAnchorId(segment.id, t.id, key)}" class="flex flex-col items-center text-center scroll-mt-40">
                                    <a href="${routeHref('product-details', m.slug)}" data-route="product-details" data-slug="${m.slug}" class="media-zoom block w-full aspect-[4/3] flex items-center justify-center p-4"><img src="${m.image}" alt="${attrText(m.name)}" loading="lazy" decoding="async" class="max-h-full w-auto object-contain mix-blend-multiply"></a>
                                    <h4 class="type-md text-ink mt-4">${m.label}</h4>
                                    <button type="button" onclick="openQuoteModal('${m.slug}')" class="btn btn-primary btn-sm mt-4">Request a quote</button>
                                </div>`;
                            }).join('')}</div>
                        ` : t.subs.map((id, i) => `<div id="${segment.id}-${id}" class="${i ? 'mt-20' : ''} scroll-mt-20">${renderSegmentSubBody(segment, segment.subcategories.find(s => s.id === id))}</div>`).join('')}
                        <p class="mt-14 text-sm text-ink-2 italic">*We can add your resort's logo, custom paint colors, or rear flip-seats that convert into luggage decks.</p>
                    </div>
                </div>
            `).join('')}
        </section>
        </div>`;
}

function renderSegmentPage() {
    const segment = NAV_SEGMENTS.find(s => s.id === currentSlug) || NAV_SEGMENTS[0];
    if (segment.id === 'resort') return renderResortPage(segment);
    const buildSet = segment.version ? tempoBuildSet(segment.version) : null;
    // The page's photo is its homepage tile's (2026-11-19, the user's choice), else its own (HOME_USES)
    const tile = HOME_USE_TILES.find(t => t.route === 'segment' && t.slug === segment.id);
    const photo = tile ? { image: tile.image, alt: tile.alt } : HOME_USES[segment.id];
    const jumpLinks = [
        ...(segment.subcategories.length > 1 ? segment.subcategories.map(sub => ({ label: sub.label, anchor: sub.id })) : []),
        ...(segment.links || []).map(l => ({ label: l.label, anchor: l.anchor }))
    ];

    if (segment.id === 'remanufactured') return renderCpoPage(segment);

    if (segment.sideMenu) return `
        <!-- The photo is portrait, so it stands beside the text, whole, on wide screens (2026-12-02: it was cut) -->
        <section class="seg-hero max-w-site mx-auto px-5 sm:px-8 lg:px-12">
            <div class="seg-hero-text space-y-5">
                <p class="text-sm text-mute">${segment.label}</p>
                <h1 class="type-xl text-ink">${segment.tagline}</h1>
                <p class="measure">${segment.description}</p>
            </div>
            <img class="seg-hero-img" src="${photo ? photo.image : segment.image}" alt="${attrText(photo ? photo.alt : segment.label)}" fetchpriority="high">
        </section>
        ${renderSegmentSideMenu(segment)}`;

    return `
        <!-- A page with the photo trio (2026-11-19): a smaller heading above the photos, then a line and its banner -->
        <section class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 ${segment.heroTrio ? 'pt-6 lg:pt-8' : 'pt-6 lg:pt-8'}">
            <div>
            <p class="text-sm text-mute">${segment.label}</p>
            <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end mt-4">
                <h1 class="${segment.heroTrio ? 'type-lg' : 'type-xl'} text-ink lg:col-span-7">${segment.tagline}</h1>
                <div class="lg:col-span-5 space-y-6">
                    <p class="measure">${segment.description}</p>
                    ${jumpLinks.length ? `<ul class="flex flex-wrap gap-x-6 gap-y-2">${jumpLinks.map(l => `<li><button type="button" onclick="openSegment('${segment.id}', '${segment.id}-${l.anchor}')" class="link text-sm">${l.label}</button></li>`).join('')}</ul>` : ''}
                </div>
            </div>
            </div>
            ${segment.heroTrio ? renderPhotoTrio(segment.heroTrio) + (segment.heroBanner ? `
                <hr class="border-line my-10 lg:my-14">
                <img src="${segment.heroBanner.src}" alt="${attrText(segment.heroBanner.alt)}" width="2400" height="720" loading="lazy" decoding="async" class="block w-full h-auto">` : '') : `<div class="mt-12 ${photo ? 'aspect-[16/9] md:aspect-[21/9] overflow-hidden' : 'bg-stone overflow-hidden aspect-[16/9] md:aspect-[21/9] flex items-center justify-center p-8'}">
                <img src="${photo ? photo.image : segment.image}" alt="${photo ? photo.alt : segment.label}" fetchpriority="high" class="${photo ? 'w-full h-full object-cover' : 'max-h-full w-auto object-contain mix-blend-multiply'}">
            </div>`}
        </section>

        ${segment.sideMenu ? renderSegmentSideMenu(segment) : segment.subcategories.map(sub => `
            <section id="${segment.id}-${sub.id}" class="home-section scroll-mt-20 max-w-site mx-auto px-5 sm:px-8 lg:px-12">
                ${renderSegmentSubBody(segment, sub)}
            </section>
        `).join('')}

        ${segment.comingSoon ? `
            <section id="${segment.id}-${segment.comingSoon.id}" class="home-section pt-0 scroll-mt-20 max-w-site mx-auto px-5 sm:px-8 lg:px-12" aria-labelledby="${segment.id}-${segment.comingSoon.id}-title">
                <div class="soon-panel grid lg:grid-cols-12 gap-6 lg:gap-12 items-end">
                    <div class="lg:col-span-7 space-y-4">
                        <p><span class="soon-tag">Coming soon</span></p>
                        <h2 id="${segment.id}-${segment.comingSoon.id}-title" class="type-lg text-ink">${segment.comingSoon.title}</h2>
                        <p class="measure">${segment.comingSoon.text}</p>
                    </div>
                    <div class="lg:col-span-5 flex flex-wrap gap-4 lg:justify-end">
                        <button type="button" onclick="golferHeaderClick()" class="btn btn-primary">Be a Member</button>
                        <button type="button" onclick="openQuoteModal('', 'I would like to sell my cart.')" class="btn btn-outline">Ask about selling</button>
                    </div>
                </div>
            </section>` : ''}

        ${buildSet ? `
            <section id="${segment.id}-compare" class="home-section pt-0 scroll-mt-20 max-w-site mx-auto px-5 sm:px-8 lg:px-12">
                <div class="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10">
                    <h2 class="type-lg text-ink lg:col-span-7">Compare ${buildSet.builds.map(buildLabelHtml).join(', ')}.</h2>
                    <p class="measure lg:col-span-5">${segment.id === 'golfer'
                        ? 'Golfer, Scratch and Pro apply across Golfer 2, Golfer 2+2 and Golfer 4. Canopy, flip seat and enclosure choices depend on the model.'
                        : 'Essential, Signature and Elite apply across every lifestyle model. Canopy, flip seat and enclosure choices depend on the model.'}</p>
                </div>
                ${renderBuildCompareTable(buildSet)}
                ${buildSet.confirmed ? '' : '<p class="text-sm text-mute mt-4">Build names and package contents are proposed and may change.</p>'}
            </section>
        ` : ''}
    `;
}

// FLEET SOLUTIONS: separate enquiry route for golf-course and commercial buyers (blueprint 07)
function handleFleetProposalSubmit(e) {
    e.preventDefault();
    e.target.reset();
    showToast("Request sent. Our fleet team will contact you to prepare your proposal.");
}

function renderSolutionsPage() {
    const services = [
        { title: 'Fleet selection', text: 'Models and quantities chosen around your utilization, routes and operating hours.' },
        { title: 'Service planning', text: 'Preventive maintenance, parts and charging plans that keep the fleet running.' },
        { title: 'Replacement planning', text: 'Renewals and trade-ins scheduled before downtime reaches your operation.' }
    ];

    return `
        <!-- (2026-12-04, the user's choice) the photo across the full width -->
        <div class="aspect-[16/9] md:aspect-[21/9] overflow-hidden">
            <img src="${HOME_USE_TILES.find(t => t.route === 'solutions').image}" alt="${HOME_USE_TILES.find(t => t.route === 'solutions').alt}" width="5328" height="4000" fetchpriority="high" class="w-full h-full object-cover">
        </div>
        <section class="max-w-site mx-auto px-5 sm:px-8 lg:px-12">
            <p class="text-sm text-mute mt-10">Fleet solutions</p>
            <div class="mt-4 space-y-6">
                <!-- (2026-12-04, the user's choice) the heading on one line on a computer -->
                <h1 class="type-xl text-ink fleet-title">Fleets for golf courses, resorts and estates.</h1>
                <p class="measure">Tell us how your operation runs. We'll recommend the vehicles, the service plan and the replacement schedule.</p>
            </div>
        </section>

        <!-- Our fleet deliveries (2026-12-03, the user's mockup): each club's fleet, its story behind View details -->
        <section class="home-section max-w-site mx-auto px-5 sm:px-8 lg:px-12" aria-labelledby="fleet-deliveries-title">
            <h2 id="fleet-deliveries-title" class="type-lg text-ink">Our fleet deliveries.</h2>
            <p class="measure mt-3">Golf Carts PH delivers a customized fleet to each golf club, designed around the club's own branding.</p>
            <ul class="grid sm:grid-cols-2 gap-x-8 gap-y-14 mt-10">
                ${BLOGS_DATA.filter(p => p.category === 'Fleet Delivery').map(p => `
                    <li class="flex flex-col">
                        <a href="${routeHref('blog-details', p.slug)}" data-route="blog-details" data-slug="${attrText(p.slug)}" class="group" tabindex="-1" aria-hidden="true">
                            ${blogMedia(p, 'aspect-[4/3]')}
                        </a>
                        <h3 class="type-md text-ink mt-5">${attrText(p.club || p.title)}</h3>
                        <p class="mt-2 measure">${attrText(p.excerpt)}</p>
                        <div class="mt-5 flex flex-wrap gap-3">
                            <a href="${routeHref('blog-details', p.slug)}" data-route="blog-details" data-slug="${attrText(p.slug)}" class="btn btn-primary btn-sm" aria-label="View details: ${attrText(p.club || p.title)}">View details</a>
                            <a href="${routeHref('solutions')}#fleet-proposal" onclick="event.preventDefault(); document.getElementById('fleet-proposal').scrollIntoView({ behavior: 'smooth' })" class="btn btn-outline btn-sm">Request a fleet proposal</a>
                        </div>
                    </li>
                `).join('')}
            </ul>
        </section>

        <!-- Add-ons for your fleet (2026-12-04, the user's mockup): the Club Car Connect video and Visage, with a link to
             Club Car's Visage playlist on YouTube -->
        <section class="home-section max-w-site mx-auto px-5 sm:px-8 lg:px-12" aria-labelledby="fleet-addons-title">
            <h2 id="fleet-addons-title" class="type-lg text-ink">Add-ons for your fleet.</h2>
            <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center mt-10">
                <div class="lg:col-span-7">
                    <video src="video/club-car-connect.mp4#t=0.5" controls playsinline preload="metadata" class="w-full aspect-video bg-ink object-cover" aria-label="Club Car Connect overview video"></video>
                </div>
                <div class="lg:col-span-5 space-y-5">
                    <h3 class="fleet-addon-title text-ink">Visage</h3>
                    <ul class="fleet-addon-list measure">
                        <li>Every cart's location on a live map</li>
                        <li>Zones that slow or stop carts where they shouldn't go</li>
                        <li>Pace of play and messages to the driver's screen</li>
                        <li>Battery and service alerts before a cart breaks down</li>
                        <li>Reports on how each cart is used</li>
                    </ul>
                    <a href="https://www.youtube.com/playlist?list=PLrCVf-lh96fRasECqQLHnHG9zZMQwRhIp" target="_blank" rel="noopener" class="btn btn-primary">Learn more about Visage</a>
                </div>
            </div>
        </section>

        <section class="home-section max-w-site mx-auto px-5 sm:px-8 lg:px-12">
            <ol class="grid md:grid-cols-3 gap-x-8 border-t border-line">
                ${services.map((s, i) => `
                    <li class="pt-6 pb-10 border-b border-line md:border-b-0 space-y-3">
                        <p class="text-sm text-mute">0${i + 1}</p>
                        <h2 class="type-md text-ink">${s.title}</h2>
                        <p class="measure">${s.text}</p>
                    </li>
                `).join('')}
            </ol>
        </section>

        <section id="fleet-proposal" class="home-section bg-stone scroll-mt-20" aria-labelledby="fleet-proposal-title">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12">
                <div class="lg:col-span-4 space-y-5">
                    <h2 id="fleet-proposal-title" class="type-xl text-ink">Request a fleet proposal.</h2>
                    <p class="measure text-ink-2">Share unit numbers, how the fleet will be used and what you need help with. We'll prepare a proposal for your property.</p>
                    <p class="text-sm text-ink-2">Financing or payment options are presented only when approved.</p>
                </div>
                <form onsubmit="handleFleetProposalSubmit(event)" class="lg:col-span-7 lg:col-start-6 grid sm:grid-cols-2 gap-x-6 gap-y-5">
                    <div class="field"><label for="fp-company">Company or property</label><input id="fp-company" required type="text" autocomplete="organization"></div>
                    <div class="field"><label for="fp-contact">Contact person and position</label><input id="fp-contact" required type="text" autocomplete="name"></div>
                    <div class="field"><label for="fp-email">Email</label><input id="fp-email" required type="email" autocomplete="email"></div>
                    <div class="field"><label for="fp-phone">Mobile number</label><input id="fp-phone" required type="tel" autocomplete="tel" placeholder="+63 900 000 0000"></div>
                    <div class="field"><label for="fp-type">Operation</label>
                        <select id="fp-type" required>
                            <option value="">Select one</option>
                            <option>Golf course</option>
                            <option>Resort or hotel</option>
                            <option>Commercial or industrial property</option>
                            <option>Township or estate</option>
                            <option>Other</option>
                        </select>
                    </div>
                    <div class="field"><label for="fp-units">Estimated units</label><input id="fp-units" type="number" min="1" placeholder="20"></div>
                    <fieldset class="sm:col-span-2">
                        <legend class="text-sm font-medium text-ink mb-3">I need help with</legend>
                        <div class="flex flex-wrap gap-2">
                            ${['Fleet selection', 'Service planning', 'Replacement planning', 'Fit-to-task builds'].map(o => `<label class="detail-trim cursor-pointer !pl-3"><input type="checkbox" class="w-4 h-4 accent-[#151714]"> ${o}</label>`).join('')}
                        </div>
                    </fieldset>
                    <div class="field sm:col-span-2"><label for="fp-notes">Passenger demand, routes, terrain and operating hours</label><textarea id="fp-notes" rows="4"></textarea></div>
                    <div class="sm:col-span-2"><button type="submit" class="btn btn-primary">Send request</button></div>
                </form>
            </div>
        </section>
    `;
}

// ==========================================
// SERVICE AND SUPPORT: the cart comes first. The visitor says which cart it is (theirs, or one they're buying or
// selling), each service card notes what fits that cart, and the booking carries the cart with it. Requests are
// saved like quote requests (sendQuoteRequest), with an SRV- reference and the source "Service and support"
// ==========================================
const SERVICE_MODELS = [
    { name: 'Tempo', image: 'image/lineup/tempo.png' },
    { name: 'Onward', image: 'image/lineup/onward.png' },
    { name: 'Precedent' },
    { name: 'Carryall', image: 'image/lineup/carryall.png' },
    { name: 'Villager', image: 'image/lineup/villager.png' },
    { name: 'Transporter', image: 'image/lineup/transporter.png' },
    { name: 'Minibus', image: 'image/lineup/minibus.png' }
];
const SERVICE_POWER = ['Electric, lead-acid', 'Electric, lithium', 'Gas', 'Not sure'];
const SERVICE_SEATS = ['2', '2+2', '4', '4+2', '6 or more', 'Utility'];
// The seats each model comes with (the site's own line-up: Tempo 2 to 4+2, Villager 6 and 8, Transporter 4 and 6, Carryall
// 2 with a cargo bed, Minibus 14, 21 and 23; Onward and Precedent as Club Car builds them). Other brand: all of them
const SERVICE_MODEL_SEATS = {
    Tempo: ['2', '2+2', '4', '4+2'], Onward: ['2', '2+2', '4', '4+2', '6'], Precedent: ['2', '2+2'], Carryall: ['2', 'Utility'],
    Villager: ['6', '8'], Transporter: ['4', '6'], Minibus: ['14', '21', '23']
};
const serviceSeatsFor = model => SERVICE_MODEL_SEATS[model] || SERVICE_SEATS;
function renderServiceSeats(model, chosen) {
    return serviceSeatsFor(model).map(p => `<label class="detail-trim svc-chip${p === chosen ? ' detail-trim-active' : ''}"><input type="radio" name="seats" value="${p}" class="sr-only"${p === chosen ? ' checked' : ''}>${p}</label>`).join('');
}
let serviceSeatsModel = '';

// cart: 'own', the visitor's cart (every service, since buying, selling and renting were taken off, 2026-12-04).
// onsite: done where the cart is, so the booking asks for the address.
// note(cart): a line on the card for the cart described, or ''
const SERVICE_GROUPS = [
    { id: 'fix', title: 'Fix it', items: [
        { name: 'Mobile home service', tag: 'Doorstep tune-up', cart: 'own', onsite: true, text: 'A technician comes to your home or site for the seven-point check and small repairs.' },
        { name: 'Emergency breakdown and flatbed transport', cart: 'own', onsite: true, text: 'When the cart won\'t run, we come to it: fixed on the spot, or taken to the branch on a flatbed.' },
        { name: 'Major frame-up overhauls and restorations', cart: 'own', text: 'Stripped to the frame and rebuilt: rust repair, wiring, suspension, body and seats.' }
    ] },
    { id: 'upgrade', title: 'Upgrade it', items: [
        // The Upgrades path's booking (2026-12-01): the upgrades ticked go with it
        { name: 'Upgrades for my cart', cart: 'own', noCard: true, text: 'The upgrades you chose, fitted to your cart.' },
        { name: 'Lithium battery conversion', tag: 'LiFePO4', cart: 'own', text: 'Lead-acid batteries swapped for a lithium pack and matched charger: lighter, no watering, longer range.',
            note: c => c.power === 'Electric, lithium' ? 'Your cart already runs on lithium. Ask for a battery health check instead.' : c.power === 'Gas' ? 'For electric carts only.' : '' },
        { name: 'Lights, signals and safety upgrades', cart: 'own', text: 'LED headlights and taillights, turn signals, mirrors, horn and seat belts.' },
        { name: 'Custom upholstery, paint and accessories', cart: 'own', text: 'New seats, body color, enclosures, audio and more, fitted to your cart.',
            note: c => c.seats && c.seats !== 'Utility' ? `Seats made for a ${c.seats} layout.` : '' },
        { name: 'Genuine OEM parts and smart chargers', cart: 'own', text: 'Original parts, and chargers matched to your cart\'s model and batteries.',
            note: c => c.power === 'Gas' ? 'Smart chargers are for electric carts.' : '' }
    ] },
    { id: 'fleet', title: 'Keep fleets running', items: [
        { name: 'Resort and hotel fleet maintenance', tag: 'Service agreement', cart: 'own', onsite: true, text: 'Scheduled maintenance for the whole fleet, under a service agreement with set response times.' },
        { name: 'Golf course fleet services and overhauls', cart: 'own', onsite: true, text: 'Seasonal checks, battery care and overhauls for course fleets, planned around play.' },
        { name: 'Coastal rust and anti-corrosion care', cart: 'own', text: 'Rust treatment and protective coating for carts kept near the sea.' },
        { name: 'Custom commercial fabrication', tag: 'Utility, cargo, ambulance', cart: 'own', text: 'Cargo beds, utility boxes and stretcher builds on your cart\'s chassis.' },
        { name: 'Tournament and event tech standby', cart: 'own', onsite: true, text: 'A technician and spare parts on site through your tournament or event.' }
    ] }
    // (Buy, sell or rent: its inspection, trade-in, rental and leasing services were taken off, 2026-12-04, the user's choice)
];
const SERVICE_LIST = SERVICE_GROUPS.flatMap(g => g.items);

// The hero's white Tempo Base (Golfer 2 · Golfer build photo, with its depth map in image/depth) and the parts of it
// we service, as points on the photo (% of its width and height). Each opens the service that looks after that part
// The old Golfer photo stays here (2026-11-18): image/depth/golfer-2-golfer.jpg and the pings are drawn for it
const SERVICE_STAGE_PHOTO = 'image/Products/builds/golfer-2-golfer-service.jpg';
const SERVICE_PINGS = [
    { x: 51.3, y: 81.7, part: 'Wheels and tires', service: 'Mobile home service', photo: 'image/Service/wheel-service.jpg' },
    { x: 32.5, y: 65.6, part: 'Battery', service: 'Lithium battery conversion', photo: 'image/Service/lithium-install.jpg' },
    { x: 55.4, y: 36.7, part: 'Dash and wiring', service: 'Emergency breakdown and flatbed transport', photo: 'image/Service/dash-electrical.jpg' },
    { x: 37.5, y: 41.0, part: 'Seats', service: 'Custom upholstery, paint and accessories', photo: 'image/Options/body-panel-sangria.jpg' }, // product photo for now
    { x: 68.8, y: 61.7, part: 'Lights', service: 'Lights, signals and safety upgrades', photo: 'image/Options/light-gc-tempo.jpg' },     // product photo for now
    { x: 22.5, y: 62.0, part: 'Frame and body', service: 'Major frame-up overhauls and restorations', photo: 'image/Service/front-end-check.jpg' }
];

// A ping's label: the photo and the service, beside the cart (never on it), joined to its point by a line drawn
// when it opens. It opens on hover, keyboard focus or a tap, stays open while the pointer is on the label, and
// closes on leaving both, a tap elsewhere or Escape. Phones show it under the cart, without the line
let servicePingOpen = -1, servicePingTimer = 0;

function showServicePing(index) {
    clearTimeout(servicePingTimer);
    if (index === servicePingOpen) return;
    servicePingOpen = index;
    document.querySelectorAll('.svc-ping').forEach((el, i) => {
        el.classList.toggle('is-open', i === index);
        el.querySelector('.svc-ping-btn').setAttribute('aria-expanded', String(i === index));
    });
    document.querySelectorAll('.svc-part-card').forEach((el, i) => el.classList.toggle('is-open', i === index));
    drawServicePingLine(false);
}

function hideServicePingSoon() {
    clearTimeout(servicePingTimer);
    servicePingTimer = setTimeout(() => showServicePing(-1), 250);
}

// The line from the open point to its label's photo; still: just follow the point as the cart turns
function drawServicePingLine(still) {
    const svg = document.getElementById('svc-part-lines');
    if (!svg) return;
    const path = svg.querySelector('path'), end = svg.querySelector('circle');
    const ping = document.querySelectorAll('.svc-ping')[servicePingOpen];
    const card = document.querySelectorAll('.svc-part-card')[servicePingOpen];
    if (!ping || !card || !card.offsetWidth) { svg.classList.remove('is-on'); return; }
    const box = svg.getBoundingClientRect(), dot = ping.querySelector('.svc-ping-dot').getBoundingClientRect();
    const photo = card.querySelector('img').getBoundingClientRect();
    const left = card.classList.contains('is-left');
    const x1 = dot.left + dot.width / 2 - box.left, y1 = dot.top + dot.height / 2 - box.top;
    const x2 = (left ? photo.right + 8 : photo.left - 8) - box.left, y2 = photo.top + photo.height / 2 - box.top;
    const bend = x2 + (left ? 28 : -28); // the last stretch runs level into the photo
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    path.setAttribute('d', `M ${x1} ${y1} L ${bend} ${y2} L ${x2} ${y2}`);
    end.setAttribute('cx', x2);
    end.setAttribute('cy', y2);
    if (still) return;
    svg.classList.remove('is-on');
    void svg.getBoundingClientRect(); // restart the drawing
    svg.classList.add('is-on');
}

document.addEventListener('click', e => { if (servicePingOpen >= 0 && !e.target.closest('.svc-ping, .svc-part-card')) showServicePing(-1); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && servicePingOpen >= 0) showServicePing(-1); });
window.addEventListener('resize', () => { if (servicePingOpen >= 0) drawServicePingLine(true); });

let serviceAudience = 'owner'; // 'owner' or 'fleet': fleets see their services first
let serviceChosen = null;      // the service picked on a card or in the form (its name), marked on its card
let serviceQuery = '';         // the search over the service cards

// The cart as described in the cart step
function serviceCart() {
    const form = document.getElementById('svc-cart');
    if (!form) return {};
    const data = new FormData(form);
    const value = name => String(data.get(name) || '').trim();
    const model = value('model') === 'Other brand' ? value('other') || 'Other brand' : value('model') && 'Club Car ' + value('model');
    return { model, power: value('power'), seats: value('seats'), year: value('year'), serial: value('serial'), ours: value('ours'), count: value('count'), lifted: value('lifted') };
}

function serviceCartSummary(c) {
    const parts = [c.model, c.seats && c.seats !== 'Utility' ? c.seats + ' seats' : c.seats, c.power, c.year && (/^\d/.test(c.year) ? 'about ' + c.year : c.year), c.count && c.count + ' carts'].filter(Boolean);
    return parts.join(' · ');
}

function renderServiceCards() {
    if (servicePath === 'upgrade') return renderUpgradeCards();
    const cart = serviceCart();
    // (the Repair path: its own services; fleet care has its section further down, 2026-12-01)
    const groups = (servicePath === 'repair' ? SERVICE_GROUPS.filter(g => g.id === 'fix')
        : serviceAudience === 'fleet' ? [SERVICE_GROUPS[2], ...SERVICE_GROUPS.filter(g => g.id !== 'fleet')] : SERVICE_GROUPS)
        .map(g => ({ ...g, items: g.items.filter(i => !i.noCard) }));
    const words = serviceQuery.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = item => words.every(w => [item.name, item.tag, item.text].join(' ').toLowerCase().includes(w));
    const shown = groups.map(g => ({ ...g, items: g.items.filter(matches) })).filter(g => g.items.length);
    if (!shown.length) return `<p class="py-10 border-t border-line">No service matches "${attrText(serviceQuery)}". Call us on <a href="tel:+63277455089" class="link">(02) 7745-5089</a> and we'll tell you if we can help.</p>`;
    return shown.map(g => `
        <div class="grid lg:grid-cols-12 gap-6 py-10 border-t border-line">
            <h3 class="type-md text-ink lg:col-span-3">${g.title}</h3>
            <ul class="lg:col-span-9 grid sm:grid-cols-2 gap-4">
                ${g.items.map(item => {
                    const note = item.note ? item.note(cart) : '';
                    const chosen = item.name === serviceChosen;
                    return `
                    <li class="svc-card bg-paper border border-line p-5 flex flex-col gap-3${chosen ? ' svc-card-chosen' : ''}">
                        <div>
                            <p class="font-semibold text-ink">${item.name}</p>
                            ${item.tag ? `<p class="text-sm text-mute">${item.tag}</p>` : ''}
                        </div>
                        <p class="text-sm text-ink-2">${item.text}</p>
                        ${note ? `<p class="text-sm text-ink border-l-2 border-ink pl-3">${note}</p>` : ''}
                    </li>`;
                }).join('')}
            </ul>
        </div>`).join('');
}

// Called whenever the cart step changes: the summary, the cards' notes and the booking form follow it
function updateService() {
    const form = document.getElementById('svc-cart');
    if (!form) return;
    const model = (form.querySelector('[name="model"]') || {}).value || '';
    const other = form.querySelector('#svc-other');
    if (other) other.hidden = model !== 'Other brand';
    const seats = form.querySelector('#svc-seats');
    if (seats && model !== serviceSeatsModel) {
        serviceSeatsModel = model;
        const chosen = (form.querySelector('input[name="seats"]:checked') || {}).value;
        seats.innerHTML = renderServiceSeats(model, serviceSeatsFor(model).includes(chosen) ? chosen : '');
    }
    const count = form.querySelector('#svc-count-field');
    if (count) count.hidden = serviceAudience !== 'fleet';
    const summary = serviceCartSummary(serviceCart());
    document.querySelectorAll('[data-svc-summary]').forEach(el => { el.textContent = summary || 'Not described yet'; });
    const cards = document.getElementById('svc-cards');
    if (cards) cards.innerHTML = renderServiceCards();
    updateServiceForm();
}

// A ping or a team photo: that service's card, marked, in view (the booking form follows it)
function focusServiceCard(index) {
    const item = SERVICE_LIST[index];
    if (!item) return;
    serviceChosen = item.name;
    const select = document.getElementById('sr-type');
    if (select) { select.value = item.name; updateServiceForm(); }
    const cards = document.getElementById('svc-cards');
    if (cards) cards.innerHTML = renderServiceCards();
    const card = document.querySelector('.svc-card-chosen');
    if (card) card.scrollIntoView({ behavior: scrollBehavior(), block: 'center' });
}

// The stage: the photo redrawn by WebGL with near parts shifted one way and far parts the other (its depth map),
// turning with the scroll and, on a computer, the pointer. The pings follow the parts they sit on. Without WebGL,
// or with reduced motion, the photo and pings simply stay put
let serviceStage = null;

function initServiceStage() {
    if (serviceStage) serviceStage.stop();
    serviceStage = null;
    const stage = document.getElementById('svc-cart-stage'), img = document.getElementById('svc-cart-img');
    if (!stage || !img) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (window.IntersectionObserver) {
        const rise = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { stage.classList.add('is-in'); rise.disconnect(); } }, { threshold: 0.2 });
        rise.observe(stage);
    } else stage.classList.add('is-in');
    if (reduce || !window.WebGLRenderingContext) return;
    const frame = img.parentElement, section = stage.closest('section');
    const pings = [...frame.querySelectorAll('.svc-ping')];
    const canvas = document.createElement('canvas');
    canvas.className = 'svc-cart-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return;
    img.after(canvas);
    const compile = (type, source) => { const sh = gl.createShader(type); gl.shaderSource(sh, source); gl.compileShader(sh); return sh; };
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, 'attribute vec2 at; varying vec2 uv; void main() { uv = at * 0.5 + 0.5; gl_Position = vec4(at, 0.0, 1.0); }'));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, `
        precision mediump float;
        uniform sampler2D photo, depth;
        uniform vec2 shift;
        varying vec2 uv;
        void main() {
            vec2 q = uv + shift * (texture2D(depth, uv).r - 0.5);
            q = uv + shift * (texture2D(depth, q).r - 0.5);
            bool outside = q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0;
            // A cut-out photo's transparent backdrop is laid on white (multiplied into the page, white is the page)
            vec4 c = texture2D(photo, q);
            gl_FragColor = outside ? vec4(1.0) : vec4(mix(vec3(1.0), c.rgb, c.a), 1.0);
        }`));
    gl.bindAttribLocation(program, 0, 'at');
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { canvas.remove(); return; }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    [0, 1].forEach(unit => {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(w => gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE));
        [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(f => gl.texParameteri(gl.TEXTURE_2D, f, gl.LINEAR));
    });
    gl.uniform1i(gl.getUniformLocation(program, 'photo'), 0);
    gl.uniform1i(gl.getUniformLocation(program, 'depth'), 1);
    const uShift = gl.getUniformLocation(program, 'shift');
    // RGBA (2026-11-16): taken as RGB, a cut-out photo's transparent backdrop came out black
    const upload = (unit, source) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source); };

    let photoReady = false, depthReady = false, stopped = false, running = false, onScreen = true;
    const pingDepth = SERVICE_PINGS.map(() => 0.5);
    const whenLoaded = image => (image.complete && image.naturalWidth ? Promise.resolve() : new Promise(r => { image.onload = r; }));
    whenLoaded(img).then(() => { if (!stopped) { upload(0, img); photoReady = true; } });
    const map = new Image();
    map.onload = () => {
        if (stopped) return;
        upload(1, map);
        // Each ping's depth, so it moves with the part it marks
        const c = document.createElement('canvas');
        c.width = map.naturalWidth; c.height = map.naturalHeight;
        const ctx = c.getContext('2d');
        ctx.drawImage(map, 0, 0);
        SERVICE_PINGS.forEach((p, i) => {
            const px = ctx.getImageData(Math.round(p.x / 100 * (c.width - 1)), Math.round(p.y / 100 * (c.height - 1)), 1, 1).data;
            pingDepth[i] = px[0] / 255;
        });
        depthReady = true;
    };
    map.src = 'image/depth/golfer-2-golfer.jpg';

    const fine = window.matchMedia('(pointer: fine)').matches;
    const pointer = { x: 0, y: 0 }, eased = { x: 0, y: 0 };
    const onMove = e => {
        const r = stage.getBoundingClientRect();
        pointer.x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / r.width));
        pointer.y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / r.height));
    };
    const onLeave = () => { pointer.x = pointer.y = 0; };
    if (fine) { section.addEventListener('pointermove', onMove); section.addEventListener('pointerleave', onLeave); }

    const loop = () => {
        if (!running || stopped || !canvas.isConnected) { running = false; return; }
        if (photoReady && depthReady) {
            // The scroll turns the cart from its left side towards its right as the section passes through the screen
            const r = section.getBoundingClientRect();
            const p = Math.max(0, Math.min(1, (window.innerHeight - r.top) / Math.max(1, window.innerHeight + r.height)));
            const tx = -0.6 + 1.2 * p + pointer.x * 0.55, ty = pointer.y * 0.5;
            eased.x += (tx - eased.x) * 0.08;
            eased.y += (ty - eased.y) * 0.08;
            const w = frame.clientWidth, h = frame.clientHeight, ratio = Math.min(window.devicePixelRatio || 1, 2);
            if (w && h) {
                if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
                    canvas.width = Math.round(w * ratio);
                    canvas.height = Math.round(h * ratio);
                    gl.viewport(0, 0, canvas.width, canvas.height);
                }
                const sx = eased.x * 0.05, sy = eased.y * -0.03;
                gl.uniform2f(uShift, sx, sy);
                gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
                // A point shows where the photo's pixel moved: back by the shift, scaled by its depth
                pings.forEach((el, i) => {
                    const d = pingDepth[i] - 0.5;
                    el.style.transform = `translate(${-sx * d * w}px, ${sy * d * h}px)`;
                });
                if (servicePingOpen >= 0) drawServicePingLine(true);
                if (!frame.classList.contains('is-live')) frame.classList.add('is-live');
            }
        }
        requestAnimationFrame(loop);
    };
    const update = () => {
        const should = onScreen && !document.hidden && !stopped;
        if (should && !running) { running = true; requestAnimationFrame(loop); }
        if (!should) running = false;
    };
    const observer = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); });
    observer.observe(stage);
    document.addEventListener('visibilitychange', update);
    canvas.addEventListener('webglcontextlost', () => { frame.classList.remove('is-live'); stopped = true; });
    serviceStage = {
        stop() {
            stopped = true;
            running = false;
            observer.disconnect();
            document.removeEventListener('visibilitychange', update);
            section.removeEventListener('pointermove', onMove);
            section.removeEventListener('pointerleave', onLeave);
            frame.classList.remove('is-live');
            canvas.remove();
        }
    };
}

// After the page renders: the cards, summary and form match the (empty) cart step
function initServicePage() {
    loadQuoteLocations('sr');
    serviceAudience = 'owner';
    serviceChosen = null;
    serviceQuery = '';
    updateService();
    initServiceStage();
}

function setServiceAudience(audience) {
    serviceAudience = audience;
    document.querySelectorAll('[data-svc-audience]').forEach(b => {
        const on = b.dataset.svcAudience === audience;
        b.classList.toggle('detail-trim-active', on);
        b.setAttribute('aria-pressed', String(on));
    });
    updateService();
}

// The booking form shows what the chosen service needs: where it's done, and the cart's running state
function updateServiceForm() {
    const form = document.getElementById('svc-book');
    if (!form) return;
    const item = SERVICE_LIST.find(i => i.name === form.querySelector('#sr-type').value) || SERVICE_LIST[0];
    const cartBox = form.querySelector('#sr-cart');
    cartBox.hidden = !item.cart;
    const where = form.querySelector('#sr-where');
    where.hidden = !!item.onsite;
    const atSite = item.onsite || form.querySelector('input[name="where"]:checked')?.value === 'site';
    const address = form.querySelector('#sr-address-field');
    address.hidden = !atSite;
    address.querySelector('textarea').required = atSite;
    form.querySelector('#sr-date-field').hidden = !item.cart;
    const date = form.querySelector('#sr-date');
    const today = new Date();
    date.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    const running = form.querySelector('#sr-running');
    running.hidden = item.cart !== 'own';
    form.querySelector('#sr-running-note').hidden = running.hidden || form.querySelector('input[name="running"]:checked')?.value !== 'No';
    updateServiceSummary();
    if (!form.querySelector('#sr-review').hidden) renderServiceReview();
}

function chooseServiceInForm(select) {
    serviceChosen = select.value;
    const cards = document.getElementById('svc-cards');
    if (cards) cards.innerHTML = renderServiceCards();
}

function searchServices(input) {
    serviceQuery = input.value;
    const cards = document.getElementById('svc-cards');
    if (cards) cards.innerHTML = renderServiceCards();
}

// Everything the request says, as rows: shown in the review, then saved with the request
function serviceRequestRows(form) {
    const data = new FormData(form);
    const value = name => String(data.get(name) || '').trim();
    const item = SERVICE_LIST.find(i => i.name === value('service')) || SERVICE_LIST[0];
    const cart = serviceCart();
    const rows = [['Service', item.name], ['Customer', serviceAudience === 'fleet' ? 'Fleet' : 'Private owner']];
    if (item.name === 'Upgrades for my cart') rows.push(['Upgrades', SERVICE_UPGRADES.filter(u => serviceUpgradesChosen.has(u.id)).map(u => u.name).join(', ') || 'Not chosen yet'], ...serviceLiftRows());
    if (cart.lifted) rows.push(['Lifted', cart.lifted]);
    if (value('org')) rows.push(['Company', value('org')]);
    if (item.cart) {
        rows.push(['Cart', cart.model || 'Not given'], ['Power', cart.power || 'Not given'], ['Seats', cart.seats || 'Not given'],
            ['Year', cart.year || 'Not given'], ['Serial number', cart.serial || 'Not given']);
        if (item.cart === 'own') rows.push(['Bought from us', cart.ours || 'Not given'], ['Running', value('running') || 'Not given']);
        if (cart.count) rows.push(['Carts in the fleet', cart.count]);
        rows.push(['Preferred date', value('date') ? formatServiceDate(value('date')) : 'Any day']);
    }
    const atSite = item.onsite || value('where') === 'site';
    // The location, as the quote pop-up sends it: "barangay, city, region" (2026-12-29)
    const location = [value('barangay'), value('city'), value('region')].filter(Boolean).join(', ');
    if (location) rows.push(['Location', location]);
    rows.push(['Where', atSite ? 'At the customer\'s home or site' : 'Customer brings it to the branch']);
    if (atSite) rows.push(['Address', value('address')]);
    return { item, cart, rows, value };
}

function formatServiceDate(iso) {
    const d = new Date(iso + 'T00:00:00');
    return isNaN(d) ? iso : d.toLocaleDateString('en-PH', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

// The summary beside the form: each step, ticked once it's done, with a way back to it
function updateServiceSummary() {
    const box = document.getElementById('sr-summary'), form = document.getElementById('svc-book');
    if (!box || !form) return;
    const { item, cart, value } = serviceRequestRows(form);
    const cartText = serviceCartSummary(cart);
    const atSite = item.onsite || value('where') === 'site';
    const details = [value('name'), value('branch'), atSite ? 'At your home or site' : 'At the branch', item.cart && value('date') && formatServiceDate(value('date'))].filter(Boolean).join(' · ');
    const set = (step, text, done) => {
        const li = box.querySelector(`[data-step="${step}"]`);
        li.classList.toggle('is-done', done);
        li.querySelector('[data-sum]').textContent = text;
    };
    set('cart', cartText || 'Not described yet', !item.cart || !!cartText);
    set('service', item.name, !!serviceChosen);
    set('details', details, !!(value('name') && value('phone') && value('email')));
}

function renderServiceReview() {
    const form = document.getElementById('svc-book');
    const { rows, value } = serviceRequestRows(form);
    const all = [...rows, ['Name', value('name')], ['Mobile', value('phone')], ['Email', value('email')], ['Nearest branch', value('branch')]];
    if (value('notes')) all.push(['Notes', value('notes')]);
    form.querySelector('#sr-review-list').innerHTML = all.map(([k, v]) => `<dt>${attrText(k)}</dt><dd>${attrText(v || 'Not given')}</dd>`).join('');
}

// Review first, send second: the form's fields give way to the review, and back again
function showServiceReview(on) {
    const form = document.getElementById('svc-book');
    if (on) renderServiceReview();
    form.querySelector('#sr-fields').hidden = on;
    form.querySelector('#sr-review').hidden = !on;
    form.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    if (on) form.querySelector('#sr-review-title').focus({ preventScroll: true });
}

function pickService(index) {
    const select = document.getElementById('sr-type');
    if (!select) return;
    const group = SERVICE_GROUPS.find(g => g.items.includes(SERVICE_LIST[index]));
    if (group && (group.id === 'fleet' || group.id === 'trade') && servicePath !== 'more') { servicePath = 'more'; applyServicePath(); }
    select.value = SERVICE_LIST[index].name;
    serviceChosen = SERVICE_LIST[index].name;
    const cards = document.getElementById('svc-cards');
    if (cards) cards.innerHTML = renderServiceCards();
    updateServiceForm();
    scrollToDetailSection('service-request');
}

async function handleServiceRequestSubmit(e) {
    e.preventDefault();
    const form = e.target;
    if (form.querySelector('#sr-review').hidden) { showServiceReview(true); return; }
    const { item, cart, rows, value } = serviceRequestRows(form);
    const send = form.querySelector('#sr-review button[type="submit"]');
    send.disabled = true;
    const reference = await quoteReference('SRV');
    const sent = await sendQuoteRequest(form, {
        reference, source: 'Service and support', name: value('name'), email: value('email'), phone: value('phone'),
        model: item.cart ? cart.model : '', quantity: item.cart ? cart.count : value('carts'), branch: value('branch'),
        notes: value('notes'), rows: JSON.stringify(rows)
    }, null);
    send.disabled = false;
    if (!sent) return;
    form.reset();
    onQuoteRegionChange('sr'); // the city and barangay wait for a region again
    serviceChosen = null;
    const cards = document.getElementById('svc-cards');
    if (cards) cards.innerHTML = renderServiceCards();
    form.querySelector('#sr-fields').hidden = false;
    form.querySelector('#sr-review').hidden = true;
    updateServiceForm();
    showRequestSent(reference, 'Our service team will call you to set a schedule.');
}

// ==========================================
// SERVICE AND SUPPORT PATHS (2026-12-01, the user's design): first a choice of Upgrades, Repair and maintenance, or
// Parts and accessories; once confirmed, the page shows that path: the cart questions that apply to it, then its
// upgrades (to tick, then book), its repair services (then book), or its parts (each with Add to order). Fleets,
// fleet care has its own section further down. The parts cart has no prices yet (payment comes later):
// it's sent to sales as a request, and kept in this browser until then
// ==========================================
let servicePath = null;               // 'upgrade' | 'repair' | 'more' (a fleet or trade service picked)
let servicePickPending = null;
const serviceUpgradesChosen = new Set();

const SERVICE_PATHS = [
    { id: 'upgrade', title: 'Upgrades', text: 'Lift kits, 14" wheels, lithium batteries, lights, audio, seats and more, fitted to your cart.', image: 'image/Options/lift-gc-35.jpg' },
    { id: 'repair', title: 'Repair and maintenance', text: 'Home service, breakdowns, preventive maintenance and full restorations.', image: 'image/Service/battery-test.jpg' }
];

// From the header's Service & Support menu: the Service page, with that path chosen (2026-12-02)
function openServicePath(id) {
    const go = () => { pickServicePath(id); confirmServicePath(); };
    if (currentPage === 'service') { go(); return; }
    navigateTo('service');
    setTimeout(go, 400);
}

function pickServicePath(id) {
    servicePickPending = id;
    document.querySelectorAll('[data-svc-path]').forEach(b => {
        const on = b.dataset.svcPath === id;
        b.classList.toggle('is-picked', on);
        b.setAttribute('aria-checked', String(on));
    });
    const confirm = document.getElementById('svc-path-confirm');
    if (confirm) confirm.disabled = false;
}

function confirmServicePath() {
    if (!servicePickPending) return;
    servicePath = servicePickPending;
    if (servicePath === 'upgrade') {
        const select = document.getElementById('sr-type');
        if (select) { select.value = 'Upgrades for my cart'; serviceChosen = 'Upgrades for my cart'; }
    }
    applyServicePath();
    scrollToDetailSection('service-cart');
}

// Shows the sections and questions of the path, and redraws its list
function applyServicePath() {
    // The hero is the homepage's: hidden once a path is chosen (2026-12-02, the user's choice)
    document.querySelectorAll('[data-svc-home]').forEach(el => { el.hidden = !!servicePath; });
    document.querySelectorAll('[data-svc-paths]').forEach(el => { el.hidden = !String(el.dataset.svcPaths).split(' ').includes(servicePath); });
    const title = document.getElementById('service-list-title');
    if (title) title.textContent = servicePath === 'upgrade' ? 'Which upgrades?' : 'What does it need?';
    const search = document.getElementById('svc-search-field');
    if (search) search.hidden = servicePath !== 'repair';
    const current = SERVICE_PATHS.find(p => p.id === servicePath);
    const note = document.getElementById('svc-path-note');
    if (note && current) note.textContent = `Showing: ${current.title}. Pick another to change.`;
    const cards = document.getElementById('svc-cards');
    if (cards) cards.innerHTML = renderServiceCards();
    if (typeof updateServiceForm === 'function') updateServiceForm();
}

// --- Upgrades: everything we fit, as cards to tick; each shows when it applies to the cart described ---
const svcAccessoryGroup = name => (ACCESSORY_CATALOG.find(g => g.group === name) || { items: [] }).items;
const svcFirstPhoto = name => (svcAccessoryGroup(name).find(i => i.image) || {}).image || '';
const svcNames = name => svcAccessoryGroup(name).map(i => (typeof shownName === 'function' ? shownName(i.name) : i.name)).slice(0, 4).join(', ');
const SERVICE_UPGRADES = [
    { id: 'lift', name: 'Upgrade to lift', text: '3.5" GC lift kit with fenders; add a brush guard and side step, and 14" wheels on Kraken tires.', image: 'image/Options/lift-gc-35.jpg',
        show: c => c.lifted !== 'Yes' && !/carryall|transporter|minibus|villager/i.test(c.model || '') },
    { id: 'wheels14', name: '14" wheels and Kraken tires', text: 'Nokken, Aerion, Zeus and Athena rims on 23x10-14 Kraken tires. For a lifted cart.', image: 'image/Options/wheel-14-aerion-gloss-kraken.jpg',
        show: c => c.lifted === 'Yes' },
    { id: 'lifted-acc', name: 'Lift add-ons', text: 'Brush guard, fender and side step for a lifted cart.', image: 'image/Options/brush-guard.jpg',
        show: c => c.lifted === 'Yes' },
    { id: 'lithium', name: 'Lithium battery conversion', text: 'Lead-acid swapped for a lithium pack and matched charger: lighter, no watering, longer range.', image: 'image/Options/battery-battlite.jpg',
        show: c => !/lithium|gas/i.test(c.power || '') },
    { id: 'wheels12', name: '12" street wheels', text: '12" Triton or Hela rims on street tires.', image: 'image/Options/wheel-12-triton-215.jpg', show: c => c.lifted !== 'Yes' },
    { id: 'lights', name: 'Lights and signals', text: () => svcNames('Lighting') || 'LED headlights, taillights and turn signals.', image: () => svcFirstPhoto('Lighting') },
    { id: 'mirrors', name: 'Mirrors', text: () => svcNames('Mirrors'), image: () => svcFirstPhoto('Mirrors') },
    { id: 'windshield', name: 'Windshields', text: () => svcNames('Windshield'), image: () => svcFirstPhoto('Windshield') },
    { id: 'audio', name: 'Audio and electronics', text: () => svcNames('Electronics'), image: () => svcFirstPhoto('Electronics') },
    { id: 'storage', name: 'Storage', text: () => svcNames('Storage'), image: () => svcFirstPhoto('Storage') },
    { id: 'enclosure', name: 'Rain enclosures', text: () => svcNames('Rain Enclosures'), image: () => svcFirstPhoto('Rain Enclosures') },
    { id: 'golf', name: 'Golf accessories', text: () => svcNames('Golf Accessories'), image: () => svcFirstPhoto('Golf Accessories'), show: c => !/utility|transporter|minibus/i.test(`${c.model} ${c.seats}`) },
    { id: 'seats', name: 'Seats and upholstery', text: 'New seats or custom upholstery, made for your layout.', image: 'image/Seats/classic-camello.jpg' },
    { id: 'paint', name: 'Paint and body color', text: 'Repaint in a Club Car color, or a premium GC custom paint.', image: 'image/Paints/chameleon-7-violet-blue.jpg' }
];
const svcVal = v => (typeof v === 'function' ? v() : v) || '';

function renderUpgradeCards() {
    const cart = serviceCart();
    const shown = SERVICE_UPGRADES.filter(u => !u.show || u.show(cart));
    const n = serviceUpgradesChosen.size;
    return `
        <p class="text-sm text-ink-2 mb-5">Tick every upgrade you'd like. Some show only when they fit the cart you described (the 14" wheels with a lift, for one).</p>
        <ul class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">${shown.map(u => {
            const on = serviceUpgradesChosen.has(u.id);
            return `<li><button type="button" onclick="toggleServiceUpgrade('${u.id}')" aria-pressed="${on}" class="svc-card bg-paper border border-line p-4 flex gap-4 text-left w-full h-full${on ? ' svc-card-chosen' : ''}">
                ${svcVal(u.image) ? `<img src="${svcVal(u.image)}" alt="" loading="lazy" class="w-20 h-16 object-contain shrink-0">` : ''}
                <span><span class="block font-semibold text-ink">${on ? '✓ ' : ''}${u.name}</span><span class="block text-sm text-ink-2 mt-1">${attrText(svcVal(u.text))}</span></span>
            </button></li>`;
        }).join('')}</ul>
        ${serviceUpgradesChosen.has('lift') ? renderServiceLiftPanel() : ''}
        <div class="mt-6 flex flex-wrap items-center gap-4">
            <button type="button" onclick="bookServiceUpgrades()" class="btn btn-primary"${n ? '' : ' disabled'}>${n ? `Book ${n} upgrade${n === 1 ? '' : 's'}` : 'Pick an upgrade to book'}</button>
            <span class="text-sm text-mute">Our service team confirms the parts and price with you.</span>
        </div>`;
}

// Upgrade to lift, as the builder does it (2026-12-01, the user's choice): the 3.5" lift kit and fender come with it; then
// the add-ons; then the lifted wheels: size, then tire, then rim, from the Bundles sheet's lifted wheels
const serviceLift = { addOns: new Set(), size: null, tire: null, wheel: null };
const SERVICE_LIFT_ADDONS = [
    { id: 'brush', name: 'Brush Guard', image: 'image/Options/brush-guard.jpg' },
    { id: 'step', name: 'Side Step', image: 'image/Options/nerf-bar.jpg' },
    { id: 'fender', name: 'Fender', image: 'image/Options/fender-tempo-3.jpg' } // an add-on, no longer in the kit (2026-12-04)
];

function serviceLiftWheels() {
    const p = PRODUCTS_DATA.find(x => x.slug === 'golfer-tempo-2');
    const names = new Set();
    if (p && typeof sheetWheels === 'function') [1, 2].forEach(i => { const s = sheetWheels(p, i); if (s) s.up.forEach(n => names.add(n)); });
    return [...names].map(n => ({ n, w: parseWheel(n) })).filter(x => x.w && (x.w.size === 14 || /kraken/i.test(x.w.tire)));
}

function renderServiceLiftPanel() {
    const wheels = serviceLiftWheels();
    const sizes = [...new Set(wheels.map(x => x.w.size))].sort((a, b) => b - a);
    const size = serviceLift.size || sizes[0];
    const tires = [...new Set(wheels.filter(x => x.w.size === size).map(x => x.w.tire))];
    const tire = tires.includes(serviceLift.tire) ? serviceLift.tire : tires[0];
    const rims = wheels.filter(x => x.w.size === size && x.w.tire === tire);
    const seg = (items, active, fn) => `<div class="flex flex-wrap gap-2">${items.map(v => `<button type="button" onclick="${fn}(this.dataset.v)" data-v="${attrText(String(v))}" aria-pressed="${v === active}" class="detail-trim${v === active ? ' detail-trim-active' : ''}">${attrText(typeof v === 'number' ? v + '"' : shownName(v))}</button>`).join('')}</div>`;
    return `
        <div class="bg-paper border border-line p-5 mt-6 space-y-5" aria-label="Upgrade to lift">
            <div class="flex gap-4 items-center">
                <img src="image/Options/lift-gc-35.jpg" alt="" class="w-24 h-20 object-contain">
                <div><p class="font-semibold text-ink">3.5" Lift Kit</p></div>
            </div>
            <div>
                <p class="font-semibold text-ink mb-2">Lift add-ons <span class="text-sm text-mute font-normal">(optional)</span></p>
                <div class="flex flex-wrap gap-3">${SERVICE_LIFT_ADDONS.map(a => {
                    const on = serviceLift.addOns.has(a.id);
                    return `<button type="button" onclick="toggleServiceLiftAddOn('${a.id}')" aria-pressed="${on}" class="svc-card border border-line p-3 flex items-center gap-3 bg-paper${on ? ' svc-card-chosen' : ''}"><img src="${a.image}" alt="" class="w-14 h-11 object-contain"><span class="text-sm text-ink">${on ? '✓ ' : ''}${a.name}</span></button>`;
                }).join('')}</div>
            </div>
            <div class="space-y-3">
                <p class="font-semibold text-ink">Lifted wheels <span class="text-sm text-mute font-normal">(optional)</span></p>
                <p class="text-sm text-mute">Rim size</p>${seg(sizes, size, 'setServiceLiftSize')}
                <p class="text-sm text-mute">Tire</p>${seg(tires, tire, 'setServiceLiftTire')}
                <p class="text-sm text-mute">Rims</p>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-3">${rims.map(x => {
                    const on = serviceLift.wheel === x.n;
                    return `<button type="button" onclick="setServiceLiftWheel(this.dataset.v)" data-v="${attrText(x.n)}" aria-pressed="${on}" class="svc-card border border-line p-2 bg-paper text-left${on ? ' svc-card-chosen' : ''}">
                        <span class="block h-20 bg-stone flex items-center justify-center">${wheelPhoto(x.n) ? `<img src="${wheelPhoto(x.n)}" alt="" class="max-h-full max-w-full object-contain">` : ''}</span>
                        <span class="block text-sm text-ink mt-2">${on ? '✓ ' : ''}${attrText(x.w.rim)}</span></button>`;
                }).join('')}</div>
            </div>
        </div>`;
}

function redrawServiceUpgrades() {
    const cards = document.getElementById('svc-cards');
    if (cards) cards.innerHTML = renderServiceCards();
    if (typeof updateServiceSummary === 'function') updateServiceSummary();
}
function toggleServiceLiftAddOn(id) { if (serviceLift.addOns.has(id)) serviceLift.addOns.delete(id); else serviceLift.addOns.add(id); redrawServiceUpgrades(); }
function setServiceLiftSize(v) { serviceLift.size = Number(v); serviceLift.tire = null; serviceLift.wheel = null; redrawServiceUpgrades(); }
function setServiceLiftTire(v) { serviceLift.tire = v; serviceLift.wheel = null; redrawServiceUpgrades(); }
function setServiceLiftWheel(v) { serviceLift.wheel = serviceLift.wheel === v ? null : v; redrawServiceUpgrades(); }

// The lift's choices as booking rows
function serviceLiftRows() {
    if (!serviceUpgradesChosen.has('lift')) return [];
    const rows = [['Lift kit', '3.5" Lift Kit']];
    const addOns = SERVICE_LIFT_ADDONS.filter(a => serviceLift.addOns.has(a.id)).map(a => a.name);
    if (addOns.length) rows.push(['Lift add-ons', addOns.join(', ')]);
    const w = serviceLift.wheel && parseWheel(serviceLift.wheel);
    if (w) rows.push(['Lifted wheels', `${w.size}" ${w.rim} rims, ${w.tire} tires`]);
    return rows;
}

function toggleServiceUpgrade(id) {
    if (serviceUpgradesChosen.has(id)) serviceUpgradesChosen.delete(id); else serviceUpgradesChosen.add(id);
    const cards = document.getElementById('svc-cards');
    if (cards) cards.innerHTML = renderServiceCards();
    if (typeof updateServiceSummary === 'function') updateServiceSummary();
}

function bookServiceUpgrades() {
    const select = document.getElementById('sr-type');
    if (select) select.value = 'Upgrades for my cart';
    serviceChosen = 'Upgrades for my cart';
    updateServiceForm();
    scrollToDetailSection('service-request');
}

// --- Parts and accessories: the site's catalog, and the Bundles sheet's tires and rims ---
function partsTireGroup() {
    const p = PRODUCTS_DATA.find(x => x.slug === 'golfer-tempo-2');
    const names = new Set();
    if (p && typeof sheetWheels === 'function') [0, 1, 2].forEach(i => { const s = sheetWheels(p, i); if (s) [...s.std, ...s.up].forEach(n => names.add(n)); });
    return { group: 'Tires and rims', items: [...names].map(n => {
        const w = parseWheel(n);
        const name = w ? `${w.size}" ${w.rim} rims, ${w.tire} tires` : n === WHEEL_STEEL_8 ? '8" steel rims with cover, standard tires' : n === WHEEL_ALLOY_10 ? '10" 5-spoke gunmetal alloy rims, standard tires' : n;
        return { id: 'wheel:' + n, name, image: wheelPhoto(n) || (n === WHEEL_STEEL_8 ? 'image/Options/wheel-8-steel-swatch.jpg' : n === WHEEL_ALLOY_10 ? 'image/Options/wheel-10-5spoke-gunmetal.jpg' : ''),
            fits: ['tempo', 'onward'], note: w && (w.size === 14 || /kraken 23x10-12/i.test(w.tire)) ? 'Needs a lift kit' : 'Set of 4' };
    }) };
}

function partsCatalog() {
    return [partsTireGroup(), ...ACCESSORY_CATALOG];
}

function partsFind(id) {
    for (const g of partsCatalog()) { const it = g.items.find(i => i.id === id); if (it) return it; }
    if (String(id).startsWith('zoho:') && partsZoho) { const p = partsZoho.find(x => 'zoho:' + x.sku === id); if (p) return { ...p, id }; }
    return null;
}

// The shop (2026-12-02, the user's choice): every part in one list, a search and a category filter
let partsShopQuery = '', partsShopCategory = '', partsShopSub = '';
// Subcategories (2026-12-09): Zoho's own is kept, under one shared name; an item without one is placed
// by its name, the first match in its category winning. What matches nothing is "Other".
const PARTS_SUB_RULES = {
    'Accelerator & Brake': [['Cables', /\bcable\b/i], ['Switches & wiring', /harness|controller|switch/i], ['Pins & seals', /\bpin\b|\bseal/i], ['Pedals & sensors', /pedal|mcor|sensor/i], ['Brake parts', /brake|\bbrk\b|\bshoe\b|equalizer/i]],
    'Electric Power Parts': [['Solenoids & relays', /solenoid|relay|contractor/i], ['Charging', /charg|cord reel/i], ['Wiring & harnesses', /\bharn|\bwire\b|cable|mounting clip/i], ['Controllers & voltage', /controller|convert|voltage|resistor/i], ['Switches, horns & fuses', /switch|keysw|f&r|horn|buzzer|fuse/i], ['Battery parts', /batt|hydrolink|spws|hold down/i], ['Motor parts', /motor|brush/i]],
    'Exterior': [['Bag holders', /\bbag\b|buckle/i], ['Bumpers & fenders', /bumper|fender|fascia/i], ['Floor', /floormat|footdeck/i], ['Tailgate & hitch', /tailgate|hitch/i], ['Frame & panels', /structur|strut|sprt|\bsam\b|frame|panel/i]],
    'Gas Power Parts': [['Filters', /filter/i], ['Fuel system', /fuel/i], ['Ignition', /ignit|limiter/i]],
    'Hardware/Maintenance': [['Nuts', /\bnut\b|locknut/i], ['Bolts', /\bbolt\b/i], ['Screws', /screw|taptite|\bsems\b/i], ['Washers', /washer/i], ['Tools & battery care', /tool|diag|\bcdt\b|hydrometer|thermometer|deionizer|protect spray/i], ['Rivets, plugs & clips', /rivet|fastener|barrel|\bplug\b|retainer/i], ['Bushings, sleeves & spacers', /bushing|bearing|sleeve|spacer|shim/i]],
    'Interior Parts': [['Dashboard & keys', /dash|\bkeys?\b|switch|instrument|indicator|usb|display/i], ['Frame & underbody', /frame|under ?body|cross member|xmbr|body spacer/i]],
    'Lighting Parts': [['Switches', /switch/i], ['Bulbs', /bulb/i], ['Headlights', /head ?light/i], ['Tail & signal lights', /tail|turn/i]],
    'Other parts': [['Brakes', /brake|equalizer/i], ['Suspension', /shock|kingpin|delta/i], ['Electrical', /circuit|motor|brush|switch/i]],
    'Seating Parts': [['Hip restraints', /restraint/i], ['Canopy supports', /canopy/i]],
    'Steering Parts': [['Steering wheels', /steering wheel/i], ['Columns & shafts', /column|clmn|shaft|yoke/i], ['Rack & joints', /rack|joint|boot/i]],
    'Suspension Parts': [['Bushings & sleeves', /bushing|sleeve/i], ['Brakes', /brake/i], ['Shocks & bumpers', /shock|\bshk\b|jounce/i], ['Leaf springs', /spring|shackle|u ?- ?bolt|clamshell/i], ['Spindles, king pins & hubs', /spindle|king ?pin|\bhub\b|delta|clevis|socket/i], ['Tie rods & steering', /\btie\b|\brack\b|ball joint|bellows/i]],
    'Tires & Wheels': [['Tires with wheels', /^twa\b/i], ['Wheels', /\brim\b/i], ['Tires', /tires?\b/i]],
    'Transmission & Drive train': [['Speed control & pedals', /[mg]cor|pedal|speed/i], ['Belts & clutch', /belt|clutch/i], ['Bearings & axle', /bearing|axle/i], ['Motor parts', /motor|brush|armature|starter/i]],
    'Windshields & Tops': [['Windshields', /windshield/i], ['Strut covers', /\bcover\b/i], ['Canopy supports', /strut/i], ['Baskets', /basket/i]]
};
// Zoho's subcategory -> the name shown; '' places the item by its name instead
const PARTS_SUB_NAMES = {
    'Accelerator & Brake|Brake Cables': 'Cables', 'Electric Power Parts|Coils & Solenoid': 'Solenoids & relays', 'Electric Power Parts|Relays': 'Solenoids & relays',
    'Electric Power Parts|Belts': 'Motor parts', 'Electric Power Parts|Bolts': '', 'Electric Power Parts|Dashboard': '',
    'Exterior|Body': '', 'Exterior|Canopy Support': '', 'Exterior|Villager 6': '',
    'Hardware/Maintenance|Canopy Support': '', 'Hardware/Maintenance|Bracket': '', 'Hardware/Maintenance|Seat Bottom': '', 'Hardware/Maintenance|Diagnostic tools': 'Tools & battery care',
    'Interior Parts|Bolts': '', 'Interior Parts|Dashboard': 'Dashboard & keys', 'Seating Parts|Armrets': 'Hip restraints', 'Seating Parts|Hinge': '', 'Seating Parts|Rear Seat': 'Rear seat',
    'Suspension Parts|Rear Suspension': '', 'Tires & Wheels|Tire': 'Tires', 'Tires & Wheels|Wheel': 'Wheels', 'Tires & Wheels|Tire & Wheel': 'Tires with wheels', 'Tires & Wheels|Wheel Cover': 'Wheel covers',
    'Transmission & Drive train|Belts': 'Belts & clutch', 'Transmission & Drive train|Bearings': 'Bearings & axle', 'Transmission & Drive train|Diagnostic tools': '',
    'Windshields & Tops|Canopy': 'Canopies', 'Windshields & Tops|Canopy Support': 'Canopy supports', 'Windshields & Tops|Windshield': 'Windshields'
};
function partsSub(p) {
    const rules = PARTS_SUB_RULES[p.category || 'Other parts'];
    if (rules && /minibus/i.test(p.name)) return 'Minibus';
    const named = PARTS_SUB_NAMES[p.category + '|' + p.sub] ?? p.sub;
    if (named || !rules) return named || '';
    return (rules.find(([, words]) => words.test(p.name)) || ['Other'])[0];
}
// The shop's detail view (2026-12-02, the user's choice): the part shown in full, '' for the list
let partsShopOpen = '';
let partsZoho = null; // data/parts.json, loaded once: [{ id, name, sku, part, category, sub, image, other (1: not made by Club Car) }]
let partsPhotos = null; // SKU -> photo in image/Parts (data/parts-photos.json, written by the build)
function loadPartsZoho() {
    if (partsZoho !== null || typeof fetch !== 'function') return; // (no fetch: the build's pre-render)
    partsZoho = [];
    partsPhotos = new Map();
    fetch('data/parts-photos.json').then(r => (r.ok ? r.json() : {})).then(map => {
        partsPhotos = new Map(Object.entries(map || {}));
        if (!cartForm && !cartCheckout) drawCart(); // a part saved without its photo
        const list = document.getElementById('parts-shop-list');
        if (partsPhotos.size && list && currentPage === 'parts') list.innerHTML = renderPartsShopCards();
    }).catch(() => {});
    fetch('data/parts.json').then(r => (r.ok ? r.json() : [])).then(list => {
        partsZoho = Array.isArray(list) ? list : [];
        const shop = document.getElementById('parts-page-shop');
        if (partsZoho.length && shop && currentPage === 'parts') shop.innerHTML = renderPartsGrid();
    }).catch(() => {});
}
function partsShopItems() {
    if (partsZoho && partsZoho.length) {
        // a Zoho item the site has a photo of (same SKU) shows that photo
        const photos = new Map(partsCatalog().flatMap(g => g.items).filter(i => i.sku && i.image).map(i => [i.sku, i.image]));
        return partsZoho.map(p => ({ ...p, id: 'zoho:' + p.sku, group: p.category || 'Other parts', sub: partsSub(p), image: photos.get(p.sku) || (partsPhotos && partsPhotos.get(p.sku)) || '' }));
    }
    return partsCatalog().flatMap(g => g.items.map(i => ({ ...i, group: g.group })));
}
function setPartsShop(key, value) {
    if (key === 'q') partsShopQuery = value;
    else if (key === 'sub') partsShopSub = value;
    else { partsShopCategory = value; partsShopSub = ''; }
    partsShopOpen = '';
    document.querySelectorAll('[data-parts-cat]').forEach(b => b.setAttribute('aria-current', String(b.dataset.partsCat === partsShopCategory)));
    const list = document.getElementById('parts-shop-list');
    if (list) list.innerHTML = renderPartsShopCards();
    // the buttons were redrawn: keep the keyboard on the one chosen
    if (key === 'sub' && list) list.querySelector('.parts-subs [aria-pressed="true"]')?.focus({ preventScroll: true });
}
// The chosen category's subcategories, over its parts; found: what the search matches in the category
function renderPartsSubs(found) {
    if (!partsShopCategory) return '';
    const subs = [...new Set(partsShopItems().filter(i => i.group === partsShopCategory && i.sub).map(i => i.sub))]
        .sort((a, b) => (a === 'Other') - (b === 'Other') || a.localeCompare(b));
    if (subs.length < 2) return '';
    return `<div class="parts-subs" role="group" aria-label="${attrText(partsShopCategory)}: subcategories">${['', ...subs].map(sub => `<button type="button" data-sub="${attrText(sub)}" aria-pressed="${sub === partsShopSub}" onclick="setPartsShop('sub', this.dataset.sub)">${sub ? attrText(sub) : 'All'} <span>${sub ? found.filter(i => i.sub === sub).length : found.length}</span></button>`).join('')}</div>`;
}
// − quantity + and Add to order, on a card and in the detail view
function partsBuyRow(i) {
    const inCart = (cartItems('part').find(x => x.id === i.id) || {}).qty || 0;
    const id = attrText(i.id);
    // one bar: − | Add to order (number in the cart) | + (2026-12-02, the user's choice); − and + change the cart itself
    return `<div class="parts-qty parts-buy mt-auto" role="group" aria-label="Quantity in your cart"><button type="button" onclick="changePartsQty(this.dataset.id, -1)" data-id="${id}" aria-label="One fewer"${inCart ? '' : ' disabled'}>−</button><button type="button" onclick="addToPartsCart(this.dataset.id)" data-id="${id}" class="parts-buy-add">Add to order (<span aria-live="polite">${inCart}</span>)</button><button type="button" onclick="addToPartsCart(this.dataset.id)" data-id="${id}" aria-label="One more">+</button></div>`;
}
function openPartsDetail(id) {
    partsShopOpen = id;
    const list = document.getElementById('parts-shop-list');
    if (!list) return;
    list.innerHTML = renderPartsShopCards();
    list.closest('.parts-shop').scrollIntoView({ behavior: 'instant', block: 'start' });
}
function renderPartsDetail(i) {
    const part = i.part && !/^n\/?a$/i.test(i.part) ? i.part : '';
    return `<article class="parts-detail">
            <button type="button" onclick="openPartsDetail('')" class="link text-sm mb-6">← Back to parts</button>
            <div class="grid md:grid-cols-2 gap-8 lg:gap-12">
                <div class="aspect-square flex items-center justify-center border border-line p-6 ${i.image ? 'bg-white' : 'bg-stone'}">${i.image ? `<img src="${attrText(i.image)}" alt="" loading="lazy" referrerpolicy="no-referrer" class="max-h-full max-w-full object-contain" onerror="this.replaceWith(Object.assign(document.createElement('span'), { className: 'text-xs text-mute text-center px-2', textContent: ${attrText(JSON.stringify(i.group))} }))">` : `<span class="text-xs text-mute text-center px-2">${attrText(i.group)}</span>`}</div>
                <div class="flex flex-col gap-4">
                    <p class="text-sm text-mute">${attrText(i.group)}${i.sub ? ` · ${attrText(i.sub)}` : ''}</p>
                    <h2 class="type-lg text-ink">${attrText(shownName(i.name))}</h2>
                    ${i.note ? `<p class="text-ink-2">${i.note}</p>` : partsDescription(i) ? `<p class="text-ink-2">${attrText(partsDescription(i))}</p>` : ''}
                    ${partsZoho && partsZoho.length ? '<p class="text-sm text-ink-2">To be sure it fits, tell us your cart\'s model and serial number when you send your order.</p>' : ''}
                    <dl class="parts-detail-specs">
                        ${i.sku ? `<div><dt>SKU</dt><dd>${attrText(i.sku)}</dd></div>` : ''}
                        ${part ? `<div><dt>Part number</dt><dd>${attrText(part)}</dd></div>` : ''}
                        ${i.manufacturer || partsZoho && partsZoho.length && !i.other ? `<div><dt>Brand</dt><dd>${attrText(i.manufacturer || 'Club Car')}</dd></div>` : ''}
                        <div><dt>Category</dt><dd>${attrText(i.group)}${i.sub ? ` · ${attrText(i.sub)}` : ''}</dd></div>
                    </dl>
                    <div class="max-w-xs w-full">${partsBuyRow(i)}</div>
                    <p class="text-sm text-mute">Prices are confirmed by our sales team: add it to your cart and send it to us, or call <a href="tel:+63277455089" class="link">(02) 7745-5089</a>.</p>
                </div>
            </div>
        </article>`;
}

function renderPartsShopCards() {
    if (partsShopOpen) {
        const open = partsShopItems().find(i => i.id === partsShopOpen);
        if (open) return renderPartsDetail(open);
        partsShopOpen = '';
    }
    const words = partsShopQuery.toLowerCase().split(/\s+/).filter(Boolean);
    const found = partsShopItems().filter(i => (!partsShopCategory || i.group === partsShopCategory)
        && words.every(w => [i.name, i.sku, i.part, i.group, i.sub].join(' ').toLowerCase().includes(w)));
    const items = partsShopSub ? found.filter(i => i.sub === partsShopSub) : found;
    const subs = renderPartsSubs(found);
    if (!items.length) return subs + '<p class="py-10 text-ink-2">No parts match. Try another word, or call us on <a href="tel:+63277455089" class="link">(02) 7745-5089</a>.</p>';
    return `${subs}<ul class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">${items.slice(0, 240).map(i => {
        return `<li class="bg-paper border border-line p-3 flex flex-col gap-2">
            <button type="button" onclick="openPartsDetail(this.dataset.id)" data-id="${attrText(i.id)}" aria-label="${attrText(shownName(i.name))}: details" class="h-32 flex items-center justify-center ${i.image ? 'bg-white' : 'bg-stone'}">${i.image ? `<img src="${attrText(i.image)}" alt="" loading="lazy" referrerpolicy="no-referrer" class="max-h-full max-w-full object-contain" onerror="this.replaceWith(Object.assign(document.createElement('span'), { className: 'text-xs text-mute text-center px-2', textContent: ${attrText(JSON.stringify(i.group))} }))">` : `<span class="text-xs text-mute text-center px-2">${attrText(i.group)}</span>`}</button>
            <p class="text-xs text-mute">${attrText(i.group)}${i.sub ? ` · ${attrText(i.sub)}` : ''}</p>
            <button type="button" onclick="openPartsDetail(this.dataset.id)" data-id="${attrText(i.id)}" class="parts-card-name text-left text-sm font-semibold text-ink leading-snug">${attrText(shownName(i.name))}</button>
            ${i.note ? `<p class="text-xs text-mute">${i.note}</p>` : partsDescription(i) ? `<p class="parts-card-desc text-xs text-ink-2">${attrText(partsDescription(i))}</p>` : ''}
            <p class="text-xs text-mute">${[i.sku, i.part && !/^n\/?a$/i.test(i.part) && `Part ${i.part}`].filter(Boolean).map(attrText).join(' · ')}</p>
            ${partsBuyRow(i)}
        </li>`;
    }).join('')}</ul>${items.length > 240 ? `<p class="text-sm text-mute mt-4">Showing 240 of ${items.length}. Search or pick a category to narrow it down.</p>` : ''}`;
}

// Parts & Accessories, its own page (2026-12-09)
// --- Shop all carts (2026-12-09, the user's choice): where the banners' "Shop now" goes. Every cart in every build it
// comes in, grouped by category (The Golfer, Lifestyle, Resorts & Hospitality), with a category dropdown and a seats
// filter. A Golfer or Lifestyle build opens its model's page on that build; a resort cart with no page of its own
// opens the quote form
const SHOP_GROUPS = [
    { id: 'golfer', label: 'The Golfer', category: 'The Golfer' },
    { id: 'lifestyle', label: 'Lifestyle & Private Use', category: 'Lifestyle & Private Use' },
    { id: 'resort', label: 'Resorts & Hospitality', category: 'Resort & Hospitality' }
];
// The resort carts with no model page, and their seats
const SHOP_RESORT_SEATS = { 'transporter-6': 6, 'minibus-21': 21, 'minibus-23': 23, ca700: 2 };
let shopCategory = '';
let shopSeats = 0;

const shopSeatCount = p => { const m = /(\d+)\s*Seats?/i.exec(p.seating || ''); return m ? Number(m[1]) : 0; };

function shopItems() {
    const items = [];
    PRODUCTS_DATA.filter(p => (p.version === 'golfer' || p.version === 'lifestyle') && !p.allBuilds).forEach(p => {
        TEMPO_LINES[p.version].levels.forEach(l => items.push({
            group: p.version, slug: p.slug, level: l.id, name: `${l.label || l.name} ${p.layout}`, build: l.tagline,
            seats: shopSeatCount(p), seating: homeSpecLine(p), image: (p.buildPhotos && p.buildPhotos[l.id]) || p.image
        }));
    });
    const resort = NAV_SEGMENTS.find(s => s.id === 'resort');
    const keys = resort.subcategories.filter(c => c.id !== 'fit-to-task').flatMap(c => c.groups.flatMap(g => g.items)).concat('cafe-express');
    keys.forEach(key => {
        const m = VEHICLE_MODELS[key];
        const p = m && m.slug && PRODUCTS_DATA.find(x => x.slug === m.slug);
        if (!m) return;
        const base = { group: 'resort', slug: p ? p.slug : null, name: p ? p.name : m.name, image: (p && p.image) || m.image,
            seats: p ? shopSeatCount(p) : SHOP_RESORT_SEATS[key] || 0 };
        base.seating = p ? homeSpecLine(p) : `${base.seats} seats`;
        const set = p && getProductBuildSet(p);
        if (set && set.builds && set.builds.length > 1) set.builds.forEach(b => items.push({ ...base, level: b.id, build: b.name }));
        else items.push({ ...base, level: null, build: p ? p.tagline : '' });
    });
    return items;
}

function renderShopCard(c) {
    const photo = c.image ? `<img src="${attrText(c.image)}" alt="${attrText(c.name)}" loading="lazy" decoding="async" class="max-h-full w-auto object-contain mix-blend-multiply">` : '<span class="text-sm text-mute">Photo coming soon</span>';
    const open = c.slug ? `href="${routeHref('product-details', c.slug)}" onclick="event.preventDefault(); openShopBuild('${c.slug}', ${c.level ? `'${c.level}'` : 'null'})"` : '';
    const quote = c.slug ? `openQuoteModal('${c.slug}')` : `openQuoteModal('', 'Asking about: ${attrText(c.name)}')`;
    return `<li class="shop-card flex flex-col">
        <a ${open || `href="#" onclick="event.preventDefault(); ${quote}"`} class="group block">
            <div class="media-zoom edge-light bg-stone aspect-[4/3] flex items-center justify-center p-4 lg:p-8">${photo}</div>
            <div class="pt-4 pb-2">
                <p class="type-md text-ink">${attrText(c.name)}</p>
                ${c.build ? `<p class="text-sm text-ink-2 mt-1">${attrText(c.build)}</p>` : ''}
                <p class="text-xs text-mute mt-1">${attrText(c.seating)}</p>
            </div>
        </a>
        <button type="button" onclick="${quote}" class="btn btn-outline product-quote mt-auto">Get a quote</button>
    </li>`;
}

function renderShopResults() {
    const items = shopItems().filter(c => (!shopCategory || c.group === shopCategory) && (!shopSeats || c.seats === shopSeats));
    const count = document.getElementById('shop-count');
    if (count) count.textContent = `${items.length} ${items.length === 1 ? 'cart' : 'carts'}`;
    if (!items.length) return '<p class="py-16 border-y border-line type-md text-ink">No cart has that many seats in this category. Try another number of seats.</p>';
    return SHOP_GROUPS.map(g => {
        const list = items.filter(c => c.group === g.id);
        return list.length ? `<section class="shop-group" aria-labelledby="shop-${g.id}">
            <h2 id="shop-${g.id}" class="type-lg text-ink mb-6">${g.label} <span class="text-mute text-base font-normal">(${list.length})</span></h2>
            <ul class="shop-grid">${list.map(renderShopCard).join('')}</ul></section>` : '';
    }).join('');
}

function setShopFilter(key, value) {
    if (key === 'category') shopCategory = value;
    else shopSeats = Number(value) || 0;
    document.querySelectorAll('.shop-seats button').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.seats) === shopSeats)));
    const results = document.getElementById('shop-results');
    if (results) results.innerHTML = renderShopResults();
}

function renderShopPage() {
    const all = shopItems();
    const seats = [...new Set(all.map(c => c.seats).filter(Boolean))].sort((a, b) => a - b);
    const total = all.filter(c => (!shopCategory || c.group === shopCategory) && (!shopSeats || c.seats === shopSeats)).length;
    return `
        <section class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 pt-16 lg:pt-24 pb-20" aria-labelledby="shop-title">
            <div class="max-w-2xl space-y-4">
                <h1 id="shop-title" class="type-xl text-ink">Shop all carts.</h1>
                <p class="measure">Every cart we sell, in every build: the Golfer, Lifestyle and Resorts & Hospitality carts. Choose one to see it and build it your way, or ask us for a quote.</p>
            </div>
            <div class="shop-filters mt-10 border-b border-line pb-5">
                <div class="field shop-category"><label for="shop-category">Category</label>
                    <select id="shop-category" onchange="setShopFilter('category', this.value)">
                        <option value="">All categories</option>
                        ${SHOP_GROUPS.map(g => `<option value="${g.id}"${g.id === shopCategory ? ' selected' : ''}>${g.label}</option>`).join('')}
                    </select></div>
                <div class="shop-seats-field"><span class="shop-label" id="shop-seats-label">Seats</span>
                    <div class="admin-chips shop-seats" role="group" aria-labelledby="shop-seats-label">
                        <button type="button" data-seats="0" aria-pressed="${!shopSeats}" onclick="setShopFilter('seats', 0)">Any</button>
                        ${seats.map(n => `<button type="button" data-seats="${n}" aria-pressed="${n === shopSeats}" onclick="setShopFilter('seats', ${n})">${n}</button>`).join('')}
                    </div></div>
                <p class="text-sm text-mute shop-count-line"><span id="shop-count" aria-live="polite">${total} ${total === 1 ? 'cart' : 'carts'}</span></p>
            </div>
            <div id="shop-results" class="shop-results">${renderShopResults()}</div>
        </section>`;
}

// A build's card opens its model's page on that build
function openShopBuild(slug, level) {
    navigateTo('product-details', slug);
    if (!level) return;
    setTimeout(() => {
        if (detailBuild.level !== level) selectBuildLevel(level);
        scrollToDetailSection('build');
    }, 350);
}

function renderPartsPage() {
    return `
        <section class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 pt-16 lg:pt-24 pb-20" aria-labelledby="parts-title">
            <div class="max-w-2xl space-y-4 mb-8">
                <h1 id="parts-title" class="type-xl text-ink">Parts & Accessories</h1>
                <p class="measure">Club Car parts, tires and rims, and accessories for your cart. Add what you need to an order and send it to us: our sales team confirms the price and that it fits.</p>
            </div>
            <div id="parts-page-shop">${renderPartsGrid()}</div>
        </section>`;
}

// What a part is (2026-12-09): Zoho has no descriptions, so one per subcategory (or category), with the side and
// model when the name gives them. Kept general on purpose: what fits which cart is confirmed by sales. Parts
// filed under Other or Minibus, or in a category of their own, have one each (by SKU)
const PARTS_DESC_SKU = {
    'SJK-2002': 'The parking brake lever and its mechanism, which holds the bus still when parked.',
    'SJK-1996': 'Brake pads for the front wheels.',
    'SJK-1124': 'A breather: the vent that lets air in and out as the part warms and cools, keeping dirt and water out.',
    'SJK-1123': 'A rubber bumper for the drive unit.',
    'SJK-0476': 'A rubber stop pad for the pedal of a Precedent.',
    'SJK-1946': 'The trim bezel around the forward and reverse switch on a gas cart.',
    'SJK-2084': 'A bracket that supports the bottom of the golf bag holder on a lifted Carryall 700.',
    'SJK-1912': 'The pedal sensor kit for a cart with an AC motor: it tells the controller how far the pedal is pressed.',
    'SJK-2004': 'The switch group: the cluster of switches by the driver.',
    'SJK-1822': 'The vacuum booster that adds power to the brakes, so the pedal needs less effort.',
    'SJK-1823': 'The 260 amp AC motor controller: the electronics that turn battery power into speed.',
    'SJK-1826': 'The DC/DC converter that turns the main battery voltage into 12 volts for the lights and accessories.',
    'SJK-1830': 'The charge indicator that shows how full the battery is.',
    'SJK-1829': 'The main solenoid, which switches the battery current to the drive system.',
    'SJK-2001': 'The on-board charger (OBC): the charger built into the vehicle, so it charges from a wall socket.',
    'SJK-0195': 'A kit to replace the front wheel hub.',
    'SJK-0244': 'A spark plug for the engine of a gas cart.',
    'SJK-0200': 'A spark plug for the EX40 engine of a gas cart.',
    'SJK-1224': 'A support for the display unit.',
    'SJK-2003': 'The track bar (Panhard rod) that keeps the axle centered under the body.',
    'SJK-1647': 'The vacuum pump for the power brakes.',
    'SJK-0506': 'A welded drain strut, driver side.',
    'SJK-0714': 'A J-clip that takes an M8 x 1.25 screw in a panel.',
    'SJK-2083': 'A tube spacer for the hydraulic cylinder.',
    'SJK-0343': 'A multi tester (multimeter) for checking voltage, current and resistance.',
    'SJK-0039': 'A support for the engine of a gas cart.',
    'SJK-1866': 'The air intake hose for the engine of a gas Precedent.',
    'SJK-1155': 'Instructions kit for the GCOR and MCOR speed controllers.',
    'SJK-0198': 'A lip seal that keeps oil in and dirt out around a turning shaft.',
    'SJK-0011': 'A wave washer: a springy washer that keeps a part snug.',
    'SJK-0770': 'A brake assembly.',
    'SJK-0786': 'A hat bracket for a strut.',
    'SJK-0345': 'A bracket for mounting a cooler.',
    'SJK-0706': 'A 1/4-20 x 1.5 hex flange bolt with a thread-locking patch, so it stays tight.',
    'SJK-1001': 'The bolts and fittings for a rear seat.',
    'SJK-1179': 'A rod, 0.5 inch across and 26.26 inches long.',
    'SJK-1277': 'A 50 mm ball for a trailer hitch.',
    'SJK-1150': 'An electric actuator that lifts the cargo bed at the push of a switch.',
    'SJK-0711': 'An M8 x 1.25 x 95 wafer head bolt.',
    'SJK-0856': 'The cap for the brow above the headlights.',
    'SJK-1429': 'The brow that holds two headlights.',
    'SJK-1148': 'A long bushing.',
    'SJK-0859': 'A clip that holds body trim in place.',
    'SJK-1182': 'A plate that electrical components are mounted on.',
    'SJK-0096': 'A floor mat.',
    'SJK-0092': 'A light housing, left side.',
    'SJK-0101': 'A light housing, right side.',
    'SJK-0520': 'An LED oil warning light for the dash.',
    'SJK-0106': 'A light, right side.',
    'SJK-0855': 'A bracket for mounting accessories on a Precedent.',
    'SJK-1226': 'The front brake cable.',
    'SJK-2007': 'The vacuum pump for the power brakes.',
    'SJK-1228': 'The rear camera, to see behind the bus when reversing.',
    'SJK-1225': 'The emergency stop switch, which cuts the power at once.',
    'SJK-1227': 'The LCD dashboard display in front of the driver.',
    'SJK-1441': 'A long shoulder bolt.',
    'SJK-1440': 'A short shoulder bolt.',
    'SJK-0712': 'Trim for a socket.',
    'SJK-0650': 'A welded strut.',
    'SJK-1421': 'The seat assembly (S.A.M.), with all its parts.',
    'SJK-0509': 'A hinge for the seat bottom.',
    'SJK-1404': 'A panel for the seat assembly (S.A.M.) of a Precedent.',
    'SJK-1268': 'A welded brush guard that protects the front of the cart.',
    'SJK-1998': 'The middle steering shaft.',
    'SJK-2008': 'The steering gear box.',
    'SJK-1113': 'A welded seat back for the Carryall.',
    'SJK-1916': 'A steering tie rod, which keeps the front wheels pointing straight.',
    'SJK-2016': 'An accelerator bracket with its bearing.',
    'SJK-2006': 'A front shock absorber, left side.',
    'SJK-2005': 'A front shock absorber, right side.',
    'SJK-1995': 'Brake pads for the rear wheels.',
    'SJK-1821': 'A rubber bushing for the suspension.',
    'SJK-1121': 'An eccentric bolt, used to adjust the wheel alignment.',
    'SJK-1284': 'A bracket for the cargo bed hinge.',
    'SJK-1999': 'The lower rubber bushing for a lifting lug.',
    'SJK-2000': 'The upper rubber bushing for a lifting lug.',
    'SJK-0335': 'A chrome lug nut that holds a wheel on.',
    'SJK-1824': 'The accelerator pedal.',
    'SJK-0773': 'A mechanical brake cluster, driver side.',
    'SJK-1825': 'The key switch.',
    'SJK-1997': 'The regen forward and reverse case.',
    'SJK-1390': 'The steering column with electric power steering (EPS).',
    'SJK-2017': 'A cast drive bar.',
    'SJK-1165': 'A rubber bumper for a return spring.',
    'SJK-0245': 'The carburetor, which mixes fuel and air for the engine of a gas cart.',
    'SJK-1434': 'A dust cover.',
    'SJK-1285': 'A lug stud: a wheel nut screws onto it.',
    'SJK-1827': 'The 72 volt, 10 kW AC drive motor.',
    'SJK-0986': 'A 9.75 inch equalizer rod, which shares the brake pull evenly between the wheels.',
    'SJK-2089': 'A counter shaft guide.',
    'SJK-0993': 'The tow switch: turn it on before towing the cart so the motor is not damaged.'
};
const PARTS_DESC = {
    'Accelerator & Brake|Brake parts': 'Brake clusters, shoes and parking brake parts: what stops the cart and holds it still when parked.',
    'Accelerator & Brake|Cables': 'Accelerator and brake cables join the pedals to the drive and the brakes. A stretched or frayed cable makes the pedal feel loose or the brakes pull.',
    'Accelerator & Brake|Pedals & sensors': 'Pedals, pedal springs and the sensors that tell the cart how fast you want to go.',
    'Accelerator & Brake|Pins & seals': 'Clevis pins, locking pins and seals that hold the pedal and brake linkages together.',
    'Accelerator & Brake|Switches & wiring': 'Brake switches, forward and reverse handles, harnesses and controllers for the pedal and drive circuit.',
    'Accelerator & Brake': 'A part for the pedals and brakes.',
    'Electric Power Parts|Battery parts': 'Battery hold-downs, trays, watering caps and pumps that keep the battery pack secure and topped up.',
    'Electric Power Parts|Charging': 'Charger ports, cords, harnesses and charge indicators: the parts between the plug and the battery.',
    'Electric Power Parts|Controllers & voltage': 'Motor controllers, voltage converters and resistors: the electronics that turn battery power into speed and run the 12-volt lights and accessories.',
    'Electric Power Parts|Motor parts': 'Motor brushes, terminals and belts.',
    'Electric Power Parts|Solenoids & relays': 'Solenoids and relays switch the battery current to the motor when you press the pedal. A cart that clicks but won\'t move often needs a new solenoid.',
    'Electric Power Parts|Switches, horns & fuses': 'Forward and reverse switches, horns, reverse buzzers and fuses.',
    'Electric Power Parts|Wiring & harnesses': 'Battery cables, wire harnesses and clips that carry power around the cart.',
    'Electric Power Parts': 'A part for the electric drive and battery system.',
    'Exterior|Bag holders': 'Bag hoops, buckles and straps that hold golf bags on the back of the cart.',
    'Exterior|Bumpers & fenders': 'Bumpers, fenders and trim that protect the body.',
    'Exterior|Floor': 'Floor mats, mat retainers and footdecks: the floor where your feet rest.',
    'Exterior|Tailgate & hitch': 'Tailgates, tethers and trailer hitches for utility carts.',
    'Exterior|Frame & panels': 'Body structure, frame and panel parts.',
    'Exterior': 'A part for the body and exterior.',
    'Gas Power Parts|Filters': 'Air, oil and fuel filters for gas carts. Changed at each service, they keep the engine clean.',
    'Gas Power Parts|Fuel system': 'Fuel pumps, tanks, gauges and injector parts for gas carts.',
    'Gas Power Parts|Ignition': 'Ignition coils, igniters and RPM limiters for gas carts.',
    'Gas Power Parts': 'A part for the engine of a gas cart.',
    'Hardware/Maintenance|Bolts': 'A bolt used on the cart. The size is in the name: match it to the one you are replacing.',
    'Hardware/Maintenance|Nuts': 'A nut used on the cart. The size is in the name: match it to the one you are replacing.',
    'Hardware/Maintenance|Screws': 'A screw used on the cart. The size is in the name: match it to the one you are replacing.',
    'Hardware/Maintenance|Washers': 'A washer used on the cart. The size is in the name.',
    'Hardware/Maintenance|Rivets, plugs & clips': 'Rivets, plastic fasteners, plugs and clips that hold trim and wiring in place.',
    'Hardware/Maintenance|Bushings, sleeves & spacers': 'Bushings, bearings, sleeves, spacers and shims that take the wear between moving parts.',
    'Hardware/Maintenance|Tools & battery care': 'Tools, testers and battery care products for looking after a cart.',
    'Hardware/Maintenance': 'Hardware for the cart.',
    'Interior Parts|Dashboard & keys': 'Dash panels, key switches, caps and indicators: the parts in front of the driver.',
    'Interior Parts|Frame & underbody': 'Frame, underbody supports and spacers under the body.',
    'Interior Parts': 'A part for the body and interior.',
    'Lighting Parts|Bulbs': 'A replacement bulb. The bulb type is in the name.',
    'Lighting Parts|Headlights': 'Headlights and headlight bezels.',
    'Lighting Parts|Tail & signal lights': 'Tail, brake and turn signal lights.',
    'Lighting Parts|Switches': 'A switch for the lights.',
    'Lighting Parts': 'A part for the lights.',
    'Other parts|Brakes': 'Brake shoes, equalizers and limiters.',
    'Other parts|Suspension': 'Shock absorbers, king pins and suspension parts.',
    'Other parts|Electrical': 'Motors, brushes, circuit breakers and switches.',
    'Seating Parts|Hip restraints': 'Hip restraints: the side rails that keep passengers in their seats.',
    'Seating Parts|Canopy supports': 'Supports that hold the canopy (roof) over the seats.',
    'Seating Parts|Rear seat': 'Brackets, struts and covers for a rear seat.',
    'Seating Parts': 'A part for the seats.',
    'Steering Parts|Columns & shafts': 'Steering columns, shafts and yokes between the steering wheel and the steering gear.',
    'Steering Parts|Rack & joints': 'Rack and pinion, ball joints and boots: what turns the front wheels.',
    'Steering Parts|Steering wheels': 'A steering wheel.',
    'Steering Parts': 'A part for the steering.',
    'Suspension Parts|Bushings & sleeves': 'Bushings and sleeves in the suspension. Worn ones make the cart rattle and wander.',
    'Suspension Parts|Brakes': 'Brake clusters for the wheels.',
    'Suspension Parts|Leaf springs': 'Leaf springs, shackles and U-bolts that carry the weight of the cart.',
    'Suspension Parts|Shocks & bumpers': 'Shock absorbers, their mounts and jounce bumpers, for a smooth ride.',
    'Suspension Parts|Spindles, king pins & hubs': 'Spindles, king pins and hubs: what the front wheels turn on.',
    'Suspension Parts|Tie rods & steering': 'Tie rods, ball joints and bellows that keep the front wheels pointing straight.',
    'Suspension Parts': 'A part for the suspension.',
    'Tires & Wheels|Tires': 'A tire, without a wheel. The size is in the name: 23x10-14, for example, is 23 inches tall and 10 wide, for a 14-inch wheel.',
    'Tires & Wheels|Tires with wheels': 'A tire already on its wheel, ready to bolt on. Bigger wheels and tires may need a lift kit: ask us.',
    'Tires & Wheels|Wheels': 'A wheel (rim). The size and finish are in the name; some come with a tire.',
    'Tires & Wheels|Wheel covers': 'Covers for steel wheels.',
    'Tires & Wheels': 'A part for the wheels.',
    'Transmission & Drive train|Speed control & pedals': 'Speed controllers (MCOR, GCOR) and pedal kits that set how fast the cart goes.',
    'Transmission & Drive train|Belts & clutch': 'Drive belts, starter belts and clutches for gas carts.',
    'Transmission & Drive train|Bearings & axle': 'Bearings and axle parts in the drive train.',
    'Transmission & Drive train|Motor parts': 'Motor armatures, brushes and starters.',
    'Transmission & Drive train': 'A part for the drive train.',
    'Windshields & Tops|Windshields': 'Windshields, and the clips, channels and grommets that hold them.',
    'Windshields & Tops|Canopies': 'A canopy: the roof over the seats.',
    'Windshields & Tops|Canopy supports': 'Struts and supports that hold up the canopy.',
    'Windshields & Tops|Strut covers': 'Covers for the canopy struts.',
    'Windshields & Tops|Baskets': 'Overhead baskets for storage under the canopy.',
    'Windshields & Tops': 'A part for the windshield or roof.',
    'Field Testing Parts': 'A tool for testing the electrics of a cart.'
};
const PARTS_FITS = [
    [/\bLH\b|\bleft\b/i, 'Left side.'], [/\bRH\b|\bright\b/i, 'Right side.'],
    [/\bdrvr?\b|\bdriver\b/i, 'Driver side.'], [/\bpas\b|, pass$/i, 'Passenger side.'],
    [/lifted/i, 'For a lifted cart.'],
    [/\bprec(edent)?\b/i, 'For the Club Car Precedent.'], [/\bca ?700\b|carry ?all|\bCA\b/, 'For the Carryall.'],
    [/\bV[68]\b|villager/i, 'For the Villager.'], [/minibus|\bmnbs\b/i, 'For the Minibus.']
];
function partsDescription(i) {
    if (!String(i.id).startsWith('zoho:')) return '';
    const own = PARTS_DESC_SKU[i.sku];
    const base = own || PARTS_DESC[i.group + '|' + i.sub] || PARTS_DESC[i.group] || '';
    // an own description already says the side and model
    const fits = own ? [] : PARTS_FITS.filter(([words]) => words.test(i.name)).map(([, text]) => text);
    if (i.sub === 'Minibus') fits.push('For the Minibus.');
    return [base, ...new Set(fits)].join(' ').trim();
}

function renderPartsGrid() {
    loadPartsZoho();
    const all = partsShopItems();
    const cats = [...new Set(all.map(i => i.group))].sort();
    const count = cat => (cat ? all.filter(i => i.group === cat).length : all.length);
    return `
        <div class="parts-shop">
            <nav class="parts-shop-side" aria-label="Part categories">
                <p class="parts-shop-side-title">Categories</p>
                <ul>${['', ...cats].map(cat => `<li><button type="button" data-parts-cat="${attrText(cat)}" aria-current="${cat === partsShopCategory}" onclick="setPartsShop('cat', this.dataset.partsCat)">${cat ? attrText(cat) : 'All parts'}<span>${count(cat)}</span></button></li>`).join('')}</ul>
            </nav>
            <div class="min-w-0">
                <div class="field max-w-md mb-6"><label for="parts-shop-search">Search parts</label><input id="parts-shop-search" type="search" value="${attrText(partsShopQuery)}" oninput="setPartsShop('q', this.value)" placeholder="e.g. windshield, mirror, SJK-0066" autocomplete="off"></div>
                <div id="parts-shop-list" aria-live="polite">${renderPartsShopCards()}</div>
            </div>
        </div>`;
}

// --- The parts cart: kept in this browser; a button shows on every page once something is in it ---
const PARTS_CART_KEY = 'gcph-parts-cart';
let partsCart = (() => { try { return JSON.parse(localStorage.getItem(PARTS_CART_KEY) || '[]') || []; } catch (e) { return []; } })();

// More than one cart (2026-12-09, the user's choice), called orders on the site, so "cart" is a golf cart (only Your Cart
// and Build Carts keep the word): each has a name and the day the customer plans to buy. Build Carts
// and Parts & Accessories are separate, each with its own carts, sent on their own. Every part and build says which cart
// it's in (cart: its id); one without, or whose cart is gone, is in the first. Adding puts it in the open cart of its
// kind (activeCart). Kept in this browser, as the items are
const CARTS_KEY = 'gcph-carts';
const CART_TABS = { build: 'Build Carts', part: 'Parts & Accessories' };
const cartsSaved = (() => { try { return JSON.parse(localStorage.getItem(CARTS_KEY) || 'null') || {}; } catch (e) { return {}; } })();
const carts = {}, activeCart = {};
Object.keys(CART_TABS).forEach(kind => {
    const { list, active } = cartsSaved[kind] || {};
    carts[kind] = Array.isArray(list) && list.length ? list : [{ id: 'main', name: 'Order 1', date: '' }];
    activeCart[kind] = carts[kind].some(c => c.id === active) ? active : carts[kind][0].id;
});
let cartTab = 'build';    // 'build' or 'part'
let cartForm = '';        // 'new' or 'edit' while a cart is being named
let cartCheckout = false; // the contact form, after Check out

const cartOf = (kind, x) => (carts[kind].some(c => c.id === x.cart) ? x.cart : carts[kind][0].id);
const cartItems = (kind, id = activeCart[kind]) => (kind === 'build' ? getBuildCart() : partsCart).filter(x => cartOf(kind, x) === id);
const cartCount = (kind, id) => cartItems(kind, id).reduce((s, x) => s + (x.qty || 1), 0);
const cartTabCount = kind => carts[kind].reduce((s, c) => s + cartCount(kind, c.id), 0);
const cartNow = () => carts[cartTab].find(c => c.id === activeCart[cartTab]);
const cartDate = iso => new Date(iso + 'T00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
const cartLabel = (kind, id) => carts[kind].find(c => c.id === id).name;

function saveCarts() {
    const kept = {};
    Object.keys(CART_TABS).forEach(kind => { kept[kind] = { list: carts[kind], active: activeCart[kind] }; });
    try { localStorage.setItem(CARTS_KEY, JSON.stringify(kept)); } catch (e) { /* private mode: kept for this page only */ }
}

function setCartTab(kind) {
    cartTab = kind;
    cartForm = '';
    drawCart();
}

function showCart(id) {
    activeCart[cartTab] = id;
    cartForm = '';
    saveCarts();
    savePartsCart(); // the shop's cards show what's in this cart
}

function openCartForm(mode) {
    cartForm = mode;
    drawCart();
    const input = document.getElementById(mode ? 'cart-name' : 'cart-tab-' + activeCart[cartTab]);
    if (input) input.focus();
}

function saveCartForm(e) {
    e.preventDefault();
    const data = new FormData(e.target), name = String(data.get('cart') || '').trim(), date = String(data.get('date') || '');
    if (!name) { showToast('Give your order a name.'); return; }
    if (carts[cartTab].some(c => c.name.toLowerCase() === name.toLowerCase() && (cartForm === 'new' || c.id !== activeCart[cartTab]))) { showToast('You already have an order with that name.'); return; }
    if (cartForm === 'new') {
        const id = 'c' + Date.now().toString(36);
        carts[cartTab].push({ id, name, date });
        showCart(id);
    } else {
        Object.assign(cartNow(), { name, date });
        showCart(activeCart[cartTab]);
    }
}

function deleteCart() {
    const c = cartNow(), kind = cartTab;
    if (carts[kind].length < 2 || (cartCount(kind, c.id) && !confirm(`Delete "${c.name}" and everything in it?`))) return;
    const gone = cartItems(kind);
    dropCart(kind, c.id);
    if (kind === 'build') setBuildCart(getBuildCart().filter(b => !gone.some(x => x.id === b.id)));
    else partsCart = partsCart.filter(x => !gone.includes(x));
    savePartsCart();
}

function dropCart(kind, id) {
    carts[kind] = carts[kind].filter(c => c.id !== id);
    activeCart[kind] = carts[kind][0].id;
    saveCarts();
}

function moveCartItem(kind, id, to) {
    if (kind === 'build') {
        setBuildCart(getBuildCart().map(b => (b.id === id ? { ...b, cart: to } : b)));
    } else {
        const row = cartItems('part').find(x => x.id === id), there = cartItems('part', to).find(x => x.id === id);
        if (!row) return;
        if (there) { there.qty += row.qty; partsCart = partsCart.filter(x => x !== row); } else row.cart = to;
        savePartsCart();
    }
    showToast(`Moved to ${carts[kind].find(c => c.id === to).name}`);
}

// Draws the open cart again, the keyboard staying on the same control
function drawCart() {
    const panel = document.getElementById('parts-cart-panel');
    if (!panel) return;
    const at = document.activeElement && panel.contains(document.activeElement) ? document.activeElement.dataset.k : '';
    panel.innerHTML = renderPartsCartPanel();
    const back = at && [...panel.querySelectorAll('[data-k]')].find(x => x.dataset.k === at && !x.disabled);
    if (back) back.focus({ preventScroll: true });
    if (cartCheckout && typeof prefillGolferForms === 'function') prefillGolferForms(panel);
}

function savePartsCart() {
    try { localStorage.setItem(PARTS_CART_KEY, JSON.stringify(partsCart)); } catch (e) { /* private mode: kept for this page only */ }
    renderPartsCartButton();
    const list = document.getElementById('parts-shop-list');
    if (list && currentPage === 'parts') list.innerHTML = renderPartsShopCards();
    drawCart();
}

function addToPartsCart(id) {
    const item = partsShopItems().find(i => i.id === id) || partsFind(id); // the shop's has its photo
    if (!item) return;
    const row = cartItems('part').find(x => x.id === id);
    if (row) row.qty += 1; else partsCart.push({ id, cart: activeCart.part, qty: 1, name: item.name, sku: item.sku || '', image: item.image || '' });
    cartTab = 'part';
    savePartsCart();
    showToast(`Added to ${cartLabel('part', activeCart.part)}: ${typeof shownName === 'function' ? shownName(item.name) : item.name}`);
}

function changePartsQty(id, by) {
    const row = cartItems('part').find(x => x.id === id);
    if (!row) return;
    row.qty += by;
    if (row.qty < 1) partsCart = partsCart.filter(x => x !== row);
    savePartsCart();
}

function removePartFromCart(id) {
    partsCart = partsCart.filter(x => x.id !== id || cartOf('part', x) !== activeCart.part);
    savePartsCart();
}

function renderPartsCartButton() {
    if (!document.body) return;
    // (2026-12-01, the user's choice: the header's cart icon opens the parts cart, its count beside it)
    const count = cartTabCount('build') + cartTabCount('part');
    document.querySelectorAll('[data-parts-cart]').forEach(a => {
        a.setAttribute('aria-label', `Your cart, ${count} item${count === 1 ? '' : 's'}`);
        a.title = 'Your cart';
        let badge = a.querySelector('.parts-cart-count');
        if (!badge) { badge = document.createElement('span'); badge.className = 'parts-cart-count'; a.appendChild(badge); }
        badge.textContent = count;
        badge.hidden = !count;
    });
    if (document.querySelector('[data-parts-cart]')) return;
    let btn = document.getElementById('parts-cart-btn');
    if (!btn) {
        btn = document.createElement('button');
        btn.id = 'parts-cart-btn';
        btn.type = 'button';
        btn.className = 'btn btn-primary parts-cart-btn';
        btn.onclick = openPartsCart;
        document.body.appendChild(btn);
    }
    btn.hidden = !count;
    btn.textContent = `Cart (${count})`;
    btn.setAttribute('aria-label', `Your cart, ${count} item${count === 1 ? '' : 's'}`);
}

// Build Carts (2026-12-01, the user's choice): cart builds added from a model page ("Add to order") beside the parts.
// The header's cart has two tabs, Build Carts and Parts & Accessories, each sent on its own.
// For Members only (2026-12-02, the user's choice): Add to order asks a visitor to sign up or log in first; each Member's
// builds are kept under their account in this browser. A build in the cart can be edited: Edit reopens its model page
// with its build, colours and options, and the page's Add to order then reads Update order
const BUILD_CART_KEY = 'gcph-build-cart';
let editingCartBuild = null; // the id of the cart build being edited

function buildCartKey() {
    const golfer = typeof currentGolfer === 'function' ? currentGolfer() : null;
    return golfer ? `${BUILD_CART_KEY}:${golfer.id}` : null;
}
function getBuildCart() {
    const key = buildCartKey();
    if (!key) return [];
    try { return JSON.parse(localStorage.getItem(key) || '[]') || []; } catch (e) { return []; }
}
function setBuildCart(list) {
    const key = buildCartKey();
    if (key) try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) { /* private mode: not kept */ }
    renderPartsCartButton();
    drawCart();
}
const editingBuildHere = product => {
    const b = editingCartBuild && getBuildCart().find(x => x.id === editingCartBuild);
    return !!(b && product && b.slug === product.slug);
};
const cartButtonLabel = product => editingBuildHere(product) ? 'Update order' : 'Add to order';

function addBuildToCart() {
    if (liftWheelsMissing()) return;
    const golfer = typeof currentGolfer === 'function' ? currentGolfer() : null;
    if (!golfer) {
        if (typeof currentAdmin === 'function' && currentAdmin()) { showToast('The cart is for Member accounts; you are signed in as staff.'); return; }
        openGolferModal('signup', 'Sign up as a Member to keep builds in your cart. It takes a minute.', addBuildToCart);
        return;
    }
    const details = getBuildDetails();
    if (!details) return;
    const product = PRODUCTS_DATA.find(p => p.slug === details.slug);
    const level = (details.rows.find(([k]) => k === 'Build') || [])[1];
    const title = level ? `${product.name} ${level}` : product.name;
    const photo = (product.buildPhotos && product.buildPhotos[detailBuild.level]) || product.image || '';
    // What the builder needs to open it again
    const state = { level: detailBuild.level, body: detailBuild.body, seat: detailBuild.seat, canopy: detailBuild.canopy,
        options: JSON.parse(JSON.stringify(detailBuild.options || {})) };
    const list = getBuildCart();
    const editing = editingBuildHere(product) ? list.findIndex(b => b.id === editingCartBuild) : -1;
    const item = { id: editing >= 0 ? list[editing].id : Date.now().toString(36), slug: product.slug, title, photo, rows: details.rows, bundleOptions: details.bundleOptions, state,
        qty: editing >= 0 ? list[editing].qty || 1 : 1, cart: editing >= 0 ? cartOf('build', list[editing]) : activeCart.build };
    if (editing >= 0) list[editing] = item; else list.push(item);
    editingCartBuild = null;
    cartTab = 'build';
    setBuildCart(list);
    updateBuildPanel();
    document.querySelectorAll('[data-cart-add]').forEach(b => { b.textContent = 'Add to order'; });
    showToast(`${editing >= 0 ? 'Updated in' : 'Added to'} ${cartLabel('build', item.cart)}: ${title}`);
}

function removeBuildFromCart(id) {
    if (editingCartBuild === id) editingCartBuild = null;
    setBuildCart(getBuildCart().filter(b => b.id !== id));
}

function changeBuildQty(id, by) {
    setBuildCart(getBuildCart().map(b => (b.id === id ? { ...b, qty: Math.max(1, (b.qty || 1) + by) } : b)));
}

// Edit: the build's model page, set back to the build as it was saved
function editCartBuild(id) {
    const b = getBuildCart().find(x => x.id === id);
    if (!b) return;
    editingCartBuild = id;
    navigateTo('product-details', b.slug);
    setTimeout(() => restoreCartBuild(b), 400);
}

function restoreCartBuild(b) {
    const product = currentDetailProduct();
    if (!product || product.slug !== b.slug || !b.state) { showToast('This build was saved before it could be edited: build it again, then press Update order.'); return; }
    const s = b.state;
    if (s.level) confirmBuildLevel(s.level);
    const bodies = detailBodyColors(product);
    const bi = bodies.findIndex(x => x.name === s.body);
    if (bi >= 0) selectDetailColor(bi, true);
    if (s.seat) selectDetailTrim('seat', s.seat, true);
    if (s.canopy) selectDetailTrim('canopy', s.canopy, true);
    if (s.options) detailBuild.options = JSON.parse(JSON.stringify(s.options));
    if (isTempoVersion(product)) refreshTempoOptions();
    updateDetailBuildSummary();
    showDetailOptions();
    showToast(`Editing ${b.title}. Change anything, then press Update order.`);
}

// The cart's screen (2026-12-09, from the user's picture): its items as a table, the summary at the right, then Check out.
// The site shows no prices: sales quotes them
function renderPartsCartPanel() {
    const c = cartNow(), kind = cartTab, builds = kind === 'build', list = cartItems(kind), count = cartCount(kind);
    const member = typeof currentGolfer === 'function' && !!currentGolfer();
    const name = n => attrText(typeof shownName === 'function' ? shownName(n) : n);
    const items = n => `${n} item${n === 1 ? '' : 's'}`;
    if (cartCheckout && count) return `
        <div class="cart-page">
            <h1 class="cart-title" tabindex="-1">Request a quote: ${attrText(CART_TABS[kind])}</h1>
            <form onsubmit="sendCart(event)" class="cart-checkout">
                <p class="text-ink-2">${attrText(c.name)}: ${items(count)}${c.date ? `, to buy on ${cartDate(c.date)}` : ''}. No payment yet: our sales team confirms prices and stock, then contacts you.</p>
                <div class="field"><label for="pc-name">Name</label><input id="pc-name" name="name" required autocomplete="name"></div>
                <div class="field"><label for="pc-phone">Mobile</label><input id="pc-phone" name="phone" type="tel" required autocomplete="tel"></div>
                <div class="field"><label for="pc-email">Email</label><input id="pc-email" name="email" type="email" required autocomplete="email"></div>
                <div class="field"><label for="pc-branch">Nearest branch</label><select id="pc-branch" name="branch">${BRANCHES.map(b => `<option>${b.name}</option>`).join('')}</select></div>
                <div class="field"><label for="pc-notes">Notes (optional)</label><textarea id="pc-notes" name="notes" rows="2"></textarea></div>
                <button type="submit" class="btn btn-primary w-full">Send my request</button>
                <button type="button" onclick="setCartCheckout(false)" class="cart-link justify-self-center">← Back to cart</button>
            </form>
        </div>`;
    const form = cartForm ? `
            <form data-no-prefill onsubmit="saveCartForm(event)" class="cart-form">
                <div class="field"><label for="cart-name">Order name</label><input id="cart-name" name="cart" required maxlength="40" autocomplete="off" placeholder="e.g. Beach house" value="${cartForm === 'edit' ? attrText(c.name) : ''}"></div>
                <div class="field"><label for="cart-date">Planned buying date (optional)</label><input id="cart-date" name="date" type="date" min="${new Date().toLocaleDateString('en-CA')}" value="${cartForm === 'edit' ? attrText(c.date) : ''}"></div>
                <div class="cart-form-actions"><button type="submit" class="btn btn-primary">${cartForm === 'new' ? 'Add order' : 'Save'}</button><button type="button" onclick="openCartForm('')" class="cart-link">Cancel</button></div>
            </form>` : `
            <div class="cart-about">
                <p><b>${attrText(c.name)}</b><span>${c.date ? `Buying on ${cartDate(c.date)}` : 'No buying date yet'}</span></p>
                <button type="button" onclick="openCartForm('edit')" class="cart-link">${c.date ? 'Change name or date' : 'Name this order or set a date'}</button>
                ${carts[kind].length > 1 ? '<button type="button" onclick="deleteCart()" class="cart-link">Delete order</button>' : ''}
            </div>`;
    const row = (x, title, about) => {
        const photo = x.photo || x.image || (partsPhotos && partsPhotos.get(x.sku)) || '';
        const id = attrText(x.id), qty = x.qty || 1, change = builds ? 'changeBuildQty' : 'changePartsQty';
        return `<li class="cart-row" role="row">
                <div class="cart-item" role="cell">
                    <span class="cart-photo${photo ? ' has-photo' : ''}">${photo ? `<img src="${attrText(photo)}" alt="" referrerpolicy="no-referrer">` : ''}</span>
                    <div class="min-w-0"><p class="cart-name">${title}</p>${about}
                        ${carts[kind].length > 1 ? `<label class="cart-move">Move to <select onchange="moveCartItem('${kind}', this.dataset.id, this.value)" data-id="${id}"><option value="">another order</option>${carts[kind].filter(o => o.id !== c.id).map(o => `<option value="${attrText(o.id)}">${attrText(o.name)}</option>`).join('')}</select></label>` : ''}</div>
                </div>
                <p class="cart-price" role="cell">To be quoted</p>
                <div class="cart-qty" role="cell"><button type="button" onclick="${change}(this.dataset.id, -1)" data-id="${id}" data-k="less-${id}" aria-label="One fewer: ${title}"${qty < 2 ? ' disabled' : ''}>−</button><span aria-label="Quantity">${qty}</span><button type="button" onclick="${change}(this.dataset.id, 1)" data-id="${id}" data-k="more-${id}" aria-label="One more: ${title}">+</button></div>
                <div class="cart-remove" role="cell"><button type="button" onclick="${builds ? 'removeBuildFromCart' : 'removePartFromCart'}(this.dataset.id)" data-id="${id}" aria-label="Remove ${title}">✕</button></div>
            </li>`;
    };
    const guest = builds && !member; // builds are kept for Members
    return `
        <div class="cart-page">
            <h1 class="cart-title" tabindex="-1">Your Cart (${items(count)})</h1>
            <div class="cart-tabs" role="group" aria-label="What's in your cart">${Object.entries(CART_TABS).map(([id, label]) => `<button type="button" data-k="kind-${id}" onclick="setCartTab('${id}')" aria-pressed="${id === kind}">${attrText(label)} (${cartTabCount(id)})</button>`).join('')}</div>
            ${guest ? `<p class="cart-empty">Cart builds are kept for Members. Log in or sign up to see yours.</p>
            <p class="text-center mt-4"><button type="button" onclick="openGolferModal('login', 'Log in to see the builds in your cart.', drawCart)" class="btn btn-primary">Log in or sign up</button></p>` : `
            <div class="cart-list" role="group" aria-label="${attrText(CART_TABS[kind])}: your orders">${carts[kind].map(o => `<button type="button" id="cart-tab-${attrText(o.id)}" data-k="tab-${attrText(o.id)}" data-id="${attrText(o.id)}" onclick="showCart(this.dataset.id)" aria-pressed="${o.id === c.id}">${attrText(o.name)} <span>(${cartCount(kind, o.id)})</span></button>`).join('')}
                <button type="button" onclick="openCartForm('new')" class="cart-add">+ New order</button></div>
            ${form}
            ${count ? `
            <div role="table" aria-label="${attrText(c.name)}">
                <div class="cart-head" role="row"><span role="columnheader">Item</span><span role="columnheader">Price</span><span role="columnheader">Quantity</span><span role="columnheader" class="sr-only">Remove</span></div>
                <ul role="rowgroup">${builds ? list.map(b => row(b, name(b.title), `
                        <details class="cart-details"><summary>What's in this build</summary><p>${b.rows.filter(([k]) => k !== 'Model' && k !== 'Build').map(([k, v]) => `${attrText(k)}: ${name(v)}`).join(' · ')}</p></details>
                        <button type="button" onclick="editCartBuild(this.dataset.id)" data-id="${attrText(b.id)}" class="cart-link">Change</button>`)).join('') : list.map(x => row(x, name(x.name), x.sku ? `<p class="text-xs text-mute">${attrText(x.sku)}</p>` : '')).join('')}</ul>
            </div>
            <div class="cart-summary">
                <dl>
                    <div><dt>${builds ? 'Cart builds' : 'Parts & accessories'}:</dt><dd>${count}</dd></div>
                    <div><dt>Buying date:</dt><dd>${c.date ? cartDate(c.date) : '<button type="button" onclick="openCartForm(\'edit\')" class="cart-link">Add a date</button>'}</dd></div>
                    <div class="cart-total"><dt>Grand total:</dt><dd>To be quoted</dd></div>
                </dl>
                <p class="text-sm text-mute">No payment yet: our sales team confirms prices and stock, then contacts you.</p>
                <button type="button" onclick="setCartCheckout(true)" class="btn btn-primary w-full">Request a quote</button>
            </div>` : `<p class="cart-empty">${builds ? 'No cart builds here yet. Choose a cart, build it, then press Add to order.' : 'No parts or accessories here yet. What you add in the shop goes here.'}</p>`}`}
        </div>`;
}

function setCartCheckout(on) {
    cartCheckout = on;
    cartForm = '';
    drawCart();
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.querySelector('.cart-title').focus({ preventScroll: true });
}

// Check out sends the open cart: each build as its own quote request, priced from its model's bundle; the parts as one. The cart's name
// and buying date go in the notes: as rows, their words could be matched to parts when the quotation is made
async function sendCart(e) {
    e.preventDefault();
    const form = e.target, data = new FormData(form), value = k => String(data.get(k) || '').trim();
    const kind = cartTab, c = cartNow(), list = cartItems(kind), references = [];
    const notes = [value('notes'), `Order: ${c.name}.${c.date ? ` Plans to buy on ${cartDate(c.date)}.` : ''}`].filter(Boolean).join('\n');
    const who = { name: value('name'), email: value('email'), phone: value('phone'), branch: value('branch'), notes };
    let sent = true;
    if (kind === 'build') {
        const done = new Set();
        for (const b of list) {
            const reference = await quoteReference('QT');
            sent = await sendQuoteRequest(form, { ...who, reference, source: 'Cart: Build Carts', model: b.title, quantity: String(b.qty || 1),
                rows: JSON.stringify(b.rows), bundle_options: b.bundleOptions || [] }, b.slug);
            if (!sent) break;
            references.push(reference);
            done.add(b.id);
        }
        if (!done.size) return;
        // What wasn't sent stays, to send again
        if (!sent) cartCheckout = false;
        setBuildCart(getBuildCart().filter(b => !done.has(b.id)));
    } else {
        const cart = serviceCart();
        const reference = await quoteReference('PRT');
        const rows = [['Request', 'Parts and accessories'], ...list.map(x => ['Item', `${x.qty} × ${x.name}${x.sku ? ` (${x.sku})` : ''}`])];
        if (cart.model) rows.push(['Cart', serviceCartSummary(cart)]);
        if (cart.lifted) rows.push(['Lifted', cart.lifted]);
        sent = await sendQuoteRequest(form, { ...who, reference, source: 'Parts and accessories', model: cart.model || '',
            quantity: String(list.reduce((s, x) => s + x.qty, 0)), rows: JSON.stringify(rows) }, null);
        if (!sent) return;
        references.push(reference);
        partsCart = partsCart.filter(x => !list.includes(x));
    }
    if (sent) {
        cartCheckout = false;
        // A cart sent whole goes, when there are others of its kind
        if (carts[kind].length > 1) dropCart(kind, c.id);
        else { c.date = ''; saveCarts(); }
    }
    savePartsCart();
    showRequestSent(references.join(', '), !sent ? 'Some builds could not be sent: they are still in your cart. Please send them again.'
        : kind === 'part' ? 'Our sales team will confirm the prices and stock, then contact you.' : `Our sales team will send your quotation${references.length > 1 ? 's' : ''}.`);
}

// Your Cart is a page of its own (2026-12-09, the user's choice), with the site's header and footer, at your-cart/
function openPartsCart() {
    cartForm = '';
    cartCheckout = false;
    navigateTo('cart');
}

function renderCartPage() {
    if (!getBuildCart().length && partsCart.length) cartTab = 'part';
    if (partsCart.some(x => !x.image)) loadPartsZoho();
    return `<section id="parts-cart-panel" class="parts-cart-panel">${renderPartsCartPanel()}</section>`;
}

// --- Fleet care: its own section, below the parts (2026-12-04: buying, selling and renting taken off) ---
function renderMoreServices() {
    const groups = SERVICE_GROUPS.filter(g => g.id === 'fleet');
    return `
        <section id="service-more" class="home-section max-w-site mx-auto px-5 sm:px-8 lg:px-12" aria-labelledby="service-more-title">
            <h2 id="service-more-title" class="type-lg text-ink mb-2">Fleet care.</h2>
            <p class="measure text-ink-2 mb-4">For resorts, hotels, golf courses and companies: scheduled maintenance, overhauls and custom builds for the whole fleet.</p>
            ${groups.map(g => `
                <div class="grid lg:grid-cols-12 gap-6 py-8 border-t border-line">
                    <h3 class="type-md text-ink lg:col-span-3">${g.title}</h3>
                    <ul class="lg:col-span-9 grid sm:grid-cols-2 gap-4">${g.items.map(item => `
                        <li class="svc-card bg-paper border border-line p-5 flex flex-col gap-3">
                            <div><p class="font-semibold text-ink">${item.name}</p>${item.tag ? `<p class="text-sm text-mute">${item.tag}</p>` : ''}</div>
                            <p class="text-sm text-ink-2">${item.text}</p>
                        </li>`).join('')}</ul>
                </div>`).join('')}
        </section>`;
}

// The cart button on every page, once something is in the cart
document.addEventListener('DOMContentLoaded', () => { try { renderPartsCartButton(); } catch (e) { /* the page isn't ready */ } });
if (document.readyState !== 'loading') setTimeout(() => { try { renderPartsCartButton(); } catch (e) { /* later */ } }, 0);

function renderServicePage() {
    const checks = [
        { title: 'Performance', desc: 'Overall power, responsiveness and efficiency.' },
        { title: 'Brakes', desc: 'Brake components inspected for safe, responsive stopping.' },
        { title: 'Suspension', desc: 'Shocks and struts checked for stability and a smooth ride.' },
        { title: 'Battery', desc: 'Charge, terminal connections and overall condition.' },
        { title: 'Wheel alignment', desc: 'Wheel angles set for straight tracking and even tire wear.' },
        { title: 'Tires and wheels', desc: 'Tread depth, tire condition and rim integrity.' },
        { title: 'Lubrication', desc: 'Drive components lubricated to reduce friction and wear.' }
    ];

    return `
        <!-- The hero first again: it opens Service & Support (2026-12-02, the user's choice), then the cart, the list and the booking -->
        <!-- The hero (the turning ring of team photos under it removed 2026-12-04) -->
        <section class="svc-stage" aria-labelledby="service-title" data-svc-home${servicePath ? ' hidden' : ''}>
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12">
                <div class="max-w-3xl mx-auto text-center space-y-6">
                    <p class="text-sm text-mute">Service and Parts</p>
                    <h1 id="service-title" class="type-xl text-ink">We keep you rolling.</h1>
                    <p class="measure mx-auto">Repairs, upgrades and fleet care from our service team, for Club Car and other brands, at your home, on your site or at our branches.</p>
                    <!-- Parts and Accessories has its own page (2026-12-09) -->
                    <a href="parts/" data-route="parts" class="link inline-block">Shop parts and accessories</a>
                </div>
            </div>
        </section>

        <section id="service-cart" data-svc-paths="upgrade repair more" ${servicePath ? '' : 'hidden'} class="home-section max-w-site mx-auto px-5 sm:px-8 lg:px-12 scroll-mt-20" aria-labelledby="service-cart-title">
            <div class="grid lg:grid-cols-12 gap-10 lg:gap-12">
                <div class="lg:col-span-4 space-y-4">
                    <p class="text-sm text-mute">Step 1</p>
                    <h2 id="service-cart-title" class="type-lg text-ink">Which cart is it?</h2>
                    <p class="measure">Tell us about the cart first, so we bring the right parts and quote the right work. Not sure? Skip what you don't know.</p>
                    <div class="flex flex-wrap gap-2" role="group" aria-label="Who the service is for">
                        <button type="button" data-svc-audience="owner" aria-pressed="true" onclick="setServiceAudience('owner')" class="detail-trim detail-trim-active">Private owner</button>
                        <button type="button" data-svc-audience="fleet" aria-pressed="false" onclick="setServiceAudience('fleet')" class="detail-trim">Fleet</button>
                    </div>
                </div>
                <form id="svc-cart" data-no-prefill oninput="updateService()" onchange="updateService()" onsubmit="event.preventDefault()" class="lg:col-span-8 space-y-8">
                    <fieldset>
                        <!-- A dropdown (2026-12-02, the user's choice; it was a grid of photos) -->
                        <div class="field max-w-md"><label for="svc-model" class="!font-semibold text-ink !text-base">Brand and model</label>
                        <select id="svc-model" name="model">
                            <option value="">Choose your cart</option>
                            ${SERVICE_MODELS.map(m => `<option value="${m.name}">Club Car ${m.name}</option>`).join('')}
                            <option value="Other brand">Other brand</option>
                        </select></div>
                        <div id="svc-other" class="field mt-4 max-w-md" hidden><label for="svc-other-input">Brand and model</label><input id="svc-other-input" name="other" type="text" placeholder="e.g. EZGO RXV, Yamaha Drive2"></div>
                    </fieldset>
                    <fieldset>
                        <legend class="font-semibold text-ink mb-3">Power</legend>
                        <div class="flex flex-wrap gap-2">${SERVICE_POWER.map(p => `<label class="detail-trim svc-chip"><input type="radio" name="power" value="${p}" class="sr-only">${p}</label>`).join('')}</div>
                    </fieldset>
                    <fieldset>
                        <legend class="font-semibold text-ink mb-3">Seats</legend>
                        <div id="svc-seats" class="flex flex-wrap gap-2">${renderServiceSeats('')}</div>
                    </fieldset>
                    <div class="grid sm:grid-cols-2 gap-x-6 gap-y-5">
                        <div class="field"><label for="svc-year">Year, roughly</label>
                            <select id="svc-year" name="year"><option value="">Not sure</option>${Array.from({ length: new Date().getFullYear() - 1999 }, (_, i) => `<option>${new Date().getFullYear() - i}</option>`).join('')}<option>Before 2000</option></select>
                        </div>
                        <div class="field"><label for="svc-serial">Serial number (optional)</label><input id="svc-serial" name="serial" type="text" autocomplete="off"></div>
                        <details class="sm:col-span-2 text-sm text-ink-2">
                            <summary class="cursor-pointer text-ink">Where to find the serial number</summary>
                            <p class="measure mt-2">On most Club Car carts it's on a plate on the frame under the passenger-side glove box; on older DS carts, above the accelerator pedal. On other brands, look on the frame under the seat. A photo of the plate works too: send it when we call.</p>
                        </details>
                        <fieldset class="sm:col-span-2">
                            <legend class="font-semibold text-ink mb-3">Bought from us?</legend>
                            <div class="flex flex-wrap gap-2">${['Yes', 'No'].map(p => `<label class="detail-trim svc-chip"><input type="radio" name="ours" value="${p}" class="sr-only">${p}</label>`).join('')}</div>
                        </fieldset>
                        <fieldset class="sm:col-span-2" data-svc-paths="upgrade" ${servicePath === 'upgrade' ? '' : 'hidden'}>
                            <legend class="font-semibold text-ink mb-3">Is it lifted?</legend>
                            <div class="flex flex-wrap gap-2">${['Yes', 'No'].map(p => `<label class="detail-trim svc-chip"><input type="radio" name="lifted" value="${p}" class="sr-only">${p}</label>`).join('')}</div>
                        </fieldset>
                        <div id="svc-count-field" class="field" hidden><label for="svc-count">Carts in the fleet</label><input id="svc-count" name="count" type="number" min="1" placeholder="20"></div>
                    </div>
                    <p class="text-sm text-ink-2 border-t border-line pt-4">Your cart: <span data-svc-summary class="text-ink font-semibold">Not described yet</span></p>
                </form>
            </div>
        </section>

        <section id="service-list" data-svc-paths="upgrade repair" ${['upgrade', 'repair'].includes(servicePath) ? '' : 'hidden'} class="home-section bg-stone" aria-labelledby="service-list-title">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12">
                <p id="service-list-step" class="text-sm text-mute">Step 2</p>
                <div class="flex flex-wrap items-end justify-between gap-6 mb-8">
                    <h2 id="service-list-title" class="type-lg text-ink">What does it need?</h2>
                    <div id="svc-search-field" class="field w-full sm:w-80"><label for="svc-search">Search services</label><input id="svc-search" type="search" oninput="searchServices(this)" placeholder="e.g. battery, rust, wedding" autocomplete="off"></div>
                </div>
                <div id="svc-cards" aria-live="polite">${renderServiceCards()}</div>
            </div>
        </section>

        <section id="service-request" data-svc-paths="upgrade repair more" ${['upgrade', 'repair', 'more'].includes(servicePath) ? '' : 'hidden'} class="home-section bg-stone scroll-mt-20" aria-labelledby="service-request-title">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12">
                <div class="lg:col-span-4 space-y-5">
                    <p class="text-sm text-mute">Step 3</p>
                    <h2 id="service-request-title" class="type-lg text-ink">Book a service.</h2>
                    <p class="measure text-ink-2">Check your booking, add your details and review it before sending. Our service team will call you to confirm a schedule.</p>
                    <div id="sr-summary" class="svc-summary">
                        <p class="font-semibold text-ink">Your booking</p>
                        <ol>
                            <li data-step="cart"><span class="svc-step-mark" aria-hidden="true"></span><div><p class="text-sm text-mute">Cart</p><p data-sum class="text-ink">Not described yet</p><button type="button" onclick="scrollToDetailSection('service-cart')" class="link text-sm">Change</button></div></li>
                            <li data-step="service"><span class="svc-step-mark" aria-hidden="true"></span><div><p class="text-sm text-mute">Service</p><p data-sum class="text-ink"></p><button type="button" onclick="scrollToDetailSection('service-list')" class="link text-sm">Change</button></div></li>
                            <li data-step="details"><span class="svc-step-mark" aria-hidden="true"></span><div><p class="text-sm text-mute">Details</p><p data-sum class="text-ink"></p></div></li>
                        </ol>
                    </div>
                </div>
                <form id="svc-book" onsubmit="handleServiceRequestSubmit(event)" onchange="updateServiceForm()" oninput="updateServiceSummary()" class="lg:col-span-7 lg:col-start-6 scroll-mt-24">
                    <div id="sr-fields" class="grid sm:grid-cols-2 gap-x-6 gap-y-5">
                    <div class="field sm:col-span-2"><label for="sr-type">Service</label>
                        <select id="sr-type" name="service" onchange="chooseServiceInForm(this)">
                            ${SERVICE_GROUPS.map(g => `<optgroup label="${g.title}">${g.items.map(i => `<option>${i.name}</option>`).join('')}</optgroup>`).join('')}
                        </select>
                    </div>
                    <p id="sr-cart" class="sm:col-span-2 text-sm text-ink-2"><span id="sr-cart-label">Your cart</span>: <span data-svc-summary class="text-ink font-semibold">Not described yet</span> · <button type="button" onclick="scrollToDetailSection('service-cart')" class="link">Change</button></p>
                    <div class="field"><label for="sr-name">Name</label><input id="sr-name" name="name" required type="text" autocomplete="name"></div>
                    <div class="field"><label for="sr-phone">Mobile number</label><input id="sr-phone" name="phone" required type="tel" autocomplete="tel" placeholder="+63 900 000 0000"></div>
                    <div class="field"><label for="sr-org">Company, club or resort (optional)</label><input id="sr-org" name="org" type="text" autocomplete="organization"></div>
                    <div class="field"><label for="sr-email">Email</label><input id="sr-email" name="email" required type="email" autocomplete="email"></div>
                    <div class="field"><label for="sr-branch">Nearest branch</label>
                        <select id="sr-branch" name="branch">${BRANCHES.map(b => `<option>${b.name}</option>`).join('')}</select>
                    </div>
                    <!-- Where the customer is (2026-12-29): the quote pop-up's region, city and barangay lists, for the sales dashboard -->
                    <div class="field"><label for="sr-region">Region</label>
                        <select id="sr-region" name="region" required autocomplete="address-level1" onchange="onQuoteRegionChange('sr')"><option value="">Choose a region</option></select>
                    </div>
                    <div class="field"><label for="sr-city">City or municipality</label>
                        <input id="sr-city" name="city" required type="text" list="sr-city-list" autocomplete="address-level2" placeholder="Choose a region first" disabled oninput="onQuoteCityChange('sr')">
                        <datalist id="sr-city-list"></datalist>
                    </div>
                    <div class="field"><label for="sr-barangay">Barangay</label>
                        <input id="sr-barangay" name="barangay" required type="text" list="sr-barangay-list" autocomplete="address-level3" placeholder="Choose a city first" disabled>
                        <datalist id="sr-barangay-list"></datalist>
                    </div>
                    <fieldset id="sr-where" class="sm:col-span-2">
                        <legend class="text-sm text-ink mb-2">Where should we do the work?</legend>
                        <div class="flex flex-wrap gap-2">
                            <label class="detail-trim svc-chip"><input type="radio" name="where" value="site" class="sr-only">At my home or site</label>
                            <label class="detail-trim svc-chip"><input type="radio" name="where" value="branch" checked class="sr-only">I'll bring it to the branch</label>
                        </div>
                    </fieldset>
                    <div id="sr-address-field" class="field sm:col-span-2" hidden><label for="sr-address">Address where the cart is</label><textarea id="sr-address" name="address" rows="2" autocomplete="street-address"></textarea></div>
                    <fieldset id="sr-running" class="sm:col-span-2">
                        <legend class="text-sm text-ink mb-2">Is the cart running?</legend>
                        <div class="flex flex-wrap gap-2">
                            <label class="detail-trim svc-chip"><input type="radio" name="running" value="Yes" class="sr-only">Yes</label>
                            <label class="detail-trim svc-chip"><input type="radio" name="running" value="No" class="sr-only">No, it won't move</label>
                        </div>
                        <p id="sr-running-note" class="text-sm text-ink-2 mt-2" hidden>No problem: we can fix it where it is, or take it to the branch on our flatbed. For help today, call <a href="tel:+63277455089" class="link">(02) 7745-5089</a>.</p>
                    </fieldset>
                    <div id="sr-date-field" class="field"><label for="sr-date">Preferred date (optional)</label><input id="sr-date" name="date" type="date"></div>
                    <div class="field sm:col-span-2"><label for="sr-notes">What's wrong, or what you'd like done</label><textarea id="sr-notes" name="notes" rows="4"></textarea></div>
                    <div class="sm:col-span-2"><button type="submit" class="btn btn-primary">Review request</button></div>
                    </div>
                    <div id="sr-review" class="svc-review" hidden>
                        <h3 id="sr-review-title" tabindex="-1" class="type-md text-ink">Check your request</h3>
                        <dl id="sr-review-list" class="svc-review-list"></dl>
                        <div class="flex flex-wrap gap-3">
                            <button type="submit" class="btn btn-primary">Send request</button>
                            <button type="button" onclick="showServiceReview(false)" class="btn btn-outline">Edit details</button>
                        </div>
                    </div>
                </form>
            </div>
        </section>

        <!-- (2026-12-04, the user's choice) where the fleet section was: straight after the paths, before fleet care -->
        <!-- The white Tempo rises in, turns a little as the page scrolls; hover or tap a ping for what we do there -->
        <section class="home-section svc-parts" aria-labelledby="svc-parts-title">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12">
                <div class="max-w-2xl space-y-4">
                    <p class="text-sm text-mute">Every part, looked after</p>
                    <h2 id="svc-parts-title" class="type-lg text-ink">Point to a part to see how we look after it.</h2>
                    <p class="measure">Wheels, battery, wiring, seats, lights and frame: each point shows what our team does there, with a photo from the workshop.</p>
                </div>
                <!-- The cart in the middle; a point's label opens in the space on its side, joined by a line -->
                <div id="svc-cart-stage" class="svc-cart svc-parts-stage">
                    <svg id="svc-part-lines" class="svc-part-lines" aria-hidden="true"><path pathLength="1"></path><circle r="3.5"></circle></svg>
                    <div class="svc-cart-frame">
                        <img id="svc-cart-img" src="${SERVICE_STAGE_PHOTO}" alt="A white Club Car Tempo." loading="lazy" class="svc-cart-img">
                        ${SERVICE_PINGS.map((p, i) => `
                            <div class="svc-ping" style="left: ${p.x}%; top: ${p.y}%" data-ping="${i}" onpointerenter="if (event.pointerType === 'mouse') showServicePing(${i})" onpointerleave="hideServicePingSoon()">
                                <button type="button" class="svc-ping-btn" onclick="showServicePing(${i})" onfocus="showServicePing(${i})" aria-expanded="false" aria-controls="svc-part-card-${i}" aria-label="${p.part}: ${attrText(p.service)}"><span class="svc-ping-dot" aria-hidden="true"></span></button>
                            </div>`).join('')}
                    </div>
                    ${SERVICE_PINGS.map((p, i) => {
                        const index = SERVICE_LIST.findIndex(item => item.name === p.service);
                        return `
                        <div id="svc-part-card-${i}" class="svc-part-card ${p.x < 50 ? 'is-left' : 'is-right'}" style="--y: ${p.y}%" role="group" aria-label="${p.part}" onpointerenter="clearTimeout(servicePingTimer)" onpointerleave="hideServicePingSoon()">
                            <img src="${p.photo}" alt="" loading="lazy" decoding="async">
                            <p class="text-xs text-mute mt-3">${p.part}</p>
                            <p class="font-semibold text-ink leading-snug">${attrText(p.service)}</p>
                            <p class="text-sm text-ink-2 mt-1">${attrText(SERVICE_LIST[index].text)}</p>
                        </div>`;
                    }).join('')}
                </div>
            </div>
        </section>

        ${renderMoreServices()}

        <section class="home-section max-w-site mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-10 lg:gap-12">
            <div class="lg:col-span-4 space-y-4">
                <h2 class="type-lg text-ink">Seven-point preventive maintenance.</h2>
                <p class="measure">Every scheduled service covers the same seven checks, to keep carts and fleets on the road for longer.</p>
            </div>
            <ol class="lg:col-span-8 border-b border-line">
                ${checks.map((c, i) => `
                    <li class="grid grid-cols-[3rem_1fr] md:grid-cols-[3rem_14rem_1fr] gap-x-4 gap-y-1 py-6 border-t border-line">
                        <span class="text-sm text-mute pt-1">0${i + 1}</span>
                        <span class="type-md text-ink">${c.title}</span>
                        <span class="col-start-2 md:col-start-3 md:pt-1">${c.desc}</span>
                    </li>
                `).join('')}
            </ol>
        </section>

        <section id="warranty" class="home-section max-w-site mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 scroll-mt-20" aria-labelledby="warranty-title">
            <div class="lg:col-span-4 space-y-4">
                <h2 id="warranty-title" class="type-lg text-ink">Warranty coverage for Tempo.</h2>
                <p class="measure">${WARRANTY_NOTE}</p>
            </div>
            <div class="lg:col-span-8">${renderWarrantyTable()}</div>
        </section>


    `;
}

// A story's photo or cut-out cart, in its frame
function blogMedia(post, frame) {
    return post.isPhoto
        ? `<div class="media-zoom bg-stone overflow-hidden ${frame}"><img src="${attrText(post.image)}" alt="" loading="lazy" decoding="async" class="w-full h-full object-cover"></div>`
        : `<div class="media-zoom edge-light bg-stone flex items-center justify-center p-6 ${frame}"><img src="${attrText(post.image)}" alt="" loading="lazy" decoding="async" class="max-h-full w-auto object-contain mix-blend-multiply"></div>`;
}

function blogReadTime(post) {
    const words = post.content.join(' ').split(/\s+/).length;
    return `${Math.max(1, Math.round(words / 200))} min read`;
}

function blogMeta(post, withDate = true) {
    const date = withDate && post.date ? ` · <time datetime="${attrText(post.date)}">${formatBlogDate(post.date)}</time>` : '';
    return `${attrText(post.category)}${date} · ${blogReadTime(post)}`;
}

let guideActive = 0; // the guide open in the Guides section

function renderBlogsPage() {
    const posts = newestBlogs();
    const [lead, ...rest] = posts.filter(p => p.kind !== 'guide');
    const guides = posts.filter(p => p.kind === 'guide');
    guideActive = Math.min(guideActive, Math.max(guides.length - 1, 0));
    const postLink = (post, cls, inner) => `<a href="${routeHref('blog-details', post.slug)}" data-route="blog-details" data-slug="${attrText(post.slug)}" class="group ${cls}">${inner}</a>`;
    return `
        <section class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 pt-16 lg:pt-24">
            <p class="text-sm text-mute">Stories and Guides</p>
            <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end mt-4">
                <h1 class="type-xl text-ink lg:col-span-7">Notes from the fairway.</h1>
                <p class="measure lg:col-span-5">Buying guides, maintenance tips and stories about low-speed electric vehicles.</p>
            </div>
            ${lead && guides.length ? `<nav class="story-jump" aria-label="On this page">
                <a href="blog/#stories-news">News and events</a>
                <a href="blog/#guides">Guides</a>
                <a href="blog/#faq">FAQ's</a>
            </nav>` : ''}
        </section>

        ${lead ? `
            <section id="stories-news" class="rise home-section max-w-site mx-auto px-5 sm:px-8 lg:px-12" aria-labelledby="stories-news-title">
                <h2 id="stories-news-title" class="type-lg text-ink mb-10">News and events.</h2>
                ${postLink(lead, 'story-feature', `
                    ${blogMedia(lead, 'aspect-[3/2]')}
                    <div>
                        <p class="text-sm text-mute">${blogMeta(lead)}</p>
                        <h3 class="type-lg text-ink mt-3 group-hover:underline decoration-1 underline-offset-4 [overflow-wrap:anywhere]">${attrText(lead.title)}</h3>
                        <p class="mt-4 measure">${attrText(lead.excerpt)}</p>
                        <p class="story-more mt-6">Read the story <span class="story-arrow" aria-hidden="true">→</span></p>
                    </div>
                `)}
                ${rest.length ? `<ul class="story-rows">${rest.map(post => `<li>${postLink(post, 'story-row', `
                    ${blogMedia(post, 'aspect-[4/3]')}
                    <div>
                        <p class="text-sm text-mute">${blogMeta(post)}</p>
                        <h3 class="type-md text-ink mt-2 group-hover:underline decoration-1 underline-offset-4 [overflow-wrap:anywhere]">${attrText(post.title)}</h3>
                        <p class="mt-3">${attrText(post.excerpt)}</p>
                        <p class="story-more mt-4">Read the story <span class="story-arrow" aria-hidden="true">→</span></p>
                    </div>
                `)}</li>`).join('')}</ul>` : ''}
            </section>
        ` : ''}

        ${guides.length ? `
            <section id="guides" class="rise guide-band" aria-labelledby="guides-title">
                <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12">
                    <h2 id="guides-title" class="type-lg text-ink">Guides.</h2>
                    <p class="measure mt-3">Pick a topic to preview it, then read the whole guide.</p>
                    <div class="guide-explorer">
                        <div role="tablist" aria-orientation="vertical" aria-labelledby="guides-title" class="guide-tabs" onkeydown="guideKeys(event)">
                            ${guides.map((g, i) => `
                                <button type="button" role="tab" id="guide-tab-${i}" aria-controls="guide-panel-${i}" aria-selected="${i === guideActive}" tabindex="${i === guideActive ? 0 : -1}" class="guide-tab" onclick="selectGuide(${i})" onmouseenter="hoverGuide(${i})" onmouseleave="clearTimeout(guideHoverTimer)">
                                    <span class="guide-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
                                    <span class="min-w-0">
                                        <span class="block text-sm text-mute">${attrText(g.category)}</span>
                                        <span class="block type-md text-ink mt-1 [overflow-wrap:anywhere]">${attrText(g.title)}</span>
                                    </span>
                                </button>
                            `).join('')}
                        </div>
                        <div class="min-w-0">
                            ${guides.map((g, i) => `
                                <div role="tabpanel" id="guide-panel-${i}" aria-labelledby="guide-tab-${i}" class="guide-panel"${i === guideActive ? '' : ' hidden'}>
                                    ${postLink(g, 'block', `
                                        ${blogMedia(g, 'aspect-[16/9]')}
                                        <div class="p-6 lg:p-8">
                                            <p class="text-sm text-mute">${blogReadTime(g)}</p>
                                            <p class="mt-3 measure">${attrText(g.excerpt)}</p>
                                            <p class="story-more mt-5">Read the guide <span class="story-arrow" aria-hidden="true">→</span></p>
                                        </div>
                                    `)}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </section>
        ` : ''}

        <!-- FAQ's (2026-11-25): the homepage's questions and answers, on the menu's Stories & FAQ's page too -->
        <div id="faq" class="scroll-mt-24 pt-16 lg:pt-24">${renderHomeFaq()}</div>
    `;
}

// Hovering waits a moment, so crossing the list on the way to the preview doesn't change the guide
let guideHoverTimer;
function hoverGuide(index) {
    clearTimeout(guideHoverTimer);
    guideHoverTimer = setTimeout(() => selectGuide(index), 150);
}

// Shows a guide's preview in place, without redrawing the page
function selectGuide(index) {
    clearTimeout(guideHoverTimer);
    guideActive = index;
    document.querySelectorAll('.guide-tab').forEach((tab, i) => {
        tab.setAttribute('aria-selected', String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
    });
    document.querySelectorAll('.guide-panel').forEach((panel, i) => { panel.hidden = i !== index; });
}

function guideKeys(e) {
    const tabs = [...document.querySelectorAll('.guide-tab')];
    const moves = { ArrowDown: guideActive + 1, ArrowRight: guideActive + 1, ArrowUp: guideActive - 1, ArrowLeft: guideActive - 1, Home: 0, End: tabs.length - 1 };
    if (!(e.key in moves)) return;
    e.preventDefault();
    const next = (moves[e.key] + tabs.length) % tabs.length;
    selectGuide(next);
    tabs[next].focus();
}

// A photo that opens larger when clicked
function storyPhoto(src, alt, buttonClass, imgClass, attrs = 'loading="lazy" decoding="async"') {
    return `<button type="button" class="story-photo ${buttonClass}" onclick="showOptionPhoto(this)" data-wide="1" data-photo="${attrText(src)}" data-name="${attrText(alt || 'Photo')}" aria-label="See this photo larger"><img src="${attrText(src)}" alt="${attrText(alt || '')}" ${attrs} class="${imgClass}"></button>`;
}

function renderBlogDetailsPage() {
    const post = BLOGS_DATA.find(p => p.slug === currentSlug);
    if (!post) return renderBlogsPage();
    const others = newestBlogs().filter(p => p.slug !== post.slug);
    const sameKind = p => (p.kind === 'guide') === (post.kind === 'guide');
    const more = [...others.filter(sameKind), ...others.filter(p => !sameKind(p))].slice(0, 2);

    return `
        <div class="story-progress" aria-hidden="true"></div>
        <article class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 pt-12 lg:pt-20">
            <a href="${routeHref('blogs')}" data-route="blogs" class="text-sm text-ink-2 hover:text-ink">Stories and Guides</a>
            <header class="mt-8 max-w-4xl">
                <p class="text-sm text-mute">${blogMeta(post)}</p>
                <h1 class="type-xl text-ink mt-4 [overflow-wrap:anywhere]">${attrText(post.title)}</h1>
            </header>
            ${post.isPhoto ? storyPhoto(post.image, post.imageAlt, 'mt-12 max-w-5xl mx-auto', 'w-full max-h-[85vh] h-auto object-contain bg-stone', 'fetchpriority="high"') : `
                <div class="mt-12 bg-stone overflow-hidden aspect-[16/9] md:aspect-[21/9] flex items-center justify-center p-8">
                    <img src="${attrText(post.image)}" alt="${attrText(post.imageAlt || '')}" fetchpriority="high" class="max-h-full w-auto object-contain mix-blend-multiply">
                </div>
            `}
            <div class="story-body measure mx-auto mt-16 space-y-6 text-lg leading-[1.7]">
                ${post.content.map(p => `<p>${attrText(p)}</p>`).join('')}
            </div>
            ${post.gallery && post.gallery.length ? `
                <div class="grid ${attrText(post.galleryGrid || 'sm:grid-cols-2')} gap-4 max-w-5xl mx-auto mt-16">
                    ${post.gallery.map((g, i) => {
                        // Nothing is cropped, so words in a photo stay readable; an odd last photo takes the whole row
                        const last = !post.galleryGrid && post.gallery.length % 2 && i === post.gallery.length - 1;
                        return storyPhoto(g.src, g.alt, last ? 'sm:col-span-2' : '', `w-full bg-stone ${post.galleryGrid ? 'h-auto' : 'aspect-[4/3] object-contain'}`);
                    }).join('')}
                </div>
            ` : ''}
            <div class="measure mx-auto mt-16 border-t border-line pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                ${post.category === 'Fleet Delivery' ? `
                    <p class="type-md text-ink">Planning a fleet for your property?</p>
                    <a href="${routeHref('solutions')}#fleet-proposal" onclick="event.preventDefault(); goToFleetProposal()" class="btn btn-primary">Request a fleet proposal</a>
                ` : `
                    <p class="type-md text-ink">Looking for the right cart?</p>
                    <button type="button" onclick="openQuoteModal()" class="btn btn-primary">Get a quote</button>
                `}
            </div>
        </article>

        ${more.length ? `
            <section class="home-section max-w-site mx-auto px-5 sm:px-8 lg:px-12">
                <h2 class="type-lg text-ink mb-10">Keep reading.</h2>
                <ul class="story-rows story-rows-plain">
                    ${more.map(p => `
                        <li>
                            <a href="${routeHref('blog-details', p.slug)}" data-route="blog-details" data-slug="${attrText(p.slug)}" class="group story-row">
                                ${blogMedia(p, 'aspect-[4/3]')}
                                <div>
                                    <p class="text-sm text-mute">${attrText(p.category)}</p>
                                    <p class="type-md text-ink mt-2 group-hover:underline decoration-1 underline-offset-4 [overflow-wrap:anywhere]">${attrText(p.title)}</p>
                                </div>
                            </a>
                        </li>
                    `).join('')}
                </ul>
            </section>
        ` : ''}
    `;
}

function renderAboutPage() {
    const pillars = [
        { title: 'Who we are', text: 'Golfcarts.ph sells golf carts and electric utility vehicles across the Philippines, and goes further than most on customization and service, so your cart stands out.' },
        { title: 'What we do', text: 'We fit the right cart to the job, drawing on a range of suppliers whose products you can trust.' },
        { title: 'Why we do it', text: 'To take the golf cart beyond the course: out in the open with friends and family, on electric power, in the places you like best.' }
    ];
    return `
        <section class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 pt-16 lg:pt-24">
            <p class="text-sm text-mute">About Golfcarts.ph</p>
            <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end mt-4">
                <h1 class="type-xl text-ink lg:col-span-7">Low-speed electric vehicles for private roads.</h1>
                <p class="measure lg:col-span-5">Golf courses, resorts, gated villages, estates and industrial sites. Sold, customized and serviced by SJK Guahan Inc.</p>
            </div>
            <div class="mt-12 aspect-[16/9] md:aspect-[21/9] overflow-hidden">
                <img src="image/4.png" alt="A fleet of green Tempo carts lined up at a golf course" width="1920" height="1080" fetchpriority="high" class="w-full h-full object-cover">
            </div>
        </section>

        <section class="home-section max-w-site mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-10 lg:gap-12">
            <h2 class="type-lg text-ink lg:col-span-4">Part of the SJK Guahan group.</h2>
            <div class="lg:col-span-7 lg:col-start-6 space-y-6 text-lg leading-[1.7] measure">
                <p>Golfcarts.ph is part of the SJK Guahan group, which focuses on service backed by durable, reliable products. The brand is rooted in the outdoors and the lifestyle that comes with it, and our mission is to make time outdoors more enjoyable with products you can afford and trust.</p>
                <p>SJK Guahan is a 50/50 joint venture between two groups, from the Philippines and Guam, that began by bringing Club Car golf carts into the country. As we grew into golf courses, we added mowers through a partnership with Textron's Jacobsen line.</p>
            </div>
        </section>

        <section class="max-w-site mx-auto px-5 sm:px-8 lg:px-12">
            <ul class="grid md:grid-cols-3 gap-x-8 border-t border-line">
                ${pillars.map(p => `
                    <li class="pt-6 pb-10 border-b border-line md:border-b-0 space-y-3">
                        <h3 class="type-md text-ink">${p.title}</h3>
                        <p class="measure">${p.text}</p>
                    </li>
                `).join('')}
            </ul>
        </section>

        <section class="home-section bg-stone mt-12 lg:mt-[4.5rem]" aria-labelledby="about-voices-title">
            <div class="max-w-site mx-auto px-5 sm:px-8 lg:px-12">
                <h2 id="about-voices-title" class="type-lg text-ink mb-12">From our customers.</h2>
                <div class="grid md:grid-cols-2 gap-x-12 gap-y-12">
                    ${TESTIMONIALS_DATA.map(t => `
                        <figure class="border-t border-ink pt-6">
                            <blockquote class="type-md text-ink">“${t.quote}”</blockquote>
                            <figcaption class="mt-5 text-sm text-ink-2">${t.author}</figcaption>
                        </figure>
                    `).join('')}
                </div>
            </div>
        </section>

        <section class="home-section max-w-site mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 class="type-xl text-ink">Come and drive one.</h2>
            <div class="flex flex-wrap gap-3">
                <a href="${routeHref('contact')}" data-route="contact" class="btn btn-primary">Visit a branch</a>
                <a href="${routeHref('products')}" data-route="products" class="btn btn-outline">See every cart</a>
            </div>
        </section>
    `;
}

// (2026-12-19: it only showed "Message sent" with a made-up reference, and the message went nowhere) saved as a request,
// as the other forms are, so staff are emailed and it shows in the admin
async function handleContactSubmit(e) {
    e.preventDefault();
    const form = e.target, value = id => (form.querySelector('#' + id) || {}).value || '';
    const model = form.querySelector('#ct-model'), slug = model ? model.value : '';
    const modelName = slug ? model.options[model.selectedIndex].textContent : '';
    const rows = [['Request', 'Message from the Contact page']];
    if (value('ct-company').trim()) rows.push(['Company', value('ct-company').trim()]);
    if (modelName) rows.push(['Model', modelName]);
    const reference = await quoteReference('QT');
    const sent = await sendQuoteRequest(form, {
        reference, source: 'Contact page', name: value('ct-name'), email: value('ct-email'), phone: value('ct-phone'),
        model: modelName, notes: value('ct-message'), rows: JSON.stringify(rows)
    }, slug || null);
    if (!sent) return;
    form.reset();
    showRequestSent(reference, 'Our team will get back to you.');
}

function renderContactPage() {
    return `
        <section class="max-w-site mx-auto px-5 sm:px-8 lg:px-12 pt-16 lg:pt-24">
            <p class="text-sm text-mute">Contact</p>
            <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end mt-4">
                <h1 class="type-xl text-ink lg:col-span-7">Talk to us.</h1>
                <div class="lg:col-span-5 space-y-2">
                    <p class="measure">Individual purchases, fleets, service or dealer partnerships.</p>
                    <p><a href="mailto:info@golfcarts.ph" class="link">info@golfcarts.ph</a> · <a href="tel:+63277455089" class="link">(02) 7745-5089</a></p>
                </div>
            </div>
        </section>

        <section class="home-section max-w-site mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12" aria-labelledby="contact-form-title">
            <h2 id="contact-form-title" class="type-lg text-ink lg:col-span-4">Send a message.</h2>
            <form onsubmit="handleContactSubmit(event)" class="lg:col-span-7 lg:col-start-6 grid sm:grid-cols-2 gap-x-6 gap-y-5">
                <div class="field"><label for="ct-name">Full name</label><input id="ct-name" required type="text" autocomplete="name"></div>
                <div class="field"><label for="ct-company">Company (optional)</label><input id="ct-company" type="text" autocomplete="organization"></div>
                <div class="field"><label for="ct-email">Email</label><input id="ct-email" required type="email" autocomplete="email"></div>
                <div class="field"><label for="ct-phone">Phone</label><input id="ct-phone" required type="tel" autocomplete="tel" placeholder="+63 900 000 0000"></div>
                <div class="field sm:col-span-2"><label for="ct-model">Model (optional)</label>
                    <select id="ct-model">
                        <option value="">No model in mind yet</option>
                        ${PRODUCTS_DATA.filter(p => p.category !== 'Accessories').map(p => `<option value="${p.slug}">${p.name} (${categoryLabel(p.category)})</option>`).join('')}
                    </select>
                </div>
                <div class="field sm:col-span-2"><label for="ct-message">Message</label><textarea id="ct-message" rows="5" placeholder="Colors, accessories, fleet size, delivery location"></textarea></div>
                <div class="sm:col-span-2"><button type="submit" class="btn btn-primary">Send message</button></div>
            </form>
        </section>

        ${renderBranchMap('contact-branches')}
    `;
}
