import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    mediaType: {
      type: String,
      enum: ['written', 'video'],
      default: 'written',
    },
    guestName: { type: String, required: true, trim: true },
    guestLocation: { type: String, default: '', trim: true },
    guestPhotoUrl: { type: String, default: '', trim: true },
    videoUrl: { type: String, default: '', trim: true },
    thumbnailUrl: { type: String, default: '', trim: true },
    tripType: { type: String, default: '', trim: true },
    relatedSlug: { type: String, default: '', trim: true },
    associatedLabel: { type: String, default: '', trim: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    headline: { type: String, default: '', trim: true },
    comment: { type: String, required: true, trim: true },
    travelDateLabel: { type: String, default: '', trim: true },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    verifiedGuestBookingRef: { type: String, default: '', trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Review', reviewSchema);
