import mongoose from 'mongoose';

const faqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const imageMetaSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    alt: { type: String, required: true },
    caption: { type: String, default: '' },
    credit: { type: String, default: 'Pending owner photography' },
    licence: { type: String, default: 'MVP Preview Visual' },
    isRepresentativePlaceholder: { type: Boolean, default: true },
  },
  { _id: false }
);

const nearbyRelSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, trim: true },
    relationType: {
      type: String,
      enum: ['nearby', 'temple', 'village', 'trek', 'heritage', 'gateway', 'extension'],
      default: 'nearby',
    },
    distanceNote: { type: String, default: 'Verify road timing locally' },
    verified: { type: Boolean, default: false },
  },
  { _id: false }
);

const destinationSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    nameHi: { type: String, default: '', trim: true },
    alternateSpelling: { type: String, default: '', trim: true },
    aliases: [{ type: String, trim: true }],
    cluster: {
      type: String,
      required: true,
      enum: [
        'core-salt-deghat',
        'binsar-dudhatoli-highland',
        'almora-kumaon',
        'dwarahat-ranikhet',
        'pauri-garhwal',
        'extended-ramganga',
        'gairsain-adi-badri',
        'doodhatoli-pauri',
        'garhwal-extension',
      ],
    },
    clusterLabel: { type: String, required: true, trim: true },
    isCoreRegion: { type: Boolean, default: false },
    primaryCategory: {
      type: String,
      enum: [
        'temples-religious',
        'ancient-heritage-arch',
        'villages-rural',
        'viewpoints',
        'forests-wildlife',
        'rivers-waterfalls',
        'trekking-bugyals',
        'historical-archaeological',
        'markets-culture',
        'food-crafts',
        'adventure-outdoor',
        'hidden-offbeat',
      ],
      default: 'hidden-offbeat',
    },
    experiencePillars: [
      {
        type: String,
        enum: ['religious', 'adventure-trek', 'religious-trek', 'nature-trek', 'heritage-culture', 'wfh-stay', 'road-trip'],
      },
    ],
    district: { type: String, required: true, trim: true },
    tehsilOrBlock: { type: String, default: '', trim: true },
    tagline: { type: String, default: '', trim: true },
    summary: { type: String, required: true, trim: true },
    description: { type: String, default: '', trim: true },
    historicalNote: { type: String, default: '', trim: true },
    coordinates: {
      lat: { type: Number, default: null },
      lng: { type: Number, default: null },
      source: { type: String, default: '' },
    },
    mapPinVerified: { type: Boolean, default: false },
    elevationNote: { type: String, default: '' },
    bestSeason: { type: String, default: 'To be confirmed seasonally' },
    suggestedDuration: { type: String, default: 'Enquire to confirm' },
    howToReach: { type: String, default: 'Road connectivity and drive times are verified at enquiry stage.' },
    lastMotorablePoint: { type: String, default: '' },
    walkingRequirement: { type: String, default: '' },
    permitsNote: { type: String, default: '' },
    discrepancyNote: { type: String, default: '' },
    verifiedSources: [{ type: String, trim: true }],
    highlights: [{ type: String, trim: true }],
    nearbyAttractions: [{ type: String, trim: true }],
    nearbyRelations: [nearbyRelSchema],
    thingsToDo: [{ type: String, trim: true }],
    localFood: [{ type: String, trim: true }],
    safetyNotes: { type: String, default: '' },
    relatedTourSlugs: [{ type: String }],
    relatedStaySlugs: [{ type: String }],
    faqs: [faqSchema],
    heroImage: imageMetaSchema,
    gallery: [imageMetaSchema],
    videoReel: {
      src: { type: String, default: '' },
      poster: { type: String, default: '' },
      title: { type: String, default: '' },
      caption: { type: String, default: '' },
    },
    verificationTier: {
      type: String,
      enum: ['officially-verified', 'owner-confirmed', 'locally-reported', 'pending-verification'],
      default: 'officially-verified',
    },
    verificationStatus: {
      type: String,
      enum: ['unverified', 'partial', 'verified'],
      default: 'partial',
    },
    verificationNote: { type: String, default: '' },
    isPublished: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    sortOrder: { type: Number, default: 100 },
    seo: {
      title: { type: String, default: '' },
      description: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

destinationSchema.index({ cluster: 1, sortOrder: 1 });
destinationSchema.index({ primaryCategory: 1, isPublished: 1 });
destinationSchema.index({ isPublished: 1, featured: 1 });

export default mongoose.model('Destination', destinationSchema);
