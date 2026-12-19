import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    referenceId: { type: String, required: true, unique: true, index: true },
    type: {
      type: String,
      enum: ['trip-enquiry', 'contact'],
      default: 'trip-enquiry',
    },
    guestName: { type: String, required: true, trim: true },
    email: { type: String, default: '', lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    checkIn: { type: String, default: '' },
    checkOut: { type: String, default: '' },
    adults: { type: Number, default: 2, min: 1, max: 30 },
    children: { type: Number, default: 0, min: 0, max: 20 },
    selectedPackage: { type: String, default: '' },
    selectedProperty: { type: String, default: '' },
    selectedDestination: { type: String, default: '' },
    trekRequirement: { type: String, default: '' },
    stayRequirement: { type: String, default: '' },
    travelStyle: { type: String, default: '' },
    pickupPoint: { type: String, default: '' },
    dietaryNeeds: { type: String, default: '' },
    message: { type: String, default: '', trim: true },
    consentGiven: { type: Boolean, required: true },
    sourcePage: { type: String, default: '' },
    status: {
      type: String,
      enum: ['new', 'contacted', 'quoting', 'confirmed', 'closed'],
      default: 'new',
    },
    adminNotes: { type: String, default: '' },
  },
  { timestamps: true }
);

enquirySchema.index({ createdAt: -1, status: 1 });

export default mongoose.model('Enquiry', enquirySchema);
