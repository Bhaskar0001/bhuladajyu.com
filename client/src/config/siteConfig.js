/**
 * Public frontend configuration defaults.
 * Business WhatsApp, email, Instagram & Facebook provided directly by owner.
 * Missing fields (e.g. YouTube, compliance) remain blank until owner adds them in /admin.
 */

export const DEFAULT_SITE_CONFIG = {
  brandName: 'BHULADAJYU',
  tagline: 'Find Your Way to the Mountains.',
  operatingBase: 'Operating from Deghat · Kumaon & Garhwal',
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER || '917906681573').replace(/\D/g, ''),
  whatsappDisplay: '+91 7906681573',
  businessEmail: 'bhuladajyu@gmail.com',
  socialLinks: {
    instagram: 'https://www.instagram.com/bhuladajyu/',
    facebook: 'https://www.facebook.com/share/1LgEZQJ6Mu/',
    youtube: '',
  },
  compliance: {
    tourismRegistration: '',
    homestayRegistration: '',
    insuranceInfo: '',
    safetyCertification: '',
  },
  pricingStatement:
    'Every journey is different. Contact us to discuss your travel dates, group size, accommodation and preferred experiences. We will customise the experience and discuss pricing with you.',
  heroVideoPath: '/videos/real/real-shrine-stream-reel.mp4',
  hero: {
    eyebrow: 'Operating from Deghat · Kumaon & Garhwal',
    headline: 'THE HIMALAYAS HAVE A HIDDEN SIDE.',
    subheading: 'Come discover ours.',
    supportingText:
      'Somewhere beyond the crowded hill stations, discover villages, mountain roads, local food and traditions that still feel untouched by mass tourism.',
    primaryCtaLabel: 'WhatsApp · Plan Trip',
    secondaryCtaLabel: 'Explore Off-Beat Places',
    slides: [],
  },
  about: {
    eyebrow: 'About BHULADAJYU',
    heading: 'Rooted in Kumaon. Built for Deeper Journeys.',
    body: 'BHULADAJYU is a Kumaon-rooted travel and hospitality brand created for people who want to experience the mountains beyond ordinary tourism. Discover hidden villages, stay close to nature, walk forest trails, visit ancient temples and experience genuine local warmth.',
    ownerImage: '/images/owner/founder-portrait.webp',
  },
  sections: {
    showAbout: true,
    showStays: true,
    showCharDham: true,
    showDestinations: true,
    showVideos: true,
    showCircuits: true,
    showTreks: true,
    showCulture: true,
    showGallery: true,
    showTestimonials: true,
    showFaqs: true,
  },
  charDhamCards: [],
  homeVideos: [],
  faqs: [],
};

export function buildWhatsAppUrl(message, numberOverride = '') {
  const num = (numberOverride || DEFAULT_SITE_CONFIG.whatsappNumber || '917906681573').replace(/\D/g, '');
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_PRESETS = {
  general:
    'Hello, I am interested in planning a Kumaon trip. Please share details about your stays and customised travel experiences.',
  stay: (stayName) =>
    `Hello, I would like to enquire about staying at ${stayName}. Please share availability and customised pricing.`,
  trek: (trekName) =>
    `Hello, I am interested in the ${trekName}. Please share route verification details, seasonal access, guide support and customised pricing.`,
  circuit: (circuitTitle) =>
    `Hello, I would like to enquire about "${circuitTitle}". Please share customised itinerary details and pricing options.`,
  destination: (destName) =>
    `Hello, I want to include ${destName} in my BHULADAJYU trip. Please help me customise a plan.`,
};
