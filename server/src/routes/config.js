import express from 'express';
import SiteConfig from '../models/SiteConfig.js';
import { getDbStatus } from '../config/db.js';
import { getEmailProviderStatus, getMediaStorageStatus } from '../utils/notify.js';

const router = express.Router();

export const DEFAULT_PUBLIC_CONFIG = {
  brandName: 'BHULADAJYU',
  tagline: 'Find Your Way to the Mountains.',
  operatingBase: 'Operating from Deghat · Kumaon & Garhwal',
  whatsappNumber: '917906681573',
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

// Public safe config — never exposes notificationEmail, secrets or env keys
router.get('/', async (_req, res) => {
  const integrations = {
    email: getEmailProviderStatus(),
    mediaStorage: getMediaStorageStatus(),
  };
  if (!getDbStatus().connected) {
    return res.json({ data: DEFAULT_PUBLIC_CONFIG, integrations });
  }
  try {
    const doc = await SiteConfig.findOne({ key: 'global' })
      .select('-notificationEmail -__v')
      .lean();
    return res.json({ data: doc || DEFAULT_PUBLIC_CONFIG, integrations });
  } catch {
    return res.json({ data: DEFAULT_PUBLIC_CONFIG, integrations });
  }
});

export default router;
