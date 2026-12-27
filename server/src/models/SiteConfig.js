import mongoose from 'mongoose';

const heroSlideSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['image', 'video'], default: 'image' },
    src: { type: String, required: true, trim: true },
    poster: { type: String, default: '', trim: true },
    label: { type: String, default: '', trim: true },
    durationMs: { type: Number, default: 7000 },
    playFull: { type: Boolean, default: false },
  },
  { _id: false }
);

const charDhamCardSchema = new mongoose.Schema(
  {
    num: { type: String, default: '' },
    title: { type: String, required: true, trim: true },
    sub: { type: String, default: '', trim: true },
    desc: { type: String, default: '', trim: true },
    image: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const homeVideoSchema = new mongoose.Schema(
  {
    id: { type: String, default: '' },
    title: { type: String, required: true, trim: true },
    sub: { type: String, default: '', trim: true },
    src: { type: String, required: true, trim: true },
    poster: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const faqItemSchema = new mongoose.Schema(
  {
    group: { type: String, default: 'General' },
    q: { type: String, required: true, trim: true },
    a: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const siteConfigSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'global', unique: true },
    brandName: { type: String, default: 'BHULADAJYU' },
    tagline: { type: String, default: 'Find Your Way to the Mountains.' },
    operatingBase: { type: String, default: 'Operating from Deghat · Kumaon & Garhwal' },
    whatsappNumber: { type: String, default: '917906681573' },
    businessEmail: { type: String, default: 'bhuladajyu@gmail.com' },
    notificationEmail: { type: String, default: 'bhuladajyu@gmail.com' },
    socialLinks: {
      instagram: { type: String, default: 'https://www.instagram.com/bhuladajyu/' },
      facebook: { type: String, default: 'https://www.facebook.com/share/1LgEZQJ6Mu/' },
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
    heroVideoPath: { type: String, default: '/videos/real/real-shrine-stream-reel.mp4' },
    hero: {
      eyebrow: { type: String, default: 'Operating from Deghat · Kumaon & Garhwal' },
      headline: { type: String, default: 'THE HIMALAYAS HAVE A HIDDEN SIDE.' },
      subheading: { type: String, default: 'Come discover ours.' },
      supportingText: {
        type: String,
        default:
          'Somewhere beyond the crowded hill stations, discover villages, mountain roads, local food and traditions that still feel untouched by mass tourism.',
      },
      primaryCtaLabel: { type: String, default: 'WhatsApp · Plan Trip' },
      secondaryCtaLabel: { type: String, default: 'Explore Off-Beat Places' },
      slides: { type: [heroSlideSchema], default: [] },
    },
    about: {
      eyebrow: { type: String, default: 'About BHULADAJYU' },
      heading: { type: String, default: 'Rooted in Kumaon. Built for Deeper Journeys.' },
      body: {
        type: String,
        default:
          'BHULADAJYU is a Kumaon-rooted travel and hospitality brand created for people who want to experience the mountains beyond ordinary tourism. Discover hidden villages, stay close to nature, walk forest trails, visit ancient temples and experience genuine local warmth.',
      },
      ownerImage: { type: String, default: '/images/owner/founder-portrait.webp' },
    },
    sections: {
      showAbout: { type: Boolean, default: true },
      showStays: { type: Boolean, default: true },
      showCharDham: { type: Boolean, default: true },
      showDestinations: { type: Boolean, default: true },
      showVideos: { type: Boolean, default: true },
      showCircuits: { type: Boolean, default: true },
      showTreks: { type: Boolean, default: true },
      showCulture: { type: Boolean, default: true },
      showGallery: { type: Boolean, default: true },
      showTestimonials: { type: Boolean, default: true },
      showFaqs: { type: Boolean, default: true },
    },
    charDhamCards: { type: [charDhamCardSchema], default: [] },
    homeVideos: { type: [homeVideoSchema], default: [] },
    faqs: { type: [faqItemSchema], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model('SiteConfig', siteConfigSchema);
