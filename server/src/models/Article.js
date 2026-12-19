import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Regional Guide', 'Road Trip', 'Heritage', 'Food & Culture', 'Workation', 'Travel Tips'],
      required: true,
    },
    excerpt: { type: String, required: true, trim: true },
    readTime: { type: String, default: '5 min read' },
    coverImage: {
      url: { type: String, required: true },
      alt: { type: String, required: true },
      isRepresentativePlaceholder: { type: Boolean, default: true },
    },
    sections: [
      {
        heading: { type: String, required: true },
        body: { type: String, required: true },
      },
    ],
    relatedDestinations: [{ type: String }],
    verificationNote: { type: String, default: 'Editorial planning guide — confirm seasonal details before travel.' },
    isPublished: { type: Boolean, default: true },
    seo: {
      title: { type: String, default: '' },
      description: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

export default mongoose.model('Article', articleSchema);
