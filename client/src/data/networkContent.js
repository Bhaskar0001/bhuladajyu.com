/**
 * Owner-supplied Stay Network & Trekking Experiences content.
 * Strict honesty rule: Do NOT claim every location is an operational homestay,
 * and do NOT publish unverified definitive trek distances or durations.
 */

export const STAY_NETWORK_LOCATIONS = [
  {
    id: 'kotsari-kotesari',
    name: 'Local Village, Almora',
    landmark: 'Near Vivekanand Modern School',
    role: 'Flagship Stay · Renovated & Ready',
    status: 'Owner Confirmed · Enquire for Custom Pricing',
    note: 'Three separate renovated buildings ready to host guests · 4 confirmed bedrooms (one 2-BHK floor & one 1-BHK floor) · Mountain & river balcony views · Wi-Fi installed (measured speed pending) · Power backup available. Private GPS/address unpublished.',
    image: '/images/stays/kotesarai-balcony-river.webp',
    link: '/stays/kotesarai-himalayan-home',
    isDestinationOnly: false,
    enquiryLabel: 'Enquire About Flagship Stay',
  },
  {
    id: 'deghat',
    name: 'Deghat, Almora',
    landmark: 'Near Golna Pul / Ganga Nagar',
    role: 'Separate property / location',
    status: 'Pending owner confirmation',
    note: 'Exact property pin, readiness and amenities pending verification. Enquiry-based updates only.',
    image: '/images/destinations/deghat/cover.webp',
    link: '/destinations/deghat',
    isDestinationOnly: false,
    enquiryLabel: 'Enquire About Deghat',
  },
  {
    id: 'dotiyal',
    name: 'Dotiyal',
    landmark: 'Deghat–Nail road corridor (verify exact village)',
    role: 'Separate property / location',
    status: 'Pending verification',
    note: 'Exact village, GPS pin and vehicle access details pending owner field verification.',
    image: '/images/destinations/dotiyal/cover.webp',
    link: '/destinations/dotiyal',
    isDestinationOnly: false,
    enquiryLabel: 'Enquire About Dotiyal',
  },
  {
    id: 'nagchula-khal',
    name: 'Nagchula Khal (Nakchula Khal)',
    landmark: 'Almora–Pauri–Chamoli tri-junction ridge market',
    role: 'Regional destination / transit hub',
    status: 'Enquire for nearby stays & routing',
    note: 'Well-known local ridge bazaar linking interior hill roads toward Sarainkhet and Gairsain. Exact stay options shared on enquiry.',
    image: '/images/destinations/nagchula-khal/cover.webp',
    link: '/destinations/nagchula-khal',
    isDestinationOnly: true,
    enquiryLabel: 'Enquire About Nagchula Khal',
  },
  {
    id: 'pilsain',
    name: 'Pilsain — Binsar & Dudhatoli Base Camp',
    landmark: 'Pilsain / Peersain (verify preferred spelling)',
    role: 'Base Camp · Binsar Mahadev – Dudhatoli Trek',
    status: 'Owner-supplied pine-forest base camp',
    note: 'Starting base camp toward Binsar Mahadev (Pauri) and the Dudhatoli highlands. Exact route distance, GPS pin and stay readiness confirmed on enquiry.',
    image: '/images/destinations/pilsain/cover.webp',
    link: '/destinations/pilsain',
    isDestinationOnly: false,
    enquiryLabel: 'Enquire About Pilsain',
  },
  {
    id: 'sarainkhet',
    name: 'Sarainkhet',
    landmark: 'Near Kalinka Mandir ridge belt',
    role: 'Separate destination / location',
    status: 'Pending confirmation',
    note: 'Exact property details and availability pending confirmation. Gateway village for Kalinka Mandir.',
    image: '/images/destinations/sarainkhet/cover.webp',
    link: '/destinations/sarainkhet',
    isDestinationOnly: false,
    enquiryLabel: 'Enquire About Sarainkhet',
  },
  {
    id: 'dudhatoli',
    name: 'Dudhatoli',
    landmark: 'Pauri Garhwal / Chamoli highland range',
    role: 'Regional destination / experience',
    status: 'Not a confirmed accommodation property',
    note: 'Treated strictly as a highland trekking & nature destination/experience — not a confirmed accommodation property unless separately verified.',
    image: '/images/treks/binsar-bugyal-panorama.webp',
    link: '/destinations/doodhatoli',
    isDestinationOnly: true,
    enquiryLabel: 'Enquire About Trekking',
  },
];

