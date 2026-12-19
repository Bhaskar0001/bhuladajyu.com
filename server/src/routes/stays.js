import express from 'express';
import Stay from '../models/Stay.js';

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const filter = { isPublished: true };
    if (req.query.featured === 'true') filter.featured = true;
    if (req.query.workation === 'true') filter.workationReady = true;

    const stays = await Stay.find(filter)
      .select('-internalNotes')
      .sort({ featured: -1, createdAt: 1 })
      .lean();
    res.json({ count: stays.length, data: stays });
  } catch (err) {
    next(err);
  }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const stay = await Stay.findOne({
      slug: req.params.slug.toLowerCase(),
      isPublished: true,
    })
      .select('-internalNotes')
      .lean();

    if (!stay) {
      return res.status(404).json({ error: 'Stay listing not found.' });
    }
    return res.json({ data: stay });
  } catch (err) {
    return next(err);
  }
});

export default router;
