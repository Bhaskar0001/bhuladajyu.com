import express from 'express';
import SiteConfig from '../models/SiteConfig.js';
import { getDbStatus } from '../config/db.js';
import { getEmailProviderStatus, getMediaStorageStatus } from '../utils/notify.js';

const router = express.Router();

const DEFAULT_PUBLIC_CONFIG = {
  brandName: 'HIDDEN KUMAON',
  whatsappNumber: '917906681573',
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
  heroVideoPath: '/videos/hero/kumaon-hero.mp4',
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
