/* =========================================================
   SS CAR DECOR — Shared Data Store (localStorage-backed)
   Coimbatore, Tamil Nadu, India
   Powers both index.html and admin.html seamlessly.
   ========================================================= */

(function () {
  const STORAGE_KEY = 'ss_car_decor_store_v1';

  const DEFAULT_DATA = {
    business: {
      name: 'SS CAR DECOR',
      tagline: 'Upgrade Your Drive. Redefine Your Style.',
      subTagline: 'CAR ACCESSORIES & CUSTOMISATION',
      location: 'Avinashi Road, Coimbatore, Tamil Nadu, India',
      city: 'Coimbatore, Tamil Nadu',
      phone: '+91 98430 12345',
      whatsapp: '919843012345',
      email: 'hello@sscardecor.in',
      instagram: '@sscardecor_cbe',
      instagramUrl: 'https://www.instagram.com/',
      hours: 'Mon – Sun: 9:30 AM – 8:30 PM',
      mapsUrl: 'https://maps.google.com/?q=Coimbatore,Tamil+Nadu,India',
      mapsEmbed:
        'https://www.google.com/maps?q=Coimbatore,Tamil+Nadu,India&output=embed',
    },

    categories: [
      {
        id: 'cat-interior',
        num: '01',
        name: 'Car Interior Accessories',
        shortTitle: 'INTERIOR\nACCESSORIES',
        description:
          'Ambient LED lighting kits, dashboard trims, carbon-fiber panels, and luxury cabin accents tailored to your car.',
      },
      {
        id: 'cat-exterior',
        num: '02',
        name: 'Car Exterior Accessories',
        shortTitle: 'EXTERIOR\nACCESSORIES',
        description:
          'Front splitters, side skirts, rain visors, chrome deletes, and aerodynamic body kits for a commanding stance.',
      },
      {
        id: 'cat-lighting',
        num: '03',
        name: 'LED Lighting',
        shortTitle: 'LED\nLIGHTING',
        description:
          'High-output LED headlight conversions, Bi-LED projectors, fog lamps, and signature DRL styling.',
      },
      {
        id: 'cat-seats',
        num: '04',
        name: 'Seat Covers',
        shortTitle: 'SEAT\nCOVERS',
        description:
          'Custom-fit Nappa leatherette, perforated sport bucket covers, and diamond-stitched upholstery crafted for comfort.',
      },
      {
        id: 'cat-mats',
        num: '05',
        name: 'Floor Mats',
        shortTitle: 'FLOOR\nMATS',
        description:
          'Precision 7D diamond-stitched mats, all-weather TPE liners, and full cabin carpet protection.',
      },
      {
        id: 'cat-steering',
        num: '06',
        name: 'Steering Accessories',
        shortTitle: 'STEERING\nACCESSORIES',
        description:
          'Hand-stitched leather wraps, forged carbon flat-bottom wheels, and ergonomic sport steering grips.',
      },
      {
        id: 'cat-audio',
        num: '07',
        name: 'Car Audio Systems',
        shortTitle: 'CAR AUDIO\nSYSTEMS',
        description:
          'Android touchscreen stereos, DSP amplifiers, component speakers, and custom subwoofer enclosures.',
      },
      {
        id: 'cat-styling',
        num: '08',
        name: 'Car Styling Accessories',
        shortTitle: 'CAR STYLING\nACCESSORIES',
        description:
          'Roof wraps, caliper painting, spoilers, alloy accents, and bespoke styling packages built to turn heads.',
      },
    ],

    products: [
      {
        id: 'prod-01',
        name: 'Ambient RGB Cabin Lighting Kit',
        category: 'Car Interior Accessories',
        price: '₹4,500 – ₹12,500',
        badge: 'BESTSELLER',
        tags: ['App Controlled', '18-Piece Fiber'],
        description:
          'Multi-zone symphony ambient lighting integrated seamlessly into door trims, dashboard, and footwells.',
        image: 'assets/car-interior.jpg',
      },
      {
        id: 'prod-02',
        name: 'Gloss Black Aero Body Kit',
        category: 'Car Exterior Accessories',
        price: '₹14,900 – ₹32,000',
        badge: 'POPULAR',
        tags: ['ABS Polymer', 'OEM Fitment'],
        description:
          'Aggressive front lip splitter, side skirts, and rear diffuser package engineered for hatchback, sedan, and SUV models.',
        image: 'assets/car-exterior.jpg',
      },
      {
        id: 'prod-03',
        name: 'Bi-LED Projector Headlight Upgrade',
        category: 'LED Lighting',
        price: '₹9,800 – ₹24,000',
        badge: 'HIGH OUTPUT',
        tags: ['6000K Pure White', 'Plug & Play'],
        description:
          'Razor-sharp cutoff beam with superior night visibility, high-intensity DRL accents, and zero glare.',
        image: 'assets/car-lighting.jpg',
      },
      {
        id: 'prod-04',
        name: 'Diamond-Stitched Nappa Seat Covers',
        category: 'Seat Covers',
        price: '₹8,500 – ₹18,500',
        badge: 'CUSTOM FIT',
        tags: ['Breathable Leatherette', 'Airbag Safe'],
        description:
          'Tailor-made dual-tone crimson and jet black seat upholstery with double-needle diamond quilting.',
        image: 'assets/car-seats.jpg',
      },
      {
        id: 'prod-05',
        name: '7D Luxury Diamond Floor Mats',
        category: 'Floor Mats',
        price: '₹3,800 – ₹6,500',
        badge: 'WATERPROOF',
        tags: ['Custom Molded', 'Anti-Slip'],
        description:
          'Edge-to-edge cabin protection with detachable grass mats, raised dirt edges, and rich crimson stitching.',
        image: 'assets/car-mats.jpg',
      },
      {
        id: 'prod-06',
        name: 'Forged Carbon & Alcantara Steering Wheel',
        category: 'Steering Accessories',
        price: '₹18,000 – ₹36,000',
        badge: 'SIGNATURE',
        tags: ['Flat-Bottom', 'Red 12-O’Clock'],
        description:
          'Track-inspired custom steering wheel featuring real carbon weave, Alcantara side grips, and red contrast stitching.',
        image: 'assets/car-steering.jpg',
      },
      {
        id: 'prod-07',
        name: 'DSP Amplifier & Dual Subwoofer Setup',
        category: 'Car Audio Systems',
        price: '₹16,500 – ₹48,000',
        badge: 'STUDIO SOUND',
        tags: ['DSP Tuned', 'High-Power Bass'],
        description:
          'Crystal-clear staging with component speakers, multi-channel DSP tuning, and custom-lit bass enclosure.',
        image: 'assets/car-audio.jpg',
      },
      {
        id: 'prod-08',
        name: 'Full Exterior Styling & De-Chrome Pack',
        category: 'Car Styling Accessories',
        price: '₹11,500 – ₹28,000',
        badge: 'FULL BUILD',
        tags: ['Gloss Wrap', 'Spoiler & Accents'],
        description:
          'Complete visual transformation including piano-black de-chrome, spoiler install, roof wrap, and red caliper accents.',
        image: 'assets/car-styling.jpg',
      },
    ],

    services: [
      {
        id: 'srv-01',
        role: 'CABIN UPGRADES',
        title: 'INTERIOR DECORATION',
        description:
          'Ambient LED strips, carbon trim wraps, soft-touch pillar upholstery, and full luxury cabin restyling.',
        image: 'assets/car-interior.jpg',
        gradient: 'linear-gradient(160deg, #EB2027, #4a0406)',
        glow: 'rgba(235,32,39,0.5)',
      },
      {
        id: 'srv-02',
        role: 'ROAD PRESENCE',
        title: 'EXTERIOR STYLING',
        description:
          'Front splitters, spoilers, roof wraps, chrome deletes, and precision-fitted aerodynamic styling kits.',
        image: 'assets/car-exterior.jpg',
        gradient: 'linear-gradient(160deg, #dc2626, #3b080a)',
        glow: 'rgba(220,38,38,0.45)',
      },
      {
        id: 'srv-03',
        role: 'NIGHT CLARITY',
        title: 'LIGHTING INSTALLATION',
        description:
          'Projector retrofits, LED fog lamps, sequential DRLs, tail lamps, and underbody accent lighting.',
        image: 'assets/car-lighting.jpg',
        gradient: 'linear-gradient(160deg, #b91c1c, #270406)',
        glow: 'rgba(185,28,28,0.45)',
      },
      {
        id: 'srv-04',
        role: 'BESPOKE COMFORT',
        title: 'SEAT COVER INSTALLATION',
        description:
          'Exact factory-fit stitching, bucket-seat finishing, and airbag-compatible installation with zero wrinkles.',
        image: 'assets/car-seats.jpg',
        gradient: 'linear-gradient(160deg, #991b1b, #230607)',
        glow: 'rgba(153,27,27,0.45)',
      },
      {
        id: 'srv-05',
        role: 'PRECISION FITMENT',
        title: 'ACCESSORIES INSTALLATION',
        description:
          'Clean coupler-to-coupler wiring for Android head units, dashcams, reverse cameras, audio, and 7D mats.',
        image: 'assets/car-audio.jpg',
        gradient: 'linear-gradient(160deg, #7f1d1d, #1c0506)',
        glow: 'rgba(127,29,29,0.45)',
      },
      {
        id: 'srv-06',
        role: 'SIGNATURE BUILDS',
        title: 'CUSTOM MODIFICATIONS',
        description:
          'End-to-end vehicle transformation packages tailored to your taste, budget, and daily driving style.',
        image: 'assets/car-styling.jpg',
        gradient: 'linear-gradient(160deg, #450a0a, #0e0202)',
        glow: 'rgba(235,32,39,0.4)',
      },
    ],

    gallery: [
      { id: 'gal-01', image: 'assets/car-styling.jpg', caption: 'Stealth Widebody Build', category: 'Exterior' },
      { id: 'gal-02', image: 'assets/car-interior.jpg', caption: 'Red Ambient Cabin', category: 'Interior' },
      { id: 'gal-03', image: 'assets/car-lighting.jpg', caption: 'Bi-LED Matrix Retrofit', category: 'Lighting' },
      { id: 'gal-04', image: 'assets/car-seats.jpg', caption: 'Diamond Nappa Upholstery', category: 'Seats' },
      { id: 'gal-05', image: 'assets/car-exterior.jpg', caption: 'Matte Black SUV Spec', category: 'Exterior' },
      { id: 'gal-06', image: 'assets/car-steering.jpg', caption: 'Forged Carbon Wheel', category: 'Steering' },
      { id: 'gal-07', image: 'assets/car-audio.jpg', caption: 'Custom DSP Trunk Audio', category: 'Audio' },
      { id: 'gal-08', image: 'assets/car-mats.jpg', caption: '7D Diamond Floor Mats', category: 'Mats' },
    ],

    reviews: [
      {
        id: 'rev-01',
        badge: '5.0 ★ GOOGLE REVIEW',
        category: 'INTERIOR & LIGHTING',
        headline: '“Best place in Coimbatore for clean ambient lighting and seat covers.”',
        text: 'Got diamond-stitched Nappa seat covers, 7D mats, and 18-piece ambient lighting installed on my SUV. Zero rattles, coupler-to-coupler wiring, and showroom-level finishing.',
        stats: [
          { value: 'CRETA SX', label: 'VEHICLE' },
          { value: '5.0 / 5', label: 'RATING' },
          { value: '1 DAY', label: 'TURNAROUND' },
        ],
        author: 'Karthik Subramanian — Peelamedu',
        images: ['assets/car-interior.jpg', 'assets/car-seats.jpg', 'assets/car-mats.jpg'],
      },
      {
        id: 'rev-02',
        badge: '5.0 ★ VERIFIED BUILD',
        category: 'LIGHTING & AUDIO',
        headline: '“Night highway drives feel completely different after the Bi-LED upgrade.”',
        text: 'SS CAR DECOR upgraded my headlights to Bi-LED projectors and tuned a DSP audio setup with component speakers. Honest pricing and super knowledgeable team.',
        stats: [
          { value: 'VIRTUS GT', label: 'VEHICLE' },
          { value: '5.0 / 5', label: 'RATING' },
          { value: 'DSP + LED', label: 'UPGRADE' },
        ],
        author: 'Praveen Raj — RS Puram',
        images: ['assets/car-lighting.jpg', 'assets/car-audio.jpg', 'assets/car-exterior.jpg'],
      },
      {
        id: 'rev-03',
        badge: '5.0 ★ REPEAT CUSTOMER',
        category: 'EXTERIOR STYLING',
        headline: '“Turned my stock sedan into a proper head-turner without overdoing it.”',
        text: 'From de-chrome trim and gloss black lip kit to the Alcantara steering wrap, every detail was executed neatly. Easily my go-to car accessories studio in Coimbatore.',
        stats: [
          { value: 'HONDA CITY', label: 'VEHICLE' },
          { value: '5.0 / 5', label: 'RATING' },
          { value: 'FULL SPEC', label: 'PACKAGE' },
        ],
        author: 'Vigneshwaran M. — Saravanampatti',
        images: ['assets/car-styling.jpg', 'assets/car-steering.jpg', 'assets/car-exterior.jpg'],
      },
    ],

    enquiries: [
      {
        id: 'enq-sample-1',
        name: 'Arun Kumar',
        phone: '+91 98430 55123',
        vehicle: 'Hyundai Creta 2025',
        interest: 'Seat Covers',
        message: 'Looking for dual-tone black & red Nappa seat covers and 7D mats.',
        status: 'New',
        createdAt: '2026-12-30 14:20',
      },
      {
        id: 'enq-sample-2',
        name: 'Divya Krishnan',
        phone: '+91 98430 77890',
        vehicle: 'Kia Seltos',
        interest: 'LED Lighting',
        message: 'Need pricing for Bi-LED projector headlight upgrade + ambient lighting.',
        status: 'Contacted',
        createdAt: '2026-12-29 18:05',
      },
    ],
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_DATA);
      const parsed = JSON.parse(raw);
      return {
        business: { ...DEFAULT_DATA.business, ...(parsed.business || {}) },
        categories: Array.isArray(parsed.categories) ? parsed.categories : clone(DEFAULT_DATA.categories),
        products: Array.isArray(parsed.products) ? parsed.products : clone(DEFAULT_DATA.products),
        services: Array.isArray(parsed.services) ? parsed.services : clone(DEFAULT_DATA.services),
        gallery: Array.isArray(parsed.gallery) ? parsed.gallery : clone(DEFAULT_DATA.gallery),
        reviews: Array.isArray(parsed.reviews) ? parsed.reviews : clone(DEFAULT_DATA.reviews),
        enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : clone(DEFAULT_DATA.enquiries),
      };
    } catch {
      return clone(DEFAULT_DATA);
    }
  }

  function saveStore(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function resetStore() {
    localStorage.removeItem(STORAGE_KEY);
    return clone(DEFAULT_DATA);
  }

  function buildWhatsAppUrl(message, customNumber) {
    const store = loadStore();
    const digits = String(customNumber || store.business.whatsapp || '919843012345').replace(/\D/g, '');
    const text = encodeURIComponent(
      message || `Hello ${store.business.name}, I would like to enquire about car accessories & customisation.`
    );
    return `https://wa.me/${digits}?text=${text}`;
  }

  function addEnquiry(entry) {
    const store = loadStore();
    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const item = {
      id: 'enq-' + Date.now(),
      name: entry.name || '',
      phone: entry.phone || '',
      vehicle: entry.vehicle || '',
      interest: entry.interest || 'General Enquiry',
      message: entry.message || '',
      status: 'New',
      createdAt: timestamp,
    };
    store.enquiries.unshift(item);
    saveStore(store);
    return item;
  }

  window.SSCarStore = {
    STORAGE_KEY,
    DEFAULT_DATA,
    load: loadStore,
    save: saveStore,
    reset: resetStore,
    buildWhatsAppUrl,
    addEnquiry,
  };
})();
