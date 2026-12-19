import mongoose from 'mongoose';

const staySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    nameHi: { type: String, default: '', trim: true },
    tagline: { type: String, default: '', trim: true },
    propertyType: {
      type: String,
      enum: ['flagship-family-home', 'owner-placeholder', 'partner-homestay'],
      default: 'partner-homestay',
    },
    destinationSlug: { type: String, default: '' },
    locationLabel: { type: String, required: true, trim: true },
    statusLabel: { type: String, default: 'Preparing for launch — enquire for updates' },
    summary: { type: String, required: true, trim: true },
    description: { type: String, default: '', trim: true },
    stayOptions: [{ type: String }],
    confirmedAmenities: [{ type: String }],
    pendingVerificationItems: [{ type: String }],
    workationReady: { type: Boolean, default: false },
    workationNote: {
      type: String,
      default: 'Internet speed, mobile coverage and power backup will be published only after on-site testing.',
    },
    heroImage: {
      url: { type: String, required: true },
      alt: { type: String, required: true },
      credit: { type: String, default: 'Pending owner photography' },
      isRepresentativePlaceholder: { type: Boolean, default: true },
    },
    gallery: [
      {
        url: { type: String, required: true },
        alt: { type: String, required: true },
        caption: { type: String, default: '' },
        isRepresentativePlaceholder: { type: Boolean, default: true },
      },
    ],
    verificationStatus: {
      type: String,
      enum: ['unverified', 'renovation-in-progress', 'verified'],
      default: 'renovation-in-progress',
    },
    isPublished: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    internalNotes: { type: String, default: '' },
    seo: {
      title: { type: String, default: '' },
      description: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

export default mongoose.model('Stay', staySchema);
