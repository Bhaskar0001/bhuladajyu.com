import mongoose from 'mongoose';

const siteConfigSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'global', unique: true },
    brandName: { type: String, default: 'HIDDEN KUMAON' },
    whatsappNumber: { type: String, default: '917906681573' },
    businessEmail: { type: String, default: '' },
    notificationEmail: { type: String, default: '' },
    socialLinks: {
      instagram: { type: String, default: '' },
      facebook: { type: String, default: '' },
      youtube: { type: String, default: '' },
    },
    compliance: {
      tourismRegistration: { type: String, default: '' },
      homestayRegistration: { type: String, default: '' },
      insuranceInfo: { type: String, default: '' },
      safetyCertification: { type: String, default: '' },
    },
    pricingStatement: {
      type: String,
      default:
        'Every journey is different. Contact us to discuss your travel dates, group size, accommodation and preferred experiences. We will customise the experience and discuss pricing with you.',
    },
    heroVideoPath: { type: String, default: '/videos/hero/kumaon-hero.mp4' },
  },
  { timestamps: true }
);

export default mongoose.model('SiteConfig', siteConfigSchema);
