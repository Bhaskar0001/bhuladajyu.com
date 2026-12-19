import express from 'express';
import { z } from 'zod';
import Review from '../models/Review.js';
import { publicFormLimiter } from '../middleware/rateLimiters.js';
import { sanitizeObject } from '../utils/sanitize.js';

const router = express.Router();

const reviewSchema = z.object({
  guestName: z.string().min(2).max(100),
  guestLocation: z.string().max(100).optional().default(''),
  tripType: z.string().max(80).optional().default(''),
  relatedSlug: z.string().max(100).optional().default(''),
  rating: z.coerce.number().int().min(1).max(5),
  headline: z.string().max(120).optional().default(''),
  comment: z.string().min(15, 'Please share at least a short sentence about your trip.').max(1500),
  travelDateLabel: z.string().max(60).optional().default(''),
  verifiedGuestBookingRef: z.string().max(40).optional().default(''),
});

// Public GET returns ONLY approved genuine reviews
router.get('/', async (_req, res, next) => {
  try {
    const reviews = await Review.find({ status: 'approved' }).sort({ createdAt: -1 }).lean();
    res.json({ count: reviews.length, data: reviews });
  } catch (err) {
    next(err);
  }
});

// Public submission always enters 'pending' moderation queue
router.post('/', publicFormLimiter, async (req, res, next) => {
  try {
    const parsed = reviewSchema.safeParse(sanitizeObject(req.body));
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Please check your review fields.',
        details: parsed.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message })),
      });
    }
    await Review.create({ ...parsed.data, status: 'pending' });
    return res.status(201).json({
      message: 'Thank you for sharing your story. Reviews are published only after verification and moderation.',
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
