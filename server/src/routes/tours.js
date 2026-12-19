import express from 'express';
import Tour from '../models/Tour.js';

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const filter = { isPublished: true };
    if (req.query.featured === 'true') filter.featured = true;
    if (req.query.category && typeof req.query.category === 'string') {
      filter.category = req.query.category;
    }

    const tours = await Tour.find(filter).sort({ sortOrder: 1, title: 1 }).lean();
    res.json({ count: tours.length, data: tours });
  } catch (err) {
    next(err);
  }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const tour = await Tour.findOne({
      slug: req.params.slug.toLowerCase(),
      isPublished: true,
    }).lean();

    if (!tour) {
      return res.status(404).json({ error: 'Tour circuit not found.' });
    }
    return res.json({ data: tour });
  } catch (err) {
    return next(err);
  }
});

export default router;
