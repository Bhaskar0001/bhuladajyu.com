import express from 'express';
import Destination from '../models/Destination.js';

const router = express.Router();

// GET /api/destinations?cluster=...&category=...&pillar=...&q=...
router.get('/', async (req, res, next) => {
  try {
    const filter = { isPublished: true };
    if (req.query.cluster && typeof req.query.cluster === 'string') {
      filter.cluster = req.query.cluster;
    }
    if (req.query.category && typeof req.query.category === 'string') {
      filter.primaryCategory = req.query.category;
    }
    if (req.query.pillar && typeof req.query.pillar === 'string') {
      filter.experiencePillars = req.query.pillar;
    }
    if (req.query.featured === 'true') filter.featured = true;
    if (req.query.core === 'true') filter.isCoreRegion = true;

    if (req.query.q && typeof req.query.q === 'string' && req.query.q.trim()) {
      const safe = req.query.q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const rx = new RegExp(safe, 'i');
      filter.$or = [
        { name: rx },
        { nameHi: rx },
        { alternateSpelling: rx },
        { aliases: rx },
        { district: rx },
        { summary: rx },
        { clusterLabel: rx },
      ];
    }

    const destinations = await Destination.find(filter)
      .sort({ sortOrder: 1, name: 1 })
      .lean();

    res.json({ count: destinations.length, data: destinations });
  } catch (err) {
    next(err);
  }
});

// GET /api/destinations/:slug (also returns resolved nearby destination summaries!)
router.get('/:slug', async (req, res, next) => {
  try {
    const destination = await Destination.findOne({
      slug: req.params.slug.toLowerCase(),
      isPublished: true,
    }).lean();

    if (!destination) {
      return res.status(404).json({ error: 'Destination not found.' });
    }

    const relSlugs = (destination.nearbyRelations || []).map((r) => r.slug);
    const nearbyDocs = relSlugs.length
      ? await Destination.find({ slug: { $in: relSlugs }, isPublished: true })
          .select('slug name district primaryCategory summary heroImage verificationTier mapPinVerified')
          .lean()
      : [];

    return res.json({ data: destination, nearbyResolved: nearbyDocs });
  } catch (err) {
    return next(err);
  }
});

export default router;