export const HIDDEN_TRAIL_TREKS = [
  {
    id: 'pilsain-to-binsar-mahadev',
    badge: 'Trek 01 · Pauri Garhwal Forest Trail',
    title: 'Pilsain / Peersain to Binsar Mahadev',
    shortDescription:
      'Walk through the peaceful forests of Uttarakhand towards Binsar Mahadev, a historic Shiva temple surrounded by oak, deodar and rhododendron forests. Experience mountain landscapes, forest trails and the spiritual atmosphere of this lesser-known Himalayan destination.',
    highlights: [
      'Forest trekking through oak, pine and deodar landscapes.',
      'Visit to Binsar Mahadev Temple (Pauri Garhwal — NOT Binsar near Ranikhet).',
      'Himalayan forest scenery and peaceful surroundings.',
      'Local culture and traditional mountain landscapes.',
    ],
    routeInfo:
      "The Pauri Garhwal District Administration documents the route through Thalisain and Peersain to Binsar. Its published trekking information gives approximately 11 km from Peersain to Binsar, while Uttarakhand Tourism's itinerary lists a different distance. We do not publish a definitive distance or duration until the actual starting point and route are verified.",
    distanceStatus: 'Distance & duration confirmed after route verification',
    heroImage: '/images/treks/binsar-mahadev-temple.webp',
    heroAlt: 'Binsar Mahadev stone temple in Pauri Garhwal backed by tall deodar forest',
    gallery: [
      {
        src: '/images/treks/binsar-forest-trail.webp',
        alt: 'Two trekkers walking along a misty moss-covered oak forest trail',
        caption: 'Oak & fern forest trail',
      },
      {
        src: '/images/treks/binsar-ridge-path.webp',
        alt: 'Stone-paved mountain ridge footpath overlooking lush green valley',
        caption: 'Traditional stone ridge path',
      },
      {
        src: '/images/treks/binsar-cloud-oaks.webp',
        alt: 'Tall mossy Himalayan oak trees rising through drifting clouds',
        caption: 'Cloud forest canopy',
      },
    ],
    enquirySubject: 'Trek Enquiry: Pilsain / Peersain to Binsar Mahadev',
  },
  {
    id: 'binsar-mahadev-to-dudhatoli',
    badge: 'Trek 02 · High-Altitude Garhwal Ridge',
    title: 'Binsar Mahadev to Dudhatoli',
    shortDescription:
      'Continue deeper into the Garhwal Himalayas towards Dudhatoli, a beautiful high-altitude region known for dense forests, open meadows and panoramic mountain views. Discover the natural beauty and heritage of the region associated with freedom fighter Veer Chandra Singh Garhwali.',
    highlights: [
      'Dense mixed Himalayan forests (oak, deodar and rhododendron).',
      'Open bugyals (high-altitude mountain meadows).',
      'Panoramic Himalayan ridge and valley views.',
      'Regional heritage associated with freedom fighter Veer Chandra Singh Garhwali.',
    ],
    routeInfo:
      'Distance, trail difficulty, forest permissions, seasonal snow/weather windows, camping or base-stay logistics and local guide arrangements are verified individually before any departure is confirmed.',
    distanceStatus: 'Enquire to confirm route, guide, permits & season',
    heroImage: '/images/treks/binsar-bugyal-panorama.webp',
    heroAlt: 'Sweeping golden highland ridge overlooking the blue forested Dudhatoli massif',
    gallery: [
      {
        src: '/images/treks/binsar-bugyal-panorama.webp',
        alt: 'Wide green bugyal meadow overlooking layered blue-green Himalayan ridges',
        caption: 'Highland bugyal panorama',
      },
      {
        src: '/images/treks/dudhatoli-valley-view.webp',
        alt: 'Village settlement looking upward toward the towering forested Dudhatoli ridge',
        caption: 'Dudhatoli valley approach',
      },
      {
        src: '/images/treks/binsar-cloud-oaks.webp',
        alt: 'Misty tall oak ridge along the Binsar–Dudhatoli belt',
        caption: 'Mixed forest ridge line',
      },
    ],
    enquirySubject: 'Trek Enquiry: Binsar Mahadev to Dudhatoli',
  },
];
