import mongoose from 'mongoose';

const stopSchema = new mongoose.Schema(
  {
    order: { type: Number, required: true },
    destinationSlug: { type: String, default: '' },
    name: { type: String, required: true, trim: true },
    dayLabel: { type: String, default: '' },
    notes: { type: String, default: '' },
    image: { type: String, default: '' },
    pinVerified: { type: Boolean, default: false },
  },
  { _id: false }
);

const tourSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    code: { type: String, default: '', trim: true },
    title: { type: String, required: true, trim: true },
    titleHi: { type: String, default: '', trim: true },
    subtitle: { type: String, default: '', trim: true },
    durationLabel: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['regional-circuit', 'road-trip', 'river-valley', 'heritage', 'highland-trek', 'short-escape'],
      default: 'regional-circuit',
    },
    travelerTypes: [{ type: String }],
    summary: { type: String, required: true, trim: true },
    overview: { type: String, default: '', trim: true },
    proposedStops: [stopSchema],
    experiencesIncluded: [{ type: String }],
    startingGateway: { type: String, default: 'Enquire to confirm' },
    bestSeason: { type: String, default: 'Subject to seasonal road verification' },
    pricingNote: {
      type: String,
      default: 'Custom quote provided after verifying stay, transport, guide and season. No instant checkout.',
    },
    disclaimer: {
      type: String,
      default: 'Proposed itinerary — enquire to confirm route order, road conditions, drive times, accommodation and pricing.',
    },
    heroImage: {
      url: { type: String, required: true },
      alt: { type: String, required: true },
      credit: { type: String, default: 'Pending owner photography' },
      isRepresentativePlaceholder: { type: Boolean, default: true },
    },
    verificationStatus: {
      type: String,
      enum: ['proposed', 'partial', 'verified'],
      default: 'proposed',
    },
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

tourSchema.index({ isPublished: 1, sortOrder: 1 });

export default mongoose.model('Tour', tourSchema);
