import express from 'express';
import Article from '../models/Article.js';

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const filter = { isPublished: true };
    if (req.query.category && typeof req.query.category === 'string') {
      filter.category = req.query.category;
    }
    const articles = await Article.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ count: articles.length, data: articles });
  } catch (err) {
    next(err);
  }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const article = await Article.findOne({
      slug: req.params.slug.toLowerCase(),
      isPublished: true,
    }).lean();
    if (!article) {
      return res.status(404).json({ error: 'Article not found.' });
    }
    return res.json({ data: article });
  } catch (err) {
    return next(err);
  }
});

export default router;
