/**
 * Public frontend configuration defaults.
 * Business WhatsApp number provided directly by owner: +91 7906681573.
 * Missing email/social/compliance values stay blank and hidden publicly until owner adds them.
 */

export const DEFAULT_SITE_CONFIG = {
  brandName: 'BHULADAJYU',
  tagline: 'Find Your Way to the Mountains.',
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER || '917906681573').replace(/\D/g, ''),
  whatsappDisplay: '+91 7906681573',
  businessEmail: '',
  socialLinks: {
    instagram: '',
    facebook: '',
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
  heroVideoPath: '/videos/destinations/monsoon-ridge-drive.mp4',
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
