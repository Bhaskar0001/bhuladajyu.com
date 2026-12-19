import express from 'express';
import Destination from '../models/Destination.js';
import Tour from '../models/Tour.js';
import Stay from '../models/Stay.js';
import Enquiry from '../models/Enquiry.js';
import Review from '../models/Review.js';
import SiteConfig from '../models/SiteConfig.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { sanitizeObject } from '../utils/sanitize.js';
import { getEmailProviderStatus, getMediaStorageStatus } from '../utils/notify.js';

const router = express.Router();

// Protect all admin endpoints with JWT auth and role verification
router.use(requireAuth, requireRole('admin', 'editor'));

// Overview dashboard stats + integration readiness
router.get('/overview', async (_req, res, next) => {
  try {
    const [destinations, tours, stays, enquiries, newEnquiries, pendingReviews, approvedReviews] =
      await Promise.all([
        Destination.countDocuments(),
        Tour.countDocuments(),
        Stay.countDocuments(),
        Enquiry.countDocuments(),
        Enquiry.countDocuments({ status: 'new' }),
        Review.countDocuments({ status: 'pending' }),
        Review.countDocuments({ status: 'approved' }),
      ]);
    res.json({
      data: {
        destinations,
        tours,
        stays,
        enquiries,
        newEnquiries,
        pendingReviews,
        approvedReviews,
      },
      integrations: {
        email: getEmailProviderStatus(),
        mediaStorage: getMediaStorageStatus(),
      },
    });
  } catch (err) {
    next(err);
  }
});

// Site configuration (email, social links, compliance placeholders, WhatsApp)
router.get('/config', async (_req, res, next) => {
  try {
    let cfg = await SiteConfig.findOne({ key: 'global' }).lean();
    if (!cfg) {
      cfg = {
        key: 'global',
        brandName: 'HIDDEN KUMAON',
        whatsappNumber: '917906681573',
        businessEmail: '',
        notificationEmail: '',
        socialLinks: { instagram: '', facebook: '', youtube: '' },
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
    }
    res.json({
      data: cfg,
      integrations: {
        email: getEmailProviderStatus(),
        mediaStorage: getMediaStorageStatus(),
      },
    });
  } catch (err) {
    next(err);
  }
});

router.put('/config', requireRole('admin'), async (req, res, next) => {
  try {
    const clean = sanitizeObject(req.body);
    delete clean._id;
    delete clean.key;
    const updated = await SiteConfig.findOneAndUpdate(
      { key: 'global' },
      { $set: { ...clean, key: 'global' } },
      { new: true, upsert: true, runValidators: true }
    );
    return res.json({ data: updated });
  } catch (err) {
    return next(err);
  }
});

// Enquiries management
router.get('/enquiries', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status && typeof req.query.status === 'string') {
      filter.status = req.query.status;
    }
    const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 }).limit(200).lean();
    res.json({ count: enquiries.length, data: enquiries });
  } catch (err) {
    next(err);
  }
});

router.patch('/enquiries/:id', async (req, res, next) => {
  try {
    const clean = sanitizeObject(req.body);
    const update = {};
    if (clean.status) update.status = clean.status;
    if (typeof clean.adminNotes === 'string') update.adminNotes = clean.adminNotes;

    const updated = await Enquiry.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: 'Enquiry not found.' });
    return res.json({ data: updated });
  } catch (err) {
    return next(err);
  }
});

// Testimonials / Reviews FULL CRUD (written + video testimonials)
router.get('/reviews', async (_req, res, next) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 }).lean();
    res.json({
      count: reviews.length,
      data: reviews,
      mediaStorage: getMediaStorageStatus(),
    });
  } catch (err) {
    next(err);
  }
});

router.post('/reviews', requireRole('admin'), async (req, res, next) => {
  try {
    const clean = sanitizeObject(req.body);
    const created = await Review.create({
      ...clean,
      status: clean.status || 'pending',
    });
    return res.status(201).json({ data: created });
  } catch (err) {
    return next(err);
  }
});

router.put('/reviews/:id', requireRole('admin'), async (req, res, next) => {
  try {
    const clean = sanitizeObject(req.body);
    const updated = await Review.findByIdAndUpdate(req.params.id, clean, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: 'Testimonial not found.' });
    return res.json({ data: updated });
  } catch (err) {
    return next(err);
  }
});

router.patch('/reviews/:id', requireRole('admin'), async (req, res, next) => {
  try {
    const { status } = sanitizeObject(req.body);
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ error: 'Invalid review status.' });
    }
    const updated = await Review.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Review not found.' });
    return res.json({ data: updated });
  } catch (err) {
    return next(err);
  }
});

router.delete('/reviews/:id', requireRole('admin'), async (req, res, next) => {
  try {
    const deleted = await Review.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Testimonial not found.' });
    return res.json({ message: 'Testimonial deleted.' });
  } catch (err) {
    return next(err);
  }
});

// Explicit upload endpoint returning honest status when cloud storage isn't configured
router.post('/media/upload-url', requireRole('admin'), (_req, res) => {
  const status = getMediaStorageStatus();
  if (!status.configured) {
    return res.status(503).json({
      error:
        'Cloud video/image upload storage is not configured yet. Configure CLOUDINARY_* or S3_* environment variables on the backend, or paste a verified HTTPS/local asset path directly.',
      mediaStorage: status,
    });
  }
  return res.json({ message: 'Storage configured.', mediaStorage: status });
});

// Reusable CRUD factory for destinations, tours, stays
function attachCrud(basePath, Model) {
  router.get(basePath, async (_req, res, next) => {
    try {
      const items = await Model.find().sort({ sortOrder: 1, createdAt: 1 }).lean();
      res.json({ count: items.length, data: items });
    } catch (err) {
      next(err);
    }
  });

  router.post(basePath, requireRole('admin'), async (req, res, next) => {
    try {
      const created = await Model.create(sanitizeObject(req.body));
      res.status(201).json({ data: created });
    } catch (err) {
      next(err);
    }
  });

  router.put(`${basePath}/:id`, requireRole('admin'), async (req, res, next) => {
    try {
      const updated = await Model.findByIdAndUpdate(
        req.params.id,
        sanitizeObject(req.body),
        { new: true, runValidators: true }
      );
      if (!updated) return res.status(404).json({ error: 'Record not found.' });
      return res.json({ data: updated });
    } catch (err) {
      return next(err);
    }
  });

  router.delete(`${basePath}/:id`, requireRole('admin'), async (req, res, next) => {
    try {
      const deleted = await Model.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ error: 'Record not found.' });
      return res.json({ message: 'Deleted successfully.' });
    } catch (err) {
      return next(err);
    }
  });
}

attachCrud('/destinations', Destination);
attachCrud('/tours', Tour);
attachCrud('/stays', Stay);

export default router;
